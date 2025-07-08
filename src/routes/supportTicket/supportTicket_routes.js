const express = require('express');
const router = express.Router();

const {
  createTicket,
  getTicketsByStudent,
  getAllTickets,
  addReply
} = require('../../controllers/supportTicket/supportTicket_controller');

const { ticketUpload } = require('../../middleware/uploadMiddleware');
const { auth } = require('../../middleware/auth'); 

router.post('/', auth, ticketUpload.array('attachments', 5), createTicket);
router.get('/user/me', auth, getTicketsByStudent);
router.post('/reply/:ticket_id', auth, addReply);
router.get('/', auth, getAllTickets);
router.post('/admin/reply/:ticket_id', auth, addReply);
module.exports = router;
