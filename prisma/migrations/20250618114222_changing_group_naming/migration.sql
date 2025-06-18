/*
  Warnings:

  - You are about to drop the `GroupMessage` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "GroupMessage";

-- CreateTable
CREATE TABLE "group_message" (
    "id" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" "MessageType" NOT NULL DEFAULT 'TEXT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isPinned" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "group_message_pkey" PRIMARY KEY ("id")
);
