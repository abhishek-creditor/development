/*
  Warnings:

  - You are about to drop the column `time_spent` on the `assignment_submission` table. All the data in the column will be lost.
  - You are about to drop the column `time_spent` on the `debate_participants` table. All the data in the column will be lost.
  - You are about to drop the column `time_spent` on the `essay_submissions` table. All the data in the column will be lost.
  - You are about to drop the column `time_spent` on the `user_lesson_progress` table. All the data in the column will be lost.
  - You are about to drop the column `time_spent` on the `user_module_progress` table. All the data in the column will be lost.
  - You are about to drop the column `time_spent` on the `user_quiz_attempts` table. All the data in the column will be lost.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ActivityAction" ADD VALUE 'USER_LOGIN';
ALTER TYPE "ActivityAction" ADD VALUE 'USER_LOGOUT';
ALTER TYPE "ActivityAction" ADD VALUE 'PROFILE_UPDATED';
ALTER TYPE "ActivityAction" ADD VALUE 'COURSE_COMPLETED';
ALTER TYPE "ActivityAction" ADD VALUE 'LESSON_COMPLETED';
ALTER TYPE "ActivityAction" ADD VALUE 'QUIZ_COMPLETED';
ALTER TYPE "ActivityAction" ADD VALUE 'ASSIGNMENT_SUBMITTED';
ALTER TYPE "ActivityAction" ADD VALUE 'DEBATE_SUBMITTED';
ALTER TYPE "ActivityAction" ADD VALUE 'CERTIFICATE_EARNED';
ALTER TYPE "ActivityAction" ADD VALUE 'BADGE_EARNED';

-- AlterTable
ALTER TABLE "assignment_submission" DROP COLUMN "time_spent";

-- AlterTable
ALTER TABLE "debate_participants" DROP COLUMN "time_spent";

-- AlterTable
ALTER TABLE "essay_submissions" DROP COLUMN "time_spent";

-- AlterTable
ALTER TABLE "user_lesson_progress" DROP COLUMN "time_spent";

-- AlterTable
ALTER TABLE "user_module_progress" DROP COLUMN "time_spent";

-- AlterTable
ALTER TABLE "user_quiz_attempts" DROP COLUMN "time_spent";
