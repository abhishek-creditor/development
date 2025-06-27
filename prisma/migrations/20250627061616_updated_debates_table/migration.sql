-- AlterTable
ALTER TABLE "debate_response" ADD COLUMN     "feedback" TEXT,
ADD COLUMN     "marks" INTEGER;

-- AlterTable
ALTER TABLE "debates" ADD COLUMN     "instruction" JSONB;
