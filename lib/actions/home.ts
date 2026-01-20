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

export async function getHomeBrandProducts(brandSlug: string, limit = 6) {
  const products = await prisma.product.findMany({
    where: { brand: { slug: brandSlug } },
    take: limit,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      discount: true,
      salePrice: true,
      description: true,
      shortDesc: true,
      sku: true,
      images: true,
    },
  });
  return JSON.parse(JSON.stringify(products));
}

export async function getHomeSubCategoryProducts(
  subCatSlug: string,
  limit = 6,
) {
  const products = await prisma.product.findMany({
    where: { subcategory: { slug: subCatSlug } },
    take: limit,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      discount: true,
      salePrice: true,
      description: true,
      shortDesc: true,
      sku: true,
      images: true,
    },
  });
  return JSON.parse(JSON.stringify(products));
}
export async function getHomeSubCats(slug: string, limit = 6) {
  const subcategories = await prisma.subCategory.findMany({
    take: limit,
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
