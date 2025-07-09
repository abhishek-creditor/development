-- AlterTable
ALTER TABLE "assignment_submission" ALTER COLUMN "additional_notes" DROP NOT NULL,
ALTER COLUMN "feedback" DROP NOT NULL,
ALTER COLUMN "score" DROP NOT NULL;

-- AlterTable
ALTER TABLE "essay_submissions" ALTER COLUMN "score" DROP NOT NULL,
ALTER COLUMN "feedback" DROP NOT NULL;
