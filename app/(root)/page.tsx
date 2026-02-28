// app/page.tsx (Server Component)
import type { Metadata } from "next";
import HeroBanner from "@/components/ui/shared/Home/HeroBanner";
import MainCategoriesSection from "@/components/ui/shared/Home/MainCategories";
import AnimatedCategoriesSection from "@/components/ui/shared/Home/AnimatedCategorySection";
import BrandsCarouselSection from "@/components/ui/shared/Home/BrandSlider";
import HomeSections from "@/components/ui/shared/Home/HomeSections";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <section>
      <HeroBanner />
      <MainCategoriesSection />
      <AnimatedCategoriesSection />
      <BrandsCarouselSection />
      <HomeSections />
    </section>
  );
}
