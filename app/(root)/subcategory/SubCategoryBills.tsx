"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useGetSubCategoryBills } from "@/hooks/subcategory-hooks";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";

interface SubcategoryBill {
  name: string;
  slug: string;
}

function SubcategoryBills() {
  const router = useRouter();
  const pathname = usePathname();

  const { data: billsData, isLoading, error } = useGetSubCategoryBills();

  const bills: SubcategoryBill[] =
    billsData?.[0]?.category?.subcategories || [];

  const handleBillClick = (slug: string) => {
    router.push(`/subcategory/${slug}`);
  };

  const isActive = (slug: string) => {
    return pathname.includes(`/subcategory/${slug}`);
  };

  const [emblaRef] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    direction: "rtl",
  });

  if (isLoading) {
    return (
      <div className="w-full py-4 px-4">
        <div className="flex gap-3">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 h-10 w-24 bg-gray-200 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-4">
        <p className="text-red-500 text-sm">Error loading subcategory bills</p>
      </div>
    );
  }

  return (
    <div className="w-full p-2">
      {/* Wide screens (md+): wrapping flex */}
      <div className="hidden md:flex flex-wrap gap-3 items-start">
        {bills.map((bill, index) => (
          <Button
            key={`${bill.slug}-${index}`}
            onClick={() => handleBillClick(bill.slug)}
            className={`px-4 py-2 ${
              isActive(bill.slug)
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
            }`}
          >
            {bill.name}
          </Button>
        ))}
      </div>

      {/* Mobile (below md): horizontal draggable carousel, no overflow */}
      <div className="block md:hidden">
        <div
          ref={emblaRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <div className="flex gap-3">
            {bills.map((bill, index) => (
              <div key={`${bill.slug}-${index}`} className="flex-shrink-0">
                <Button
                  onClick={() => handleBillClick(bill.slug)}
                  className={`px-4 py-2 whitespace-nowrap ${
                    isActive(bill.slug)
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-primary hover:text-white"
                  }`}
                >
                  {bill.name}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubcategoryBills;
