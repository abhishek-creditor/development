-- CreateEnum
CREATE TYPE "CatalogCategory" AS ENUM ('STARTER', 'PREMIUM');

-- AlterTable
ALTER TABLE "catalogs" ADD COLUMN     "category" "CatalogCategory" NOT NULL DEFAULT 'STARTER',
ADD COLUMN     "order" INTEGER;
