// components/ui/shared/Home_Components/BannerSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type BannerSectionProps = {
  id?: string;
  src: string;
  alt: string;
  href?: string;
  className?: string;
  width?: number;
  height?: number;
};
export default function BannerSection({
  src,
  alt,
  href,
  className,
  width = 1600,
  height = 220,
}: BannerSectionProps) {
  const Img = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={true}
      className={clsx("rounded-md object-cover w-full max-h-96", className)}
    />
  );

  return (
    <section aria-label={alt} className={clsx("my-6", className)}>
      {href ? (
        <Link href={href} aria-label={alt} prefetch>
          {Img}
        </Link>
      ) : (
        Img
      )}
    </section>
  );
}
