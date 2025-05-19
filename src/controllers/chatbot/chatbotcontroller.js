const { getAnswerByQuestion } = require("../../dao/service/service.js");

async function handleChatbotQuery(req, res) {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ message: "Question is required" });
  }

  try {
    const answer = await getAnswerByQuestion(question);
    res.status(200).json({ ANswer : answer });
  } catch (error) {
    console.error("Chatbot error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { handleChatbotQuery };
