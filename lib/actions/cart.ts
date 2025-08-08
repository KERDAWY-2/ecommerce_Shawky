"use server";

import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { CartItem } from "@/types";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

function calculateTotalItemsPrice(items: CartItem[]): number {
  return items.reduce(
    (sum, { price, quantity }) => sum + Number(price) * quantity,
    0
  );
}

export async function getCart() {
  const cookieStore = await cookies();
  const sessionCartId = cookieStore.get("sessionCartId")?.value;

  if (!sessionCartId) throw new Error("جلسة السلة غير موجودة");

  const session = await auth();
  const userId = session?.user?.id ?? null;
  const where: { sessionCartId: string; userId?: string | null } = {
    sessionCartId,
  };
  if (userId) {
    where.userId = userId;
  }

  const cart = await prisma.cart.findFirst({
    where,
  });

  return JSON.parse(JSON.stringify(cart));
}

type CartResponse = {
  success: boolean;
  message: string;
};

export async function addToCart(product: CartItem): Promise<CartResponse> {
  try {
    // Resolve sessionCartId & userId
    const cookieStore = await cookies();
    const sessionCartId = cookieStore.get("sessionCartId")?.value;

    if (!sessionCartId) throw new Error("جلسة السلة غير موجودة");

    const session = await auth();
    const userId = session?.user?.id ?? null;

    // Load or create cart
    let cart = await getCart();

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          sessionCartId,
          userId,
          items: [],
          totalItemsPrice: 0,
        },
      });
      cart = JSON.parse(JSON.stringify(cart));
    }

    // Find product in database to check stock
    const productInDB = await prisma.product.findFirst({
      where: { id: product.productId },
      select: { stock: true },
    });
    if (!productInDB) throw new Error("المنتج غير موجود");

    const items: CartItem[] = [...(cart.items as CartItem[])];
    const idx = items.findIndex((i) => i.productId === product.productId);

    if (idx !== -1) {
      // Product exists, increase quantity
      if (productInDB.stock < items[idx].quantity + 1) {
        return {
          success: false,
          message: `لا يوجد مخزون كافي لـ ${product.name}`,
        };
      }
      items[idx].quantity += 1;
    } else {
      // Add new product
      if (productInDB.stock < 1) {
        return {
          success: false,
          message: `${product.name} غير متوفر حالياً`,
        };
      }
      items.push({ ...product, quantity: 1 });
    }

    const totalItemsPrice = calculateTotalItemsPrice(items);

    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        items,
        totalItemsPrice,
        sessionCartId,
        userId,
      },
    });

    revalidatePath(`/product/${product.slug}`);

    return {
      success: true,
      message: `تم إضافة ${product.name} بنجاح`,
    };
  } catch (err) {
    console.log(err);
    return {
      success: false,
      message: "حدث خطأ غير متوقع",
    };
  }
}

export async function removeFromCart(productId: string): Promise<CartResponse> {
  try {
    // Resolve sessionCartId & userId
    const cookieStore = await cookies();
    const sessionCartId = cookieStore.get("sessionCartId")?.value;

    if (!sessionCartId) {
      return {
        success: false,
        message: "جلسة السلة غير موجودة",
      };
    }

    const session = await auth();
    const userId = session?.user?.id ?? null;

    // Load cart
    const cart = await getCart();

    if (!cart) {
      return {
        success: false,
        message: "السلة غير موجودة",
      };
    }

    const items: CartItem[] = [...(cart.items as CartItem[])];
    const idx = items.findIndex((i) => i.productId === productId);

    if (idx === -1) {
      return {
        success: false,
        message: "المنتج غير موجود في السلة",
      };
    }

    // Get the product name for the message
    const productName = items[idx].name;
    let message = "";

    if (items[idx].quantity > 1) {
      // Decrease quantity
      items[idx].quantity -= 1;
      message = `تم تقليل كمية ${productName} بنجاح`;
    } else {
      // Remove the item completely
      items.splice(idx, 1);
      message = `تم حذف ${productName} بنجاح`;
    }

    const totalItemsPrice = calculateTotalItemsPrice(items);

    // Update the cart in database
    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        items,
        totalItemsPrice,
        sessionCartId,
        userId,
      },
    });

    // Get product slug for revalidation (only if productId is valid)
    if (productId && productId.trim()) {
      const product = await prisma.product.findUnique({
        where: { id: productId },
        select: { slug: true },
      });

      if (product?.slug) {
        revalidatePath(`/product/${product.slug}`);
      }
    }

    return {
      success: true,
      message,
    };
  } catch {
    return {
      success: false,
      message: "حدث خطأ غير متوقع",
    };
  }
}
