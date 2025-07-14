import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

import Menu from "./Menu";
import Search from "./Search";
import { auth } from "@/auth";

async function Header() {
  const session = await auth();
  return (
    <header className="w-full border-b">
      <div className="wrapper flex-between">
        <div className="flex-start">
          <Link href="/" className="flex-start mr-4">
            <Image
              src="/images/logo.svg"
              alt={`${APP_NAME} logo`}
              height={48}
              width={48}
              priority
            />
            <span className="hidden lg:block font-bold text-2xl mr-3">
              {APP_NAME}
            </span>
          </Link>
        </div>
        <div>
          <Search userId={session?.user.id} />
        </div>
        <Menu />
      </div>
    </header>
  );
}

export default Header;
