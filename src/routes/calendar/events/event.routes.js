const express = require('express');
const router = express.Router();
const controller = require('../../../controllers/calendar/events/event.controller');
const {verifyToken, accessTo} = require('../../../middleware/authMiddleware');
const calendarDao = require('../../../dao/calendar/calendarDao');
router.use(verifyToken);

// Create Event(instructor)
router.post('/',accessTo('admin','instructor'),controller.createEvent);

// Get Events (with optional filters)
router.get('/', controller.getAllEvents); //accessTo('user','admin','instructor')


// Update Event
router.patch('/:id',accessTo('admin','instructor'), controller.updateEvent);

// Delete Event
router.delete('/:id', accessTo('admin','instructor'),controller.deleteEvent);

//get all the events for a particular group(not to be used in initial draft)
router.get('/groupevent/:groupId', accessTo('admin','instructor'),controller.getEventsByGroup);

//get all events related to a particular course(to be used in the current draft of athena)
router.get('/course-event/:courseId', controller.getEventsByCourse);

//get all events for a specific date
router.get('/date/:date', controller.getEventsByDate);

//recurrence - exception(allows deleting any occurrence of recurring event)
router.get('/:eventId/recurrence-exception',accessTo('admin','instructor'),controller.getRecurrenceExceptionsByEventId);
router.post('/:eventId/recurrence-exception',accessTo('admin','instructor'),controller.addRecurrenceException);
router.delete('/:eventId/recurrence-exception',accessTo('admin','instructor'),controller.deleteRecurrenceException);

router.get('/cancelledevents', controller.getCancelledEventsForUser);



// routes for management of complex tasks - not to be used by users
router.post('/recurring', accessTo('admin','instructor'),controller.createRecurringEvent);
router.delete('/recurring/:id', controller.deleteRecurringEvent);
router.get('/recurring',accessTo('admin','instructor'), controller.getAllRecurringEvents);
router.get('/:id/recurrence', accessTo('admin','instructor'),controller.getRecurrenceRule);
router.patch('/recurring/:id', accessTo('admin','instructor'),controller.updateRecurringEvent);


// Get Event by ID(dynamic route)
router.get('/:id',accessTo('admin','instructor'), controller.getEventById);

// Uncomment for export support(future scope)
// router.get('/:id/export', controller.exportICalaccessTo('admin','instructor'));


//API for fetching all the events stored in the database to see the attendance 
router.post('/get-all-events', controller.getAllevents );

module.exports = router;
