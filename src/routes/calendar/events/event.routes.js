const express = require('express');
const router = express.Router();
const controller = require('../../../controllers/calendar/events/event.controller');

// Create Event
router.post('/', controller.createEvent);

// Get Events (with optional filters)
router.get('/', controller.getAllEvents);

// Get Event by ID
router.get('/:id', controller.getEventById);

// Update Event
router.patch('/:id', controller.updateEvent);

// Delete Event
router.delete('/:id', controller.deleteEvent);
//get all the events for a particular group
router.get('/groupevent/:groupId', controller.getEventsByGroup);

// Uncomment if recurrence/export needed
// router.get('/:id/recurrence', controller.getRecurrenceRule);
// router.get('/:id/export', controller.exportICal);

module.exports = router;
