import { getProductModalBySlug } from "@/lib/actions/product";
import { useQuery } from "@tanstack/react-query";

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
