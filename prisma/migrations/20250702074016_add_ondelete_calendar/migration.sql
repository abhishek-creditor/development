-- DropForeignKey
ALTER TABLE "event_participant" DROP CONSTRAINT "event_participant_userId_fkey";

-- DropForeignKey
ALTER TABLE "recurrence_rule" DROP CONSTRAINT "recurrence_rule_eventId_fkey";

-- DropForeignKey
ALTER TABLE "reminder" DROP CONSTRAINT "reminder_eventId_fkey";

-- AddForeignKey
ALTER TABLE "recurrence_rule" ADD CONSTRAINT "recurrence_rule_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "event_participant" ADD CONSTRAINT "event_participant_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reminder" ADD CONSTRAINT "reminder_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
