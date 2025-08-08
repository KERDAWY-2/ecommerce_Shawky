import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthButton from "./AuthButton";
import Link from "next/link";
import HotLine from "./HotLine";

export default function Sidebar() {
  return (
    <div className="flex flex-col h-full bg-gray-50 border-r border-gray-200 p-3 gap-4 justify-between">
      {/* Cart Button */}
      <Button asChild className="w-full justify-center p-6 h-auto">
        <Link href="/cart" className="flex flex-col items-center gap-2">
          <ShoppingCart className="h-12 w-12" />
        </Link>
      </Button>

      {/* Auth Button */}
      <AuthButton />

      {/* Hotline */}
      <HotLine />
    </div>
  );
}
