 const prisma = require("../../config/prismaClient"); 

module.exports = {
  // Event operations
  async createEvent(data) {
    return await prisma.event.create({ data });
  },
  async getAllEvents(filters) {
    return await prisma.event.findMany({ where: filters });
  },
  async getEventById(id) {
    return await prisma.event.findUnique({ where: { id } });
  },
  async updateEvent(id, data) {
    return await prisma.event.update({ where: { id }, data });
  },
  async deleteEvent(id) {
    return await prisma.event.delete({ where: { id } });
  },

  // RecurrenceRule
  async getRecurrenceRule(id) {
    return await prisma.recurrenceRule.findUnique({ where: { id } });
  },

  // Participants
  async addParticipant(data) {
    return await prisma.eventParticipant.create({ data });
  },
  async getParticipantsByEvent(eventId) {
    return await prisma.eventParticipant.findMany({ where: { eventId } });
  },
  async removeParticipant(id) {
    return await prisma.eventParticipant.delete({ where: { id } });
  },

  // Reminders
  async createReminder(data) {
    return await prisma.reminder.create({ data });
  },
  async getRemindersByEvent(eventId) {
    return await prisma.reminder.findMany({ where: { eventId } });
  },
  async deleteReminder(id) {
    return await prisma.reminder.delete({ where: { id } });
  }
};
