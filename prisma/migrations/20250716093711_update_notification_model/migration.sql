-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "assignment_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "badges_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "catalog_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "certificates_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "course_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "debate_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "essay_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "event_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "groups_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "lesson_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "payment_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "quiz_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "resource_notification";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "ticket_notification";

-- AlterTable
ALTER TABLE "notifications" ADD COLUMN     "related_type" TEXT;

-- CreateIndex
CREATE INDEX "notifications_related_type_related_id_idx" ON "notifications"("related_type", "related_id");
