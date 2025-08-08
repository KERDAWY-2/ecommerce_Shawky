"use client";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetBrands } from "@/hooks/brands-hooks";

export function BrandList() {
  const { data: brands, isLoading, error } = useGetBrands();

  if (isLoading) {
    return (
      <section className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <Card key={index} className="h-full border border-gray-200">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                {/* Brand Logo Skeleton */}
                <Skeleton className="w-20 h-20 rounded-full" />

                {/* Brand Name Skeleton */}
                <div className="space-y-2 w-full">
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                  <Skeleton className="h-4 w-1/2 mx-auto" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div className="text-center text-muted-foreground pt-10">
        خطأ في تحميل العلامات التجارية: {error.message}
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {brands && brands.length > 0 ? (
          brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/brand/${brand.slug}`}
              className="block group"
            >
              <Card className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  {/* Brand Logo */}
                  <div className="relative w-28 h-28 bg-gray-50 rounded-full overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                    {brand.logo ? (
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        fill
                        className="object-contain p-2"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <span className="text-2xl font-bold text-gray-400">
                          {brand.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Brand Name */}
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 group-hover:text-primary transition-colors duration-300">
                    {brand.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center text-muted-foreground pt-10">
            لا توجد علامات تجارية متاحة
          </div>
        )}
      </div>
    </section>
  );
}
