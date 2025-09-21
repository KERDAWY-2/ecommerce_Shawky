"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import {
  getBrandCategoryFilters,
  getBrandMetaData,
  getBrandProducts,
  getBrands,
  getBrandsHome,
} from "@/lib/actions/brand";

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

export function useGetBrandMetadata() {
  const params = useParams();
  const slug = params.slug as string;

  return useQuery({
    queryKey: ["brandMetadata", slug],
    queryFn: async () => {
      const brandMetaData = await getBrandMetaData(slug);
      return brandMetaData;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });
}

export function useGetBrandProducts() {
  const params = useParams();
  const slug = params.slug as string;

  const searchParams = useSearchParams();
  const page: number = Number(searchParams.get("page")) || 1;

  const queryResult = useQuery({
    queryKey: ["brandProducts", slug, page],
    queryFn: async () => {
      const brandProducts = await getBrandProducts(slug, page);
      return brandProducts;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });

  return {
    ...queryResult,
    data: queryResult.data?.brandProducts,
    totalCount: queryResult.data?.totalCount || 0,
  };
}

export function useGetBrandsHome() {
  return useQuery({
    queryKey: ["home-brands"],
    queryFn: async () => {
      const brands = await getBrandsHome();
      return brands;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });
}
