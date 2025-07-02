const dao = require('../../dao/SupportTicket/supportTicket.dao');
const { successResponse, errorResponse } = require('../../utils/apiResponse');
exports.createTicket = async (req, res) => {
  try {
    const { category, priority, subject, description } = req.body;
    const student_id = req.user.user_id;
    const attachments = req.files?.map(file => file.path) || [];
    const ticket = await dao.createTicket({
      student_id,
      category,
      priority,
      subject,
      description,
      attachments: JSON.stringify(attachments),
    });
    return successResponse(res, ticket);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};
exports.getTicketsByStudent = async (req, res) => {
  try {
    const student_id = req.user.user_id;
    const tickets = await dao.getTicketsByStudent(student_id);
    return successResponse(res, tickets);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};
exports.getAllTickets = async (req, res) => {
  try {
    if (!['ADMIN', 'INSTRUCTOR'].includes(req.user.role)) {
      return errorResponse(res, 'Unauthorized access', 403);
    }
    const tickets = await dao.getAllTickets();
    return successResponse(res, tickets);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

exports.addReply = async (req, res) => {
  try {
    const { ticket_id } = req.params;
    const { message } = req.body;
    const sender_id = req.user.user_id;

    const reply = await dao.addReply({
      ticket_id,
      sender_id,
      message,
    });

    return successResponse(res, reply);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};
