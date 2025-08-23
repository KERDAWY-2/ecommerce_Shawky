"use client";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";

import Link from "next/link";

import { Cog, Database, Package, User } from "lucide-react";
import { Session } from "next-auth";

export default function AccountNavItem({ session }: { session: Session }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-md">
        ادارة حسابك
      </NavigationMenuTrigger>
      <NavigationMenuContent className="rtl text-right min-w-[200px]">
        <ul className="flex flex-col gap-1 p-2">
          <li>
            <Link
              href="/user/orders"
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>رؤية طلباتك السابقة</span>
            </Link>
          </li>
          <li>
            <Link
              href="/user/profile"
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <User className="w-4 h-4" />
              <span>تغيير بياناتك الشخصية</span>
            </Link>
          </li>
          {(session.user.role === "ADMIN" ||
            session.user.role === "DATA_ENTRY") && (
            <li>
              <Link
                href="/entry/categories"
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
              >
                <Database className="w-4 h-4" />
                <span>ادخال البيانات</span>
              </Link>
            </li>
          )}
          {session.user.role === "ADMIN" && (
            <li>
              <Link
                href="/admin/orders"
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md transition-colors"
              >
                <Cog className="w-4 h-4" />
                <span> اداره النظام</span>
              </Link>
            </li>
          )}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
