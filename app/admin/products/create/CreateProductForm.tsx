"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

import CategorySelectors from "./CategorySelectors";
import AttributeRadios from "./AttributeRadios";
import getSlug from "speakingurl";
import { ProductFormType, productSchema } from "@/lib/validatorss";
import { FormattedNumberInput } from "@/components/FormattedNumberInput";
import { useRouter } from "next/navigation";
import { createProduct } from "@/lib/actions/CreateProduct";
import { toast } from "@/hooks/use-toast";

export default function CreateProductForm() {
  const form = useForm<ProductFormType>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "sssssssssss",
      slug: "",
      description: "xassaxsxaxasxasxsaxasxasxaxsaxasxsxasx",
      shortDesc: "ssxaxsaxsaxsxxs",
      sku: "sssss",
      price: 0,
      discount: 0,
      salePrice: 0,
      stock: 0,
      isActive: true,
      isFeatured: false,
      brandId: "",
      subcategoryId: "",
    },
  });

  const price = form.watch("price");
  const discount = form.watch("discount");
  const name = form.watch("name");

  const router = useRouter();

  // Compute salePrice when price or discount changes
  useEffect(() => {
    const newSalePrice = price - price * (discount / 100);
    form.setValue("salePrice", +newSalePrice.toFixed(2));
  }, [price, discount, form]);

  // Auto slug
  useEffect(() => {
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  }, [name, form]);

  const onSubmit = async (formData: ProductFormType) => {
    const result = await createProduct(formData);

    if (result.success) {
      toast({
        description: result.message,
      });
      router.push("/admin/products");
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
        {/* Name and SKU - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم المنتج</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sku"
            render={({ field }) => (
              <FormItem>
                <FormLabel>كود المنتج (SKU)</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Description - Full Row */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>وصف طويل</FormLabel>
              <FormControl>
                <Textarea rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Short Description - Full Row */}
        <FormField
          control={form.control}
          name="shortDesc"
          render={({ field }) => (
            <FormItem>
              <FormLabel>وصف مختصر</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Price and Discount - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormattedNumberInput name="price" label="السعر" />

          <FormattedNumberInput name="discount" label="الخصم (%)" />
        </div>
        {/* Sale Price and Stock - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormattedNumberInput
            name="salePrice"
            label="السعر بعد الخصم"
            placeholder=""
            disabled
          />

          <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الكمية المتوفرة</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Category / Subcategory / Brand Selects */}
        <CategorySelectors form={form} />

        {/* Attributes with radio buttons */}
        <AttributeRadios form={form} />
        <div className="flex justify-end">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "جاري الإنشاء..." : "إنشاء المنتج"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
