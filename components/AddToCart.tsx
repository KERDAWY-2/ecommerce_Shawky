"use client";

import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useTransition } from "react";
import { Cart, CartItem } from "@/types";
import { useAddToCart, useRemoveFromCart, useCart } from "@/hooks/cart-hooks";

interface Props {
  cart?: Cart | null;
  item: CartItem;
}

export default function AddToCart({ cart, item }: Props) {
  /* subscribe only if parent did not supply cart */
  const { data: liveCart } = useCart(cart === undefined);
  const currentCart = cart ?? liveCart ?? null;

  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const addMutation = useAddToCart();
  const removeMutation = useRemoveFromCart();

  /* current quantity from the shared optimistic cache */
  const qty =
    currentCart?.items.find((i) => i.productId === item.productId)?.quantity ??
    0;

  const handleAddToCart = () =>
    startTransition(async () => {
      const { success, message } = await addMutation.mutateAsync(item);

      toast({
        variant: success ? "default" : "destructive",
        description: message,
        action: success ? (
          <ToastAction
            className="bg-primary text-white hover:bg-gray-800"
            altText="Go To Cart"
            onClick={() => router.push("/cart")}
          >
            اذهب الي العربة
          </ToastAction>
        ) : undefined,
      });
    });

  const handleRemoveFromCart = () =>
    startTransition(async () => {
      const { success, message } = await removeMutation.mutateAsync(
        item.productId
      );

      toast({
        variant: success ? "default" : "destructive",
        description: message,
      });
    });

  return qty > 0 ? (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={handleRemoveFromCart}
        disabled={isPending}
      >
        <Minus className="w-4 h-4" />
      </Button>

      <span className="min-w-[2rem] text-center font-medium">{qty}</span>

      <Button
        variant="outline"
        size="sm"
        onClick={handleAddToCart}
        disabled={isPending}
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  ) : (
    <Button className="w-full" onClick={handleAddToCart} disabled={isPending}>
      <Plus className="w-4 h-4 mr-2" />
      اضف الي العربة
    </Button>
  );
}
