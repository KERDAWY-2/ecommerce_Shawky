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
import { ProductFormType } from "@/lib/validators";
import { Loader2 } from "lucide-react";
import { useTransition } from "react";

export default function CategorySelectors({
  form,
}: {
  form: UseFormReturn<ProductFormType>;
}) {
  const {
    categories,
    subcategories,
    brands,
    fetchSubcategories,
    fetchAttributes,
  } = useProductFormContext();

  const [isSubcategoriesLoading, startSubcategoriesTransition] =
    useTransition();
  const [isAttributesLoading, startAttributesTransition] = useTransition();

  const handleCategorySelect = (categoryId: string) => {
    startSubcategoriesTransition(async () => {
      await fetchSubcategories(categoryId);
    });
  };

  const handleSubcategorySelect = (value: string) => {
    const subcategoryId = value;

    form.setValue("subcategoryId", subcategoryId);

    startAttributesTransition(async () => {
      await fetchAttributes(subcategoryId);
    });
  };

  return (
    <>
      {/* Category - UI only for filtering subcategories */}
      <div>
        <FormLabel>الفئة</FormLabel>
        <Select onValueChange={handleCategorySelect}>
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
              onValueChange={handleSubcategorySelect}
              value={field.value}
              disabled={isSubcategoriesLoading}
            >
              <FormControl>
                <SelectTrigger>
                  {isSubcategoriesLoading ? (
                    <div className="flex items-center">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      جاري التحميل...
                    </div>
                  ) : (
                    <SelectValue placeholder="اختر الفئة الفرعية" />
                  )}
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

      {/* Loading indicator for attributes */}
      {isAttributesLoading && (
        <div className="flex items-center text-sm text-muted-foreground">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          جاري تحميل الخصائص...
        </div>
      )}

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
