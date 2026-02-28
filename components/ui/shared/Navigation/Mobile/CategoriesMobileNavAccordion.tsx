"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Grid3X3 } from "lucide-react";
import Link from "next/link";
import { Category } from "@/types";
import { useNavSubcategories } from "@/hooks/navigation-hooks";

function CategoryAccordionItem({
  category,
  isExpanded,
  onExpand,
  setIsMenuOpen,
}: {
  category: Category;
  isExpanded: boolean;
  onExpand: (categoryId: string) => void;
  setIsMenuOpen: (open: boolean) => void;
}) {
  const { data: subcategories = [], isLoading: loadingSubcategories } =
    useNavSubcategories(category.id, isExpanded);

  return (
    <AccordionItem
      value={category.id}
      className="border border-gray-200 rounded-lg mb-2 overflow-hidden"
    >
      <AccordionTrigger
        onClick={() => onExpand(category.id)}
        className="px-4 py-3 hover:bg-gray-50 transition-colors text-right flex-row-reverse justify-between hover:no-underline"
      >
        <div className="flex items-center gap-2">
          <span className="font-medium">{category.name}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-0 pb-0">
        <div className="bg-gray-50 border-t">
          {loadingSubcategories ? (
            <div className="p-4 space-y-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-8 bg-gray-200 rounded animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="py-2">
              {subcategories.length > 0 ? (
                subcategories.map((subcategory) => (
                  <Link
                    key={subcategory.id}
                    href={`/subcategory/${subcategory.slug}`}
                    className="block px-6 py-2 text-sm text-gray-700 hover:bg-white hover:text-primary transition-colors border-b border-gray-100 last:border-b-0"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {subcategory.name}
                  </Link>
                ))
              ) : (
                <div className="px-6 py-4 text-center text-gray-500 text-sm">
                  لا توجد فئات فرعية
                </div>
              )}
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export default function CategoriesMobileNavAccordion({
  categories,
  setIsMenuOpen,
}: {
  categories: Category[];
  setIsMenuOpen: (open: boolean) => void;
}) {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});

  const handleCategoryExpand = (categoryId: string) => {
    setExpandedCategories((prev) => ({ ...prev, [categoryId]: true }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-4">
        <Grid3X3 className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-right">الفئات الرئيسية</h3>
      </div>

      <Accordion type="single" collapsible className="w-full px-4">
        {categories.map((category) => (
          <CategoryAccordionItem
            key={category.id}
            category={category}
            isExpanded={expandedCategories[category.id] || false}
            onExpand={handleCategoryExpand}
            setIsMenuOpen={setIsMenuOpen}
          />
        ))}
      </Accordion>
    </div>
  );
}
