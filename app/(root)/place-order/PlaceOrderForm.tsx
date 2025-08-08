"use client";
import { Button } from "@/components/ui/button";
import { createOrder } from "@/lib/actions/order";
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
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const res = await createOrder();
    if (res.redirectTo) {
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
