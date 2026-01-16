"use server";
import { prisma } from "@/db/prisma";

export async function getDummyProducts() {
  const products = await prisma.product.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
  });

  return JSON.parse(JSON.stringify(products));
}
export async function getTodayOffersHome() {
  const products = await prisma.product.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
    where: { isTodayOffer: true },
  });

  return JSON.parse(JSON.stringify(products));
}

export async function getHomeSubCats(slug: string) {
  const subcategories = await prisma.subCategory.findMany({
    take: 6,
    where: {
      category: { slug },
    },
    orderBy: { createdAt: "desc" },
  });

  return JSON.parse(JSON.stringify(subcategories));
}
export async function getNavCategories() {
  return await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: { name: "asc" },
  });
}

export async function getNavSubcategories(categoryId: string) {
  return await prisma.subCategory.findMany({
    where: { categoryId },
    select: {
      id: true,
      name: true,
      slug: true,
    },
    orderBy: { name: "asc" },
  });
}

export async function getNavBrands() {
  return await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: { name: "asc" },
  });
}
