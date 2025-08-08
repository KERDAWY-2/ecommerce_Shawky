"use server";
import { prisma } from "@/db/prisma";
import { getWhereBrandClause } from "./actionHelpers";

export async function getBrandCategoryFilters() {
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
  });

  return {
    attributeId: "category",
    attributeName: "الفئات",
    options: categories.map((cat) => ({
      id: cat.id,
      value: cat.slug,
      displayName: cat.name,
    })),
  };
}

export async function getBrands(filters: Record<string, string[]>) {
  const where = getWhereBrandClause(filters);

  const brands = await prisma.brand.findMany({
    where,
    distinct: ["id"],
    select: {
      id: true,
      name: true,
      slug: true,
      logo: true,
    },
  });

  return brands;
}
