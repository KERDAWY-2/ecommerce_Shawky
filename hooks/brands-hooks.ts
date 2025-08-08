"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { getBrandCategoryFilters, getBrands } from "@/lib/actions/brand";

// Hook for fetching fetching category for brand filtering
export function useGetBrandCategoryFilter() {
  return useQuery({
    queryKey: ["brandCategoryFilter"],
    queryFn: async () => {
      const filtersBrands = await getBrandCategoryFilters();
      return filtersBrands;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });
}

// Hook for fetching brands based on filters
export function useGetBrands() {
  const searchParams = useSearchParams();

  // Extract filters from searchParams
  const filtersRaw = searchParams.get("filters");
  const filters: Record<string, string[]> = filtersRaw
    ? JSON.parse(filtersRaw)
    : {};

  return {
    ...useQuery({
      queryKey: ["brands", JSON.stringify(filters)],
      queryFn: async () => {
        const brands = await getBrands(filters);
        return brands;
      },
      staleTime: 5 * 60 * 1000,
      retry: 1,
    }),
    filters,
  };
}
