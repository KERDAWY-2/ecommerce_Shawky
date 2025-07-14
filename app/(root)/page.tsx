// import { auth } from "@/auth";
import DealCountdown from "@/components/DealCountDown";
import IconBoxes from "@/components/IconBoxes";
import { Button } from "@/components/ui/button";
// import ProductCarousel from "@/components/ui/shared/Product/ProductCarousel";
// import ProductList from "@/components/ui/shared/Product/ProductList";
import ViewAllProductsButton from "@/components/ViewAllButton";
import { getAllCategories } from "@/lib/actions/category";
import { cn } from "@/lib/utils";
import { TagIcon } from "lucide-react";

// import { Product } from "@/types";
import type { Metadata } from "next";
import Link from "next/link";

export const revalidate = 0;
export const metadata: Metadata = {
  title: "Home",
};

export default async function Home() {
  const categories = await getAllCategories();

  return (
    <>
      <div className="flex gap-2 mb-4 flex-wrap">
        {categories.map((category) => {
          return (
            <Link key={category.id} href={`/category/${category.slug}`}>
              <Button
                variant="outline"
                className={cn("flex items-center gap-2")}
              >
                <TagIcon className="w-4 h-4" />{" "}
                {/* Replace with real icons if available */}
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">{category.name}</span>
                </div>
              </Button>
            </Link>
          );
        })}
      </div>
      {/* <ProductCarousel products={featuredProducts} /> */}
      {/* <ProductList products={latestProducts} title="Newest Arrivals" /> */}
      {/* <ViewAllProductsButton />
      <DealCountdown /> */}
      {/* {session && recommendations.length !== 0 && (
        <ProductList
          queries={queries}
          products={recommendations}
          title="Recommended for you"
        />
      )} */}
      {/* <IconBoxes /> */}
    </>
  );
}
