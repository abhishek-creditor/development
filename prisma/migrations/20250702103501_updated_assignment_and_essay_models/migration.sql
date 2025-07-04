/*
  Warnings:

  - You are about to drop the column `assignmentId` on the `assignment_submission` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `assignment_submission` table. All the data in the column will be lost.
  - You are about to drop the column `studentId` on the `assignment_submission` table. All the data in the column will be lost.
  - You are about to drop the column `submittedAt` on the `assignment_submission` table. All the data in the column will be lost.
  - You are about to drop the column `attempts` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `createdBy` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `instructorId` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `maxScore` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `moduleId` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `questions` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `sumissionRequirements` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `timeLimit` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `updatedBy` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `submission_status` on the `essay_submissions` table. All the data in the column will be lost.
  - You are about to drop the column `submittedAt` on the `essay_submissions` table. All the data in the column will be lost.
  - The `grading_status` column on the `essay_submissions` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `start_date` on the `essays` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[assignment_id,student_id]` on the table `assignment_submission` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `additional_notes` to the `assignment_submission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `assignment_id` to the `assignment_submission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `feedback` to the `assignment_submission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `score` to the `assignment_submission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `student_id` to the `assignment_submission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `created_by` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `module_id` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time_limit` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_by` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `instructions` on the `assignments` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `feedback` to the `essay_submissions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `word_count` to the `essay_submissions` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "GradingStatus" AS ENUM ('GRADED', 'PENDING');

-- DropForeignKey
ALTER TABLE "assignment_submission" DROP CONSTRAINT "assignment_submission_assignmentId_fkey";

-- DropForeignKey
ALTER TABLE "assignment_submission" DROP CONSTRAINT "assignment_submission_studentId_fkey";

-- DropForeignKey
ALTER TABLE "assignments" DROP CONSTRAINT "assignments_instructorId_fkey";

-- DropForeignKey
ALTER TABLE "assignments" DROP CONSTRAINT "assignments_moduleId_fkey";

-- DropIndex
DROP INDEX "assignment_submission_assignmentId_studentId_key";

-- AlterTable
ALTER TABLE "assignment_submission" DROP COLUMN "assignmentId",
DROP COLUMN "createdAt",
DROP COLUMN "studentId",
DROP COLUMN "submittedAt",
ADD COLUMN     "additional_notes" TEXT NOT NULL,
ADD COLUMN     "assignment_id" TEXT NOT NULL,
ADD COLUMN     "feedback" TEXT NOT NULL,
ADD COLUMN     "grading_status" "GradingStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "score" INTEGER NOT NULL,
ADD COLUMN     "student_id" TEXT NOT NULL,
ADD COLUMN     "submitted_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "assignments" DROP COLUMN "attempts",
DROP COLUMN "createdAt",
DROP COLUMN "createdBy",
DROP COLUMN "instructorId",
DROP COLUMN "maxScore",
DROP COLUMN "moduleId",
DROP COLUMN "questions",
DROP COLUMN "sumissionRequirements",
DROP COLUMN "timeLimit",
DROP COLUMN "updatedBy",
ADD COLUMN     "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "created_by" TEXT NOT NULL,
ADD COLUMN     "end_date" TIMESTAMP(3),
ADD COLUMN     "max_score" INTEGER NOT NULL DEFAULT 100,
ADD COLUMN     "module_id" TEXT NOT NULL,
ADD COLUMN     "time_limit" INTEGER NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_by" TEXT NOT NULL,
DROP COLUMN "instructions",
ADD COLUMN     "instructions" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "essay_submissions" DROP COLUMN "submission_status",
DROP COLUMN "submittedAt",
ADD COLUMN     "feedback" TEXT NOT NULL,
ADD COLUMN     "submitted_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "word_count" INTEGER NOT NULL,
DROP COLUMN "grading_status",
ADD COLUMN     "grading_status" "GradingStatus" NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "essays" DROP COLUMN "start_date";

-- DropEnum
DROP TYPE "EssayGradingStatus";

-- CreateTable
CREATE TABLE "assignment_questions" (
    "id" TEXT NOT NULL,
    "question_text" TEXT NOT NULL,
    "points" INTEGER NOT NULL,
    "minimum_words" TEXT,
    "maximum_words" TEXT,
    "assignment_id" TEXT NOT NULL,

    CONSTRAINT "assignment_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "assignment_submission_assignment_id_student_id_key" ON "assignment_submission"("assignment_id", "student_id");

-- AddForeignKey
ALTER TABLE "assignments" ADD CONSTRAINT "assignments_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "modules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_submission" ADD CONSTRAINT "assignment_submission_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_submission" ADD CONSTRAINT "assignment_submission_assignment_id_fkey" FOREIGN KEY ("assignment_id") REFERENCES "assignments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assignment_questions" ADD CONSTRAINT "assignment_questions_assignment_id_fkey" FOREIGN KEY ("assignment_id") REFERENCES "assignments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
