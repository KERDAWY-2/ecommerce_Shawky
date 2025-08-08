import { getDummyProducts } from "@/lib/actions/home";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export default function GrohyProductsSection() {
  return (
    <CompleteProductSection
      title="عروض جروهي"
      fetchFunction={getDummyProducts}
      renderType="carousel"
    />
  );
}
