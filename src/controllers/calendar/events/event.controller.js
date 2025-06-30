const calendarDao = require('../../../dao/calendar/calendarDao');
const messages = require('../../../utils/messages');

module.exports = {
  async createEvent(req, res) {
    try {
      const event = await calendarDao.createEvent(req.body);
      res.status(201).json({ message: messages.RESOURCE_CREATED, data: event });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getAllEvents(req, res) {
     try {
    const filters = {};

    if (req.query.userId) {
      filters.userId = parseInt(req.query.userId);
    }

    if (req.query.title) {
      filters.title = {
        contains: req.query.title,
        mode: "insensitive", 
      };
    }

    if (req.query.startTimeAfter) {
      filters.startTime = {
        gte: new Date(req.query.startTimeAfter),
      };
    }

     const events = await calendarDao.getAllEvents(filters);
      res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getEventById(req, res) {
    try {
      const event = await calendarDao.getEventById(req.params.id);
      if (!event) return res.status(404).json({ error: messages.EVENT_NOT_FOUND });
      res.status(200).json({ message: messages.EVENTS_FETCHED, data: event });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async updateEvent(req, res) {
    try {
      const updated = await calendarDao.updateEvent(req.params.id, req.body);
      res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updated });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async deleteEvent(req, res) {
    try {
      await calendarDao.deleteEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },
  async getEventsByGroup(req, res) {
  try {
    const { groupId } = req.params;
    const events = await calendarDao.getEventsByGroupId(groupId);
    res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
  } catch (err) {
    console.error('Error in getEventsByGroup:', err);
    res.status(500).json({ error: messages.SERVER_ERROR });
  }
},
  
  async createRecurringEvent(req, res) {
    try {
      const event = await calendarDao.createRecurringEvent(req.body);
      res.status(201).json({ message: messages.RESOURCE_CREATED, data: event });
    } catch (err) {
      console.error('Error in createRecurringEvent:', err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async deleteRecurringEvent(req, res) {
    try {
      await calendarDao.deleteRecurringEvent(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error('Error in deleteRecurringEvent:', err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getAllRecurringEvents(req, res) {
    try {
      const events = await calendarDao.getAllRecurringEvents();
      res.status(200).json({ message: messages.EVENTS_FETCHED, data: events });
    } catch (err) {
      console.error('Error in getAllRecurringEvents:', err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getRecurrenceRule(req, res) {
    try {
      const rule = await calendarDao.getRecurrenceRule(req.params.id);
      if (!rule) return res.status(404).json({ error: 'Recurrence rule not found' });
      res.status(200).json({ message: messages.EVENTS_FETCHED, data: rule });
    } catch (err) {
      console.error('Error in getRecurrenceRule:', err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async updateRecurringEvent(req, res) {
    try {
      const updated = await calendarDao.updateRecurringEvent(req.params.id, req.body);
      res.status(200).json({ message: messages.RESOURCE_UPDATED, data: updated });
    } catch (err) {
      console.error('Error in updateRecurringEvent:', err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  }


};
