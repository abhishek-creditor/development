/*
  Warnings:

  - You are about to drop the `block_types` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `lesson_blocks` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `templates` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."lesson_blocks" DROP CONSTRAINT "lesson_blocks_block_type_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."lesson_blocks" DROP CONSTRAINT "lesson_blocks_lesson_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."lesson_blocks" DROP CONSTRAINT "lesson_blocks_template_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."templates" DROP CONSTRAINT "templates_block_type_id_fkey";

-- DropTable
DROP TABLE "public"."block_types";

-- DropTable
DROP TABLE "public"."lesson_blocks";

-- DropTable
DROP TABLE "public"."templates";

-- CreateTable
CREATE TABLE "public"."lesson_contents" (
    "id" TEXT NOT NULL,
    "lesson_id" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lesson_contents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "lesson_contents_lesson_id_key" ON "public"."lesson_contents"("lesson_id");

-- AddForeignKey
ALTER TABLE "public"."lesson_contents" ADD CONSTRAINT "lesson_contents_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "public"."lessons"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
