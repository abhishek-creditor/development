const express = require("express");
const router = express.Router();
const { handleChatbotQuery } = require("../controllers/chatbot/chatbotcontroller");

router.post("/ask", handleChatbotQuery);

module.exports = router;


