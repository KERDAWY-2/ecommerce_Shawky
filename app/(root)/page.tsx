import { AirConditionProductsSection } from "@/components/ui/shared/Home/AirCondition";
import { FrankyProductsSection } from "@/components/ui/shared/Home/Franky";
import { GebritProductsSection } from "@/components/ui/shared/Home/Gebrit";
import GrohyProductsSection from "@/components/ui/shared/Home/Grohy";
import HeroBanner from "@/components/ui/shared/Home/HeroBanner";
import { MixersSubcategoriesSection } from "@/components/ui/shared/Home/Mixers";
import ShniderProductsSection from "@/components/ui/shared/Home/Shnider";
import TodayDealsProductsSection from "@/components/ui/shared/Home/TodayOffers";
import type { Metadata } from "next";

export const revalidate = 0;
export const metadata: Metadata = {
  title: "Home",
};

export default async function Home() {
  return (
    <>
      <HeroBanner />
      <GrohyProductsSection />
      <FrankyProductsSection />
      <AirConditionProductsSection />
      <MixersSubcategoriesSection />
      <GebritProductsSection />
      <ShniderProductsSection />
      <TodayDealsProductsSection />
    </>
  );
}
