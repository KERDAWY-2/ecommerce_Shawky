import { getDummyProducts } from "@/lib/actions/home";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export default function ShniderProductsSection() {
  return (
    <CompleteProductSection
      title="عروض التوفير من شنايدر"
      fetchFunction={getDummyProducts}
      renderType="cards"
      skeleton={<ProductCardsSkeleton num={6} />}
    />
  );
}
