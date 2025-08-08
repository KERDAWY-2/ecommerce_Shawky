import { getDummyProducts } from "@/lib/actions/home";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export function FrankyProductsSection() {
  return (
    <CompleteProductSection
      title="خصومات فرانكي"
      fetchFunction={getDummyProducts}
      renderType="carousel"
    />
  );
}
