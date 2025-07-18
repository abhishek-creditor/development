/*
  Warnings:

  - You are about to drop the column `createdBy` on the `groups` table. All the data in the column will be lost.
  - You are about to alter the column `created_by` on the `groups` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.

*/
-- AlterTable
ALTER TABLE "groups" DROP COLUMN "createdBy",
ALTER COLUMN "created_by" DROP NOT NULL,
ALTER COLUMN "created_by" SET DATA TYPE VARCHAR(150);

-- AlterTable
ALTER TABLE "user_quiz_attempts" ADD COLUMN     "submitted_at" TIMESTAMP(3);
