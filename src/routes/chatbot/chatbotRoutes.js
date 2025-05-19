const express = require('express');
const router = express.Router();

let {displayquestions, getAnswer, sendDetails} = require("../../controllers/chatbot/chatbotController.js");




router.get("/chatsection", displayquestions);

router.post("/chatQuestion", getAnswer );

router.post("/contact" , sendDetails)

module.exports = router;