/*
  Warnings:

  - You are about to drop the column `threshold` on the `quizzes` table. All the data in the column will be lost.
  - You are about to drop the `Chat_message` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `conversation` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "QuestionType" AS ENUM ('MCQ', 'SCQ', 'TRUE_FALSE', 'ONE_WORD', 'FILL_UPS', 'DESCRIPTIVE', 'MATCHING');

-- CreateEnum
CREATE TYPE "UserQuizStatus" AS ENUM ('PENDING', 'COMPLETED', 'NOT_ATTEMPTED');

-- CreateEnum
CREATE TYPE "MessageType" AS ENUM ('TEXT', 'IMAGE', 'VIDEO', 'AUDIO', 'FILE');

-- DropForeignKey
ALTER TABLE "Chat_message" DROP CONSTRAINT "Chat_message_conversation_id_fkey";

-- DropForeignKey
ALTER TABLE "Chat_message" DROP CONSTRAINT "Chat_message_receiver_id_fkey";

-- DropForeignKey
ALTER TABLE "Chat_message" DROP CONSTRAINT "Chat_message_sender_id_fkey";

-- DropForeignKey
ALTER TABLE "catalog_courses" DROP CONSTRAINT "catalog_courses_course_id_fkey";

-- DropForeignKey
ALTER TABLE "conversation" DROP CONSTRAINT "conversation_user_id_fkey";

-- AlterTable
ALTER TABLE "quiz_questions" ADD COLUMN     "question_type" "QuestionType" NOT NULL DEFAULT 'MCQ',
ALTER COLUMN "options" DROP NOT NULL;

-- AlterTable
ALTER TABLE "quizzes" DROP COLUMN "threshold",
ADD COLUMN     "actions" JSONB,
ADD COLUMN     "max_score" INTEGER NOT NULL DEFAULT 100,
ADD COLUMN     "min_score" INTEGER NOT NULL DEFAULT 30,
ADD COLUMN     "time_estimate" INTEGER,
ALTER COLUMN "type" SET DEFAULT 'GENERAL';

-- AlterTable
ALTER TABLE "user_quiz_attempts" ADD COLUMN     "remarks" TEXT,
ADD COLUMN     "status" "UserQuizStatus" NOT NULL DEFAULT 'NOT_ATTEMPTED';

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "updated_at" DROP DEFAULT;

-- DropTable
DROP TABLE "Chat_message";

-- DropTable
DROP TABLE "conversation";

-- CreateTable
CREATE TABLE "question_options" (
    "id" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "text" VARCHAR(300) NOT NULL,
    "matchWith" VARCHAR(300),
    "isCorrect" BOOLEAN,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "question_options_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_question_responses" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "selected" JSONB NOT NULL,
    "isCorrect" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quiz_question_responses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_message" (
    "id" TEXT NOT NULL,
    "sender_id" TEXT NOT NULL,
    "receiver_id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "timeStamp" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "conversation_id" TEXT NOT NULL,

    CONSTRAINT "chat_message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GroupMessage" (
    "id" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" "MessageType" NOT NULL DEFAULT 'TEXT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isPinned" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "GroupMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "conversations" (
    "conv_id" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "user1_id" TEXT NOT NULL,
    "user2_id" TEXT NOT NULL,

    CONSTRAINT "conversations_pkey" PRIMARY KEY ("conv_id")
);

-- CreateIndex
CREATE INDEX "question_options_questionId_idx" ON "question_options"("questionId");

-- CreateIndex
CREATE INDEX "quiz_question_responses_attemptId_idx" ON "quiz_question_responses"("attemptId");

-- CreateIndex
CREATE INDEX "quiz_question_responses_questionId_idx" ON "quiz_question_responses"("questionId");

-- AddForeignKey
ALTER TABLE "catalog_courses" ADD CONSTRAINT "catalog_courses_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "question_options" ADD CONSTRAINT "question_options_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "quiz_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_question_responses" ADD CONSTRAINT "quiz_question_responses_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "user_quiz_attempts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_question_responses" ADD CONSTRAINT "quiz_question_responses_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "quiz_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_message" ADD CONSTRAINT "chat_message_conversation_id_fkey" FOREIGN KEY ("conversation_id") REFERENCES "conversations"("conv_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_message" ADD CONSTRAINT "chat_message_receiver_id_fkey" FOREIGN KEY ("receiver_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_message" ADD CONSTRAINT "chat_message_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_user1_id_fkey" FOREIGN KEY ("user1_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_user2_id_fkey" FOREIGN KEY ("user2_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
