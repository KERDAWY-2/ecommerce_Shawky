import { Suspense, ReactNode } from "react";
import LazySection from "@/components/lazySection";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import DynamicComponent from "./DynamicProductsComponent";
import { Button } from "../../button";
import { Product } from "@/types";

type RenderType = "carousel" | "cards";

type ContentType = "products" | "subcategories";

interface CompleteSectionProps {
  title?: string;
  fetchFunction: () => Promise<Product[]>;
  renderType?: RenderType;
  contentType?: ContentType;
  skeleton?: ReactNode;
  rootMargin?: string;
  className?: string;
  titleClassName?: string;
  footer?: ReactNode;
  showTitle?: boolean;
}

export default function CompleteSection({
  title,
  fetchFunction,
  renderType = "carousel",
  contentType = "products",
  skeleton = <ProductCardsSkeleton />,
  rootMargin = "200px",
  className = "p-9 my-5 flex flex-col gap-2",
  titleClassName = "h2-bold mb-7",
  footer = <Button className="w-20 mr-auto">المزيد</Button>,
  showTitle = true,
}: CompleteSectionProps) {
  return (
    <section className={className}>
      {/* Static title - renders immediately */}
      {showTitle && title && <h2 className={titleClassName}>{title}</h2>}

      {/* Dynamic content - lazy loaded */}
      <LazySection rootMargin={rootMargin} skeleton={skeleton}>
        <Suspense fallback={skeleton}>
          <DynamicComponent
            fetchFunction={fetchFunction}
            renderType={renderType}
            contentType={contentType}
            queryKey={`section-${title || "unknown"}`}
          />
        </Suspense>
      </LazySection>

      {/* Static footer - renders immediately */}
      {footer}
    </section>
  );
}
