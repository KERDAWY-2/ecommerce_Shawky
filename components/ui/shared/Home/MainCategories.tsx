import React from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/db/prisma";
import { Category } from "@/types";

// Categories data array
// const categories = [
//   {
//     id: 1,
//     name: "مواد البناء",
//     slug: "building-materials",
//     image:
//       "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop",
//   },
//   {
//     id: 2,
//     name: "كيماويات و عزل",
//     slug: "chemicals-and-insulation",
//     image:
//       "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
//   },
//   {
//     id: 3,
//     name: "خلاطات",
//     slug: "mixers",
//     image:
//       "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
//   },
//   {
//     id: 4,
//     name: "مستلزمات التأسيس",
//     slug: "foundation-supplies",
//     image:
//       "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop",
//   },
//   {
//     id: 5,
//     name: "المطبخ",
//     slug: "kitchen-appliances-offers",
//     image:
//       "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
//   },
//   {
//     id: 6,
//     name: "صحي",
//     slug: "sanitary",
//     image:
//       "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop",
//   },
//   {
//     id: 7,
//     name: "مستلزمات كهرباء",
//     slug: "electric-supplies",
//     image:
//       "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
//   },
//   {
//     id: 8,
//     name: "ديكور",
//     slug: "decor",
//     image:
//       "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
//   },
//   {
//     id: 9,
//     name: "دهانات",
//     slug: "paints",
//     image:
//       "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
//   },
//   {
//     id: 10,
//     name: "الأجهزة المنزلية",
//     slug: "home-appliances",
//     image:
//       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
//   },
//   {
//     id: 11,
//     name: "إضاءة",
//     slug: "lighting",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
//   },
//   {
//     id: 12,
//     name: "تكيفات",
//     slug: "air-conditioner",
//     image:
//       "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=400&h=300&fit=crop",
//   },
//   {
//     id: 13,
//     name: "اكسسوارات الابواب والمطابخ",
//     slug: "doors-and-kitchen-hardware",
//     image:
//       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
//   },
// ];

const MainCategoriesSection = async () => {
  const categoriesRaw = await prisma.category.findMany({
    select: {
      image: true,
      id: true,
      name: true,
      slug: true,
    },
  });

  const categories: Category[] = categoriesRaw.map((c) => ({
    ...c,
    image: c.image ?? undefined,
  }));

  return (
    <section className="p-4 my-10">
      {/* Section Title */}
      <h2 className="h2-bold mb-8 ">الفئات الرئيسية</h2>

      {/* Categories Grid */}
      <div className="flex flex-wrap gap-y-7">
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={
              category.image ? category : { ...category, image: undefined }
            }
          />
        ))}
      </div>
    </section>
  );
};

// Memoized Category Item Component for better performance
const CategoryItem = React.memo(({ category }: { category: Category }) => {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group block transform transition-all duration-300 hover:scale-105 w-full max-w-36"
    >
      <div className="text-center flex flex-col items-center justify-center space-y-4">
        {/* Category Image */}
        <div className="relative h-20 w-full max-w-28 overflow-hidden rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-300">
          <Image
            src={category.image!}
            alt={category.name}
            fill
            className="object-cover"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-lg"></div>
        </div>

        {/* Category Name */}
        <h3 className="text-sm md:text-base font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
          {category.name}
        </h3>
      </div>
    </Link>
  );
});

CategoryItem.displayName = "CategoryItem";

export default MainCategoriesSection;
