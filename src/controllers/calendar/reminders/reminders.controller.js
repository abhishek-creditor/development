const { prisma } = require('../../prisma/client');

exports.addReminder = async (req, res) => {
  const { id } = req.params;
  const { userId, triggerTime, method } = req.body;

  try {
    const reminder = await prisma.reminder.create({
      data: {
        eventId: id,
        userId,
        triggerTime: new Date(triggerTime),
        method
      }
    });
    res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add reminder', details: error });
  }
};

exports.deleteReminder = async (req, res) => {
  const { reminderId } = req.params;

  try {
    await prisma.reminder.delete({
      where: { id: reminderId }
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete reminder', details: error });
  }
};
