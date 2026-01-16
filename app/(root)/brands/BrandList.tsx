"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetBrands } from "@/hooks/brands-hooks";

export function BrandList() {
  const { data: brands, isLoading, error } = useGetBrands();

  // 🦴 Loading state
  if (isLoading) {
    return (
      <section className="w-full py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-3 w-full">
          {Array.from({ length: 8 }).map((_, index) => (
            <Card
              key={index}
              className="border border-gray-200 shadow-sm rounded-md"
            >
              <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                <Skeleton className="w-20 h-20 rounded-full" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  // ⚠️ Error state
  if (error) {
    return (
      <div className="text-center text-muted-foreground py-10">
        خطأ في تحميل العلامات التجارية: {error.message}
      </div>
    );
  }

  // ✅ Main Render
  return (
    <section className="w-full py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-3 w-full">
        {brands && brands.length > 0 ? (
          brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/brand/${brand.slug}`}
              className="block group"
            >
              <Card className="border border-gray-100 bg-white hover:border-gray-200 hover:shadow-md rounded-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-3">
                  {/* Brand Image */}
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    {brand.logo ? (
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 12vw"
                        className="object-contain rounded-md p-1"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-md">
                        <span className="text-2xl font-bold text-gray-400">
                          {brand.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Brand Name */}
                  <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {brand.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center text-muted-foreground py-10">
            لا توجد علامات تجارية متاحة
          </div>
        )}
      </div>
    </section>
  );
}
