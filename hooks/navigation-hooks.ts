import { getNavCategories, getNavSubcategories } from "@/lib/actions/home";
import { useQuery } from "@tanstack/react-query";

// Hook for fetching and caching navigation categories
export function useNavCategories(enabled = true) {
  return useQuery({
    queryKey: ["navCategories"],
    queryFn: async () => {
      const categories = await getNavCategories();
      return categories;
    },
    enabled,
    staleTime: 60 * 1000 * 5,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}

// Hook for fetching and caching subcategories for a specific category
export function useNavSubcategories(
  categoryId: string,
  enabled: boolean = true
) {
  return useQuery({
    queryKey: ["navSubcategories", categoryId],
    queryFn: async () => {
      const subcategories = await getNavSubcategories(categoryId);
      return subcategories;
    },
    enabled,
    staleTime: 60 * 1000 * 5,

    retry: 1,
    refetchOnWindowFocus: false,
  });
}
