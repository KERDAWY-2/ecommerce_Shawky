"use server";
import { prisma } from "@/db/prisma";
import { getWhereBrandClause } from "./actionHelpers";
import { RES_PER_PAGE } from "../constants";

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

export async function getBrandMetaData(slug: string) {
  const brand = await prisma.brand.findUnique({
    where: { slug },
    select: {
      name: true,
      logo: true,
      banner: true,
    },
  });

  return JSON.parse(JSON.stringify(brand));
}

export async function getBrandProducts(slug: string, page: number) {
  const skip = (page - 1) * RES_PER_PAGE;

  const [brandWithProducts, totalCount] = await Promise.all([
    prisma.brand.findUnique({
      where: { slug },
      select: {
        products: {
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
            discount: true,
            salePrice: true,
            images: true,
          },
          take: RES_PER_PAGE,
          skip,
        },
      },
    }),
    prisma.product.count({
      where: {
        brand: {
          slug: slug,
        },
      },
    }),
  ]);

  return {
    brandProducts: JSON.parse(
      JSON.stringify(brandWithProducts?.products || [])
    ),
    totalCount,
  };
}

export async function getBrandsHome() {
  const brands = await prisma.brand.findMany({
    select: {
      name: true,
      logo: true,
      slug: true,
    },
  });

  return JSON.parse(JSON.stringify(brands));
}
