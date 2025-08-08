import { getDummySubCategories } from "@/lib/actions/home";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export function MixersSubcategoriesSection() {
  return (
    <CompleteProductSection
      title="الخلاطات"
      fetchFunction={getDummySubCategories}
      renderType="carousel"
      contentType="subcategories"
    />
  );
}
