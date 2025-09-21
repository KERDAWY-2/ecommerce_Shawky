import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

import Menu from "./Menu";
import Search from "./Search";
async function Header() {
  return (
    <header className="border-b ">
      <div className="py-4 flex-between px-2 flex-wrap">
        <div className="flex-start">
          <Link href="/" className="flex-start mr-4">
            <Image
              src="/images/Shawky_logo.png"
              alt={`${APP_NAME} logo`}
              height={192}
              width={192}
              priority
            />
          </Link>
        </div>
        <div>
          <Search />
        </div>
        <Menu />
      </div>
    </header>
  );
}

export default Header;
