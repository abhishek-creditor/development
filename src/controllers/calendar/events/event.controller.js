const calendarDao = require('../../../dao/calendar/calendarDao');
const messages = require('../../../utils/messages');
const {successResponse , errorResponse} = require('../../../utils/apiResponse');

  //     const recurringEvents = events.filter(ev => ev.isRecurring && ev.recurrenceRule);
  //     const nonRecurringEvents = events.filter(ev => !ev.isRecurring);

  //     // [4] Fetch exceptions for all recurring events (batch fetch)
  //   const recurringEventIds = recurringEvents.map(ev => ev.id);
  //   const exceptions = await calendarDao.getRecurrenceExceptionsForEvents(recurringEventIds);

  //    const exceptionsMap = {};
  //   for (const exc of exceptions) {
  //     if (!exceptionsMap[exc.eventId]) exceptionsMap[exc.eventId] = new Set();
  //     exceptionsMap[exc.eventId].add(exc.occurrence_date.toISOString()); // use ISO string for comparison
  //   }
  //   const expandedOccurrences = [];

  //   console.log('Recurring events count:', recurringEvents.length);
  //   console.log('Non-recurring events count:', nonRecurringEvents.length);
  //   for (const event of recurringEvents) {
  //     // You need a function to generate occurrences from the rule.
  //     const occurrences = event.occurrences || [];

  // // Filter exceptions
  // const filtered = occurrences.filter(occ => {
  //   const occStr = occ.startTime.toISOString();
  //   return !(exceptionsMap[event.id] && exceptionsMap[event.id].has(occStr));
  // });

  //     // Push all filtered occurrences into expanded list
  //     expandedOccurrences.push(...filtered);
  //   }

  //   // Combine non-recurring events and expanded recurring occurrences
  //   const result = [...nonRecurringEvents, ...expandedOccurrences];
 module.exports = {
  async createEvent(req, res) {
    try {
      let data = { ...req.body };
      data.creatorId = req.user.id;
      if (data.courseName) {
      const courseId = await calendarDao.getCourseIdByName(data.courseName);
      if (!courseId) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.course_id = courseId;
      delete data.courseName;
    }
      const event = await calendarDao.createEvent(data);
      successResponse(req, res, event, 201, messages.RESOURCE_CREATED);

    } catch (err) {
      console.error(err);
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async getAllEvents(req, res) {
    try {
      const roles = await calendarDao.getUserRoles(req.user.id);
      const roleNames = roles.map(r => r.role);

      const userId = req.user.id;
      let filters = {};
    
      const courseAccessList = await calendarDao.getUserCourseAccess(userId);
      const accessibleCourseIds = courseAccessList.map(ca => ca.course_id);

      if (roleNames.includes('user')) {
        console.log("user block running");
      filters = {
        creatorId: userId,
        course_id: { in: accessibleCourseIds },
      };     
     } else if (roleNames.includes('admin') || roleNames.includes('instructor')) {
              console.log("admin block running");

     filters = {
    course_id: { not: null }, // ensures only course-assigned events
      };    
        if (req.query.groupId) {
          filters.groupId = req.query.groupId; // String, matches cuid
        }
        if (req.query.userId) {
        
          return errorResponse(req,res,403,messages.ADMIN_INSTRUCTOR_CANNOT_ACCESS);
        }
      } else {
        return errorResponse(req, res, 403, messages.UNAUTHORIZED_ROLE_NOT_FOUND);

      }

      if (req.query.title) {
        filters.title = {
          contains: req.query.title,
          mode: "insensitive",
        };
      }
      if (req.query.startTimeAfter) {
        filters.startTime = { ...filters.startTime, gte: new Date(req.query.startTimeAfter) };
      }
      if (req.query.startTimeBefore) {
        filters.startTime = { ...filters.startTime, lte: new Date(req.query.startTimeBefore) };
      }
    const startDate = req.query.startDate ? new Date(req.query.startDate) : undefined;
    const endDate = req.query.endDate ? new Date(req.query.endDate) : undefined;
      const events = await calendarDao.getAllEvents(filters, startDate, endDate);
  //     const recurringEvents = events.filter(ev => ev.isRecurring && ev.recurrenceRule);
  //     const nonRecurringEvents = events.filter(ev => !ev.isRecurring);

  //     // [4] Fetch exceptions for all recurring events (batch fetch)
  //   const recurringEventIds = recurringEvents.map(ev => ev.id);
  //   const exceptions = await calendarDao.getRecurrenceExceptionsForEvents(recurringEventIds);

  //    const exceptionsMap = {};
  //   for (const exc of exceptions) {
  //     if (!exceptionsMap[exc.eventId]) exceptionsMap[exc.eventId] = new Set();
  //     exceptionsMap[exc.eventId].add(exc.occurrence_date.toISOString()); // use ISO string for comparison
  //   }
  //   const expandedOccurrences = [];

  //   console.log('Recurring events count:', recurringEvents.length);
  //   console.log('Non-recurring events count:', nonRecurringEvents.length);
  //   for (const event of recurringEvents) {
  //     // You need a function to generate occurrences from the rule.
  //     const occurrences = event.occurrences || [];

  // // Filter exceptions
  // const filtered = occurrences.filter(occ => {
  //   const occStr = occ.startTime.toISOString();
  //   return !(exceptionsMap[event.id] && exceptionsMap[event.id].has(occStr));
  // });

  //     // Push all filtered occurrences into expanded list
  //     expandedOccurrences.push(...filtered);
  //   }

  //   // Combine non-recurring events and expanded recurring occurrences
  //   const result = [...nonRecurringEvents, ...expandedOccurrences];
const recurringEvents = events.recurringEvents; // already filtered for recurring in the DAO
const nonRecurringEvents = events.nonRecurringEvents;

// Fetch recurrence exceptions for all recurring events in bulk
const recurringEventIds = recurringEvents.map(ev => ev.id);
const exceptions = await calendarDao.getRecurrenceExceptionsForEvents(recurringEventIds);

// Build a map of exceptions for quick lookup: eventId => Set of ISO date strings (for matching)
const exceptionsMap = {};
for (const exc of exceptions) {
  if (!exceptionsMap[exc.eventId]) exceptionsMap[exc.eventId] = new Set();
  // Store only date part if matching on day level; else include time as needed
  exceptionsMap[exc.eventId].add(exc.occurrence_date.toISOString().split('T')[0]);
}

const expandedRecurringEvents = [];

// For each recurring event, filter occurrences against exceptions and log first 5 occurrences
for (const event of recurringEvents) {
  const occurrences = event.occurrences || [];

  // Filter out occurrences that fall on exception dates
  const filteredOccurrences = occurrences.filter(occ => {
    const occDateStr = occ.startTime.toISOString().split('T')[0]; // Compare date-only part
    return !(exceptionsMap[event.id] && exceptionsMap[event.id].has(occDateStr));
  });

  // Print/log the first 5 occurrences (for testing
  console.log(`Event ID: ${event.id}, First 5 occurrences:`);
  filteredOccurrences.slice(0, 5).forEach((occ, idx) => {
    console.log(`  Occurrence ${idx + 1}: startTime=${occ.startTime.toISOString()}`);
  });

  // Push the event with filtered occurrences nested as a new property or overwrite existing occurrences
  expandedRecurringEvents.push({
    ...event,
    occurrences: filteredOccurrences,
  });
}

// Combine non-recurring events with the recurring events with filtered occurrences
const result = [...nonRecurringEvents, ...expandedRecurringEvents];
console.log('Events returned:', result.length, result);

    successResponse(req, res, result, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error(err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);    }
  },

  async getEventById(req, res) {
    try {
      const event = await calendarDao.getEventById(req.params.id);
      if (!event) return errorResponse(req, res, 404, messages.EVENT_NOT_FOUND);
      successResponse(req, res, event, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error(err);
      errorResponse(req, res, 500, messages.SERVER_ERROR);

}
  },

  async updateEvent(req, res) {
    try {
    let data = { ...req.body };
    if (data.courseName) {
      const courseId = await calendarDao.getCourseIdByName(data.courseName);
      if (!courseId) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.courseId = courseId;
      delete data.courseName;
    }
      const updatedEvent = await calendarDao.updateEvent(req.params.id,data);
      // res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updatedEvent });
      successResponse(req, res, updatedEvent, 200, messages.RESOURCE_UPDATED);

    } catch (err) {
      console.error(err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async deleteEvent(req, res) {
    try {
      await calendarDao.deleteEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error(err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async getEventsByGroup(req, res) {
    try {
      const { groupId } = req.params;
      const events = await calendarDao.getEventsByGroupId(groupId);
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
      successResponse(req, res, events, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getEventsByGroup:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },
  async getEventsByCourse (req, res) {
  try {
    const { courseId } = req.params;
    const events = await calendarDao.getEventsByCourseId(courseId);

    successResponse(req, res, events, 200, messages.EVENTS_FETCHED);
  } catch (err) {
    console.error('Error in getEventsByCourse:', err);
    errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
},

  async createRecurringEvent(req, res) {
    try {
    let data = { ...req.body };
    data.creatorId = req.user.id;
    if (data.courseName) {
      const course_id = await calendarDao.getCourseIdByName(data.courseName);
      if (!course_id) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.course_id = course_id;
      delete data.courseName;
    }
      const event = await calendarDao.createRecurringEvent(data);
      // res.status(201).json({ message: messages.RESOURCE_CREATED, data: event });
      successResponse(req, res, event, 201, messages.RESOURCE_CREATED);

    } catch (err) {
      console.error('Error in createRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async deleteRecurringEvent(req, res) {
    try {
      await calendarDao.deleteRecurringEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error('Error in deleteRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async getAllRecurringEvents(req, res) {
    try {
      const events = await calendarDao.getAllRecurringEvents();
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
      successResponse(req, res, events, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getAllRecurringEvents:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);
    }
  },

  async getRecurrenceRule(req, res) {
    try {
      const rule = await calendarDao.getRecurrenceRule(req.params.id);
      if (!rule) return errorResponse(req, res, 404, messages.RECURRENCE_NOT_FOUND);
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: rule });
      successResponse(req, res, rule, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getRecurrenceRule:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async updateRecurringEvent(req, res) {
    try {
       let data = { ...req.body };
    if (data.courseName) {
      const courseId = await calendarDao.getCourseIdByName(data.courseName);
      if (!courseId) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.courseId = courseId;
      delete data.courseName;
    }
      const updated = await calendarDao.updateRecurringEvent(req.params.id, data);
      // res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updated });
       successResponse(req, res, updated, 200, messages.RESOURCE_UPDATED);

    } catch (err) {
      console.error('Error in updateRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },
    
  async addRecurrenceException(req, res) {
  try {
    const { eventId } = req.params;
    const { occurrenceDate } = req.body;
    const userId = req.user.id;

    if (!occurrenceDate) {
      return errorResponse(req,res,400,messages.OCCURENCE_DATE_REQUIRED);
    }

    // Check if exception already exists
    const existing = await calendarDao.findByEventAndDate(eventId, occurrenceDate);
    if (existing) {
      return errorResponse(req,res,409,messages.EXCEPTION_ALREADY_EXISTS);
    }

    // Create the exception
    const exception = await calendarDao.create({
      eventId,
      occurrenceDate: new Date(occurrenceDate),
      updated_by: userId,
    });

    return res.status(201).json({ data: exception });
  } catch (err) {
    return errorResponse(req,res,500,messages.SERVER_ERROR);
  }
},

async  deleteRecurrenceException(req, res) {
  try {
    const { eventId, occurrenceDate } = req.params;

    if (!occurrenceDate) {
      return errorResponse(req,res,400,messages.OCCURENCE_DATE_REQUIRED);
    }

    const existing = await calendarDao.findByEventAndDate(eventId, occurrenceDate);
    if (!existing) {
      return errorResponse(req,res,404,messages.EXCEPTION_NOT_FOUND);
    }

    await calendarDao.deleteByEventAndDate(eventId, occurrenceDate);

    // return res.status(200).json({ message: 'Exception deleted.' });
    return successResponse(req,res, 200,messages.EXCEPTION_DELETED_SUCCESSFULLY); 
  } catch (err) {
        return errorResponse(req,res,500, messages.SERVER_ERROR);
  }
},
  async getEventById(req, res) {
    try {
      const event = await calendarDao.getEventById(req.params.id);
      if (!event) return errorResponse(req, res, 404, messages.EVENT_NOT_FOUND);
      successResponse(req, res, event, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error(err);
      errorResponse(req, res, 500, messages.SERVER_ERROR);

}
  },

  async updateEvent(req, res) {
    try {
    let data = { ...req.body };
    if (data.courseName) {
      const courseId = await calendarDao.getCourseIdByName(data.courseName);
      if (!courseId) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.courseId = courseId;
      delete data.courseName;
    }
      const updatedEvent = await calendarDao.updateEvent(req.params.id,data);
      // res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updatedEvent });
      successResponse(req, res, updatedEvent, 200, messages.RESOURCE_UPDATED);

    } catch (err) {
      console.error(err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async deleteEvent(req, res) {
    try {
      await calendarDao.deleteEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error(err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async getEventsByGroup(req, res) {
    try {
      const { groupId } = req.params;
      const events = await calendarDao.getEventsByGroupId(groupId);
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
      successResponse(req, res, events, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getEventsByGroup:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },
  async getEventsByCourse (req, res) {
  try {
    const { courseId } = req.params;
    const events = await calendarDao.getEventsByCourseId(courseId);

    successResponse(req, res, events, 200, messages.EVENTS_FETCHED);
  } catch (err) {
    console.error('Error in getEventsByCourse:', err);
    errorResponse(req, res, 500, messages.SERVER_ERROR);
  }
},

  async createRecurringEvent(req, res) {
    try {
    let data = { ...req.body };
    data.creatorId = req.user.id;
    if (data.courseName) {
      const course_id = await calendarDao.getCourseIdByName(data.courseName);
      if (!course_id) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.course_id = course_id;
      delete data.courseName;
    }
      const event = await calendarDao.createRecurringEvent(data);
      // res.status(201).json({ message: messages.RESOURCE_CREATED, data: event });
      successResponse(req, res, event, 201, messages.RESOURCE_CREATED);

    } catch (err) {
      console.error('Error in createRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async deleteRecurringEvent(req, res) {
    try {
      await calendarDao.deleteRecurringEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error('Error in deleteRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async getAllRecurringEvents(req, res) {
    try {
      const events = await calendarDao.getAllRecurringEvents();
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
      successResponse(req, res, events, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getAllRecurringEvents:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);
    }
  },

  async getRecurrenceRule(req, res) {
    try {
      const rule = await calendarDao.getRecurrenceRule(req.params.id);
      if (!rule) return errorResponse(req, res, 404, messages.RECURRENCE_NOT_FOUND);
      // res.status(200).json({ message: messages.EVENTS_FETCHED, data: rule });
      successResponse(req, res, rule, 200, messages.EVENTS_FETCHED);

    } catch (err) {
      console.error('Error in getRecurrenceRule:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },

  async updateRecurringEvent(req, res) {
    try {
       let data = { ...req.body };
    if (data.courseName) {
      const courseId = await calendarDao.getCourseIdByName(data.courseName);
      if (!courseId) return errorResponse(req, res, 400, messages.COURSE_NOT_FOUND);
      data.courseId = courseId;
      delete data.courseName;
    }
      const updated = await calendarDao.updateRecurringEvent(req.params.id, data);
      // res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updated });
       successResponse(req, res, updated, 200, messages.RESOURCE_UPDATED);

    } catch (err) {
      console.error('Error in updateRecurringEvent:', err);
      // res.status(500).json({ error: messages.SERVER_ERROR });
      errorResponse(req, res, 500, messages.SERVER_ERROR);

    }
  },
    
  async addRecurrenceException(req, res) {
  try {
    const { eventId } = req.params;
    const { occurrenceDate } = req.body;
    const userId = req.user.id;

    if (!occurrenceDate) {
      return errorResponse(req,res,400,messages.OCCURENCE_DATE_REQUIRED);
    }

    // Check if exception already exists
    const existing = await calendarDao.findByEventAndDate(eventId, occurrenceDate);
    if (existing) {
      return errorResponse(req,res,409,messages.EXCEPTION_ALREADY_EXISTS);
    }

    // Create the exception
    const exception = await calendarDao.create({
      eventId,
      occurrenceDate: new Date(occurrenceDate),
      updated_by: userId,
    });

    return res.status(201).json({ data: exception });
  } catch (err) {
    return errorResponse(req,res,500,messages.SERVER_ERROR);
  }
},

async  deleteRecurrenceException(req, res) {
  try {
    const { eventId, occurrenceDate } = req.params;

    if (!occurrenceDate) {
      return errorResponse(req,res,400,messages.OCCURENCE_DATE_REQUIRED);
    }

    const existing = await calendarDao.findByEventAndDate(eventId, occurrenceDate);
    if (!existing) {
      return errorResponse(req,res,404,messages.EXCEPTION_NOT_FOUND);
    }

    await calendarDao.deleteByEventAndDate(eventId, occurrenceDate);

    // return res.status(200).json({ message: 'Exception deleted.' });
    return successResponse(req,res, 200,messages.EXCEPTION_DELETED_SUCCESSFULLY); 
  } catch (err) {
        return errorResponse(req,res,500, messages.SERVER_ERROR);
  }
}

};
