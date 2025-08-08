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
