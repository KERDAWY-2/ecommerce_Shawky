import { getDummyProducts } from "@/lib/actions/home";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export function AirConditionProductsSection() {
  return (
    <CompleteProductSection
      title="عروض التكييفات"
      fetchFunction={getDummyProducts}
      renderType="carousel"
    />
  );
}
