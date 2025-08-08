import Link from "next/link";
import MobileAuthButton from "./MobileAuthBtn";
import { Grid3X3, Home, Package, ShoppingCart } from "lucide-react";

const navItemStyle =
  "flex flex-col items-center justify-center gap-1 p-5 w-100 transition-colors hover:bg-primary hover:text-white text-center";

export default function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="grid grid-cols-5 h-28">
        {/* 1. Auth Button */}
        <div className="flex items-center justify-center">
          <div className={navItemStyle}>
            <MobileAuthButton />
          </div>
        </div>

        {/* 2. Brands Button */}
        <div className="flex items-center justify-center">
          <Link href="/brands" className={navItemStyle}>
            <Grid3X3 className="h-8 w-8" />
            <span className="text-sm font-medium leading-tight">
              <span className="block">العلامات</span>
              <span className="block">التجارية</span>
            </span>
          </Link>
        </div>

        {/* 3. Cart Button */}
        <div className="flex items-center justify-center">
          <Link href="/cart" className={navItemStyle}>
            <ShoppingCart className="h-8 w-8" />
            <span className="text-sm font-medium">العربة</span>
          </Link>
        </div>

        {/* 4. Today's Offers */}
        <div className="flex items-center justify-center">
          <Link href="/today-offers" className={navItemStyle}>
            <Package className="h-8 w-8" />
            <span className="text-sm font-medium leading-tight">
              <span className="block">عروض</span>
              <span className="block">اليوم</span>
            </span>
          </Link>
        </div>

        {/* 5. Home Button */}
        <div className="flex items-center justify-center">
          <Link href="/" className={navItemStyle}>
            <Home className="h-8 w-8" />
            <span className="text-sm font-medium">الرئيسية</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
