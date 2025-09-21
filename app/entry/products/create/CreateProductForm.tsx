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
  FormDescription,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import CategorySelectors from "./CategorySelectors";
import AttributeRadios from "./AttributeRadios";
import getSlug from "speakingurl";
import { productSchema } from "@/lib/validators";
import { useRouter } from "next/navigation";
import { createOrUpdateProduct } from "@/lib/actions/Data_Entry/CRUDSProduct";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import { Checkbox } from "@/components/ui/checkbox";

export type ProductFormType = z.infer<typeof productSchema>;

// Helper function to calculate sale price
const calculateSalePrice = (price: number, discount: number) => {
  const newSalePrice = price - price * (discount / 100);
  return +newSalePrice.toFixed(2);
};

export default function CreateProductForm({
  productToEdit,
}: {
  productToEdit?: ProductFormType;
}) {
  const form = useForm<ProductFormType>({
    resolver: zodResolver(productSchema),
    defaultValues: productToEdit || {
      id: undefined,
      name: "",
      slug: "",
      description: "",
      shortDesc: "",
      sku: "",
      price: 0,
      discount: 0,
      salePrice: 0,
      stock: 0,
      isTodayOffer: false,
      brandId: "",
      subcategoryId: "",
    },
  });

  const router = useRouter();
  console.log(productToEdit);

  // Handle name change - auto generate slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  };

  // Handle price change - recalculate sale price
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const price = parseFloat(e.target.value) || 0;
    const discount = form.getValues("discount");

    form.setValue("price", price);
    form.setValue("salePrice", calculateSalePrice(price, discount!));
  };

  // Handle discount change - recalculate sale price
  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const discount = parseFloat(e.target.value) || 0;
    const price = form.getValues("price");

    form.setValue("discount", discount);
    form.setValue("salePrice", calculateSalePrice(price, discount));
  };

  const onSubmit = async (formData: ProductFormType) => {
    const result = productToEdit
      ? await createOrUpdateProduct(formData, true)
      : await createOrUpdateProduct(formData);

    if (result.success) {
      toast({
        description: result.message,
      });
      router.push("/entry/products");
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
                  <Input {...field} onChange={handleNameChange} />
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

        {/* Hidden Slug Field */}
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => <Input type="hidden" {...field} />}
        />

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
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>السعر</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    onChange={handlePriceChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="discount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الخصم (%)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    onChange={handleDiscountChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Sale Price and Stock - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="salePrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>السعر بعد الخصم</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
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

        {/* Images Upload */}
        <FormField
          control={form.control}
          name="images"
          render={({ field }) => (
            <FormItem>
              <FormLabel>صور المنتج</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    field.onChange(Array.from(e.target.files ?? []))
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isTodayOffer"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-2 space-y-0">
              <FormControl>
                <Checkbox
                  checked={!!field.value} // ensure boolean
                  onCheckedChange={(checked) => field.onChange(checked)} // RHF boolean update
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>عرض اليوم</FormLabel>
                <FormDescription>
                  حدد هذا الخيار لعرض المنتج ضمن عروض اليوم
                </FormDescription>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Category / Subcategory / Brand Selects */}
        <CategorySelectors
          form={form}
          subcategoryIdEdit={productToEdit?.subcategoryId}
        />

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
