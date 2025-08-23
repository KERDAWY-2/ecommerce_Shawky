"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { createOrder } from "@/lib/actions/order";
import { useQueryClient } from "@tanstack/react-query";
import { Check, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { useFormStatus } from "react-dom";

function OrderButton() {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending} className="w-full">
      {pending ? (
        <Loader className="w-4 h-4 animate-spin" />
      ) : (
        <Check className="w-4 h-4" />
      )}{" "}
      تأكيد الطلب
    </Button>
  );
}

function PlaceOrderForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    const res = await createOrder();
    if (res.redirectTo) {
      await queryClient.invalidateQueries({ queryKey: ["globalCart"] });

      router.push(res.redirectTo);
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <OrderButton />
    </form>
  );
}

export default PlaceOrderForm;
