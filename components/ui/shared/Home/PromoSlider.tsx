// components/ui/shared/Home_Components/InlinePromoTriptych.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type Item = {
  href: string;
  src: string;
  alt?: string;
};

type InlinePromoTriptychProps = {
  items: Item[];
  className?: string;
};

export default function PromoImages({
  items,
  className = "",
}: InlinePromoTriptychProps) {
  return (
    <div className={clsx("my-3 py-2", className)}>
      <div className="px-0 mx-auto w-[calc(100%-5rem)]">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {items.map((item, idx) => (
            <div key={idx} className="rounded">
              <Link href={item.href} className="block" prefetch>
                <Image
                  src={item.src}
                  alt={item.alt || ""}
                  width={565}
                  height={400}
                  loading="lazy"
                  draggable={false}
                  className="logo img-fluid rounded w-full h-auto object-cover"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
