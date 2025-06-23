const express = require('express');
const router = express.Router();
const remindersController = require('../../../controllers/calendar/reminders/reminders.controller');

router.post('/:id/reminders', remindersController.addReminder);
router.delete('/:eventId/reminders/:reminderId', remindersController.deleteReminder);

module.exports = router;
