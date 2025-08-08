/*
  Warnings:

  - A unique constraint covering the columns `[sessionCartId,userId]` on the table `Cart` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Cart_sessionCartId_userId_key" ON "Cart"("sessionCartId", "userId");
