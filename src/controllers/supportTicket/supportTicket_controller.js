const dao = require('../../dao/SupportTicket/supportTicket.dao'); 
const { successResponse, errorResponse } = require('../../utils/apiResponse');
exports.createTicket = async (req, res) => {
  try {
    const student_id = req.user.id;
    const { category, priority, subject, description } = req.body;
    const attachmentUrls = req.files.map(file => file.path);
    const ticket = await dao.createTicket({
      student_id,
      category,
      priority,
      subject,
      description,
      attachments: JSON.stringify(attachmentUrls),
    });
    return successResponse(res, ticket, 201, 'Support ticket created successfully');
  } catch (error) {
    console.error('❌ Ticket Creation Error:', error);
    return errorResponse(res, 500, 'Failed to create support ticket');
  }
};
exports.getTicketsByStudent = async (req, res) => {
  try {
    const student_id = req.user.id;
    const tickets = await dao.getTicketsByStudent(student_id);
    return successResponse(res, tickets);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};
exports.getAllTickets = async (req, res) => {
  try {
    const tickets = await dao.getAllTickets();
    return successResponse(res, tickets);
  } catch (err) {
    return errorResponse(res, 500, err.message);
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
    return successResponse(res, reply);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};
