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

  // Use the custom hook to fetch bills
  const { data: billsData, isLoading, error } = useGetSubCategoryBills();

  // Extract bills from the data structure
  const bills: SubcategoryBill[] =
    billsData?.[0]?.category?.subcategories || [];

  // Duplicate bills for testing purposes (simulating a large number of buttons)
  // const duplicatedBills = [...bills, ...bills, ...bills];

  const handleBillClick = (slug: string) => {
    router.push(`/subcategory/${slug}`);
  };

  const isActive = (slug: string) => {
    return pathname.includes(`/subcategory/${slug}`);
  };

  // Initialize Embla Carousel (only active on md and below)
  const [emblaRef] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    direction: "rtl",
  });

  // Handle loading state
  if (isLoading) {
    return (
      <div className="w-full">
        <div className="py-4 px-4">
          <div className="flex">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 h-10 w-24 bg-gray-200 rounded-lg animate-pulse mr-4"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="w-full p-4">
        <p className="text-red-500 text-sm">Error loading subcategory bills</p>
      </div>
    );
  }

  return (
    <div className="py-4 w-[43rem] md:w-full min-h-0">
      {/* Wide screens (lg+): No carousel, allow wrapping */}
      <div className="hidden md:block h-auto">
        <div className="flex flex-wrap gap-3 items-start h-auto min-h-fit">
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
      </div>

      {/* Medium and small screens (md and below): Use carousel */}
      <div className="block md:hidden">
        <div
          ref={emblaRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <div className="flex space-x-4">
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
