/*
  Warnings:

  - You are about to drop the column `options` on the `quiz_questions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."quiz_questions" DROP COLUMN "options";

-- CreateTable
CREATE TABLE "public"."assets" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category_id" TEXT NOT NULL,
    "uploaded_by" TEXT,
    "url" TEXT NOT NULL,
    "file_size" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."asset_category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "asset_category_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."assets" ADD CONSTRAINT "assets_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."asset_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
