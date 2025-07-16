-- AlterTable
ALTER TABLE "assignment_submission" ADD COLUMN     "last_accessed" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "debate_participants" ADD COLUMN     "last_accessed" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "essay_submissions" ADD COLUMN     "last_accessed" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "user_lesson_progress" ADD COLUMN     "last_accessed" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "user_module_progress" ADD COLUMN     "estimated_time" INTEGER,
ADD COLUMN     "last_accessed" TIMESTAMP(3),
ADD COLUMN     "time_spent" INTEGER;

-- AlterTable
ALTER TABLE "user_quiz_attempts" ADD COLUMN     "last_accessed" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "user_course_progress" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "progress" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "completed_at" TIMESTAMP(3),
    "estimated_time" INTEGER,
    "time_spent" INTEGER,
    "last_accessed" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_course_progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "user_course_progress_user_id_idx" ON "user_course_progress"("user_id");

-- CreateIndex
CREATE INDEX "user_course_progress_course_id_idx" ON "user_course_progress"("course_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_course_progress_user_id_course_id_key" ON "user_course_progress"("user_id", "course_id");

-- AddForeignKey
ALTER TABLE "user_course_progress" ADD CONSTRAINT "user_course_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_course_progress" ADD CONSTRAINT "user_course_progress_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
