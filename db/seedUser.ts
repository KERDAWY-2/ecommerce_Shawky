import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcrypt-ts-edge";

const prisma = new PrismaClient();

async function main() {
  const phoneNumber = "01126250155";
  const plainPassword = "Mariam@1234";

  // Hash the password before inserting
  const hashedPassword = hashSync(plainPassword, 10);

  // Upsert ensures no duplication if you re-run the seed
  const admin = await prisma.user.upsert({
    where: { phoneNumber },
    update: {},
    create: {
      name: "Admin User",
      phoneNumber,
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Admin user created or already exists:");
  console.log(admin);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding admin:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

//   import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// async function showIndexes() {
//   // ProductAttribute indexes
//   const productAttributeIndexes = await prisma.$queryRaw`
//     SHOW INDEX FROM ProductAttribute
//   `;
//   console.log("ProductAttribute indexes:", productAttributeIndexes);

//   // Product indexes
//   const productIndexes = await prisma.$queryRaw`
//     SHOW INDEX FROM Product
//   `;
//   console.log("Product indexes:", productIndexes);
// }

// showIndexes().finally(() => prisma.$disconnect());
