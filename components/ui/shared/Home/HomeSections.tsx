// components/ui/shared/Home_Components/HomeSections.tsx
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "../../button";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";
import {
  getHomeBrandProducts,
  getHomeSubCategoryProducts,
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
    fetchFunction: () => getHomeSubCategoryProducts("tkyyfat-kwnsyld"),
    redirectTo: "/subcategory/tkyyfat-kwnsyld",
    slug: "tkyyfat-kwnsyld",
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
    id: "shashat-tlfzywn-new",
    type: "product-rail",
    title: "احدث عروض شاشات التلفاز",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("shashat-tlfzywn"),
    redirectTo: "/subcategory/shashat-tlfzywn",
    slug: "shashat-tlfzywn",
  },
  {
    id: "botgaz-new",
    type: "product-rail",
    title: "بوتاجازات عالية الجودة",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("bwtjazat"),
    redirectTo: "/subcategory/bwtjazat",
    slug: "bwtjazat",
  },
  {
    id: "dyb-fryzr-new",
    type: "product-rail",
    title: "عروض ديب فريزر",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("dyb-fryzr", 3),
    redirectTo: "/subcategory/dyb-fryzr",
    slug: "dyb-fryzr",
  },
  {
    id: "thlajat-new",
    type: "product-rail",
    title: "عروض وخصومات ثلاجات",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("thlajat"),
    redirectTo: "/subcategory/thlajat",
    slug: "thlajat",
  },

  {
    id: "ghsalat-atbaq",
    type: "product-rail",
    title: "غسالات أطباق",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("ghsalat-atbaq", 5),
    redirectTo: "/subcategory/ghsalat-atbaq",
    slug: "ghsalat-atbaq",
  },

  {
    id: "home-appliances-deals",
    type: "product-rail",
    title: "عروض أطقم الأجهزة المنزلية",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("atqm-ajhzh-mnzlyh"),
    redirectTo: "/subcategory/atqm-ajhzh-mnzlyh",
    slug: "atqm-ajhzh-mnzlyh",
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
    id: "sanitary-subcats",
    type: "subcategory-rail",
    title: "منتجات الصحي",
    renderType: "cards",
    fetchFunction: () => getHomeSubCats("shy"),
    redirectTo: "/category/shy",
    slug: "shy",
  },

  {
    id: "jrwhy-new",
    type: "product-rail",
    title: "احدث منتجات جروهي",
    renderType: "cards",
    fetchFunction: () => getHomeBrandProducts("jrwhy", 8),
    redirectTo: "/brand/jrwhy",
    slug: "jrwhy",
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
    id: "atqm-alhmamat",
    type: "product-rail",
    title: "اطقم حمامات",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("atqm-alhmamat", 5),
    redirectTo: "/subcategory/atqm-alhmamat",
    slug: "atqm-alhmamat",
  },

  {
    id: "mrahydh-cards",
    type: "product-rail",
    title: "",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("mrahydh"),
    redirectTo: "/subcategory/mrahydh",
    slug: "mrahydh",
  },

  {
    id: "bathroom-sinks",
    type: "product-rail",
    title: "أحواض الحمامات",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("ahwadh-hmamat", 7),
    redirectTo: "/subcategory/ahwadh-hmamat",
    slug: "ahwadh-hmamat",
  },
  //baniohat
  {
    id: "baniohat-sinks",
    type: "product-rail",
    title: "بانيوهات",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("banyw-qdm", 5),
    redirectTo: "/subcategory/banyw-qdm",
    slug: "banyw-qdm",
  },
  {
    id: "baniohat2-sinks",
    type: "product-rail",
    title: "",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("banywhat", 5),
    redirectTo: "/subcategory/banywhat",
    slug: "banywhat",
  },

  {
    id: "banner-kitchen",
    type: "banner",
    alt: "عروض المطبخ",
    src: "/images/kitchen-banner.jpg",
    href: "/category/khlatat",
    height: 300,
  },
  {
    id: "mixers-subcats",
    type: "subcategory-rail",
    title: "الخلاطات",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCats("khlatat"),
    redirectTo: "/category/khlatat",
    slug: "khlatat",
  },
  {
    id: "khlatat-ahwadh",
    type: "product-rail",
    title: "خلاطات متنوعة",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("khlatat-ahwadh", 5),
    redirectTo: "/subcategory/khlatat-ahwadh",
    slug: "khlatat-ahwadh",
  },
  {
    id: "khlatat-shawr",
    type: "product-rail",
    title: "",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("khlatat-shawr", 5),
    redirectTo: "/subcategory/khlatat-shawr",
    slug: "khlatat-shawr",
  },

  //5ltat
  {
    id: "khlatat-mtabkh",
    type: "product-rail",
    title: "مسلتزمات المطبخ",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("khlatat-mtabkh"),
    redirectTo: "/subcategory/khlatat-mtabkh",
    slug: "khlatat-mtabkh",
  },
  {
    id: "ahwadh-mtabkh",
    type: "product-rail",
    title: "",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("ahwadh-mtabkh"),
    redirectTo: "/subcategory/ahwadh-mtabkh",
    slug: "ahwadh-mtabkh",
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
    id: "abwab",
    type: "product-rail",
    title: "تشكيلة ابواب",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("abwab", 5),
    redirectTo: "/subcategory/abwab",
    slug: "abwab",
  },
  {
    id: "mblia",
    type: "product-rail",
    title: "وحدات موبيليا",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("whdat-mwbylya", 5),
    redirectTo: "/subcategory/whdat-mwbylya",
    slug: "banywhat",
  },
  {
    id: "brand-promo-shnider",
    type: "banner",
    alt: "مجموعة جروهي الجديدة",
    src: "/images/shnider-banner.jpg",
    href: "/brand/shnaydr-alyktryk",
  },
  {
    id: "schneider-electric-offers",
    type: "product-rail",
    title: "عروض التوفير من شنايدر",
    renderType: "carousel",
    fetchFunction: () =>
      getHomeSubCategoryProducts("schneider-electric-offers"),
    redirectTo: "/subcategory/schneider-electric-offers",
    slug: "schneider-electric-offers",
  },
  {
    id: "shnider-deals",
    type: "product-rail",
    title: "",
    renderType: "cards",
    fetchFunction: () => getHomeBrandProducts("shnaydr-alyktryk", 8),
    redirectTo: "/brand/shnaydr-alyktryk",
    slug: "shnaydr-alyktryk",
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
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("lwhat-khrbaeyh"),
    redirectTo: "/subcategory/lwhat-khrbaeyh",
    slug: "lwhat-khrbaeyh",
  },
  {
    id: "wires-cables",
    type: "product-rail",
    title: "أسلاك وكابلات",
    renderType: "cards",
    fetchFunction: () => getHomeSubCategoryProducts("aslak-wkablat", 5),
    redirectTo: "/subcategory/aslak-wkablat",
    slug: "aslak-wkablat",
  },
  {
    id: "circuit-breakers",
    type: "product-rail",
    title: "قواطع كهرباء",
    renderType: "carousel",
    fetchFunction: () => getHomeSubCategoryProducts("qwata-khrbaeyh"),
    redirectTo: "/subcategory/qwata-khrbaeyh",
    slug: "qwata-khrbaeyh",
  },
  {
    id: "banner-before-ytong",
    type: "banner",
    alt: "مواد بناء خفيفة الوزن",
    src: "/images/ytong.jpg",
    href: "/brand/ay-twnj-msr",
    height: 320,
  },
  {
    id: "ytong",
    type: "product-rail",
    title: "إي تونج",
    renderType: "cards",
    fetchFunction: () => getHomeBrandProducts("ay-twnj-msr"),
    redirectTo: "/brand/ay-twnj-msr",
    slug: "ay-twnj-msr",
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
                queryKey={s.id}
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
              queryKey={s.id}
            />
          </Suspense>
        );
      })}
    </main>
  );
}
