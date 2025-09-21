"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useProductFormContext } from "./ProductContext";
import { useState, useTransition } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function SearchSelectors() {
  const { categories, subcategories, fetchSubcategories, clearProducts } =
    useProductFormContext();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isSubcategoriesLoading, startSubcategoriesTransition] =
    useTransition();

  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(undefined);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<
    string | undefined
  >(undefined);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubcategoryId(undefined);
    clearProducts();

    startSubcategoriesTransition(async () => {
      await fetchSubcategories(categoryId);
    });

    const params = new URLSearchParams(searchParams.toString());

    params.delete("subcategoryId"); // إعادة ضبط الفئة الفرعية
    params.set("page", "1"); // إعادة الصفحة للبداية

    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSubcategorySelect = (subcategoryId: string) => {
    setSelectedSubcategoryId(subcategoryId);
    clearProducts();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubcategoryId) {
      alert("من فضلك اختر فئة فرعية أولاً");
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("subcategoryId", selectedSubcategoryId);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleReset = () => {
    setSelectedCategoryId(undefined);
    setSelectedSubcategoryId(undefined);
    clearProducts();

    const params = new URLSearchParams(searchParams.toString());
    params.delete("subcategoryId");
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* الفئة الرئيسية */}
      <div>
        <h2>الفئة الرئيسية</h2>
        <Select value={selectedCategoryId} onValueChange={handleCategorySelect}>
          <SelectTrigger>
            <SelectValue placeholder="اختر فئة رئيسية" />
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

      {/* الفئة الفرعية */}
      <div>
        <h2>الفئة الفرعية</h2>
        <Select
          value={selectedSubcategoryId}
          onValueChange={handleSubcategorySelect}
          disabled={isSubcategoriesLoading || subcategories.length === 0}
        >
          <SelectTrigger>
            <SelectValue
              placeholder={
                isSubcategoriesLoading
                  ? "جار التحميل..."
                  : subcategories.length === 0
                  ? "اختر فئة رئيسية أولاً"
                  : "اختر فئة فرعية"
              }
            />
          </SelectTrigger>
          <SelectContent>
            {subcategories.map((subcat) => (
              <SelectItem key={subcat.id} value={subcat.id}>
                {subcat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* الأزرار */}
      <div className="flex gap-2">
        <Button type="submit" disabled={!selectedSubcategoryId} size="lg">
          عرض المنتجات
        </Button>
        <Button type="button" variant="outline" onClick={handleReset} size="lg">
          إعادة ضبط الفلاتر
        </Button>
      </div>
    </form>
  );
}
