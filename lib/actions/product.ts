"use server";
import { prisma } from "@/db/prisma";

export async function getProductModalBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      shortDesc: true,
      price: true,
      salePrice: true,
      discount: true,
      sku: true,
      images: true,
    },
  });

  if (!product) return null;

  return JSON.parse(JSON.stringify(product));
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      shortDesc: true,
      price: true,
      salePrice: true,
      discount: true,
      sku: true,
      images: true,
      attributes: {
        select: {
          value: true,
          attribute: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  if (!product) return null;

  return JSON.parse(JSON.stringify(product));
}

export async function enrichProductAttributes(
  attributes: Array<{
    value: string;
    attribute: {
      id: string;
      name: string;
    };
  }>
) {
  const enrichedAttributes = await Promise.all(
    attributes.map(async (attr) => {
      const option = await prisma.attributeOption.findFirst({
        where: {
          attributeId: attr.attribute.id,
          value: attr.value,
        },
        select: {
          displayName: true,
        },
      });

      return {
        name: attr.attribute.name,
        displayName: option?.displayName || attr.value,
      };
    })
  );

  return enrichedAttributes;
}

export async function getSearchedProductSuggestions(
  query: string,
  limit: number = 5,
  threshold: number = 0.3
) {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery.length < 3) return [];

  const results = await prisma.$queryRaw`
  SELECT p.id, p.name, p.slug, p."shortDesc", p.images, p.price
  FROM "Product" p
  WHERE (p.name % ${normalizedQuery} AND similarity(p.name, ${normalizedQuery}) > ${threshold})
     OR p.slug ILIKE ${"%" + normalizedQuery + "%"}
  ORDER BY similarity(p.name, ${normalizedQuery}) DESC
  LIMIT ${limit}
`;

  return JSON.parse(JSON.stringify(results));
}
