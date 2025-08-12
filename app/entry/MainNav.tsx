"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Menu, Layers, LayoutList, Tag, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  {
    title: "الأقسام",
    href: "/entry/categories",
    icon: Layers,
    description: "إدارة الأقسام الرئيسية",
  },
  {
    title: "الفئات الفرعية",
    href: "/entry/subcategories",
    icon: LayoutList,
    description: "إضافة الفئات وربط الخصائص",
  },
  {
    title: "العلامات التجارية",
    href: "/entry/brands",
    icon: Tag,
    description: "إدارة شعارات ومعلومات الماركات",
  },
  {
    title: "المنتجات",
    href: "/entry/products",
    icon: Package,
    description: "إضافة وتعديل المنتجات",
  },
];

const MainNav = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={cn(
          "hidden md:flex items-center space-x-4 lg:space-x-6 rtl:space-x-reverse ",
          className
        )}
        {...props}
        dir="rtl"
      >
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname?.includes(item.href) ? "" : "text-muted-foreground"
            )}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-secondary/80 ml-4"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">فتح القائمة</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] sm:w-[350px] p-0"
            dir="rtl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <SheetHeader className="px-6 py-6 pb-4 border-b bg-muted/30">
                <SheetTitle className="text-right text-lg font-semibold">
                  إدارة البيانات
                </SheetTitle>
                <SheetDescription className="text-right text-sm text-muted-foreground">
                  أقسام لوحة تحكم المحتوى
                </SheetDescription>
              </SheetHeader>

              {/* Navigation Links */}
              <div className="flex-1 px-4 py-6">
                <nav className="space-y-2">
                  {links.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = pathname?.includes(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-start gap-3 rounded-lg px-3 py-3 transition-all duration-200",
                          "hover:bg-secondary/80 hover:shadow-sm group",
                          "border border-transparent hover:border-border/50",
                          isActive &&
                            "bg-primary text-primary-foreground shadow-md border-primary/20 hover:bg-primary/90"
                        )}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <Icon
                          className={cn(
                            "h-5 w-5 mt-0.5 transition-colors",
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground group-hover:text-foreground"
                          )}
                        />
                        <div className="flex flex-col gap-1 text-right">
                          <span
                            className={cn(
                              "text-sm font-medium",
                              isActive
                                ? "text-primary-foreground"
                                : "text-foreground"
                            )}
                          >
                            {item.title}
                          </span>
                          <span
                            className={cn(
                              "text-xs leading-tight",
                              isActive
                                ? "text-primary-foreground/80"
                                : "text-muted-foreground group-hover:text-muted-foreground"
                            )}
                          >
                            {item.description}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Footer */}
              <div className="px-4 py-4 border-t bg-muted/20">
                <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>النظام يعمل حالياً</span>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default MainNav;
