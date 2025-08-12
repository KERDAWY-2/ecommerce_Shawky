"use server";

import { prisma } from "@/db/prisma";
import {
  buildProductFilterWhereClause,
  generateDerivedFilters,
  generateGroupedFilters,
  sortProducts,
} from "./actionHelpers";
import { RES_PER_PAGE } from "../constants";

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

export async function getSubCategoryMetadata(slug: string) {
  console.log("sub");

  const subCategory = await prisma.subCategory.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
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
    },
  });

  if (!subCategory) return null;

  const groupedFilters = generateGroupedFilters(subCategory.filterableOptions);
  const derivedFilters = await generateDerivedFilters(subCategory.id);

  const filters = [...derivedFilters, ...groupedFilters];

  return JSON.parse(
    JSON.stringify({
      name: subCategory.name,
      filters,
    })
  );
}

// Fetch only products with filtering and sorting - called when filters/sort change
export async function getSubCategoryProducts(
  subCategoryId: string,
  sort: string,
  userSelectedFilters: Record<string, string[]>,
  page: number
) {
  const skip = (page - 1) * RES_PER_PAGE;
  const orderBy = sortProducts(sort || "newest");
  const where = buildProductFilterWhereClause(
    subCategoryId,
    userSelectedFilters
  );

  // Get both products and total count in parallel
  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        stock: true,
        brandId: true,
        sku: true,
        shortDesc: true,
        isTodayOffer: true,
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
      take: RES_PER_PAGE,
      skip,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products: JSON.parse(JSON.stringify(products)),
    totalCount,
  };
}

export async function getSubcategoryId(slug: string) {
  return await prisma.subCategory.findUnique({
    where: { slug },
    select: {
      id: true,
    },
  });
}

export async function getSubcategoryBills(slug: string) {
  const bills = await prisma.subCategory.findMany({
    where: { slug },
    select: {
      category: {
        select: {
          subcategories: {
            select: {
              slug: true,
              name: true,
            },
          },
        },
      },
    },
  });

  return JSON.parse(JSON.stringify(bills));
}
