const QuizzeDao = require('../../dao/Quiz/QuizDao');
const redis = require('../../config/Redis');


const createQuiz = async (req, res) => {
  try {
    const {
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      actions,
      max_score,
      min_score,

    } = req.body;


    if (!module_id || !title || !type) {
      return res.status(400).json({ message: 'Missing required fields: module_id, title, type' });
    }

    
    if (min_score !== undefined && (min_score < 0 || min_score > 100)) {
      return res.status(400).json({ message: 'minimum score must be between 0 and 100' });
    }

    
    if (maxAttempts !== undefined && maxAttempts < 1) {
      return res.status(400).json({ message: 'Max attempts must be at least 1' });
    }

    
    if ((max_score !== undefined && min_score !== undefined) && min_score > max_score) {
      return res.status(400).json({ message: 'Minimum score cannot be greater than maximum score' });
    }

    
    if (time_estimate !== undefined && time_estimate < 1) {
      return res.status(400).json({ message: 'Time estimate must be a positive number' });
    }

    
    
    const newQuiz = await QuizzeDao.createQuiz({
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      actions,
      max_score,
      min_score,
    });

    res.status(201).json({
      message: 'Quiz created successfully',
      data: newQuiz
    });
  } catch (error) {
    console.error('Error creating quiz:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const startQuizAttempt = async (req, res) => {                   
  const { quizId, userId, timeLimitInMinutes } = req.body;

  const attempt = await prisma.user_quiz_attempts.create({
    data: {
      quiz_id: quizId,
      user_id: userId,
      status: 'IN_PROGRESS',
      started_at: new Date(),
    }
  });

  const redisKey = `quiz_timer:${attempt.id}`;
  const timeLimitInSeconds = timeLimitInMinutes * 60;

  await redis.set(redisKey, 'pending', 'EX', timeLimitInSeconds);

  res.status(201).json({ message: 'Attempt started', data: attempt });
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await QuizzeDao.getAllQuizzes();
    res.status(200).json({ data: quizzes });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getQuizById = async (req, res) => {
  try {
    const quizId = req.params.id;

    const quiz = await QuizzeDao.getQuizById(quizId);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.status(200).json({ data: quiz });
  } catch (error) {
    console.error('Error fetching quiz by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateQuizById = async (req, res) => {
  try {
    const quizId = req.params.id;
    const updateData = req.body;

    const updatedQuiz = await QuizzeDao.updateQuizById(quizId, updateData);

    res.status(200).json({
      message: 'Quiz updated successfully',
      data: updatedQuiz,
    });
  } catch (error) {
    console.error('Error updating quiz:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const addQuestionToQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const questionData = req.body;

    // Basic validation based on your schema
    if (!questionData.text || !Array.isArray(questionData.options) || questionData.correctAnswer === undefined) {
      return res.status(400).json({ message: 'Question text, options (as an array), and correct answer are required.', data: null });
    }

    const newQuestion = await QuizzeDao.addQuestionToQuiz(quizId, questionData);

    res.status(201).json({ message: 'Question added to quiz successfully.', data: newQuestion });
  } catch (error) {
    console.error('Error in addQuestionToQuiz:', error);
    res.status(500).json({ message: 'Failed to add question to quiz.', data: null });
  }
};

const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await QuizzeDao.deleteQuiz(id);

    res.status(200).json({
      message: 'Quiz and all related data deleted successfully.',
      data: result,
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    res.status(500).json({ message: 'Failed to delete quiz.' });
  }
};

const bulkUploadQuestions = async (req, res) => {
  try {
    const { quizId } = req.params;
    const questions = req.body.questions;

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: 'Questions array is required.' });
    }

    const addedQuestions = await QuizzeDao.bulkUploadQuestions(quizId, questions);

    res.status(201).json({
      message: 'Questions added successfully',
      data: addedQuestions,
    });
  } catch (error) {
    console.error('Error bulk uploading questions:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateQuestion = async (req, res) => {
  const { quizId, questionId } = req.params;
  const { question, correct_answer, question_type, question_options } = req.body;

  if (!question || !correct_answer || !question_type || !Array.isArray(question_options)) {
    return res.status(400).json({ message: 'Missing required fields or invalid question options' });
  }

  try {
    const updatedQuestion = await QuizzeDao.updateQuestionAndOptions(quizId, questionId, {
      question,
      correct_answer,
      question_type,
      question_options,
    });

    res.status(200).json({
      message: 'Question and options updated successfully',
      data: updatedQuestion,
    });
  } catch (error) {
    console.error('Error updating question:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuizById,
  addQuestionToQuiz,
  deleteQuiz,
  bulkUploadQuestions,
  startQuizAttempt,
  updateQuestion,
};
