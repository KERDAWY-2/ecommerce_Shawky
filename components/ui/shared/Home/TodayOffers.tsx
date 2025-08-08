import { getDummyProducts } from "@/lib/actions/home";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import CompleteProductSection from "../Home_Components/CompleteProductSection";

export default function TodayDealsProductsSection() {
  return (
    <CompleteProductSection
      title="عروض اليوم"
      fetchFunction={getDummyProducts}
      renderType="cards"
      skeleton={<ProductCardsSkeleton num={6} />}
    />
  );
}
