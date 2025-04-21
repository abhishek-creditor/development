/*
  Warnings:

  - You are about to drop the column `instructor` on the `courses` table. All the data in the column will be lost.
  - You are about to drop the column `module_id` on the `lessons` table. All the data in the column will be lost.
  - You are about to drop the column `quantity` on the `order_items` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `orders` table. All the data in the column will be lost.
  - The `status` column on the `user_pillar_access` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `joined_at` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `ContactModel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Question` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Section` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `instructor_id` to the `courses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `unit_id` to the `lessons` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'COMPLETED', 'CANCELLED', 'FAILED');

-- CreateEnum
CREATE TYPE "PillarStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "AccessStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'CANCELLED');

-- DropForeignKey
ALTER TABLE "Question" DROP CONSTRAINT "Question_section_id_fkey";

-- DropForeignKey
ALTER TABLE "lessons" DROP CONSTRAINT "lessons_module_id_fkey";

-- DropForeignKey
ALTER TABLE "modules" DROP CONSTRAINT "modules_course_id_fkey";

-- AlterTable
ALTER TABLE "courses" DROP COLUMN "instructor",
ADD COLUMN     "category" VARCHAR(50),
ADD COLUMN     "course_status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
ADD COLUMN     "estimated_duration" INTEGER,
ADD COLUMN     "instructor_id" VARCHAR(100) NOT NULL;

-- AlterTable
ALTER TABLE "lesson_resource" ADD COLUMN     "file_size" INTEGER;

-- AlterTable
ALTER TABLE "lessons" DROP COLUMN "module_id",
ADD COLUMN     "lesson_status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
ADD COLUMN     "unit_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "modules" ADD COLUMN     "estimated_duration" INTEGER,
ADD COLUMN     "module_status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "order_items" DROP COLUMN "quantity";

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "status",
ADD COLUMN     "order_status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "payment_id" VARCHAR(150),
ADD COLUMN     "payment_method" VARCHAR(100);

-- AlterTable
ALTER TABLE "pillars" ADD COLUMN     "category" VARCHAR(50),
ADD COLUMN     "pillar_status" "PillarStatus" NOT NULL DEFAULT 'ACTIVE',
ADD COLUMN     "thumbnail" VARCHAR(300);

-- AlterTable
ALTER TABLE "user_lesson_progress" ADD COLUMN     "progress" INTEGER DEFAULT 0,
ADD COLUMN     "time_spent" INTEGER;

-- AlterTable
ALTER TABLE "user_pillar_access" ADD COLUMN     "auto_renew" BOOLEAN DEFAULT false,
ADD COLUMN     "payment_id" VARCHAR(150),
DROP COLUMN "status",
ADD COLUMN     "status" "AccessStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "users" DROP COLUMN "joined_at";

-- DropTable
DROP TABLE "ContactModel";

-- DropTable
DROP TABLE "Question";

-- DropTable
DROP TABLE "Section";

-- CreateTable
CREATE TABLE "units" (
    "id" TEXT NOT NULL,
    "module_id" TEXT NOT NULL,
    "title" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "order" INTEGER NOT NULL,
    "unit_status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chatbot_sections" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatbot_sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chatbot_questions" (
    "id" TEXT NOT NULL,
    "section_id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "response" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatbot_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contactus" (
    "id" TEXT NOT NULL,
    "first_name" VARCHAR(50) NOT NULL,
    "last_name" VARCHAR(50) NOT NULL,
    "phone" TEXT NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "message" VARCHAR(300) NOT NULL,

    CONSTRAINT "contactus_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "units_module_id_idx" ON "units"("module_id");

-- CreateIndex
CREATE UNIQUE INDEX "chatbot_sections_name_key" ON "chatbot_sections"("name");

-- CreateIndex
CREATE INDEX "courses_pillar_id_idx" ON "courses"("pillar_id");

-- CreateIndex
CREATE INDEX "lessons_unit_id_idx" ON "lessons"("unit_id");

-- CreateIndex
CREATE INDEX "modules_course_id_idx" ON "modules"("course_id");

-- CreateIndex
CREATE INDEX "order_items_order_id_idx" ON "order_items"("order_id");

-- CreateIndex
CREATE INDEX "order_items_pillar_id_idx" ON "order_items"("pillar_id");

-- CreateIndex
CREATE INDEX "orders_order_date_idx" ON "orders"("order_date");

-- CreateIndex
CREATE INDEX "user_lesson_progress_user_id_idx" ON "user_lesson_progress"("user_id");

-- CreateIndex
CREATE INDEX "user_lesson_progress_lesson_id_idx" ON "user_lesson_progress"("lesson_id");

-- CreateIndex
CREATE INDEX "user_pillar_access_user_id_idx" ON "user_pillar_access"("user_id");

-- CreateIndex
CREATE INDEX "user_pillar_access_pillar_id_idx" ON "user_pillar_access"("pillar_id");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "users_last_login_idx" ON "users"("last_login");

-- AddForeignKey
ALTER TABLE "courses" ADD CONSTRAINT "courses_instructor_id_fkey" FOREIGN KEY ("instructor_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "modules" ADD CONSTRAINT "modules_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "units" ADD CONSTRAINT "units_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_unit_id_fkey" FOREIGN KEY ("unit_id") REFERENCES "units"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatbot_questions" ADD CONSTRAINT "chatbot_questions_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "chatbot_sections"("id") ON DELETE CASCADE ON UPDATE CASCADE;
