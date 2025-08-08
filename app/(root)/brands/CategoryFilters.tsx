"use client";
import { FilterCheckbox } from "@/components/FilterCheckBox";
import { Accordion } from "@/components/ui/accordion";
import { FilterSkeleton } from "@/components/ui/shared/Skeletons/FilterSkeleton";
import { useGetBrandCategoryFilter } from "@/hooks/brands-hooks";

export function CategoryFilter() {
  const {
    data: brandCategoryFilter,
    isLoading,
    error,
  } = useGetBrandCategoryFilter();

  if (isLoading) {
    return (
      <aside className="space-y-4 md:sticky top-4 self-start h-fit">
        <FilterSkeleton numCategories={3} />
      </aside>
    );
  }

  if (error || !brandCategoryFilter) {
    return <div>Failed to load subcategory filters</div>;
  }

  return (
    <aside className="space-y-4 md:sticky top-4 self-start h-fit">
      <Accordion type="multiple" className="w-full">
        <FilterCheckbox filter={brandCategoryFilter} />
      </Accordion>
    </aside>
  );
}
