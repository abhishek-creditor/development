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
    const { text, correctAnswer, question_type, question_options } = req.body;

    if (!text || !correctAnswer || !question_type || !Array.isArray(question_options)) {
      return res.status(400).json({
        message: 'Required fields: text, correctAnswer, question_type, and question_options array.',
      });
    }

    const newQuestion = await QuizzeDao.addQuestionToQuiz(quizId, {
      text,
      correctAnswer,
      question_type,
      question_options,
    });

    res.status(201).json({
      message: 'Question added to quiz successfully.',
      data: newQuestion,
    });
  } catch (error) {
    console.error('Error in addQuestionToQuiz:', error);
    res.status(500).json({ message: 'Failed to add question to quiz.' });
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
    const { texts, correctAnswers, question_types, question_options } = req.body;

    // Validate
    if (
      !Array.isArray(texts) ||
      !Array.isArray(correctAnswers) ||
      !Array.isArray(question_types) ||
      !Array.isArray(question_options)
    ) {
      return res.status(400).json({ message: 'All fields must be arrays.' });
    }

    const total = texts.length;
    if (
      correctAnswers.length !== total ||
      question_types.length !== total ||
      question_options.length !== total
    ) {
      return res.status(400).json({ message: 'All arrays must be of equal length.' });
    }

    const formattedQuestions = texts.map((text, index) => ({
      text,
      correctAnswer: correctAnswers[index],
      question_type: question_types[index],
      question_options: question_options[index],
    }));

    const addedQuestions = await QuizzeDao.bulkUploadQuestions(quizId, formattedQuestions);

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
  const { text, correct_answer, question_type, question_options } = req.body;

  if (!text || !correct_answer|| !question_type || !Array.isArray(question_options)) {
    return res.status(400).json({ message: 'Missing required fields or invalid question options' });
  }

  try {
    const updatedQuestion = await QuizzeDao.updateQuestionWithOptions(quizId, questionId, {
      question: text,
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
    res.status(500).json({ message: error.message || 'Server error' });
  }
};


const bulkUpdateQuestions = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { ids, texts, correctAnswers, question_types, question_options } = req.body;

    // Validate all fields are arrays
    if (
      !Array.isArray(ids) ||
      !Array.isArray(texts) ||
      !Array.isArray(correctAnswers) ||
      !Array.isArray(question_types) ||
      !Array.isArray(question_options)
    ) {
      return res.status(400).json({ message: 'All fields must be arrays.' });
    }

    const total = ids.length;
    if (
      texts.length !== total ||
      correctAnswers.length !== total ||
      question_types.length !== total ||
      question_options.length !== total
    ) {
      return res.status(400).json({ message: 'All arrays must be of equal length.' });
    }

    // Map all fields into a single array of question objects
    const questions = ids.map((id, index) => ({
      id,
      text: texts[index],
      correctAnswer: correctAnswers[index],
      question_type: question_types[index],
      question_options: question_options[index],
    }));

    const updated = await QuizzeDao.bulkUpdateQuestions(quizId, questions);

    res.status(200).json({
      message: 'Questions updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('Error in bulk update:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};


const deleteQuestion = async (req, res) => {
  const { quizId, questionId } = req.params;

  try {
    const result = await QuizzeDao.deleteQuestionById(quizId, questionId);
    res.status(200).json({ message: 'Question deleted successfully', data: result });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({ message: error.message || 'Server error' });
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
  updateQuestion ,
  bulkUpdateQuestions,
  deleteQuestion,
};
