const calendarDao = require('../../dao/calendarDao');
const messages = require('../../utils/message');

module.exports = {
  async addParticipant(req, res) {
    try {
      const participant = await calendarDao.addParticipant(req.body);
      res.status(201).json({ message: messages.RESOURCE_CREATED, data: participant });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async getParticipantsByEvent(req, res) {
    try {
      const participants = await calendarDao.getParticipantsByEvent(req.params.eventId);
      res.status(200).json({ message: messages.PARTICIPANTS_FETCHED, data: participants });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  },

  async removeParticipant(req, res) {
    try {
      await calendarDao.removeParticipant(req.params.id);
      res.status(204).end();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: messages.SERVER_ERROR });
    }
  }
};
