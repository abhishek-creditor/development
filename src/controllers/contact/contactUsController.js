const contactUsService = require('../../dao/service/contactUsService');
exports.submitMessage = async (req, res) => {
  const { first_name, last_name, phone, email, message } = req.body;

  try {
    const newMessage = await contactUsService.createContactMessage({
      first_name,
      last_name,
      phone,
      email,
      message,
    });

    res.status(201).json({ success: true, data: newMessage });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to submit message.' });
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const messages = await contactUsService.getAllMessages();
    res.json({ success: true, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch messages.' });
  }
};
