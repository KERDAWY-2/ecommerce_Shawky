/* lib/actions/cart.ts - SIMPLE VERSION */
"use server";

import { prisma } from "@/db/prisma";
import { auth } from "@/auth";
import { cookies } from "next/headers";
import { Cart, CartItem } from "@/types";

const sid = async () => (await cookies()).get("sessionCartId")!.value;
const calcTotal = (items: CartItem[]) =>
  items.reduce((sum, { price, quantity }) => sum + Number(price) * quantity, 0);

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

  return JSON.parse(JSON.stringify(cart));
}

export async function addToCart(item: CartItem) {
  const sessionCartId = await sid();

  const cart = await getCart();
  const items = [...cart.items];

  const found = items.find((i) => i.productId === item.productId);

  if (found) {
    found.quantity += 1;
  } else {
    items.push({ ...item, quantity: 1 });
  }

  const total = calcTotal(items);

  await prisma.cart.update({
    where: { sessionCartId },
    data: { items, totalItemsPrice: total },
  });

  return {
    success: true,
    message: "Added",
    cart: { ...cart, items, totalItemsPrice: total },
  };
}

export async function removeFromCart(productId: string) {
  const sessionCartId = await sid();

  const cart = await getCart();
  const items = [...cart.items];
  const idx = items.findIndex((i) => i.productId === productId);

  if (idx === -1) return { success: false, message: "Not found", cart };

  items[idx].quantity === 1 ? items.splice(idx, 1) : (items[idx].quantity -= 1);
  const total = calcTotal(items);

  await prisma.cart.update({
    where: { sessionCartId },
    data: { items, totalItemsPrice: total },
  });

  return {
    success: true,
    message: "Updated",
    cart: { ...cart, items, totalItemsPrice: total },
  };
}
