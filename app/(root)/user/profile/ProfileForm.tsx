"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { updateProfileSchema } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useSession } from "next-auth/react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { updateProfile } from "@/lib/actions/order";

type UpdateProfile = z.infer<typeof updateProfileSchema>;

function ProfileForm() {
  const { data: session, update } = useSession();

  const { toast } = useToast();

  const form = useForm<UpdateProfile>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: session?.user?.name ?? "",
      phoneNumber: session?.user?.phoneNumber ?? "",
    },
  });

  const onSubmit: SubmitHandler<UpdateProfile> = async (data) => {
    const res = await updateProfile(data);

    if (!res.success) {
      toast({ variant: "destructive", description: res.message });
      return;
    }

    await update({
      ...session,
      user: { ...session?.user, ...data },
    });

    toast({ description: res.message });
  };

  return (
    <Form {...form}>
      <form
        dir="rtl"
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 text-right"
      >
        {/* الاسم الكامل */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم الكامل</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* رقم الهاتف */}
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>رقم الهاتف</FormLabel>
              <FormControl>
                <Input type="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* زرّ الحفظ */}
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full"
        >
          {form.formState.isSubmitting ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            "تحديث الملف الشخصي"
          )}
        </Button>
      </form>
    </Form>
  );
}

export default ProfileForm;
