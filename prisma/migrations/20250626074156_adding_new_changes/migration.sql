/*
  Warnings:

  - The `status` column on the `user_quiz_attempts` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `lesson_resource` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "AssessmentStatus" AS ENUM ('PENDING', 'COMPLETED', 'NOT_ATTEMPTED');

-- CreateEnum
CREATE TYPE "EssayGradingStatus" AS ENUM ('GRADED', 'PENDING');

-- AlterEnum
ALTER TYPE "OrderStatus" ADD VALUE 'NOT_ATTEMPTED';

-- DropForeignKey
ALTER TABLE "lesson_resource" DROP CONSTRAINT "lesson_resource_lesson_id_fkey";

-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "catalogs" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "courses" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "debates" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "event" ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "groups" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "lessons" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "modules" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "order_items" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "quiz_questions" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "question_score" INTEGER,
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "quizzes" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "units" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "user_quiz_attempts" DROP COLUMN "status",
ADD COLUMN     "status" "AssessmentStatus" NOT NULL DEFAULT 'NOT_ATTEMPTED';

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- DropTable
DROP TABLE "lesson_resource";

-- DropEnum
DROP TYPE "UserQuizStatus";

-- CreateTable
CREATE TABLE "resource" (
    "id" TEXT NOT NULL,
    "group_id" TEXT,
    "course_id" TEXT,
    "uploaded_by" TEXT NOT NULL,
    "resource_type" "ResourceType" NOT NULL,
    "url" VARCHAR(300) NOT NULL,
    "description" TEXT,
    "is_preview" BOOLEAN NOT NULL DEFAULT false,
    "duration" INTEGER,
    "file_size" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "essays" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(150) NOT NULL,
    "description" VARCHAR(400) NOT NULL,
    "max_points" INTEGER NOT NULL,
    "time_limit" INTEGER NOT NULL,
    "word_limit" INTEGER NOT NULL,
    "difficulty" "Difficulty" NOT NULL DEFAULT 'EASY',
    "essay_topic" VARCHAR(400) NOT NULL,
    "passing_score" INTEGER NOT NULL DEFAULT 50,
    "instructions" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "start_date" TIMESTAMP(3),
    "end_date" TIMESTAMP(3),
    "created_by" TEXT NOT NULL,
    "updated_by" TEXT NOT NULL,
    "module_id" TEXT NOT NULL,

    CONSTRAINT "essays_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "essay_submissions" (
    "id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "essay_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "time_spent" INTEGER NOT NULL,
    "submission_status" "AssessmentStatus" NOT NULL DEFAULT 'PENDING',
    "grading_status" "EssayGradingStatus" NOT NULL DEFAULT 'PENDING',
    "score" INTEGER NOT NULL,

    CONSTRAINT "essay_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "resource_group_id_idx" ON "resource"("group_id");

-- CreateIndex
CREATE INDEX "resource_course_id_idx" ON "resource"("course_id");

-- CreateIndex
CREATE INDEX "resource_resource_type_idx" ON "resource"("resource_type");

-- CreateIndex
CREATE UNIQUE INDEX "essay_submissions_essay_id_student_id_key" ON "essay_submissions"("essay_id", "student_id");

-- CreateIndex
CREATE INDEX "notifications_user_id_idx" ON "notifications"("user_id");

-- AddForeignKey
ALTER TABLE "resource" ADD CONSTRAINT "resource_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resource" ADD CONSTRAINT "resource_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "essays" ADD CONSTRAINT "essays_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "modules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "essay_submissions" ADD CONSTRAINT "essay_submissions_essay_id_fkey" FOREIGN KEY ("essay_id") REFERENCES "essays"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "essay_submissions" ADD CONSTRAINT "essay_submissions_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
