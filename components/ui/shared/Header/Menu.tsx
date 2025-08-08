import { Button } from "@/components/ui/button";

import Link from "next/link";
import AccountMangment from "./UserButton";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../../navigation-menu";
import { CategoryNavItem } from "../Navigation/CategoryNavItem";
import MobileNavigation from "../Navigation/Mobile/MobileNavigation";
import AccountManagementNavAccordion from "../Navigation/Mobile/AccountManagementNavAccordion";
import { auth } from "@/auth";

const Menu = async () => {
  const session = await auth();
  return (
    <>
      <NavigationMenu className="hidden lg:flex w-full max-w-xs gap-1 items-center justify-start">
        <NavigationMenuList>
          {/* Cart */}
          {/* <Button asChild variant="ghost" className="text-md">
            <Link href="/cart" className="flex items-center gap-1">
              <ShoppingCart className="h-4 w-4" />
              <span>العربة</span>
            </Link>
          </Button> */}
          {/* User */}
          <AccountMangment />
          {/* NavigationMenu (Categories) */}
          <CategoryNavItem />
          {/* Brands */}
          <NavigationMenuItem>
            <Button asChild variant="ghost" className="text-md">
              <Link href="/brands" className="flex items-center gap-1">
                <span>العلامات التجارية</span>
              </Link>
            </Button>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Button asChild variant="ghost" className="text-md">
              <Link href="/today-offers" className="flex items-center gap-1">
                <span>عروض اليوم</span>
              </Link>
            </Button>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <nav className="lg:hidden">
        <MobileNavigation>
          <AccountManagementNavAccordion session={session} />
        </MobileNavigation>
      </nav>
    </>
  );
};

export default Menu;
