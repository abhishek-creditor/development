/*
  Warnings:

  - You are about to drop the column `support_id` on the `engagement` table. All the data in the column will be lost.
  - You are about to drop the `debate_statements` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `debate_supports` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `debate_votes` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[res_id,user_id]` on the table `engagement` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `res_id` to the `engagement` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "debate_statements" DROP CONSTRAINT "debate_statements_debate_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_statements" DROP CONSTRAINT "debate_statements_user_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_supports" DROP CONSTRAINT "debate_supports_debate_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_supports" DROP CONSTRAINT "debate_supports_statement_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_supports" DROP CONSTRAINT "debate_supports_user_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_votes" DROP CONSTRAINT "debate_votes_debate_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_votes" DROP CONSTRAINT "debate_votes_statement_id_fkey";

-- DropForeignKey
ALTER TABLE "debate_votes" DROP CONSTRAINT "debate_votes_user_id_fkey";

-- DropForeignKey
ALTER TABLE "engagement" DROP CONSTRAINT "engagement_support_id_fkey";

-- DropIndex
DROP INDEX "engagement_support_id_idx";

-- DropIndex
DROP INDEX "engagement_support_id_user_id_key";

-- AlterTable
ALTER TABLE "engagement" DROP COLUMN "support_id",
ADD COLUMN     "res_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "debate_statements";

-- DropTable
DROP TABLE "debate_supports";

-- DropTable
DROP TABLE "debate_votes";

-- CreateTable
CREATE TABLE "debate_response" (
    "id" TEXT NOT NULL,
    "debate_id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "debate_response_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "debate_response_debate_id_idx" ON "debate_response"("debate_id");

-- CreateIndex
CREATE INDEX "engagement_res_id_idx" ON "engagement"("res_id");

-- CreateIndex
CREATE UNIQUE INDEX "engagement_res_id_user_id_key" ON "engagement"("res_id", "user_id");

-- AddForeignKey
ALTER TABLE "debate_response" ADD CONSTRAINT "debate_response_debate_id_fkey" FOREIGN KEY ("debate_id") REFERENCES "debates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "debate_response" ADD CONSTRAINT "debate_response_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "engagement" ADD CONSTRAINT "engagement_res_id_fkey" FOREIGN KEY ("res_id") REFERENCES "debate_response"("id") ON DELETE CASCADE ON UPDATE CASCADE;
