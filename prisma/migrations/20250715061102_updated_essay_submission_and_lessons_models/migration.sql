/*
  Warnings:

  - Added the required column `time_spent` to the `essay_submissions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "essay_submissions" ADD COLUMN     "time_spent" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "lessons" ADD COLUMN     "estimated_duration" INTEGER;
