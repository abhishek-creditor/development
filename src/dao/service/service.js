const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


async function getAnswerByQuestion(questionw) {
  let record = await prisma.chatbot_questions.findFirst({
    where: {
      question: {
        contains: questionw,
        mode: "insensitive",
      },
    },
  });

  return record ? record.response : "Sorry, I don't have an answer for that.";
}

module.exports = { getAnswerByQuestion };
