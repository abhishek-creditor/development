/*
  Warnings:

  - The values [NOT_ATTEMPTED] on the enum `AssessmentStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the `user_logins` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `category` to the `badges` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "BadgeCategoryEnum" AS ENUM ('COMPLETION', 'EXCELLENCE', 'ONE_TIME', 'PARTICIPATION', 'CUSTOM');

-- AlterEnum
BEGIN;
CREATE TYPE "AssessmentStatus_new" AS ENUM ('PENDING', 'COMPLETED');
ALTER TABLE "user_quiz_attempts" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "user_quiz_attempts" ALTER COLUMN "status" TYPE "AssessmentStatus_new" USING ("status"::text::"AssessmentStatus_new");
ALTER TYPE "AssessmentStatus" RENAME TO "AssessmentStatus_old";
ALTER TYPE "AssessmentStatus_new" RENAME TO "AssessmentStatus";
DROP TYPE "AssessmentStatus_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "user_logins" DROP CONSTRAINT "user_logins_user_id_fkey";

-- AlterTable
ALTER TABLE "badges" ADD COLUMN     "category" "BadgeCategoryEnum" NOT NULL;

-- AlterTable
ALTER TABLE "user_quiz_attempts" ALTER COLUMN "status" DROP DEFAULT;

-- DropTable
DROP TABLE "user_logins";
