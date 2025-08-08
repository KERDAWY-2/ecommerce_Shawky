// components/navigation/CategoryDropdownContent.tsx
"use client";

import { useState, useCallback } from "react";
import { ChevronRight } from "lucide-react";
import { Category } from "@/types";
import SubcategoryGridSkeleton from "../Skeletons/SubcategoryGridSkeleton";
import Link from "next/link";
import { useNavSubcategories } from "@/hooks/navigation-hooks";

export function CategoryDropdownContent({
  categories,
}: {
  categories: Category[];
}) {
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string | null>(
    null
  );

  // Fetch subcategories only for the currently hovered category
  const {
    data: subcategories = [],
    isLoading: loading,
    error: subcategoryError,
  } = useNavSubcategories(hoveredCategoryId || "", !!hoveredCategoryId);

  const handleCategoryHover = useCallback((id: string) => {
    setHoveredCategoryId(id);
  }, []);

  return (
    <div className="flex gap-4 py-4 px-6">
      {/* Categories column */}
      <div className="flex flex-col gap-6 min-w-[200px]">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onMouseEnter={() => handleCategoryHover(cat.id)}
            className="flex items-center justify-between gap-2 text-sm hover:font-semibold transition"
          >
            <span>{cat.name}</span>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="w-px bg-border" />

      {/* Subcategories column */}
      {hoveredCategoryId && (
        <div className="flex flex-col gap-5 text-sm ml-auto">
          {loading ? (
            <SubcategoryGridSkeleton />
          ) : subcategoryError ? (
            <div className="text-center text-red-500 text-sm">
              فشل تحميل الفئات الفرعية
            </div>
          ) : (
            subcategories.map((sub) => (
              <Link
                key={sub.id}
                href={`/subcategory/${sub.slug}`}
                className="hover:underline"
              >
                {sub.name}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
