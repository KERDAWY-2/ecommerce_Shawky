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
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { ProductFormType } from "./CreateProductForm";
import { getCategoryEditBySubcategoryId } from "@/lib/actions/Data_Entry/CRUDSProduct";

export default function CategorySelectors({
  form,
  subcategoryIdEdit,
}: {
  form: UseFormReturn<ProductFormType>;
  subcategoryIdEdit?: string;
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

  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(undefined);

  // Guard to run the init effect only once per subcategoryIdEdit
  const didInitRef = useRef<string | null>(null);

  useEffect(() => {
    if (!subcategoryIdEdit) return;
    if (didInitRef.current === subcategoryIdEdit) return;
    didInitRef.current = subcategoryIdEdit;

    // Set default subcategory
    form.setValue("subcategoryId", subcategoryIdEdit, {
      shouldValidate: true,
      shouldDirty: false,
      shouldTouch: false,
    });

    // Fetch related data once (category, subcategories, attributes)
    (async () => {
      try {
        const category = await getCategoryEditBySubcategoryId(
          subcategoryIdEdit
        );
        setSelectedCategoryId(category.id);

        // Use transitions optionally; these calls update context state
        startSubcategoriesTransition(async () => {
          await fetchSubcategories(category.id);
        });
        startAttributesTransition(async () => {
          await fetchAttributes(subcategoryIdEdit);
        });
      } catch {
        // handle error (toast/log) if needed
      }
    })();
    // We intentionally do NOT include fetchSubcategories/fetchAttributes/form in deps
    // because their identities can change and re-trigger this effect.
  }, [subcategoryIdEdit, fetchAttributes, fetchSubcategories, form]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    startSubcategoriesTransition(async () => {
      await fetchSubcategories(categoryId);
    });
    form.setValue("subcategoryId", "");
  };

  const handleSubcategorySelect = (value: string) => {
    form.setValue("subcategoryId", value);
    startAttributesTransition(async () => {
      await fetchAttributes(value);
    });
  };

  return (
    <>
      {/* Category - UI only for filtering subcategories */}
      <div>
        <FormLabel>الفئة</FormLabel>
        <Select value={selectedCategoryId} onValueChange={handleCategorySelect}>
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
