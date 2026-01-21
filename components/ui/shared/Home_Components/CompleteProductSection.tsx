import { Suspense, ReactNode } from "react";
import LazySection from "@/components/lazySection";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import DynamicComponent from "./DynamicProductsComponent";
import { Button } from "../../button";

type RenderType = "carousel" | "cards";

type ContentType = "products" | "subcategories";

interface CompleteSectionProps<T> {
  title?: string;
  fetchFunction: (slug?: string) => Promise<T[]>;
  slug?: string;
  renderType?: RenderType;
  contentType?: ContentType;
  skeleton?: ReactNode;
  rootMargin?: string;
  className?: string;
  titleClassName?: string;
  footer?: ReactNode;
  showTitle?: boolean;
  queryKey: string;
}

export default function CompleteSection<T>({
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
  slug,
  queryKey,
}: CompleteSectionProps<T>) {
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
            queryKey={queryKey || `section-${title || "unknown"}`}
            slug={slug}
          />
        </Suspense>
      </LazySection>

      {/* Static footer - renders immediately */}
      {footer}
    </section>
  );
}
