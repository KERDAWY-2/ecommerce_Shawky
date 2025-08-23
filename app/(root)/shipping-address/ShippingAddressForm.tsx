"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { updateUserAddress } from "@/lib/actions/order";
import { shippingAddressSchema } from "@/lib/validators";
import { ShippingAddress } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";

function ShippingAddressForm({
  address,
  name,
}: {
  address: ShippingAddress;
  name: string;
}) {
  const form = useForm<ShippingAddress>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: address || {},
  });

  const { toast } = useToast();
  const router = useRouter();

  const onSubmit: SubmitHandler<ShippingAddress> = async (data) => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    const res = await updateUserAddress(data);
    if (!res.success) {
      toast({
        variant: "destructive",
        description: res.message,
      });
      return;
    }
    router.push("/place-order");
  };

  return (
    <div className="space-y-4 border p-10">
      <h1 className="h2-bold mt-4">عنوان التوصيل</h1>
      <p className="text-sm text-muted-foreground">
        أدخل عنوان التوصيل لتأكيد طلبك
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            defaultValue={name}
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>الاسم الكامل</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: أحمد محمد" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="streetAddress"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>عنوان الشارع</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: ١٢ شارع النصر" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>المدينة</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: القاهرة" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>الحي / المنطقة</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: عين شمس" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? (
                <Loader className="w-4 h-4 animate-spin" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
              <span className="ml-2">استمرار</span>
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default ShippingAddressForm;
