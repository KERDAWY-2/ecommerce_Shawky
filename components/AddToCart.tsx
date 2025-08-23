"use client";

import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CartItem } from "@/types";
import { useAddToCart, useRemoveFromCart, useCart } from "@/hooks/cart-hooks";

interface Props {
  item: CartItem;
  open?: boolean;
}

export default function AddToCart({ item, open }: Props) {
  /* subscribe only if parent did not supply cart */
  const { data: cart } = useCart(open);
  const addMutation = useAddToCart();
  const removeMutation = useRemoveFromCart();

  const isLoading = addMutation.isPending || removeMutation.isPending;

  const { toast } = useToast();

  const qty =
    cart?.items.find((i) => i.productId === item.productId)?.quantity ?? 0;

  /* --------------- handlers --------------- */
  const handleAddToCart = (item: CartItem) => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    addMutation.mutate(item);
  };

  const handleRemoveFromCart = (item: CartItem) => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    removeMutation.mutate(item.productId);
  };

  return qty > 0 ? (
    <div className="flex items-center gap-2">
           {" "}
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleRemoveFromCart(item)}
        disabled={isLoading}
      >
                <Minus className="w-4 h-4" />     {" "}
      </Button>
            <span className="min-w-[2rem] text-center font-medium">{qty}</span> 
         {" "}
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleAddToCart(item)}
        disabled={isLoading}
      >
                <Plus className="w-4 h-4" />     {" "}
      </Button>
         {" "}
    </div>
  ) : (
    <Button
      className="w-full"
      onClick={() => handleAddToCart(item)}
      disabled={isLoading}
    >
            <Plus className="w-4 h-4 mr-2" />      اضف الي العربة    {" "}
    </Button>
  );
}
