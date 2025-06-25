

// dao/calendarDao.js
const { prisma } = require('../../config/prismaClient');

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
   async getEvent(id) {
    return await prisma.event.findUnique({ where: { id } });
  },
  async getEventsByGroupId(groupId) {
  return await prisma.event.findMany({
    where: { groupId },
    include: {
      creator: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          email: true
        }
      },
      participants: {
        include: {
          user: {
            select: {
              id: true,
              first_name: true,
              last_name: true,
              email: true
            }
          }
        }
      },
      reminders: true
    }
  });
},

  // Participants
  async addParticipants(eventId, participants) {
    return await prisma.$transaction(
      participants.map(p =>
        prisma.eventParticipant.upsert({
          where: {
            eventId_userId: {
              eventId,
              userId: p.userId
            }
          },
          update: { role: p.role },
          create: {
            eventId,
            userId: p.userId,
            role: p.role
          }
        })
      )
    );
  },

  async addSingleParticipant(eventId, userId, role) {
    return await prisma.eventParticipant.upsert({
      where: {
        eventId_userId: {
          eventId,
          userId
        }
      },
      update: { role },
      create: {
        eventId,
        userId,
        role
      },
      include: {
        user: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true
          }
        }
      }
    });
  },

  async getParticipants(eventId) {
    return await prisma.eventParticipant.findMany({
      where: { eventId },
      include: {
        user: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true
          }
        }
      }
    });
  },

   async removeParticipant(eventId, userId) {
     return await prisma.eventParticipant.delete({
       where: {
         eventId_userId: {
           eventId,
           userId
         }
       }
     });
   },

  async getEvent(eventId) {
     return await prisma.event.findUnique({ where: { id: eventId } });
   },
   async getUser(userId) {
     return await prisma.users.findUnique({ where: { id: userId } });
   },

   // Reminders
async createReminder(data) {
  return await prisma.reminder.create({ data });
},
async getRemindersByEvent(eventId) {
  return await prisma.reminder.findMany({ where: { eventId } });
},
async getRemindersByUser(userId) {
  return await prisma.reminder.findMany({ where: { userId } });
},
async getAllReminders() {
  return await prisma.reminder.findMany();
},
async deleteReminder(id) {
  return await prisma.reminder.delete({ where: { id } });
}

};
