// // lib/cart/cache.ts – helpers to read / write cart to Redis
// import { redis } from "@/lib/redis";
// import { CartItem } from "@/types";

// export const cartKey = (args: {
//   userId: string | null;
//   sessionCartId: string;
// }) => `cart:${args.userId ?? args.sessionCartId}`;

// const TTL = 86_400; // 24 h

// /* read */
// export async function getCartRedis(userId: string | null, sid: string) {
//   const raw = await redis.get(cartKey({ userId, sessionCartId: sid }));

//   return raw
//     ? (JSON.parse(raw) as { items: CartItem[]; totalItemsPrice: number })
//     : null;
// }

// /* write (+TTL refresh) */
// export async function setCartRedis(
//   userId: string | null,
//   sid: string,
//   items: CartItem[]
// ) {
//   const total = items.reduce(
//     (s, { price, quantity }) => s + Number(price) * quantity,
//     0
//   );
//   const cart = { items, totalItemsPrice: total };
//   await redis.set(
//     cartKey({ userId, sessionCartId: sid }),
//     JSON.stringify(cart),
//     {
//       EX: TTL,
//     }
//   );
//   return cart;
// }
