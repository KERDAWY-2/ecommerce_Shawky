// components/ui/shared/Home_Components/HomeSections.tsx
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "../../button";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import {
  getDummyProducts,
  getHomeSubCats,
  getTodayOffersHome,
} from "@/lib/actions/home";
import CompleteSection from "../Home_Components/CompleteProductSection";
import BannerSection from "./BannerSection";
import { Product, SubCategory } from "@/types";
import PromoImages from "./PromoSlider";

// Types
type RenderType = "carousel" | "cards";

type ProductRail = {
  id: string;
  type: "product-rail";
  title: string;
  renderType?: RenderType;
  slug?: string;
  redirectTo?: string;
  fetchFunction: (slug?: string) => Promise<Product[]>;
};

type SubcategoryRail = {
  id: string;
  type: "subcategory-rail";
  title: string;
  renderType?: RenderType;
  slug?: string;
  redirectTo?: string;
  fetchFunction: (slug?: string) => Promise<SubCategory[]>;
};

type Banner = {
  id: string;
  type: "banner";
  alt: string;
  src: string;
  href?: string;
  priority?: boolean;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
};

type PromoSlider = {
  id: string;
  type: "promo-slider";
  items: Array<{ href: string; src: string; alt?: string }>;
  gap?: number;
  className?: string;
};

type Section = ProductRail | SubcategoryRail | Banner | PromoSlider;

// Helper to build footer prop from redirectTo
const buildFooter = (redirectTo?: string) =>
  redirectTo ? (
    <Link href={redirectTo} className="w-fit mr-auto">
      <Button className="w-24">المزيد</Button>
    </Link>
  ) : undefined;

const sections: Section[] = [
  // Three images of air-conditioner (replaces the first banner)
  {
    id: "promo-ac-top",
    type: "promo-slider",
    gap: 10,
    items: [
      {
        href: "https://khamato.com/midea-mission-pro-15-hp-hi-wall-split-air-conditioner-cooling-only-msc1t-12cr-n-m",
        src: "/images/bromo-air-3.jpg",
        alt: "Midea Mission Pro 1.5 HP",
      },
      {
        href: "https://khamato.com/53khct12n-708-carrier-optimax-pro-15-hp-hi-wall-split-air-conditioner-cooling-only-bundle",
        src: "/images/bromo-air-2.jpg",
        alt: "Carrier Optimax Pro 1.5 HP",
      },
      {
        href: "https://khamato.com/ah-ap12zhe-sharp-split-air-conditioner-15-hp-digital-plasma-cluster-white-cooling-only-bundle",
        src: "/images/bromo-air-1.jpg",
        alt: "Sharp Split 1.5 HP",
      },
    ],
  },

  // Then one section
  {
    id: "air-condition",
    type: "product-rail",
    title: "عروض التكييفات",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/air-conditioners",
    slug: "air-conditioners",
  },

  // Then the banner
  // {
  //   id: "mid-promo-1",
  //   type: "banner",
  //   alt: "شحن مجاني فوق 3000 جنيه",
  //   src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600",
  //   href: "/shipping",
  // },

  // Then one section
  {
    id: "mixers-subcats",
    type: "subcategory-rail",
    title: "الخلاطات",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCats("khlatat"),
    redirectTo: "/category/khlatat",
    slug: "khlatat",
  },

  // Then a banner
  // {
  //   id: "brand-promo-grohe",
  //   type: "banner",
  //   alt: "مجموعة جروهي الجديدة",
  //   src: "https://images.unsplash.com/photo-1564540583246-934409427776?q=80&w=1600",
  //   href: "/subcategory/grohe",
  // },

  // Then one section
  {
    id: "geberit-new",
    type: "product-rail",
    title: "الجديد في جيبريت",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/geberit",
    slug: "geberit",
  },

  // // Then three images (second promo slider)
  // {
  //   id: "promo-ac-bottom",
  //   type: "promo-slider",
  //   gap: 10,
  //   items: [
  //     {
  //       href: "/subcategory/air-conditioners",
  //       src: "https://images.unsplash.com/photo-1598300183693-c2c858af2297?q=80&w=1600",
  //       alt: "AC Promo 1",
  //     },
  //     {
  //       href: "/subcategory/air-conditioners",
  //       src: "https://images.unsplash.com/photo-1598300056483-215c0f9d4b7a?q=80&w=1600",
  //       alt: "AC Promo 2",
  //     },
  //     {
  //       href: "/subcategory/air-conditioners",
  //       src: "https://images.unsplash.com/photo-1581098875945-69f663b3a0b1?q=80&w=1600",
  //       alt: "AC Promo 3",
  //     },
  //   ],
  // },

  // Continue all the remaining sections unchanged
  {
    id: "today-deals",
    type: "product-rail",
    title: "عروض اليوم",
    renderType: "cards",
    fetchFunction: getTodayOffersHome,
    redirectTo: "/today-offers",
    slug: "today-offers",
  },
  {
    id: "brand-promo-shnider",
    type: "banner",
    alt: "مجموعة جروهي الجديدة",
    src: "/images/shnider-banner.jpg",
    href: "/subcategory/grohe",
  },
  {
    id: "shnider-deals",
    type: "product-rail",
    title: "عروض التوفير من شنايدر",
    renderType: "cards",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/schneider",
    slug: "schneider",
  },
  {
    id: "home-appliances-deals",
    type: "product-rail",
    title: "عروض الأجهزة المنزلية",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/home-appliances",
    slug: "home-appliances",
  },
  // {
  //   id: "banner-appliances",
  //   type: "banner",
  //   alt: "أفضل عروض الأجهزة",
  //   src: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600",
  //   href: "/subcategory/home-appliances",
  //   height: 300,
  // },
  {
    id: "kitchen-sinks-cards",
    type: "product-rail",
    title: "أحواض المطبخ",
    renderType: "cards",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/kitchen-sinks",
    slug: "kitchen-sinks",
  },
  {
    id: "sanitary-subcats",
    type: "subcategory-rail",
    title: "منتجات الصحي",
    renderType: "cards",
    fetchFunction: () => getHomeSubCats("shy"),
    redirectTo: "/categorWy/shy",
    slug: "shy",
  },
  {
    id: "banner-sanitary",
    type: "banner",
    alt: "عروض الأدوات الصحية",
    src: "/images/sanitary-banner.jpg",
    href: "/subcategory/sanitary",
    height: 320,
  },
  {
    id: "bathroom-sinks",
    type: "product-rail",
    title: "أحواض الحمامات",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/bathroom-sinks",
    slug: "bathroom-sinks",
  },
  {
    id: "home-appliances-subcats",
    type: "subcategory-rail",
    title: "الأجهزة المنزلية",
    renderType: "cards",
    fetchFunction: () => getHomeSubCats("alajhzh-almnzlyh"),
    redirectTo: "/category/alajhzh-almnzlyh",
    slug: "alajhzh-almnzlyh",
  },
  {
    id: "banner-kitchen",
    type: "banner",
    alt: "عروض المطبخ",
    src: "/images/kitchen-banner.jpg",
    href: "/subcategory/kitchen",
    height: 300,
  },
  {
    id: "dishwashers",
    type: "product-rail",
    title: "غسالات أطباق",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/dishwashers",
    slug: "dishwashers",
  },
  {
    id: "electrical-supplies-subcats",
    type: "subcategory-rail",
    title: "مستلزمات كهرباء",
    renderType: "cards",
    fetchFunction: () => getHomeSubCats("mstlzmat-khrbaa"),
    redirectTo: "/category/mstlzmat-khrbaa",
    slug: "electrical-supplies",
  },
  // {
  //   id: "banner-electric",
  //   type: "banner",
  //   alt: "تخفيضات الكهرباء",
  //   src: "https://images.unsplash.com/photo-1504387828636-2b3a50db0d9b?q=80&w=1600",
  //   href: "/subcategory/electrical-supplies",
  //   height: 300,
  // },
  {
    id: "electric-panels",
    type: "product-rail",
    title: "لوحات كهرباء",
    renderType: "cards",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/electric-panels",
    slug: "electric-panels",
  },
  {
    id: "wires-cables",
    type: "product-rail",
    title: "أسلاك وكابلات",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/wires-cables",
    slug: "wires-cables",
  },
  {
    id: "circuit-breakers",
    type: "product-rail",
    title: "قواطع كهرباء",
    renderType: "carousel",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/circuit-breakers",
    slug: "circuit-breakers",
  },
  {
    id: "banner-before-ytong",
    type: "banner",
    alt: "مواد بناء خفيفة الوزن",
    src: "/images/ytong.jpg",
    href: "/subcategory/building-materials",
    height: 320,
  },
  {
    id: "ytong",
    type: "product-rail",
    title: "إي تونج",
    renderType: "cards",
    fetchFunction: getDummyProducts,
    redirectTo: "/subcategory/ytong",
    slug: "ytong",
  },
];

export default function HomeSections() {
  return (
    <main>
      {sections.map((s) => {
        if (s.type === "promo-slider") {
          return (
            <PromoImages items={s.items} key={s.id} className={s.className} />
          );
        }

        if (s.type === "banner") {
          return (
            <BannerSection
              key={s.id}
              src={s.src}
              alt={s.alt}
              href={s.href}
              className={s.className}
              width={s.width}
              height={s.height}
            />
          );
        }

        const fallback =
          s.renderType === "cards" ? (
            <ProductCardsSkeleton num={6} />
          ) : (
            <ProductCardsSkeleton />
          );

        if (s.type === "product-rail") {
          return (
            <Suspense key={s.id} fallback={fallback}>
              <CompleteSection
                title={s.title}
                renderType={s.renderType ?? "carousel"}
                contentType="products"
                fetchFunction={s.fetchFunction}
                slug={s.slug}
                skeleton={fallback}
                footer={buildFooter(s.redirectTo)}
              />
            </Suspense>
          );
        }

        // subcategory-rail
        return (
          <Suspense key={s.id} fallback={fallback}>
            <CompleteSection
              title={s.title}
              renderType={s.renderType ?? "carousel"}
              contentType="subcategories"
              fetchFunction={s.fetchFunction}
              slug={s.slug}
              skeleton={fallback}
              footer={buildFooter(s.redirectTo)}
            />
          </Suspense>
        );
      })}
    </main>
  );
}
