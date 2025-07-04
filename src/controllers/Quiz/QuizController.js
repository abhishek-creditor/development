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
    const { text, correctAnswer, question_type = 'MCQ', question_options } = req.body;
    if (!text || !correctAnswer || !Array.isArray(question_options)) {
      return res.status(400).json({
        message: 'Required fields: text, correctAnswer, and question_options array.',
      });
    }
    if (question_options.length === 0) {
      return res.status(400).json({
        message: 'question_options array is required and cannot be empty.',
      });
    }
    const allOptionsValid = question_options.every(
      (opt) => typeof opt.text === 'string' && opt.text.trim() !== ''
    );
    if (!allOptionsValid) {
      return res.status(400).json({
        message: 'All question_options must have non-empty text.',
      });
    }
    const formattedOptions = question_options.map((opt) => ({
      text: opt.text.trim(),
      isCorrect: opt.isCorrect ?? false,
      matchWith: opt.matchWith || null,
    }));
    const newQuestion = await QuizDao.addQuestionToQuiz(quizId, {
      text,
      correctAnswer,
      question_type,
      question_options: formattedOptions,
    });

    res.status(201).json({
      message: messages.QUESTION_ADDED,
      data: newQuestion,
    });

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
    const formattedQuestions = texts.map((text, index) => {
      const options = question_options[index];
      if (!Array.isArray(options) || options.length === 0) {
        throw new Error(`question_options[${index}] must be a non-empty array.`);
      }
      const allOptionsValid = options.every(
        (opt) => typeof opt.text === 'string' && opt.text.trim() !== ''
      );
      if (!allOptionsValid) {
        throw new Error(`All options in question_options[${index}] must have non-empty text.`);
      }
      return {
        text: text.trim(),
        correctAnswer: correctAnswers[index] || '',
        question_type: question_types[index] || 'MCQ',
        question_options: options.map((opt) => ({
          text: opt.text.trim(),
          isCorrect: opt.isCorrect ?? false,
          matchWith: opt.matchWith || null,
        })),
      };
    });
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
    const questions = [];
    for (let i = 0; i < total; i++) {
      const id = ids[i];
      if (!id) {
        console.warn(`Skipping question without ID at index ${i}`);
        continue;
      }
      const options = question_options[i];
      if (!Array.isArray(options) || options.length === 0) {
        console.warn(`Skipping question with empty options at index ${i}`);
        continue;
      }
      const allValid = options.every(
        (opt) => typeof opt.text === 'string' && opt.text.trim() !== ''
      );
      if (!allValid) {
        console.warn(`Invalid option text at index ${i}`);
        continue;
      }
      questions.push({
        id,
        text: texts[i].trim(),
        correctAnswer: correctAnswers[i],
        question_type: question_types[i],
        question_options: options.map((opt) => ({
          text: opt.text.trim(),
          isCorrect: opt.isCorrect ?? false,
          matchWith: opt.matchWith || null,
        })),
      });
    }
    const updated = await QuizDao.bulkUpdateQuestions(quizId, questions);
    res.status(200).json({
      message: messages.QUESTIONS_UPDATED_BULK,
      data: updated,
    });
  } catch (error) {
    console.error('Error in bulk update:', error);
    res.status(500).json({
      message: error.message || messages.INTERNAL_SERVER_ERROR,
    });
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
    const rawAttempts = await QuizDao.getAllAttemptsByQuizId(quizId);
    const formattedAttempts = rawAttempts.map((attempt) => {
      let finalStatus = 'NOT_ATTEMPTED';
      if (attempt.status === 'PENDING') finalStatus = 'PENDING';
      else if (attempt.status === 'COMPLETED') finalStatus = 'COMPLETED';
      return {
        attemptId: attempt.id,
        userId: attempt.user.id,
        name: `${attempt.user.first_name} ${attempt.user.last_name}`,
        email: attempt.user.email,
        score: attempt.score,
        passed: attempt.passed,
        remarks: attempt.remarks,
        status: finalStatus,
        attemptDate: attempt.attempt_date,
        questionResponses: attempt.quiz_question_responses,
      };
    });

    res.status(200).json({
      message: messages.ATTEMPTS_FETCHED,
      data: formattedAttempts,
    });
  } catch (error) {
    console.error('Error fetching quiz attempts:', error);
    res.status(500).json({
      message: messages.INTERNAL_SERVER_ERROR,
    });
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
    const attempts = await QuizDao.getCompletedAttempts(quizId);
    const totalQuestions = await QuizDao.getTotalQuestionsCount(quizId);
    const quizDetails = await QuizDao.getQuizMeta(quizId);
  
    const totalAttempts = attempts.length;
    const passedCount = attempts.filter((a) => a.passed).length;
    const failedCount = totalAttempts - passedCount;
    const totalScore = attempts.reduce((sum, a) => sum + a.score, 0);
    const averageScore = totalAttempts > 0 ? Math.round(totalScore / totalAttempts) : 0;
    const passPercentage = totalAttempts > 0 ? Math.round((passedCount / totalAttempts) * 100) : 0;
    const scores = attempts.map((a) => a.score);
    const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
    const lowestScore = scores.length > 0 ? Math.min(...scores) : 0;

    const analytics = {
      quizTitle: quizDetails?.title || "Untitled Quiz",
      totalAttempts,
      totalQuestions,
      passedCount,
      failedCount,
      averageScore,
      passPercentage,
      highestScore,
      lowestScore,
      maxScore: quizDetails?.max_score || 100,
      minScore: quizDetails?.min_score || 30,
      timeEstimate: quizDetails?.time_estimate || null,
    };

    res.status(200).json({ message: messages.ANALYTICS_FETCHED, data: analytics });
  } catch (error) {
    console.error('Error fetching quiz analytics:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getSpecificUserQuizAnalytics = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const latestAttempt = await QuizDao.getLatestAttempt(quizId, userId);
    if (!latestAttempt) {
      return res.status(200).json({
        message: messages.USER_ANALYTICS_FETCHED,
        data: {
          message: 'No attempt found for this user',
          status: 'NOT_ATTEMPTED',
        },
      });
    }
    const totalQuestions = await QuizDao.getTotalQuestionsCount(quizId);
    const answeredCount = await QuizDao.getAnsweredQuestionCount(latestAttempt.id);

    let status = 'NOT_ATTEMPTED';
    if (answeredCount === totalQuestions) status = 'COMPLETED';
    else if (answeredCount > 0) status = 'PENDING';

    const analytics = {
      score: latestAttempt.score,
      passed: latestAttempt.passed,
      status,
      attemptDate: latestAttempt.attempt_date,
      remarks: latestAttempt.remarks || '',
      answeredCount,
      totalQuestions,
    };

    res.status(200).json({
      message: messages.USER_ANALYTICS_FETCHED,
      data: analytics,
    });
  } catch (error) {
    console.error('Error fetching user quiz performance:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getUserQuestionPerformance = async (req, res) => {
  try {
    const { quizId, userId } = req.params;
    const latestAttempt = await QuizDao.getLatestAttemptId(quizId, userId);
    if (!latestAttempt) {
      return res.status(200).json({
        message: messages.QUESTION_PERFORMANCE_FETCHED,
        quizId,
        userId,
        questionPerformance: [],
      });
    }

    const responses = await QuizDao.getQuestionResponsesByAttemptId(latestAttempt);
    const questionPerformance = responses.map(response => {
      const question = response.question;
      return {
        quizTitle: question.quiz.title,
        questionId: response.questionId,
        questionText: question.question,
        userAnswer: response.selected,
        correctAnswer: question.correct_answer,
        isCorrect: response.isCorrect,
        marksObtained: response.isCorrect ? 1 : 0,
      };
    });

    res.status(200).json({
      message: messages.QUESTION_PERFORMANCE_FETCHED,
      quizId,
      userId,
      questionPerformance,
    });
  } catch (error) {
    console.error('Error fetching user question performance:', error);
    res.status(500).json({
      message: messages.INTERNAL_SERVER_ERROR,
      error: error.message,
    });
  }
};


const getSubmissionStatusByQuizId = async (req, res) => {
  try {
    const { quizId } = req.params;
    const rawSubmissions = await QuizDao.getRawSubmissionsByQuizId(quizId);
    const submissions = rawSubmissions.map(sub => ({
      attemptId: sub.id,
      userId: sub.user_id,
      userName: `${sub.user.first_name} ${sub.user.last_name}`,
      email: sub.user.email,
      status: sub.status,
      score: sub.score,
      attemptDate: sub.attempt_date,
      remarks: sub.remarks || '',
    }));

    const totalEnrolled = submissions.length;
    const completed = submissions.filter(s => s.status === 'COMPLETED').length;
    const pending = submissions.filter(s => s.status === 'PENDING').length;
    const notAttempted = submissions.filter(s => s.status === 'NOT_ATTEMPTED').length;

    const summary = {
      totalEnrolled,
      completed,
      pending,
      notAttempted,
    };
    res.status(200).json({
      message: messages.SUBMISSION_STATUS_FETCHED,
      quizId,
      summary,
      submissions,
    });

  } catch (error) {
    console.error('Error fetching quiz submissions:', error);
    res.status(500).json({
      message: messages.INTERNAL_SERVER_ERROR,
      error: error.message,
    });
  }
};


const getQuizScores = async (req, res) => {
  try {
    const { quizId } = req.params;
    const results = await QuizDao.getQuizScores(quizId);
    const scores = results.map(r => ({
      userId: r.user_id,
      userName: `${r.user.first_name} ${r.user.last_name}`,
      email: r.user.email,
      score: r.score,
      passed: r.passed,
      attemptDate: r.attempt_date
    }));

    res.status(200).json({
      message: messages.QUIZ_SCORES_FETCHED,
      quizId,
      scores
    });

  } catch (error) {
    console.error('Error fetching quiz scores:', error);
    res.status(500).json({
      message: messages.INTERNAL_SERVER_ERROR,
      error: error.message
    });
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
    const attempt = await QuizDao.getPendingAttemptWithQuiz(userId, quizId);

    if (!attempt) {
      return res.status(404).json({ message: 'No pending attempt found to submit' });
    }

    const totalQuestions = attempt.quiz_question_responses.length;
    const correctAnswers = attempt.quiz_question_responses.filter(q => q.isCorrect).length;
    const incorrectAnswers = totalQuestions - correctAnswers;
    const maxScore = attempt.quiz.max_score || 100;
    const minScore = attempt.quiz.min_score || 30;
    const actions = attempt.quiz.actions || {};
    const negativeMarkingEnabled = actions.negativeMarking === true;
    const negativePerWrong = actions.negativePerWrong || 0;
    const perQuestionMark = totalQuestions > 0 ? maxScore / totalQuestions : 0;
    const rawScore = totalQuestions > 0 ? (correctAnswers / totalQuestions) * maxScore : 0;
    const negativeScore = negativeMarkingEnabled? (incorrectAnswers * negativePerWrong) + (incorrectAnswers * perQuestionMark): 0;
    const finalScore = Math.max(0, Math.round(rawScore - negativeScore));
    const passed = finalScore >= minScore;
    const remarks = passed ? 'Well done!' : 'Needs improvement';
    const updated = await QuizDao.markAttemptCompleted(attempt.id, finalScore, passed, remarks);

    res.status(200).json({ message: messages.QUIZ_SUBMITTED, data: updated });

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
    const quiz = await QuizDao.getQuizMaxAttempts(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const attempted = await QuizDao.getUserAttemptCount(userId, quizId);
    const maxAttempts = quiz.maxAttempts || 1;
    const remaining = Math.max(0, maxAttempts - attempted);

    res.status(200).json({
      message: messages.REMAINING_ATTEMPTS_FETCHED,
      quizId,
      maxAttempts,
      attempted,
      remainingAttempts: remaining,
    });
  } catch (error) {
    console.error('Error fetching remaining attempts:', error);
    res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};


const getAllQuizzesForUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const rawQuizzes = await QuizDao.getAllQuizzesForUser(userId);
    const formatted = rawQuizzes.map(quiz => {
      const attempt = quiz.user_attempts[0];
      return {
        quizId: quiz.id,
        title: quiz.title,
        maxScore: quiz.max_score,
        status: attempt ? attempt.status : 'NOT_ATTEMPTED',
        score: attempt?.score || null,
        attemptDate: attempt?.attempt_date || null,
      };
    });

    res.status(200).json({
      message: 'All quizzes of particular user with status fetched successfully',
      data: formatted,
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
