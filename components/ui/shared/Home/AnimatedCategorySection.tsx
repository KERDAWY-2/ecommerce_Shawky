"use client";
import React, { useState, useCallback } from "react";
import Link from "next/link";

// Types
interface Subcategory {
  name: string;
  href: string;
}

interface Category {
  id: number;
  name: string;
  backgroundImage: string;
  subcategories: Subcategory[];
}

// Categories data with background images and subcategories
const categoriesData: Category[] = [
  {
    id: 1,
    name: "البناء",
    backgroundImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop",
    subcategories: [
      {
        name: "مواد البناء",
        href: "/category/mwad-albnaa",
      },
      { name: "مستلزمات التأسيس", href: "/category/mstlzmat-altasys" },

      { name: "منتجات الطوب", href: "/subcategory/mntjat-altwb" },
    ],
  },
  {
    id: 2,
    name: "التشطيب",
    backgroundImage:
      "https://plus.unsplash.com/premium_photo-1684348962314-64fa628992f0?q=80&w=1170&auto=format&fit=crop",
    subcategories: [
      { name: "خلاطات", href: "/category/khlatat" },
      { name: "صحي", href: "/category/shy" },
      { name: "مستلزمات كهرباء", href: "/category/mstlzmat-khrbaa" },
      { name: "دهانات", href: "/category/dhanat" },
    ],
  },
  {
    id: 3,
    name: "الديكور",
    backgroundImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
    subcategories: [
      { name: "ابواب", href: "/subcategory/abwab" },

      {
        name: "اكسسوارات الابواب ",
        href: "/subcategory/aksswarat-alabwab",
      },
      {
        name: "اكسسوارات الموبيليا ",
        href: "/subcategory/aksswarat-almwbylya",
      },
    ],
  },
];

const AnimatedCategoriesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const handleCategoryEnter = useCallback((categoryId: number) => {
    setActiveCategory(categoryId);
  }, []);

  const handleCategoryLeave = useCallback(() => {
    setActiveCategory(null);
  }, []);

  return (
    <section className="relative">
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 h-full min-h-[400px] flex">
        {categoriesData.map((category, index) => (
          <CategoryItem
            key={category.id}
            category={category}
            index={index}
            isActive={activeCategory === category.id}
            onMouseEnter={() => handleCategoryEnter(category.id)}
            onMouseLeave={handleCategoryLeave}
          />
        ))}
      </div>
    </section>
  );
};

interface CategoryItemProps {
  category: Category;
  index: number;
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = React.memo(
  ({ category, index, isActive, onMouseEnter, onMouseLeave }) => {
    return (
      <div
        className={`
        relative h-full min-h-[400px] cursor-pointer
        will-change-[flex-grow] transform-gpu
        bg-cover bg-center bg-no-repeat
        ${isActive ? "flex-[2]" : "flex-1"}
      `}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url("${category.backgroundImage}")`,
          transition: "flex-grow 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {/* Content Container */}
        <div className="relative h-full flex flex-col justify-end items-end p-6 text-right">
          {/* Category Header */}
          <div className="mb-6">
            {/* Category Number */}
            <div className="mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Category Name */}
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 drop-shadow-lg">
              {category.name}
            </h3>
          </div>

          {/* Subcategories */}
          <div
            className="overflow-hidden will-change-[max-height,opacity]"
            style={{
              maxHeight: isActive ? "24rem" : "0",
              opacity: isActive ? 1 : 0,
              transition:
                "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-out",
            }}
          >
            <div className="space-y-2 pb-4">
              {category.subcategories.map((subcategory, subIndex) => (
                <Link
                  key={subIndex}
                  href={subcategory.href}
                  className="block text-white text-lg backdrop-blur-sm bg-white/10 rounded-lg px-4 py-2 hover:text-gray-200 hover:bg-white/20 transform-gpu will-change-[transform,opacity]"
                  style={{
                    transform: isActive ? "translateX(0)" : "translateX(1rem)",
                    opacity: isActive ? 1 : 0,
                    transition: `transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${
                      isActive ? subIndex * 50 : 0
                    }ms, opacity 0.3s ease-out ${
                      isActive ? subIndex * 50 : 0
                    }ms`,
                  }}
                >
                  {subcategory.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Active Indicator */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1 bg-white transform-gpu will-change-transform origin-top"
          style={{
            transform: isActive ? "scaleY(1)" : "scaleY(0)",
            transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>
    );
  },
);

CategoryItem.displayName = "CategoryItem";

export default AnimatedCategoriesSection;
