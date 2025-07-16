/*
  Warnings:

  - You are about to drop the column `estimated_time` on the `user_course_progress` table. All the data in the column will be lost.
  - You are about to drop the column `estimated_time` on the `user_module_progress` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "assignment_submission" ADD COLUMN     "time_spent" INTEGER;

-- AlterTable
ALTER TABLE "debate_participants" ADD COLUMN     "time_spent" INTEGER;

-- AlterTable
ALTER TABLE "essay_submissions" ALTER COLUMN "time_spent" DROP NOT NULL;

-- AlterTable
ALTER TABLE "user_course_progress" DROP COLUMN "estimated_time";

-- AlterTable
ALTER TABLE "user_module_progress" DROP COLUMN "estimated_time";

-- AlterTable
ALTER TABLE "user_quiz_attempts" ADD COLUMN     "time_spent" INTEGER;
