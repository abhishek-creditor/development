/*
  Warnings:

  - You are about to drop the column `lms_course_id` on the `courses` table. All the data in the column will be lost.
  - You are about to drop the column `lms_user_id` on the `users` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "courses_lms_course_id_key";

-- DropIndex
DROP INDEX "users_lms_user_id_key";

-- AlterTable
ALTER TABLE "courses" DROP COLUMN "lms_course_id";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "lms_user_id";
