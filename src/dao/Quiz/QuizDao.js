const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const QuizzeDao = {
  createQuiz: async (quizData) => {
    try {
      const newQuiz = await prisma.quizzes.create({
        data: {
          module_id: quizData.module_id,
          title: quizData.title,
          type: quizData.type,
          maxAttempts: quizData.maxAttempts ?? null,
          time_estimate: quizData.time_estimate ?? null,
          actions: quizData.actions ?? null,
          max_score: quizData.max_score ?? 100,
          min_score: quizData.min_score ?? 30
        }
      });
      return newQuiz;
    } catch (error) {
      console.error('Error creating quiz:', error);
      throw error;
    }
  }
};

const getAllQuizzes = async () => {
  return await prisma.quizzes.findMany({
    include: {
      module: true,         
      questions: true       
    }
  });
};

const getQuizById = async (quizId) => {
  return await prisma.quizzes.findUnique({
    where: { id: quizId },
    include: {
      module: true,
      questions: true,
    },
  });
};

const updateQuizById = async (quizId, data) => {
  return await prisma.quizzes.update({
    where: { id: quizId },
    data,
  });
};


const addQuestionToQuiz = async (quizId, questionData) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const createdQuestion = await tx.quiz_questions.create({
        data: {
          quiz_id: quizId,
          question: questionData.text,
          correct_answer: questionData.correctAnswer || '',
          question_type: questionData.question_type || 'MCQ',
        },
      });

      if (Array.isArray(questionData.options) && questionData.options.length > 0) {
        const optionData = questionData.options.map((opt) => ({
          questionId: createdQuestion.id,
          text: opt.text,
          isCorrect: opt.isCorrect ?? false,
          matchWith: opt.matchWith || null,
        }));

        await tx.question_options.createMany({
          data: optionData,
        });
      }
      return createdQuestion;
    });
  } catch (error) {
    console.error('Error adding question to quiz:', error);
    throw error;
  }
};

const deleteQuiz = async (quizId) => {
  try {
    return await prisma.$transaction(async (tx) => {
      await tx.quiz_question_responses.deleteMany({
        where: {
          question: {
            quiz_id: quizId,
          },
        },
      });
      
      await tx.question_options.deleteMany({
        where: {
          question: {
            quiz_id: quizId,
          },
        },
      });

      await tx.quiz_questions.deleteMany({
        where: {
          quiz_id: quizId,
        },
      });

     
      await tx.user_quiz_attempts.deleteMany({
        where: {
          quiz_id: quizId,
        },
      });

      
      const deletedQuiz = await tx.quizzes.delete({
        where: {
          id: quizId,
        },
      });

      return deletedQuiz;
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    throw error;
  }
};

const bulkUploadQuestions = async (quizId, questions) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const createdQuestions = [];

      for (const q of questions) {
        const createdQuestion = await tx.quiz_questions.create({
          data: {
            quiz_id: quizId,
            question: q.text,
            correct_answer: q.correctAnswer || '',
            question_type: q.question_type || 'MCQ',
          },
        });

        if (Array.isArray(q.options) && q.options.length > 0) {
          const optionData = q.options.map((opt) => ({
            questionId: createdQuestion.id,
            text: opt.text,
            isCorrect: opt.isCorrect ?? false,
            matchWith: opt.matchWith || null,
          }));

          await tx.question_options.createMany({
            data: optionData,
          });
        }

        createdQuestions.push(createdQuestion);
      }

      return createdQuestions;
    });
  } catch (error) {
    console.error('Error adding questions in bulk:', error);
    throw error;
  }
};

const updateQuestionAndOptions = async (quizId, questionId, { question, correct_answer, question_type, question_options }) => {
  return await prisma.$transaction(async (tx) => {
    // Step 1: Ensure question exists and belongs to the correct quiz
    const existing = await tx.quiz_questions.findUnique({ where: { id: questionId } });
    if (!existing || existing.quiz_id !== quizId) {
      throw new Error('Question not found in specified quiz');
    }

    const updatedQuestion = await tx.quiz_questions.update({
      where: { id: questionId },
      data: {
        question,
        correct_answer,
        question_type,
      },
    });

    await tx.question_options.deleteMany({
      where: { questionId },
    });

    const formattedOptions = question_options.map((opt) => ({
      questionId,
      text: opt.text,
      isCorrect: opt.isCorrect ?? false,
      matchWith: opt.matchWith || null,
    }));

    await tx.question_options.createMany({ data: formattedOptions });

    return updatedQuestion;
  });
};


module.exports = {
  createQuiz: QuizzeDao.createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuizById,
  addQuestionToQuiz,
  deleteQuiz,
  bulkUploadQuestions,
  updateQuestionAndOptions,
};
