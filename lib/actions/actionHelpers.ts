import { prisma } from "@/db/prisma";

import { Filter, FilterOption } from "@/types";
import { Prisma } from "@prisma/client";

/**
 * Generates the brand filter by fetching product brands for the subcategory
 */
// async function generateBrandFilter(
//   subcategoryId: string
// ): Promise<Filter | null> {
//   const products = await prisma.product.findMany({
//     where: { subcategoryId },
//     select: {
//       brandId: true,
//       brand: {
//         select: { name: true },
//       },
//     },
//   });

//   const brandMap = new Map<string, FilterOption>();

//   for (const product of products) {
//     if (product.brandId && product.brand?.name) {
//       brandMap.set(product.brandId, {
//         id: product.brandId,
//         value: product.brandId,
//         displayName: product.brand.name,
//       });
//     }
//   }

//   if (!brandMap.size) return null;

//   return {
//     attributeId: "brand",
//     attributeName: "العلامات التجارية",
//     options: Array.from(brandMap.values()),
//   };
// }

// /**
//  * Generates the price filter ranges from product prices for the subcategory
//  */
// async function generatePriceFilter(
//   subcategoryId: string
// ): Promise<Filter | null> {
//   const products = await prisma.product.findMany({
//     where: { subcategoryId },
//     select: {
//       price: true,
//     },
//   });

//   if (!products.length) return null;

//   const prices = products.map((p) => parseFloat(String(p.price)));
//   const min = Math.min(...prices);
//   const max = Math.max(...prices);
//   const step = Math.ceil((max - min) / 4) || 1;

//   const options: FilterOption[] = [];

//   for (let i = 0; i < 4; i++) {
//     const from = Math.floor(min + step * i);
//     const to = i === 3 ? Math.ceil(max) : Math.floor(from + step);

//     options.push({
//       id: `price-${i}`,
//       value: `${from}-${to}`,
//       displayName: `${Math.floor(from)} إلى ${Math.ceil(to)} ج.م`,
//     });
//   }

//   return {
//     attributeId: "price",
//     attributeName: "السعر",
//     options,
//   };
// }

// /**
//  * Generates all derived filters (brand, price, etc.)
//  */
// export async function generateDerivedFilters(subcategoryId: string) {
//   return await Promise.all([
//     generateBrandFilter(subcategoryId),
//     generatePriceFilter(subcategoryId),
//   ]);
// }
export async function generateDerivedFilters(
  subcategoryId: string
): Promise<Filter[]> {
  // Fetch products with brand data for unique brands
  const productsWithBrands = await prisma.product.findMany({
    where: {
      subcategoryId,
      brandId: { not: null }, // Ensure brandId is not null
    },
    select: {
      brandId: true,
      brand: {
        select: { name: true },
      },
    },
    distinct: ["brandId"], // Ensure unique brands
  });

  // Fetch min and max prices using aggregation
  const priceAggregation = await prisma.product.aggregate({
    where: { subcategoryId },
    _min: { price: true },
    _max: { price: true },
  });

  // Process brand filter
  const brandFilter: Filter | null =
    productsWithBrands.length > 0
      ? {
          attributeId: "brand",
          attributeName: "العلامات التجارية",
          options: productsWithBrands
            .filter((p) => p.brandId && p.brand?.name) // Filter out null brandId or name
            .map((p) => ({
              id: p.brandId as string, // brandId is guaranteed non-null from filter
              value: p.brandId as string,
              displayName: p.brand!.name, // brand is guaranteed non-null from filter
            })),
        }
      : null;

  // Process price filter
  const priceFilter: Filter | null =
    priceAggregation._min.price !== null && priceAggregation._max.price !== null
      ? (() => {
          // Convert Decimal to number (Prisma might return Decimal objects)
          const min = parseFloat(priceAggregation._min.price.toString());
          const max = parseFloat(priceAggregation._max.price.toString());

          // Safeguard against NaN or invalid ranges
          if (isNaN(min) || isNaN(max) || min > max) {
            return null;
          }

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
        })()
      : null;

  return [brandFilter, priceFilter].filter((f): f is Filter => f !== null);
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
  subcategoryId: string,
  filters?: Record<string, string[]>
): Prisma.ProductWhereInput {
  // Base condition for subcategoryId
  const baseCondition: Prisma.ProductWhereInput = {
    subcategoryId,
  };

  // If no additional filters, return base condition
  if (!filters || Object.keys(filters).length === 0) {
    return baseCondition;
  }

  // Build additional filter conditions
  const filterConditions: Prisma.ProductWhereInput[] = [];

  for (const [attributeId, values] of Object.entries(filters)) {
    // Skip if no values are provided for this filter
    if (!values || values.length === 0) continue;

    if (attributeId === "brand") {
      filterConditions.push({
        brandId: { in: values },
      });
    } else if (attributeId === "price") {
      // Handle multiple price ranges
      const priceConditions: Prisma.ProductWhereInput[] = [];
      for (const range of values) {
        const [minStr, maxStr] = range.split("-");
        const min = Number(minStr);
        const max = Number(maxStr);

        // Validate price range format
        if (!isNaN(min) && !isNaN(max) && min <= max) {
          priceConditions.push({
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
          });
        }
        // Invalid ranges are simply skipped
      }

      // Only add price conditions if there are valid ranges
      if (priceConditions.length > 0) {
        filterConditions.push({ OR: priceConditions });
      }
    } else {
      // Handle custom attribute filters
      filterConditions.push({
        attributes: {
          some: {
            attributeId,
            value: { in: values },
          },
        },
      });
    }
  }

  // Combine base condition with filter conditions
  return {
    AND: [baseCondition, ...filterConditions],
  };
}

export function getWhereBrandClause(filters: Record<string, string[]>) {
  if (!filters?.category?.length) return {};

  return {
    products: {
      some: {
        subcategory: {
          category: {
            slug: {
              in: filters.category,
            },
          },
        },
      },
    },
  };
}
