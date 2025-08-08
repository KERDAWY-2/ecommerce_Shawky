"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Cart, CartItem } from "@/types";
import {
  getCart,
  addToCart as addToCartAPI,
  removeFromCart as removeFromCartAPI,
} from "@/lib/actions/cart";

/* ------------------------------------------------------------------ helpers */
const calcTotal = (items: CartItem[]) =>
  items.reduce((sum, { price, quantity }) => sum + Number(price) * quantity, 0);

/* ------------------------------------------------------------------- read  */
/** Global cart – subscribe with `useCart()` everywhere */
export function useCart(enabled = true) {
  return useQuery<Cart | null, Error>({
    queryKey: ["globalCart"],
    queryFn: getCart,
    enabled,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });
}

/* ------------------------------------------------------------ optimistic + add */
export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (item: CartItem) => addToCartAPI(item),

    /* optimistic cache write */
    onMutate: async (item: CartItem) => {
      await queryClient.cancelQueries({ queryKey: ["globalCart"] });
      const previous = queryClient.getQueryData<Cart>(["globalCart"]);

      queryClient.setQueryData<Cart>(["globalCart"], (old) => {
        if (!old) {
          const items = [{ ...item, quantity: 1 }];
          return {
            items,
            totalItemsPrice: calcTotal(items),
            sessionCartId: "temp", // placeholder until server sync
            userId: null,
            id: "temp",
            createdAt: new Date(),
            updatedAt: new Date(),
          };
        }

        const idx = old.items.findIndex((i) => i.productId === item.productId);
        const items =
          idx === -1
            ? [...old.items, { ...item, quantity: 1 }]
            : old.items.map((i, n) =>
                n === idx ? { ...i, quantity: i.quantity + 1 } : i
              );

        return {
          ...old,
          items,
          totalItemsPrice: calcTotal(items),
          updatedAt: new Date(),
        };
      });

      return { previous };
    },

    /* rollback on failure */
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(["globalCart"], ctx.previous);
    },

    /* ensure authoritative data afterwards */
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}

/* ---------------------------------------------------------- optimistic + remove */
export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => removeFromCartAPI(productId),

    onMutate: async (productId: string) => {
      await queryClient.cancelQueries({ queryKey: ["globalCart"] });
      const previous = queryClient.getQueryData<Cart>(["globalCart"]);

      queryClient.setQueryData<Cart>(["globalCart"], (old) => {
        if (!old) return old; // nothing cached yet

        const idx = old.items.findIndex((i) => i.productId === productId);
        if (idx === -1) return old;

        const items =
          old.items[idx].quantity === 1
            ? old.items.filter((i) => i.productId !== productId) // remove item
            : old.items.map((i, n) =>
                n === idx ? { ...i, quantity: i.quantity - 1 } : i
              );

        return {
          ...old,
          items,
          totalItemsPrice: calcTotal(items),
          updatedAt: new Date(),
        };
      });

      return { previous };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(["globalCart"], ctx.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}

/* ---------------------------------------------------------- batch operations */
export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      // Implement your clear cart API call
      // return await clearCartAPI();
      throw new Error("Clear cart API not implemented yet");
    },

    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["globalCart"] });
      const previous = queryClient.getQueryData<Cart>(["globalCart"]);

      queryClient.setQueryData<Cart>(["globalCart"], (old) => {
        if (!old) return old;

        return {
          ...old,
          items: [],
          totalItemsPrice: 0,
          updatedAt: new Date(),
        };
      });

      return { previous };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(["globalCart"], ctx.previous);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}
