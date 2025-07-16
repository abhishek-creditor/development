const dao = require('../../dao/support/support_ticket._Dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
const messages = require('../../utils/messages');
exports.createTicket = async (req, res) => {
  try {
    const student_id = req.user.id;
    const { category, priority, subject, description } = req.body;
    const attachmentUrls = req.files?.map(file => file.path) || [];
    const ticket = await dao.createTicket({
      student_id,
      category,
      priority,
      subject,
      description,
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
    console.error(' Get All Tickets Error:', err);
    return errorResponse(req, res, 500, messages.ALL_TICKETS_FAILED);
  }
};
exports.addReply = async (req, res) => {
  try {
    const { ticket_id } = req.params;
    const { message } = req.body;
    const sender_id = req.user.id;

    const reply = await dao.addReply({
      ticket_id,
      sender_id,
      message,
    });
    return successResponse(req, res, reply, 200, messages.REPLY_ADDED_SUCCESS);
  } catch (err) {
    console.error('Add Reply Error:', err);
    return errorResponse(req, res, 500, messages.REPLY_ADD_FAILED);
  }
};
