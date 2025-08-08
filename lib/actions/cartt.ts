// // lib/actions/cart.ts
// "use server";

// import { prisma } from "@/db/prisma";
// import { auth } from "@/auth";
// import { cookies } from "next/headers";
// import { CartItem } from "@/types";
// import { getCartRedis, setCartRedis } from "@/lib/cart/cache";
// import { scheduleFlush } from "@/lib/cart/flush";

// const sid = async () => (await cookies()).get("sessionCartId")!.value;

// /* ---------------------------------------------------------------- GET */
// export async function getCart() {
//   const sessionCartId = await sid();
//   const userId = (await auth())?.user?.id ?? null;

//   /* 1 — Redis first */
//   const cached = await getCartRedis(userId, sessionCartId);
//   if (cached) return cached;

//   /* 2 — SQL lookup */
//   let cart = await prisma.cart.findFirst({
//     where: { sessionCartId },
//   });

//   /* 3 — create brand-new row if none exists */
//   if (!cart) {
//     cart = await prisma.cart.create({
//       data: {
//         sessionCartId,
//         userId,
//         items: [],
//         totalItemsPrice: 0,
//       },
//     });
//   }

//   /* 4 — warm Redis and return */
//   await setCartRedis(userId, sessionCartId, cart.items as CartItem[]);
//   return cart;
// }

// /* ---------------------------------------------------------------- ADD */
// export async function addToCart(item: CartItem) {
//   const sessionCartId = sid();
//   const userId = (await auth())?.user?.id ?? null;

//   /* ensure cart exists (creates row + warms Redis if needed) */
//   const current =
//     (await getCartRedis(userId, sessionCartId)) ?? (await getCart()).items; // ← fetches & initialises if absent // current is guaranteed to exist now

//   /* stock-check (unchanged) */
//   const productInDB = await prisma.product.findUnique({
//     where: { id: item.productId },
//     select: { stock: true },
//   });
//   if (!productInDB)
//     return { success: false, message: "المنتج غير موجود", cart: current };

//   const existing = current.find((i) => i.productId === item.productId);
//   const desiredQ = existing ? existing.quantity + 1 : 1;
//   if (desiredQ > productInDB.stock)
//     return {
//       success: false,
//       message: `لا يوجد مخزون كافٍ لـ ${item.name}`,
//       cart: { items: current },
//     };

//   /* mutate Redis copy */
//   if (existing) existing.quantity++;
//   else current.push({ ...item, quantity: 1 });

//   const updated = await setCartRedis(userId, sessionCartId, current);
//   scheduleFlush(userId, sessionCartId, updated.items, updated.totalItemsPrice);

//   return { success: true, message: `تم إضافة ${item.name}`, cart: updated };
// }

// /* ---------------------------------------------------------------- REMOVE */
// export async function removeFromCart(productId: string) {
//   const sessionCartId = sid();
//   const userId = (await auth())?.user?.id ?? null;

//   /* guarantee cart row + Redis key exist */
//   const current =
//     (await getCartRedis(userId, sessionCartId)) ?? (await getCart()).items;

//   const idx = current.findIndex((i) => i.productId === productId);
//   if (idx === -1)
//     return {
//       success: false,
//       message: "المنتج غير موجود في السلة",
//       cart: { items: current },
//     };

//   current[idx].quantity === 1
//     ? current.splice(idx, 1)
//     : current[idx].quantity--;

//   const updated = await setCartRedis(userId, sessionCartId, current);
//   scheduleFlush(userId, sessionCartId, updated.items, updated.totalItemsPrice);

//   return { success: true, message: "تم التحديث", cart: updated };
// }
