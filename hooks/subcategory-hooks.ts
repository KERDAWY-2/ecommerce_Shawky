"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useParams } from "next/navigation";
import {
  getSubcategoryBills,
  getSubCategoryMetadata,
  getSubCategoryProducts,
} from "@/lib/actions/category";
import { getSubcategoryId } from "@/lib/actions/category";

// Hook for fetching subcategory metadata
export function useSubCategoryMetadata() {
  const params = useParams();
  const slug = params.slug as string;

  return useQuery({
    queryKey: ["subCategoryMetadata", slug],
    queryFn: async () => {
      const metadata = await getSubCategoryMetadata(slug);
      if (!metadata) {
        throw new Error("Subcategory not found");
      }
      return metadata;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });
}

// Hook for fetching subcategory products with filtering and sorting
export function useSubCategoryProducts() {
  const params = useParams();
  const slug = params.slug as string;
  const searchParams = useSearchParams();

  // Extract sort and filters from searchParams
  const sort = searchParams.get("sort") || "newest";
  const filtersRaw = searchParams.get("filters");
  const filters: Record<string, string[]> = filtersRaw
    ? JSON.parse(filtersRaw)
    : {};

  const page: number = Number(searchParams.get("page")) || 1;

  const queryResult = useQuery({
    queryKey: [
      "subCategoryProducts",
      slug,
      sort,
      JSON.stringify(filters),
      page,
    ],
    queryFn: async () => {
      const subcategory = await getSubcategoryId(slug);
      if (!subcategory) {
        throw new Error("Subcategory not found");
      }
      return await getSubCategoryProducts(subcategory.id, sort, filters, page);
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  return {
    ...queryResult,
    data: queryResult.data?.products,
    totalCount: queryResult.data?.totalCount || 0,
    sort,
    filters,
    page,
  };
}

export function useGetSubCategoryBills() {
  const params = useParams();
  const slug = params.slug as string;

  return {
    ...useQuery({
      queryKey: ["subCategoryBills", slug],
      queryFn: async () => {
        const bills = await getSubcategoryBills(slug);
        return bills;
      },
      staleTime: 5 * 60 * 1000,
      retry: 1,
    }),
  };
}
