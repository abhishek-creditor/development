const QuizDao = require('../../dao/Quiz/QuizDao');
const messages = require('../../utils/messages');

// All for Admin side:
const createQuiz = async (req, res) => {
  try {
    const {
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      max_score,
      min_score,
      actions = {},
      questions = [] 
    } = req.body;

    if (!module_id || !title || !type) {
      return res.status(400).json({ message: 'Missing required fields: module_id, title, type' });
    }
    if (min_score !== undefined && (min_score < 0 || min_score > 100)) {
      return res.status(400).json({ message: 'Minimum score must be between 0 and 100' });
    }
    if (maxAttempts !== undefined && maxAttempts < 3) {
      return res.status(400).json({ message: 'Max attempts must be at least 3' });
    }
    if ((max_score !== undefined && min_score !== undefined) && min_score > max_score) {
      return res.status(400).json({ message: 'Minimum score cannot be greater than maximum score' });
    }
    if (time_estimate !== undefined && time_estimate < 1) {
      return res.status(400).json({ message: 'Time estimate must be a positive number' });
    }

    const { negativeMarking, negativePerWrong, applyOnlyIfEqualScore } = actions;

    if (negativeMarking && (typeof negativePerWrong !== 'number' || negativePerWrong <= 0)) {
      return res.status(400).json({ message: 'Negative per wrong must be a positive number' });
    }
    if (negativeMarking && typeof applyOnlyIfEqualScore !== 'boolean') {
      return res.status(400).json({ message: 'applyOnlyIfEqualScore must be boolean' });
    }

    if (negativeMarking && applyOnlyIfEqualScore) {
      if (!questions.length) {
        return res.status(400).json({ message: 'Questions are required to validate equal score condition' });
      }

      const allScores = questions.map(q => q.question_score);
      const allSame = allScores.every(score => score === allScores[0]);

      if (!allSame) {
        return res.status(400).json({ message: 'All questions must have the same score for negative marking to be enabled with equal score condition' });
      }
    }

    const newQuiz = await QuizDao.createQuiz({
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      actions: {
        negativeMarking: !!negativeMarking,
        negativePerWrong: negativeMarking ? negativePerWrong : null,
        applyOnlyIfEqualScore: negativeMarking ? applyOnlyIfEqualScore : null,
      },
      max_score,
      min_score
    });

    res.status(201).json({ message: 'Quiz created successfully', data: newQuiz });
  } catch (error) {
    console.error('Error creating quiz:', error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
  }
};



const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await QuizDao.getAllQuizzes();
    res.status(200).json({ data: quizzes });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);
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
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);

  }
};

const updateQuizById = async (req, res) => {
  try {
    const quizId = req.params.id;
    const {
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      max_score,
      min_score,
      actions = {},
      questions = []
    } = req.body;

    const { negativeMarking, negativePerWrong, applyOnlyIfEqualScore } = actions;

    if (negativeMarking && (typeof negativePerWrong !== 'number' || negativePerWrong <= 0)) {
      return res.status(400).json({ message: 'Negative per wrong must be a positive number' });
    }

    if (negativeMarking && typeof applyOnlyIfEqualScore !== 'boolean') {
      return res.status(400).json({ message: 'applyOnlyIfEqualScore must be boolean' });
    }

    if (negativeMarking && applyOnlyIfEqualScore) {
      if (!questions.length) {
        return res.status(400).json({ message: 'Questions are required to validate equal score condition' });
      }

      const allScores = questions.map(q => q.question_score);
      const allSame = allScores.every(score => score === allScores[0]);

      if (!allSame) {
        return res.status(400).json({
          message: 'All questions must have the same score to enable negative marking with equal score condition.'
        });
      }
    }

    const updateData = {
      module_id,
      title,
      type,
      maxAttempts,
      time_estimate,
      max_score,
      min_score,
      actions: {
        negativeMarking: !!negativeMarking,
        negativePerWrong: negativeMarking ? negativePerWrong : null,
        applyOnlyIfEqualScore: negativeMarking ? applyOnlyIfEqualScore : null
      }
    };

    const updatedQuiz = await QuizDao.updateQuizById(quizId, updateData);

    return res.status(200).json({ message: messages.QUIZ_UPDATED, data: updatedQuiz
});

  } catch (error) {
    console.error('Error updating quiz:', error);
    return errorResponse(req, res, 500, messages.INTERNAL_SERVER_ERROR);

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
    res.status(201).json({ message: messages.QUESTION_ADDED, data: newQuestion});

  } catch (error) {
    console.error('Error in addQuestionToQuiz:', error);
    res.status(500).json({ message: messages.FAILED_TO_ADD_QUESTION });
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
    res.status(500).json({ message: messages.FAILED_TO_DELETE_QUIZ });
  }
};


const bulkUploadQuestions = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { texts, correctAnswers, question_types, question_options } = req.body;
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
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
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
    res.status(200).json({ message: messages.QUESTION_UPDATED, data: updatedQuestion});
  } catch (error) {
    console.error('Error updating question:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const bulkUpdateQuestions = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { ids, texts, correctAnswers, question_types, question_options } = req.body;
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
    const questions = ids.map((id, index) => ({
      id,
      text: texts[index],
      correctAnswer: correctAnswers[index],
      question_type: question_types[index],
      question_options: question_options[index],
    }));
    const updated = await QuizDao.bulkUpdateQuestions(quizId, questions);
    res.status(200).json({ message: messages.QUESTIONS_UPDATED_BULK, data: updated});
  } catch (error) {
    console.error('Error in bulk update:', error);
    res.status(500).json({ message: error.message || messages.INTERNAL_SERVER_ERROR});

  }
};


const deleteQuestion = async (req, res) => {
  const { quizId, questionId } = req.params;
  try {
    const result = await QuizDao.deleteQuestionById(quizId, questionId);
    res.status(200).json({ message: 'Question deleted successfully', data: result });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({ message: error.message || messages.INTERNAL_SERVER_ERROR});
  }
};


const getAllQuestionsByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;
    const questions = await QuizDao.getAllQuestionsByQuizId(quizId);
    res.status(200).json({message: messages.QUESTIONS_FETCHED,data: questions});
  } catch (error) {
    console.error('Error in getAllQuestionsByQuizId:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR});
  }
};


const getAllAttemptsByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;
    const attempts = await QuizDao.getAllAttemptsByQuizId(quizId);
    res.status(200).json({message: messages.ATTEMPTS_FETCHED,data: attempts});
  } catch (error) {
    console.error('Error fetching quiz attempts:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR});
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
    res.status(201).json({message: messages.OPTIONS_ADDED, data: createdOptions});
  } catch (error) {
    console.error('Error adding options:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR,});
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
    res.status(200).json({message: messages.OPTION_UPDATED,data: updatedOption});
  } catch (error) {
    console.error('Error updating option:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR});

  }
};


const deleteOptionById = async (req, res) => {
  try {
    const { optionId } = req.params;
    const deleted = await QuizDao.deleteOption(optionId);
    if (!deleted) {
      return res.status(404).json({ message: 'Option not found' });
    }
    res.status(200).json({message: messages.OPTION_DELETED,data: deleted});
  } catch (error) {
    console.error('Error deleting option:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getOverallQuizAnalytics = async (req, res) => {
  try {
    const { quizId } = req.params;
    const analytics = await QuizDao.getOverallAnalyticsByQuizId(quizId); 
    res.status(200).json({message: messages.ANALYTICS_FETCHED, data: analytics});
  } catch (error) {
    console.error('Error fetching quiz analytics:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });

  }
};


const getSpecificUserQuizAnalytics = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const analytics = await QuizDao.getUserQuizAnalytics(quizId, userId);
    res.status(200).json({message: messages.USER_ANALYTICS_FETCHED,data: analytics});
  } catch (error) {
    console.error('Error fetching user quiz performance:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getUserQuestionPerformance = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const data = await QuizDao.getUserQuestionPerformance(quizId, userId);
    res.status(200).json({ message: messages.QUESTION_PERFORMANCE_FETCHED, quizId, userId, questionPerformance: data});

  } catch (error) {
    console.error('Error fetching user question performance:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR,error: error.message});

  }
};


const getSubmissionStatusByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { submissions, summary } = await QuizDao.getQuizSubmissionStatus(quizId);

    res.status(200).json({message: messages.SUBMISSION_STATUS_FETCHED, quizId, summary, submissions,});

  } catch (error) {
    console.error('Error fetching quiz submissions:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR, error: error.message});

  }
};



const getQuizScores = async (req, res) => {
  try {
    const { quizId } = req.params;
    const data = await QuizDao.getQuizScores(quizId);

    res.status(200).json({message: messages.QUIZ_SCORES_FETCHED, quizId, scores: data});

  } catch (error) {
    console.error('Error fetching quiz scores:', error);
    res.status(500).json({message: messages.INTERNAL_SERVER_ERROR, error: error.message});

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
    res.status(200).json({message: messages.QUIZ_ATTEMPT_STARTED,data: attempt});
  } catch (err) {
    console.error('Error starting/resuming quiz:', err);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const submitQuiz = async (req, res) => {
  const { userId, quizId } = req.params;
  try {
    const result = await QuizDao.submitQuiz(userId, quizId);
    if (!result) {
      return res.status(404).json({ message: 'No pending attempt found to submit' });
    }
    res.status(200).json({message: messages.QUIZ_SUBMITTED, data: result});
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getQuizStatus = async (req, res) => {
  const { userId, quizId } = req.params;
  try {
    const status = await QuizDao.getQuizStatus(userId, quizId);
    res.status(200).json({message: messages.QUIZ_ATTEMPT_STATUS_FETCHED,data: { status }});
  } catch (error) {
    console.error('Error fetching quiz status:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getUserAttemptedQuizzes = async (req, res) => {
  try {
    const { userId } = req.params;
    const quizzes = await QuizDao.getAttemptedQuizzesByUser(userId);

    res.status(200).json({message: messages.ATTEMPTED_QUIZZES_FETCHED,data: quizzes});
  } catch (error) {
    console.error('Error fetching attempted quizzes:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getAttemptSummary = async (req, res) => {
  try {
    const { attemptId } = req.params;
    const attempt = await QuizDao.getQuizAttemptSummary(attemptId);

    if (!attempt) {
      return res.status(404).json({ message: 'Attempt not found' });
    }

    res.status(200).json({
      attemptId: attempt.id,
      quizTitle: attempt.quiz.title,
      quizType: attempt.quiz.type,
      score: attempt.score,
      passed: attempt.passed,
      max_score: attempt.quiz.max_score,
      min_score: attempt.quiz.min_score,
      attempt_date: attempt.attempt_date,
    });
  } catch (error) {
    console.error('Error fetching attempt summary:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getRemainingAttempts = async (req, res) => {
  try {
    const { userId, quizId } = req.params;
    const result = await QuizDao.getRemainingAttempts(userId, quizId);

    if (!result) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.status(200).json({message: messages.REMAINING_ATTEMPTS_FETCHED,quizId,
    maxAttempts: result.maxAttempts,
    attempted: result.attempted,
    remainingAttempts: result.remaining,
});
  } catch (error) {
    console.error('Error fetching remaining attempts:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getAllQuizzesForUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const quizzes = await QuizDao.getAllQuizzesForUser(userId);
    res.status(200).json({
      message: 'All quizzes of particular user with status fetched successfully',
      data: quizzes,
    });
  } catch (error) {
    console.error('Error fetching quizzes for user:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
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
  getQuizScores,
  startQuizAttempt,
  submitQuiz,
  getQuizStatus,
  getUserAttemptedQuizzes,
  getAttemptSummary,
  getRemainingAttempts,
  getAllQuizzesForUser,
};
