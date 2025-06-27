const QuizDao = require('../../dao/Quiz/QuizDao');
const redis = require('../../config/Redis');

// All for Admin side:

const createQuiz = async (req, res) => {
  try {
    const {
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      actions = {},
      max_score,
      min_score,
    } = req.body;

    // Required fields
    if (!module_id || !title || !type) {
      return res.status(400).json({ message: 'Missing required fields: module_id, title, type' });
    }

    // Validations
    if (min_score !== undefined && (min_score < 0 || min_score > 100)) {
      return res.status(400).json({ message: 'Minimum score must be between 0 and 100' });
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

    // Validate actions - it should be an object with boolean flags
    const allowedActions = ['markCourseComplete', 'awardBadge', 'unlockNextLesson', 'sendNotification'];
    for (const key in actions) {
      if (!allowedActions.includes(key)) {
        return res.status(400).json({ message: `Invalid action key: ${key}` });
      }
      if (typeof actions[key] !== 'boolean') {
        return res.status(400).json({ message: `Action value for ${key} must be true or false` });
      }
    }

    const newQuiz = await QuizDao.createQuiz({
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
      data: newQuiz,
    });
  } catch (error) {
    console.error('Error creating quiz:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await QuizDao.getAllQuizzes();
    res.status(200).json({ data: quizzes });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getQuizById = async (req, res) => {
  try {
    const quizId = req.params.id;

    const quiz = await QuizDao.getQuizById(quizId);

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

    const updatedQuiz = await QuizDao.updateQuizById(quizId, updateData);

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

    const newQuestion = await QuizDao.addQuestionToQuiz(quizId, {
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

    const result = await QuizDao.deleteQuiz(id);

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

    const addedQuestions = await QuizDao.bulkUploadQuestions(quizId, formattedQuestions);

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
    const updatedQuestion = await QuizDao.updateQuestionWithOptions(quizId, questionId, {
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

    const updated = await QuizDao.bulkUpdateQuestions(quizId, questions);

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
    const result = await QuizDao.deleteQuestionById(quizId, questionId);
    res.status(200).json({ message: 'Question deleted successfully', data: result });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

const getAllQuestionsByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;

    const questions = await QuizDao.getAllQuestionsByQuizId(quizId);

    res.status(200).json({
      message: 'Questions fetched successfully',
      data: questions,
    });
  } catch (error) {
    console.error('Error in getAllQuestionsByQuizId:', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

const getAllAttemptsByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;

    const attempts = await QuizDao.getAllAttemptsByQuizId(quizId);

    res.status(200).json({
      message: 'Quiz attempts fetched successfully',
      data: attempts,
    });
  } catch (error) {
    console.error('Error fetching quiz attempts:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const addOptionsToQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const { options } = req.body;

    if (!Array.isArray(options) || options.length === 0) {
      return res.status(400).json({ message: 'Options must be a non-empty array.' });
    }

    const createdOptions = await QuizDao.addOptions(questionId, options);

    res.status(201).json({
      message: 'Options added successfully',
      data: createdOptions,
    });
  } catch (error) {
    console.error('Error adding options:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const updateOptionById = async (req, res) => {
  try {
    const { optionId } = req.params;
    const { text, matchWith, isCorrect } = req.body;

    const updatedOption = await QuizDao.updateOption(optionId, {
      text,
      matchWith,
      isCorrect,
    });

    if (!updatedOption) {
      return res.status(404).json({ message: 'Option not found' });
    }

    res.status(200).json({
      message: 'Option updated successfully',
      data: updatedOption,
    });
  } catch (error) {
    console.error('Error updating option:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const deleteOptionById = async (req, res) => {
  try {
    const { optionId } = req.params;

    const deleted = await QuizDao.deleteOption(optionId);

    if (!deleted) {
      return res.status(404).json({ message: 'Option not found' });
    }

    res.status(200).json({
      message: 'Option deleted successfully',
      data: deleted,
    });
  } catch (error) {
    console.error('Error deleting option:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getOverallQuizAnalytics = async (req, res) => {
  try {
    const { quizId } = req.params;
    const analytics = await QuizDao.getOverallAnalyticsByQuizId(quizId); 

    res.status(200).json({
      message: 'Overall Quiz Performance fetched successfully',
      data: analytics,
    });
  } catch (error) {
    console.error('Error fetching quiz analytics:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getSpecificUserQuizAnalytics = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const analytics = await QuizDao.getUserQuizAnalytics(quizId, userId);

    res.status(200).json({
      message: 'User quiz performance fetched successfully',
      data: analytics,
    });
  } catch (error) {
    console.error('Error fetching user quiz performance:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getUserQuestionPerformance = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const data = await QuizDao.getUserQuestionPerformance(quizId, userId);

    res.status(200).json({
      message: 'User question-wise performance fetched successfully',
      quizId,
      userId,
      questionPerformance: data
    });
  } catch (error) {
    console.error('Error fetching user question performance:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};


const getSubmissionStatusByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;
    const data = await QuizDao.getQuizSubmissionStatus(quizId);

    res.status(200).json({
      message: 'Quiz submissions fetched successfully',
      quizId,
      submissions: data
    });
  } catch (error) {
    console.error('Error fetching quiz submissions:', error);
    res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};




                                    // All for User side:

const startQuizAttempt = async (req, res) => {
  try {
    const { userId, quizId } = req.params;
    const attempt = await QuizDao.startOrResumeAttempt(userId, quizId);

    if (!attempt) {
      return res.status(404).json({ message: 'Quiz not found or not eligible to start' });
    }

    res.status(200).json({
      message: 'Quiz attempt started / resumed successfully',
      data: attempt,
    });
  } catch (err) {
    console.error('Error starting/resuming quiz:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

const submitQuiz = async (req, res) => {
  const { userId, quizId } = req.params;

  try {
    const result = await QuizDao.submitQuiz(userId, quizId);

    if (!result) {
      return res.status(404).json({ message: 'No pending attempt found to submit' });
    }

    res.status(200).json({
      message: 'Quiz submitted successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


const getQuizStatus = async (req, res) => {
  const { userId, quizId } = req.params;

  try {
    const status = await QuizDao.getQuizStatus(userId, quizId);

    res.status(200).json({
      message: 'Quiz attempt status fetched successfully',
      data: { status }, // Example: "PENDING"
    });
  } catch (error) {
    console.error('Error fetching quiz status:', error);
    res.status(500).json({ message: 'Internal server error' });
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
  updateQuestion ,
  bulkUpdateQuestions,
  deleteQuestion,
  getAllQuestionsByQuizId,
  getAllAttemptsByQuizId,
  addOptionsToQuestion,
  updateOptionById,
  deleteOptionById,
  getOverallQuizAnalytics,
  getSpecificUserQuizAnalytics,
  getUserQuestionPerformance,
  getSubmissionStatusByQuizId,

  startQuizAttempt,
  submitQuiz,
  getQuizStatus,
};
