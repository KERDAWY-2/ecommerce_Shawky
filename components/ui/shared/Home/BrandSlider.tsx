"use client";
import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { useGetBrandsHome } from "@/hooks/brands-hooks";
import { Brand } from "@/types";

const BrandsCarouselSection = () => {
  const { data: brandsData, isLoading, error } = useGetBrandsHome();
  // const brandsData = [...data, ...data, ...data];

  // Memoized AutoScroll options for low-speed continuous scrolling
  const autoScrollOptions = useMemo(
    () => ({
      speed: 2,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
    []
  );

  // Embla carousel setup with AutoScroll plugin
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      containScroll: false,
      direction: "rtl",
    },
    [AutoScroll(autoScrollOptions)]
  );

  // Resume scrolling after interaction (e.g., drag)
  useEffect(() => {
    if (!emblaApi) return;

    const autoScroll = emblaApi.plugins().autoScroll;
    if (!autoScroll) return;

    const resumeScroll = () => {
      autoScroll.play();
    };

    emblaApi.on("pointerUp", resumeScroll);

    return () => {
      emblaApi.off("pointerUp", resumeScroll);
    };
  }, [emblaApi]);

  // Loading State with placeholder backgrounds
  if (isLoading) {
    return (
      <section className="py-6 my-6 bg-gray-50 w-full">
        <div className="w-full">
          <div className="mb-8 px-8">
            <div className="h-8 bg-gray-200 rounded-md w-64 animate-pulse"></div>
          </div>

          <div className="relative w-full">
            <div className="relative mx-auto max-w-[85vw]">
              <div className="overflow-hidden">
                <div className="flex">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex-[0_0_auto] px-2 md:px-3 w-56"
                    >
                      <div className="group block transition-all duration-300 h-full">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-gray-200 animate-pulse">
                          <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
                        </div>
                        <div className="mt-2 text-center">
                          <div className="h-4 bg-gray-200 rounded w-20 mx-auto animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section className="py-6 my-6 bg-gray-50 w-full">
        <div className="w-full">
          <div className="mb-8 px-8">
            <h2 className="h2-bold">العلامات التجارية المميزة</h2>
          </div>

          <div className="relative w-full">
            <div className="relative mx-auto max-w-[85vw]">
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <svg
                    className="w-8 h-8 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 text-lg mb-4">
                  حدث خطأ في تحميل العلامات التجارية
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                >
                  إعادة المحاولة
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // No data state
  if (!brandsData || brandsData.length === 0) {
    return (
      <section className="py-6 my-6 bg-gray-50 w-full">
        <div className="w-full">
          <div className="mb-8 px-8">
            <h2 className="h2-bold">العلامات التجارية المميزة</h2>
          </div>

          <div className="relative w-full">
            <div className="relative mx-auto max-w-[85vw]">
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  لا توجد علامات تجارية متاحة حالياً
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 my-6 bg-gray-50 w-full">
      {/* Full width container */}
      <div className="w-full">
        {/* Section Header */}
        <div className="mb-8 px-8">
          <h2 className="h2-bold">العلامات التجارية المميزة</h2>
        </div>

        {/* Carousel wrapper - full viewport width */}
        <div className="relative w-full">
          {/* Inner container for carousel with specific width */}
          <div className="relative mx-auto max-w-[85vw]">
            {/* Carousel viewport with padding for buttons */}
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {brandsData.map((brand: Brand) => (
                  <BrandSlide key={brand.slug} brand={brand} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Brand Slide Component with slug as key
const BrandSlide = React.memo(({ brand }: { brand: Brand }) => {
  return (
    <div className="flex-[0_0_auto] px-2 md:px-3 w-56">
      <Link
        href={`/brand/${brand.slug}`}
        className="group block transition-all duration-300 h-full"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-md">
          <Image
            src={brand.logo}
            alt={brand.name}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-300 filter grayscale group-hover:grayscale-0"
            draggable={false}
          />
        </div>

        {/* Brand Name */}
        <div className="mt-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-sm md:text-lg font-medium text-gray-700 truncate">
            {brand.name}
          </p>
        </div>
      </Link>
    </div>
  );
});

BrandSlide.displayName = "BrandSlide";

export default BrandsCarouselSection;
