const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
exports.createTicket = (data) => {
  return prisma.supportTicket.create({ data });
};
exports.getTicketsByStudent = (student_id) => {
  return prisma.supportTicket.findMany({
    where: { student_id },
    include: { replies: true },
  });
};
exports.getAllTickets = () => {
  return prisma.supportTicket.findMany({
    include: {
      student: true,
      replies: {
        include: { sender: true }
      }
    }
  });
};
exports.addReply = (data) => {
  return prisma.ticketReply.create({ data });
};