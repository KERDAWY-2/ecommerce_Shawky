// lib/cart/flush.ts – debounce & flush Redis cart to Postgres
import { prisma } from "@/db/prisma";
import { CartItem } from "@/types";

const timers = new Map<string, NodeJS.Timeout>();
const FLUSH_DELAY = 1_000;

export function scheduleFlush(
  userId: string | null,
  sid: string,
  items: CartItem[],
  total: number
) {
  const key = userId ?? sid;

  /* cancel previous */
  if (timers.get(key)) clearTimeout(timers.get(key)!);

  const t = setTimeout(async () => {
    await prisma.cart.upsert({
      where: { sessionCartId: sid },
      update: { items, totalItemsPrice: total },
      create: { sessionCartId: sid, userId, items, totalItemsPrice: total },
    });
    timers.delete(key);
  }, FLUSH_DELAY);

  timers.set(key, t);
}
