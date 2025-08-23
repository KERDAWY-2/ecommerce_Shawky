"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetBrandMetadata } from "@/hooks/brands-hooks";
import Image from "next/image";

export default function BrandMetaData() {
  const { data: brandData, isLoading } = useGetBrandMetadata();

  if (isLoading) {
    return (
      <div className="w-full">
        {/* Banner Skeleton */}
        <div className="relative w-full h-64 md:h-80 lg:h-96">
          <Skeleton className="w-full h-full" />

          {/* Logo Skeleton positioned at bottom right */}
          <div className="absolute -bottom-6 right-6">
            <Skeleton className="w-32 h-20 md:w-40 md:h-24 lg:w-48 lg:h-28" />
          </div>
        </div>

        {/* Header Text Skeleton */}
        <div className="mt-12 mb-8">
          <Skeleton className="h-8 w-64 mx-auto" />
        </div>
      </div>
    );
  }

  if (!brandData) {
    return (
      <div className="w-full text-center py-12">
        <p className="text-gray-500">Brand not found</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Banner with Logo */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-visible shadow-lg">
        {/* Banner Image */}
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={brandData.banner}
            alt={`${brandData.name} banner`}
            fill
            className="object-cover"
            priority
          />

          {/* Overlay for better logo visibility */}
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>

        {/* Logo positioned at bottom right, extending outside */}
        <div className="absolute -bottom-10 right-6 z-20">
          <div className="relative">
            <Image
              src={brandData.logo}
              alt={`${brandData.name} logo`}
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Brand Products Header */}
      <div className="mt-28 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-right">
          جميع عروض ومنتجات {brandData.name}
        </h1>
      </div>
    </div>
  );
}
