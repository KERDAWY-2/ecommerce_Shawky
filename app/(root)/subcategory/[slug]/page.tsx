import SubcategoryBills from "../SubCategoryBills";
import { SubCategoryMetadata } from "../SubcategoryMetadata";
import { SubCategoryProducts } from "../SubcategoryProducts";

export default function SubCategoryPage() {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-1 ">
      {/* Left column - Sticky Metadata with fixed 250px width */}
      <div className="lg:w-[250px] md:w-[220px]">
        <SubCategoryMetadata />
      </div>

      {/* Right column - Bills and Products */}
      <div className="flex-1 flex flex-col">
        {/* Bills - fixed height container */}
        <div className="mt-14">
          <SubcategoryBills />
        </div>

        {/* Products - takes remaining space */}
        <div className="flex-1">
          <SubCategoryProducts />
        </div>
      </div>
    </div>
  );
}
