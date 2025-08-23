"use server";

import { prisma } from "@/db/prisma";
import { auth } from "@/auth";
import { cookies } from "next/headers";
import { Cart, CartItem } from "@/types";

/* ───── helpers ─────────────────────────────────── */
const sid = async () => (await cookies()).get("sessionCartId")!.value;
const calcTotal = (items: CartItem[]) =>
  items.reduce((sum, { price, quantity }) => sum + Number(price) * quantity, 0);

/* ───── GET ─────────────────────────────────────── */
export async function getCart(): Promise<Cart> {
  const sessionCartId = await sid();
  const userId = (await auth())?.user?.id ?? null;

  let cart = await prisma.cart.findFirst({
    where: { sessionCartId, userId },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { sessionCartId, userId, items: [], totalItemsPrice: 0 },
    });
  }

  return JSON.parse(JSON.stringify(cart)) as Cart;
}

/* ───── ADD ─────────────────────────────────────── */
export async function addToCart(item: CartItem) {
  const sessionCartId = await sid();

  const cart = await getCart();
  const items = [...cart.items];

  /* stock check */
  const p = await prisma.product.findUnique({
    where: { id: item.productId },
    select: { stock: true },
  });
  if (!p) return { success: false, message: "المنتج غير موجود", cart };

  const found = items.find((i) => i.productId === item.productId);
  const desiredQty = found ? found.quantity + 1 : 1;

  if (desiredQty > p.stock)
    return {
      success: false,
      message: `لا يوجد مخزون كافٍ لـ ${item.name}`,
      cart,
    };

  /* mutate items */
  if (found) {
    found.quantity += 1;
  } else {
    items.push({ ...item, quantity: 1 });
  }

  const totalItemsPrice = calcTotal(items);

  await prisma.cart.update({
    where: { sessionCartId },
    data: { items, totalItemsPrice },
  });

  const updated: Cart = {
    ...cart,
    items,
    totalItemsPrice,
  };

  return { success: true, message: `تم إضافة ${item.name}`, cart: updated };
}

/* ───── REMOVE ──────────────────────────────────── */
export async function removeFromCart(productId: string) {
  const sessionCartId = await sid();

  const cart = await getCart();
  const items = [...cart.items];

  const idx = items.findIndex((i) => i.productId === productId);
  if (idx === -1)
    return {
      success: false,
      message: "المنتج غير موجود في السلة",
      cart,
    };

  if (items[idx].quantity === 1) {
    items.splice(idx, 1);
  } else {
    items[idx].quantity -= 1;
  }

  const totalItemsPrice = calcTotal(items);

  await prisma.cart.update({
    where: { sessionCartId },
    data: { items, totalItemsPrice },
  });

  const updated: Cart = {
    ...cart,
    items,
    totalItemsPrice,
  };

  return { success: true, message: "تم التحديث", cart: updated };
}

/* ───── CLEAR ───────────────────────────────────── */
/* ───── CLEAR ───────────────────────────────────── */
export async function clearCart() {
  const sessionCartId = await sid();
  const userId = (await auth())?.user?.id ?? null;

  const cart = await prisma.cart.findFirst({
    where: { sessionCartId, userId },
  });

  if (!cart) {
    throw new Error("لا يوجد سله ");
  }

  const items: CartItem[] = [];
  const totalItemsPrice = 0;

  await prisma.cart.update({
    where: { sessionCartId },
    data: { items, totalItemsPrice },
  });

  const updated: Cart = {
    ...cart,
    items,
    totalItemsPrice,
  };

  return { success: true, message: "تم مسح السلة بنجاح", cart: updated };
}
