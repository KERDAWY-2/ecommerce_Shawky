"use client";

import { useState, useCallback } from "react";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import { CategoryDropdownContent } from "./CategoryDropDownContent";
import CategorySkeleton from "../Skeletons/CategorySkeleton";
import { useNavCategories } from "@/hooks/navigation-hooks";
import { Category } from "@/types";

export function CategoryNavItem() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Fetch categories onlzzy when the menu is opened (on hover)
  const {
    data: categories = [],
    isLoading: loading,
    error: categoriesError,
  } = useNavCategories(isMenuOpen);

  const handleOpen = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  return (
    <NavigationMenuItem onMouseEnter={handleOpen}>
      <NavigationMenuTrigger className="text-md">الفئات</NavigationMenuTrigger>
      <NavigationMenuContent className="rtl text-right min-w-[600px]">
        {loading ? (
          <CategorySkeleton />
        ) : categoriesError ? (
          <div className="p-4 text-center text-red-500 text-sm">
            فشل تحميل الفئات
          </div>
        ) : (
          <CategoryDropdownContent categories={categories as Category[]} />
        )}
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
