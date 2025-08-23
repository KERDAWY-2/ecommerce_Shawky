import BrandMetaData from "../BrandMetaData";
import { BrandProducts } from "../BrandProducts";

export default function SubCategoryPage() {
  return (
    <div className="flex flex-col gap-6 p-2 ">
      <BrandMetaData />
      <BrandProducts />
    </div>
  );
}
