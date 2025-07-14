import { prisma } from "@/db/prisma";

import { Filter, FilterOption } from "@/types";
import { Prisma } from "@prisma/client";

/**
 * Generates the brand filter by fetching product brands for the subcategory
 */
async function generateBrandFilter(
  subcategoryId: string
): Promise<Filter | null> {
  const products = await prisma.product.findMany({
    where: { subcategoryId },
    select: {
      brandId: true,
      brand: {
        select: { name: true },
      },
    },
  });

  const brandMap = new Map<string, FilterOption>();

  for (const product of products) {
    if (product.brandId && product.brand?.name) {
      brandMap.set(product.brandId, {
        id: product.brandId,
        value: product.brandId,
        displayName: product.brand.name,
      });
    }
  }

  if (!brandMap.size) return null;

  return {
    attributeId: "brand",
    attributeName: "العلامات التجارية",
    options: Array.from(brandMap.values()),
  };
}

/**
 * Generates the price filter ranges from product prices for the subcategory
 */
async function generatePriceFilter(
  subcategoryId: string
): Promise<Filter | null> {
  const products = await prisma.product.findMany({
    where: { subcategoryId },
    select: {
      price: true,
    },
  });

  if (!products.length) return null;

  const prices = products.map((p) => parseFloat(String(p.price)));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const step = Math.ceil((max - min) / 4) || 1;

  const options: FilterOption[] = [];

  for (let i = 0; i < 4; i++) {
    const from = Math.floor(min + step * i);
    const to = i === 3 ? Math.ceil(max) : Math.floor(from + step);

    options.push({
      id: `price-${i}`,
      value: `${from}-${to}`,
      displayName: `${Math.floor(from)} إلى ${Math.ceil(to)} ج.م`,
    });
  }

  return {
    attributeId: "price",
    attributeName: "السعر",
    options,
  };
}

/**
 * Generates all derived filters (brand, price, etc.)
 */
export async function generateDerivedFilters(subcategoryId: string) {
  return await Promise.all([
    generateBrandFilter(subcategoryId),
    generatePriceFilter(subcategoryId),
  ]);
}
/**
 * Groups raw filterable options by attribute.
 * this is illustartion of how the function works after 100 experiments
 * @param filterableOptions - Raw options from the Prisma query (flattened array)
 * @returns Filter[] - Grouped filters by attribute
 *
 * * {
 *   attributeId: "234-rtf943d04",                   //
 *   attributeName: "اللون",
 *   options: [
 *     { id: "red-id", value: "red", displayName: "أحمر" },
 *     { id: "green-id", value: "green", displayName: "أخضر" },
 *     { id: "yellow-id", value: "yellow", displayName: "أصفر" },
 *   ]
 * }
 */
export function generateGroupedFilters(
  filterableOptions: {
    option: {
      id: string;
      value: string;
      displayName: string;
      attribute: {
        id: string;
        name: string;
        slug: string;
      };
    };
  }[]
): Filter[] {
  const groupedFilters: Record<string, Filter> = {};

  for (const item of filterableOptions) {
    const { attribute } = item.option;
    const attrId = attribute.id;

    if (!groupedFilters[attrId]) {
      groupedFilters[attrId] = {
        attributeId: attrId,
        attributeName: attribute.name,
        options: [],
      };
    }

    const option: FilterOption = {
      id: item.option.id,
      value: item.option.value,
      displayName: item.option.displayName,
    };

    groupedFilters[attrId].options.push(option);
  }

  return Object.values(groupedFilters);
}

export function sortProducts(sort: string) {
  let orderBy = {};

  switch (sort) {
    case "lowest": // أقل سعر
      orderBy = { price: "asc" };
      break;
    case "highest": // أعلى سعر
      orderBy = { price: "desc" };
      break;
    case "alphabetical": // الترتيب الأبجدي
      orderBy = { name: "asc" };
      break;
    case "oldest": // الأقدم
      orderBy = { createdAt: "asc" };
      break;
    case "newest": // الأحدث
    default:
      orderBy = { createdAt: "desc" };
  }

  return orderBy;
}

export function buildProductFilterWhereClause(
  filters?: Record<string, string[]>
): Prisma.ProductWhereInput {
  if (!filters) return {};

  const conditions: Prisma.ProductWhereInput[] = [];

  for (const [attributeId, values] of Object.entries(filters)) {
    if (!values.length) continue;

    if (attributeId === "brand") {
      conditions.push({
        brandId: { in: values },
      });
    } else if (attributeId === "price") {
      // Multiple price ranges
      //loop over the choosed number range
      // choose from sales and real price if sales exists take it
      const priceConditions = values.map((range) => {
        const [min, max] = range.split("-").map(Number);
        return {
          OR: [
            {
              salePrice: {
                gte: min,
                lte: max,
              },
            },
            {
              salePrice: null,
              price: {
                gte: min,
                lte: max,
              },
            },
          ],
        };
      });
      conditions.push({ OR: priceConditions });
    } else {
      // Regular attribute option filter
      conditions.push({
        attributes: {
          some: {
            attributeId,
            value: { in: values },
          },
        },
      });
    }
  }

  return {
    AND: conditions,
  };
}
