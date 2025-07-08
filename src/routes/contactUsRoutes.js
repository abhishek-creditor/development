const express = require('express');
const router = express.Router();

router.post('/contact-us', async (req, res) => {
  try {
    const { first_name, last_name, email, phone, message } = req.body;

    // Here you would save to DB or send mail
    console.log('Received contact-us data:', req.body);

    res.status(200).json({ success: true, message: 'Message received successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

module.exports = router;
