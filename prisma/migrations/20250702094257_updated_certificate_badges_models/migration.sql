-- AlterTable
ALTER TABLE "badges" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "certificates" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedBy" VARCHAR(150);

-- AlterTable
ALTER TABLE "user_badges" ADD COLUMN     "createdBy" VARCHAR(150),
ADD COLUMN     "updatedBy" VARCHAR(150);
