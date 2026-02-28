"use server";
import { prisma } from "@/db/prisma";
import { RES_PER_PAGE } from "../constants";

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
  }>,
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
    }),
  );

  return enrichedAttributes;
}

export async function getTodayOffers(page: number) {
  const skip = (page - 1) * RES_PER_PAGE;

  const [todayOffers, totalCount] = await Promise.all([
    prisma.product.findMany({
      where: { isTodayOffer: true },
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
    }),
    prisma.product.count({
      where: { isTodayOffer: true },
    }),
  ]);

  return {
    todayOffers: JSON.parse(JSON.stringify(todayOffers || [])),
    totalCount,
  };
}

// export async function getSearchedProductSuggestions(
//   query: string,
//   limit: number = 5
// ) {
//   const searchTerm = query.trim().replace(/أ|إ|آ/g, "ا");
//   if (searchTerm.length < 3) return [];

//   // Create simple variations to ensure we always get results
//   const term1 = searchTerm;
//   const term2 = searchTerm.slice(1);
//   const term3 = searchTerm.slice(0, -1);
//   const term4 = searchTerm.slice(0, 3);
//   const term5 = searchTerm.slice(-3);

//   const results = await prisma.$queryRaw`
//     SELECT id, name, slug, "shortDesc", images, price
//     FROM "Product"
//     WHERE name LIKE '%' || ${term1} || '%'
//        OR name LIKE '%' || ${term2} || '%'
//        OR name LIKE '%' || ${term3} || '%'
//        OR name LIKE '%' || ${term4} || '%'
//        OR name LIKE '%' || ${term5} || '%'
//     ORDER BY LENGTH(name)
//     LIMIT ${limit}
//   `;

//   return JSON.parse(JSON.stringify(results));
// }

export async function getSearchedProductSuggestions(
  query: string,
  limit: number = 5,
) {
  const searchTerm = query.trim().replace(/أ|إ|آ/g, "ا");
  if (searchTerm.length < 3) return [];

  const term1 = searchTerm;
  const term2 = searchTerm.slice(1);
  const term3 = searchTerm.slice(0, -1);

  const results = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: term1 } },
        { name: { contains: term2 } },
        { name: { contains: term3 } },
      ],
    },
    select: {
      id: true,
      name: true,
      slug: true,
      shortDesc: true,
      images: true,
      price: true,
    },
    orderBy: {
      name: "asc",
    },
    take: limit,
  });

  return JSON.parse(JSON.stringify(results)); // Prisma automatically parses JSON fields
}

export async function searchProducts(
  query: string,
  page: number = 1,
  limit: number = RES_PER_PAGE,
) {
  // Length cap — prevent absurdly long queries
  const raw = query.trim().slice(0, 100);

  // Strip any HTML tags in case someone bypasses the frontend
  const sanitized = raw.replace(/<[^>]*>/g, "");

  const searchTerm = sanitized.replace(/أ|إ|آ/g, "ا");

  if (searchTerm.length < 2) return { results: [], totalCount: 0 };

  const term1 = searchTerm;
  const term2 = searchTerm.slice(1);
  const term3 = searchTerm.slice(0, -1);

  const where = {
    OR: [
      { name: { contains: term1 } },
      { name: { contains: term2 } },
      { name: { contains: term3 } },
      { shortDesc: { contains: term1 } },
    ],
  };

  const [results, totalCount] = await prisma.$transaction([
    prisma.product.findMany({
      where,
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
        stock: true,
        isTodayOffer: true,
      },
      orderBy: {
        name: "asc",
      },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    results: JSON.parse(JSON.stringify(results)),
    totalCount,
  };
}
