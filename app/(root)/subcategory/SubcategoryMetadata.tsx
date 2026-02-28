"use client";
import { FilterCheckbox } from "@/components/FilterCheckBox";
import { useSubCategoryMetadata } from "@/hooks/subcategory-hooks";
import { Accordion } from "@/components/ui/accordion";
import { FilterSkeleton } from "@/components/ui/shared/Skeletons/FilterSkeleton";
import { Filter } from "@/types";

export function SubCategoryMetadata() {
  const {
    data: subCategoryMetadata,
    isLoading,
    error,
  } = useSubCategoryMetadata();

  if (isLoading) {
    return (
      <aside className="md:sticky top-36 self-start space-y-4  p-3 rounded-[0.4rem] bg-white">
        <FilterSkeleton numCategories={3} />
      </aside>
    );
  }

  if (error || !subCategoryMetadata) {
    return <div>Failed to load subcategory filters</div>;
  }

  return (
    <>
      <h2 className="h2-bold my-4">{subCategoryMetadata.name}</h2>
      <aside className=" md:sticky top-36 self-start space-y-4  p-5 rounded-[0.2rem] bg-white">
        <h2 className=" text-xl">تصفية</h2>
        <Accordion type="multiple" className="w-full">
          {subCategoryMetadata.filters?.map((filter: Filter) => (
            <FilterCheckbox key={filter.attributeId} filter={filter} />
          ))}
        </Accordion>
      </aside>
    </>
  );
}
