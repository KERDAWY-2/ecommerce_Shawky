// components/navigation/MobileNavigation.tsx
"use client";

import { useState, useCallback } from "react";
import { MenuIcon, Package, Grid3X3, X } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Category } from "@/types";
import CategoriesMobileNavAccordion from "./CategoriesMobileNavAccordion";

import { useNavCategories } from "@/hooks/navigation-hooks";

export default function MobileNavigation({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  // Fetch categories only when the sheet is open
  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useNavCategories(isOpen);

  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <MenuIcon className="w-6 h-6 cursor-pointer ml-3" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-4 overflow-scroll"
      >
        <SheetHeader className="p-4 border-b bg-gray-50">
          <SheetTitle className="text-right text-xl font-bold text-gray-900">
            القائمة الرئيسية
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-1">
          <div className="py-6 space-y-8">
            {/* Categories Section */}
            <div>
              {isLoadingCategories ? (
                <div className="px-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
                    <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
                  </div>
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="h-5 bg-gray-200 rounded animate-pulse" />
                      </div>
                    ))}
                  </div>
                </div>
              ) : categoriesError ? (
                <div className="px-4 text-center text-red-500 text-sm">
                  فشل تحميل الفئات. حاول مرة أخرى.
                </div>
              ) : (
                <CategoriesMobileNavAccordion
                  categories={categories as Category[]}
                  setIsMenuOpen={setIsOpen}
                />
              )}
            </div>

            <Separator className="mx-4" />

            {/* Account Management Section */}
            <div onClick={handleLinkClick}>{children}</div>

            <Separator className="mx-4" />

            {/* Additional Navigation Links */}
            <div className="px-4 space-y-2">
              <h3 className="text-lg font-semibold text-right mb-4">
                روابط سريعة
              </h3>

              <Button
                asChild
                variant="ghost"
                className="w-full justify-start text-right h-12"
                onClick={handleLinkClick}
              >
                <Link href="/brands" className="flex items-center gap-3">
                  <Grid3X3 className="h-5 w-5" />
                  <span>العلامات التجارية</span>
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                className="w-full justify-start text-right h-12"
                onClick={handleLinkClick}
              >
                <Link href="/today-offers" className="flex items-center gap-3">
                  <Package className="h-5 w-5" />
                  <span>عروض اليوم</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <SheetClose asChild className="absolute left-3 top-3">
          <Button variant="outline" className="rounded-lg border-none">
            <X className="w-5 h-5" />
          </Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
