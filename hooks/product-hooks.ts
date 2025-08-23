import { getProductModalBySlug, getTodayOffers } from "@/lib/actions/product";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

export function useGetModalProduct(slug: string, enabled = true) {
  const queryResult = useQuery({
    queryKey: ["modalProduct", slug],
    queryFn: async () => {
      return await getProductModalBySlug(slug);
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  return {
    ...queryResult,
  };
}

export function useGetTodayOffers() {
  const searchParams = useSearchParams();
  const page: number = Number(searchParams.get("page")) || 1;

  const queryResult = useQuery({
    queryKey: ["todayOffers", page],
    queryFn: async () => {
      const todayOffersData = await getTodayOffers(page);
      return todayOffersData;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });

  return {
    ...queryResult,
    data: queryResult.data?.todayOffers,
    totalCount: queryResult.data?.totalCount,
  };
}
