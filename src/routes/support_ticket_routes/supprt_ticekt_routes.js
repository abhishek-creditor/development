const express = require('express');
const router = express.Router();

const {
  createTicket,
  getTicketsByStudent,
  getAllTickets,
  addReply,
  updateTicketStatus
} = require('../../controllers/Support_Ticket/support_ticket_controller');
 
const { ticketUpload } = require('../../middleware/uploadMiddleware');
const{verifyToken,accessTo}=require('../../middleware/authMiddleware');
// router.use(verifyToken);
router.post('/create',accessTo('learner','user'),ticketUpload.array('attachments',5), createTicket);
router.get('/user/me',accessTo('learner','user'), getTicketsByStudent);
router.post('/reply/:ticket_id',accessTo('admin'), addReply);
router.get('/',accessTo('admin'), getAllTickets);
router.post('/admin/reply/:ticket_id',accessTo('admin'),addReply);
router.patch('/status/:ticket_id', accessTo('admin'), updateTicketStatus);
module.exports = router;