const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


// Handle contact form submission (from context box)
async function handleContactUs(req, res) {
  const { first_name, last_name, phone, email, message } = req.body;

  // Validate required fields
  if (!first_name || !last_name || !phone || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Save the user's query to the database
    await prisma.contactus.create({
      data: {
        first_name,
        last_name,
        phone,
        email,
        message,
      },
    });

    res.status(200).json({ message: "Your message has been sent to the sales team." });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ message: "An error occurred while sending your message." });
  }
}

module.exports = { handleContactUs };
