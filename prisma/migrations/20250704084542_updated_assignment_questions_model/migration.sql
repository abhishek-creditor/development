/*
  Warnings:

  - The `minimum_words` column on the `assignment_questions` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `maximum_words` column on the `assignment_questions` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "assignment_questions" DROP COLUMN "minimum_words",
ADD COLUMN     "minimum_words" INTEGER,
DROP COLUMN "maximum_words",
ADD COLUMN     "maximum_words" INTEGER;

-- AlterTable
ALTER TABLE "assignments" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "debate_response" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "debates" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "engagement" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "essays" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "question_options" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMPTZ(6);
