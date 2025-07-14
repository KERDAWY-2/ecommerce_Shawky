"use client";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { UseFormReturn } from "react-hook-form";
import { useProductFormContext } from "../ProductContext";
import { ProductFormType } from "@/lib/validatorss";

export default function CategorySelectors({
  form,
}: {
  form: UseFormReturn<ProductFormType>;
}) {
  const { categories, subcategories, brands, dispatch } =
    useProductFormContext();

  return (
    <>
      {/* Category - UI only for filtering subcategories */}
      <div>
        <FormLabel>الفئة</FormLabel>
        <Select
          onValueChange={(categoryId) => {
            dispatch({
              type: "SET_SELECTED_CATEGORY",
              payload: categoryId,
            });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="اختر الفئة" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* SubCategory */}
      <FormField
        control={form.control}
        name="subcategoryId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>الفئة الفرعية</FormLabel>
            <Select
              onValueChange={(value) => {
                dispatch({ type: "SET_SELECTED_SUBCATEGORY", payload: value });
                field.onChange(value);
              }}
              value={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الفئة الفرعية" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {subcategories.map((subcat) => (
                  <SelectItem key={subcat.id} value={subcat.id}>
                    {subcat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Brand */}
      <FormField
        control={form.control}
        name="brandId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>العلامة التجارية</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="اختر العلامة" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {brands.map((brand) => (
                  <SelectItem key={brand.id} value={brand.id}>
                    {brand.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
