"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation"; // Add this import
import { useToast } from "@/hooks/use-toast"; // Add ToastAction import
import { Cart, CartItem } from "@/types";
import {
  getCart,
  addToCart as addToCartAPI,
  removeFromCart as removeFromCartAPI,
  clearCart as clearCartAPI,
} from "@/lib/actions/cart";
import { ToastAction } from "@/components/ui/toast";

/* ------------------------------------------------------------------ helpers */
const calcTotal = (items: CartItem[]) =>
  items.reduce((sum, { price, quantity }) => sum + Number(price) * quantity, 0);

/* ------------------------------------------------------------------- read  */
export function useCart(enabled = true) {
  return useQuery<Cart | null, Error>({
    queryKey: ["globalCart"],
    queryFn: getCart,
    enabled,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });
}

/* ------------------------------------------------------------ add to cart */
export function useAddToCart() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const router = useRouter(); // Add this hook

  return useMutation({
    mutationFn: (item: CartItem) => addToCartAPI(item),
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),

    // Optimistic update
    onMutate: async (item: CartItem) => {
      await queryClient.cancelQueries({ queryKey: ["globalCart"] });
      const previous = queryClient.getQueryData<Cart>(["globalCart"]);

      queryClient.setQueryData<Cart>(["globalCart"], (old) => {
        if (!old) {
          const items = [{ ...item, quantity: 1 }];
          return {
            items,
            totalItemsPrice: calcTotal(items),
            sessionCartId: "temp",
            userId: null,
            id: "temp",
            createdAt: new Date(),
            updatedAt: new Date(),
          };
        }

        const existingItemIndex = old.items.findIndex(
          (i) => i.productId === item.productId
        );
        const items =
          existingItemIndex === -1
            ? [...old.items, { ...item, quantity: 1 }]
            : old.items.map((i, index) =>
                index === existingItemIndex
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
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

    onError: (error, _vars, context) => {
      // Rollback optimistic update
      if (context?.previous) {
        queryClient.setQueryData(["globalCart"], context.previous);
      }

      toast({
        variant: "destructive",
        description: "فشل في إضافة العنصر. يرجى المحاولة مرة أخرى.",
      });
    },

    onSuccess: () => {
      toast({
        description: "تم إضافة العنصر بنجاح",
        action: (
          <ToastAction
            className="bg-primary text-white hover:bg-gray-800"
            altText="Go To Cart"
            onClick={() => router.push("/cart")}
          >
            اذهب الي العربة
          </ToastAction>
        ),
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}

/* ---------------------------------------------------------- remove from cart */
export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const router = useRouter(); // Add this hook

  return useMutation({
    mutationFn: (productId: string) => removeFromCartAPI(productId),
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),

    onMutate: async (productId: string) => {
      await queryClient.cancelQueries({ queryKey: ["globalCart"] });
      const previous = queryClient.getQueryData<Cart>(["globalCart"]);

      queryClient.setQueryData<Cart>(["globalCart"], (old) => {
        if (!old) return old;

        const existingItemIndex = old.items.findIndex(
          (i) => i.productId === productId
        );
        if (existingItemIndex === -1) return old;

        const currentItem = old.items[existingItemIndex];

        const items =
          currentItem.quantity === 1
            ? old.items.filter((i) => i.productId !== productId)
            : old.items.map((i, index) =>
                index === existingItemIndex
                  ? { ...i, quantity: i.quantity - 1 }
                  : i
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

    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["globalCart"], context.previous);
      }

      toast({
        variant: "destructive",
        description: "فشل في إزالة العنصر. يرجى المحاولة مرة أخرى.",
      });
    },

    onSuccess: () => {
      toast({
        description: "تم إزالة العنصر بنجاح",
        action: (
          <ToastAction
            className="bg-primary text-white hover:bg-gray-800"
            altText="Go To Cart"
            onClick={() => router.push("/cart")}
          >
            اذهب الي العربة
          </ToastAction>
        ),
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}

/* ---------------------------------------------------------- clear cart */
export function useClearCart() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: () => clearCartAPI(),
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),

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

    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["globalCart"], context.previous);
      }

      toast({
        variant: "destructive",
        description: "فشل في إفراغ السلة. يرجى المحاولة مرة أخرى.",
      });
    },

    onSuccess: () => {
      toast({
        description: "تم إفراغ السلة بنجاح",
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["globalCart"] });
    },
  });
}
