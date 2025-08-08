/*
  Warnings:

  - You are about to drop the column `isActive` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `isFeatured` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "isActive",
DROP COLUMN "isFeatured",
ADD COLUMN     "isTodayOffer" BOOLEAN NOT NULL DEFAULT false;
