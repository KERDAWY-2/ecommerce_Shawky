"use client";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";

import Link from "next/link";

import { Package, User } from "lucide-react";

export default function AccountNavItem() {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-md">
        ادارة حسابك
      </NavigationMenuTrigger>
      <NavigationMenuContent className="rtl text-right min-w-[200px]">
        <ul className="flex flex-col gap-1 p-2">
          <li>
            <Link
              href="/orders"
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>رؤية طلباتك السابقة</span>
            </Link>
          </li>
          <li>
            <Link
              href="/profile"
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <User className="w-4 h-4" />
              <span>تغيير بياناتك الشخصية</span>
            </Link>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
