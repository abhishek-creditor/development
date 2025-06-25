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
      const events = await calendarDao.getAllEvents(req.query);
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
}

};
