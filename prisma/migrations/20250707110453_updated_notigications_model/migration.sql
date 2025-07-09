/*
  Warnings:

  - You are about to drop the column `data` on the `notifications` table. All the data in the column will be lost.
  - You are about to alter the column `type` on the `notifications` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.

*/
-- AlterTable
ALTER TABLE "notifications" DROP COLUMN "data",
ADD COLUMN     "email_sent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "related_id" TEXT,
ALTER COLUMN "type" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "updated_at" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_related_id_fkey" FOREIGN KEY ("related_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
