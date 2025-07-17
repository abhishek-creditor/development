const express = require('express');
const router = express.Router();
const QuizController = require('../../controllers/Quiz/QuizController');
// const {verifyToken ,accessTo} = require('../../middleware/authMiddleware');
// router.use(verifyToken);

// Routes of the quiz (Admin side)
router.post('/Quiz', QuizController.createQuiz);
router.get('/getQuiz', QuizController.getAllQuizzes);
router.get('/:id/getQuizById', QuizController.getQuizById);
router.put('/:id/updateQuizz', QuizController.updateQuizById);
router.post('/:quizId/questions', QuizController.addQuestionToQuiz);
router.delete('/admin/quizzes/:id', QuizController.deleteQuiz);
router.post('/admin/quizzes/:quizId/questions/bulk-upload', QuizController.bulkUploadQuestions);
router.put('/admin/quizzes/:quizId/questions/:questionId', QuizController.updateQuestion);
router.delete('/admin/quizzes/:quizId/questions/:questionId', QuizController.deleteQuestion);
router.get('/admin/quizzes/:quizId/questions', QuizController.getAllQuestionsByQuizId);
router.get('/admin/quizzes/:quizId/attempts', QuizController.getAllAttemptsByQuizId);
router.post('/questions/:questionId/options', QuizController.addOptionsToQuestion);
router.put('/options/:optionId', QuizController.updateOptionById);
router.delete('/options/:optionId', QuizController.deleteOptionById);
router.get('/admin/quizzes/:quizId/analytics', QuizController.getOverallQuizAnalytics);
router.get('/admin/quizzes/:quizId/user-analytics/:userId',QuizController.getSpecificUserQuizAnalytics);
router.get('/admin/quizzes/:quizId/user-analytics/:userId/questions', QuizController.getUserQuestionPerformance);
router.get('/admin/quizzes/:quizId/submission_status', QuizController.getSubmissionStatusByQuizId);
router.get('/admin/quizzes/:quizId/scores', QuizController.getQuizScores);



// Routes of the quiz (User side)
router.post('/user/:userId/quizzes/:quizId/start', QuizController.startQuizAttempt);
router.post('/user/:userId/quizzes/:quizId/submit', QuizController.submitQuiz);
router.get('/user/:userId/quizzes/:quizId/status', QuizController.getQuizStatus);
router.get('/user/quiz/attempts/:attemptId', QuizController.getAttemptSummary);
router.get('/user/:userId/quizzes/:quizId/remaining-attempts', QuizController.getRemainingAttempts);
router.get('/user/:userId/quizzes', QuizController.getAllQuizzesForUser)

module.exports = router;
