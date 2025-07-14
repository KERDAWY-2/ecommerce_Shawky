/*
  Warnings:

  - The `role` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('User', 'DATA_ENTRY', 'ADMIN');

-- AlterTable
ALTER TABLE "Attribute" ALTER COLUMN "type" SET DEFAULT 'SELECT';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "role",
ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'User';
