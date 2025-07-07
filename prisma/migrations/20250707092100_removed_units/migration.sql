/*
  Warnings:

  - You are about to drop the column `unit_id` on the `lessons` table. All the data in the column will be lost.
  - You are about to drop the `units` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `module_id` to the `lessons` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "lessons" DROP CONSTRAINT "lessons_unit_id_fkey";

-- DropForeignKey
ALTER TABLE "units" DROP CONSTRAINT "units_module_id_fkey";

-- DropIndex
DROP INDEX "lessons_unit_id_idx";

-- AlterTable
ALTER TABLE "lessons" DROP COLUMN "unit_id",
ADD COLUMN     "module_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "units";

-- AddForeignKey
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "modules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
