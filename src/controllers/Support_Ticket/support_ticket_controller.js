const dao = require('../../dao/support/support_ticket._Dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const { sendMail } = require('../../utils/mail.js');
const messages = require('../../utils/messages');
const {
  createTicketSchema,
  addReplySchema,
} = require('../../validator/supportTicketValidation');
exports.createTicket = async (req, res) => {
  try {
    const student_id = req.user.id;
    const { error, value } = createTicketSchema.validate(req.body);
    if (error) {
      return errorResponse(req, res, 400, error.details[0].message);
    }

    const attachmentUrls = req.files?.map(file => file.path) || [];

    const ticket = await dao.createTicket({
      student_id,
      ...value,
      attachments: JSON.stringify(attachmentUrls),
    });

    return successResponse(req, res, ticket, 201, messages.TICKET_CREATED_SUCCESS);
  } catch (error) {
    console.error('Ticket Creation Error:', error);
    return errorResponse(req, res, 500, messages.TICKET_CREATION_FAILED);
  }
};

exports.getTicketsByStudent = async (req, res) => {
  try {
    const student_id = req.user.id;
    const tickets = await dao.getTicketsByStudent(student_id);
    return successResponse(req, res, tickets, 200, messages.TICKET_FETCHED_SUCCESS);
  } catch (err) {
    console.error('Get Tickets Error:', err);
    return errorResponse(req, res, 500, messages.TICKET_FETCH_FAILED);
  }
};


exports.getAllTickets = async (req, res) => {
  try {
    const tickets = await dao.getAllTickets();
    return successResponse(req, res, tickets, 200, messages.ALL_TICKETS_FETCHED);
  } catch (err) {
    console.error('Get All Tickets Error:', err);
    return errorResponse(req, res, 500, messages.ALL_TICKETS_FAILED);
  }
};


exports.addReply = async (req, res) => {
  try {
    const { ticket_id } = req.params;

   
    const { error, value } = addReplySchema.validate(req.body);
    if (error) {
      return errorResponse(req, res, 400, error.details[0].message);
    }

    const sender_id = req.user.id;

    const reply = await dao.addReply({
      ticket_id,
      sender_id,
      ...value,
    });
    
      const ticket = await dao.getTicketById(ticket_id);
    if (ticket?.student?.email) {
      const emailSubject = `Reply to Your Support Ticket #${ticket_id}`;
      const emailBody = `
Hi ${ticket.student.first_name || 'User'},

Our admin has replied to your support ticket.

Reply:
${value.message}

You can check your ticket here: https://lmsathena.com/login

Thanks,
Creditor Academy Team
`;
      await sendMail(ticket.student.email, emailSubject, emailBody);
    }

    return successResponse(req, res, reply, 200, messages.REPLY_ADDED_SUCCESS);
  } catch (err) {
    console.error('Add Reply Error:', err);
    return errorResponse(req, res, 500, messages.REPLY_ADD_FAILED);
  }
};
exports.updateTicketStatus = async (req, res) => {
  try {
    const { ticket_id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
    if (!allowedStatuses.includes(status)) {
      return errorResponse(req, res, 400, messages.INVALID_TICKET_STATUS);
    }

    const updatedTicket = await dao.updateTicketStatus(ticket_id, status);
    return successResponse(req, res, updatedTicket, 200, messages.TICKET_STATUS_UPDATED);
  } catch (err) {
    console.error('Update Ticket Status Error:', err);
    return errorResponse(req, res, 500, messages.TICKET_STATUS_UPDATE_FAILED);
  }
};
