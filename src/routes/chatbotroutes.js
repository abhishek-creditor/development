const express = require("express");
const router = express.Router();
const { handleChatbotQuery } = require("../controllers/chatbot/chatbotcontroller"); // <- FIXED

router.post("/ask", handleChatbotQuery);

module.exports = router;


