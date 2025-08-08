import { CategoryFilter } from "./CategoryFilters";
import { BrandList } from "./BrandList";

export default function BrandsPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6 p-6">
      <CategoryFilter />
      <BrandList />
    </div>
  );
}
