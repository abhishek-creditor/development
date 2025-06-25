const calendarDao = require('../../../dao/calendar/calendarDao');
const messages = require('../../../utils/messages');

module.exports = {
  async createReminder(req, res) {
    try {
      const reminder = await calendarDao.createReminder(req.body);
      res.status(201).json({ message: messages.RESOURCE_CREATED, data: reminder });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getRemindersByEvent(req, res) {
    try {
      const reminders = await calendarDao.getRemindersByEvent(req.params.eventId);
      res.status(200).json({ message: messages.REMINDERS_FETCHED, data: reminders });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getRemindersByUser(req, res) {
    try {
      const reminders = await calendarDao.getRemindersByUser(req.params.userId);
      res.status(200).json({ message: messages.REMINDERS_FETCHED, data: reminders });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getAllReminders(req, res) {
    try {
      const reminders = await calendarDao.getAllReminders();
      res.status(200).json({ message: messages.REMINDERS_FETCHED, data: reminders });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async deleteReminder(req, res) {
    try {
      await calendarDao.deleteReminder(req.params.reminderId);
      res.status(204).end();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  }
};
