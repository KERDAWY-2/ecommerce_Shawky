"use server";

import { prisma } from "@/db/prisma";
import {
  buildProductFilterWhereClause,
  generateDerivedFilters,
  generateGroupedFilters,
  sortProducts,
} from "./actionHelpers";

export async function getAllCategories() {
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return JSON.parse(JSON.stringify(categories));
}

export async function getSubcategoriesByCategorySlug(slug: string) {
  const category = await prisma.category.findUnique({
    where: { slug },
    select: {
      subcategories: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
        },
        orderBy: { name: "asc" },
      },
    },
  });

  return JSON.parse(JSON.stringify(category?.subcategories ?? []));
}

export async function getSubCategoryData(
  slug: string,
  sort: string,
  userSelectedFilters: Record<string, string[]>
) {
  //sorting helper function
  const orderBy = sortProducts(sort || "newest");

  //filtering helper function
  const where = buildProductFilterWhereClause(userSelectedFilters);

  const subCategory = await prisma.subCategory.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
      ///
      products: {
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          brandId: true,
          brand: {
            select: {
              id: true,
              name: true,
            },
          },
          discount: true,
          salePrice: true,
          images: true,
        },
        orderBy,
        where,
      },

      ///
      filterableOptions: {
        select: {
          id: true,
          option: {
            select: {
              id: true,
              value: true,
              displayName: true,
              attribute: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },
        },
      },
      ///
    },
  });

  if (!subCategory) return null;

  // Group regular filters by attribute
  const groupedFilters = generateGroupedFilters(subCategory.filterableOptions);

  // Generate derived filters
  const derivedFilters = await generateDerivedFilters(subCategory.id);

  const filters = [...derivedFilters, ...groupedFilters];

  return JSON.parse(
    JSON.stringify({
      id: subCategory.id,
      name: subCategory.name,
      slug: subCategory.slug,
      products: subCategory.products,
      filters,
    })
  );
}
