/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import getSlug from "speakingurl";
import { useRouter } from "next/navigation";

import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import { brandSchema } from "@/lib/validators";
import { Brand } from "@/types";
import { createOrUpdateBrand } from "@/lib/actions/Data_Entry/CRUDSBrand";

export type formBrand = z.infer<typeof brandSchema>;

export default function BrandForm({ brandtToEdit }: { brandtToEdit?: Brand }) {
  const form = useForm<formBrand>({
    resolver: zodResolver(brandSchema),
    defaultValues: brandtToEdit || {
      name: "",
      slug: "",
    },
  });

  const router = useRouter();

  // Handle name change - auto generate slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  };

  const onSubmit = async (formData: formBrand) => {
    const result = brandtToEdit
      ? await createOrUpdateBrand({ ...formData, id: brandtToEdit.id }, true)
      : await createOrUpdateBrand(formData);

    if (result.success) {
      toast({
        description: result.message,
      });
      router.push("/admin/brands");
    } else {
      toast({
        variant: "destructive",
        description: result.message,
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>اسم العلامه التجاريه</FormLabel>
              <FormControl>
                <Input {...field} onChange={handleNameChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Hidden Slug Field */}
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => <Input type="hidden" {...field} />}
        />

        {/* Images Upload */}
        <FormField
          control={form.control}
          name="logo"
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>logo</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    onChange(file || undefined);
                  }}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="banner"
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>banner</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    onChange(file || undefined);
                  }}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting
              ? "جاري الإنشاء..."
              : "إنشاء غلامه تجاريه"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
