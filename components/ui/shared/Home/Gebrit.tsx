import { getDummyProducts } from "@/lib/actions/home";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export function GebritProductsSection() {
  return (
    <CompleteProductSection
      title="الجديد في جيبريت"
      fetchFunction={getDummyProducts}
      renderType="carousel"
    />
  );
}
