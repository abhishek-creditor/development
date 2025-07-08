const express = require('express');
const router = express.Router();
const QuizController = require('../../controllers/Quiz/QuizController');
const { verifyToken ,accessTo} = require('../../middleware/authMiddleware');
router.use(verifyToken);

// Routes of the quiz (Admin side)
router.post('/Quiz',accessTo('admin'), QuizController.createQuiz);
router.get('/getQuiz',accessTo('admin'), QuizController.getAllQuizzes);
router.get('/:id/getQuizById',accessTo('admin'), QuizController.getQuizById);
router.put('/:id/updateQuizz',accessTo('admin'), QuizController.updateQuizById);
router.post('/:quizId/questions',accessTo('admin'), QuizController.addQuestionToQuiz);
router.delete('/admin/quizzes/:id',accessTo('admin'), QuizController.deleteQuiz);
router.post('/admin/quizzes/:quizId/questions/bulk-upload',accessTo('admin'), QuizController.bulkUploadQuestions);
router.put('/admin/quizzes/:quizId/questions/:questionId',accessTo('admin'), QuizController.updateQuestion);
router.put('/admin/quizzes/:quizId/updatebulkquestion',accessTo('admin'), QuizController.bulkUpdateQuestions);
router.delete('/admin/quizzes/:quizId/questions/:questionId',accessTo('admin'), QuizController.deleteQuestion);
router.get('/admin/quizzes/:quizId/questions', accessTo('admin'), QuizController.getAllQuestionsByQuizId);
router.get('/admin/quizzes/:quizId/attempts',accessTo('admin'), QuizController.getAllAttemptsByQuizId);
router.post('/questions/:questionId/options',accessTo('admin'), QuizController.addOptionsToQuestion);
router.put('/options/:optionId',accessTo('admin'), QuizController.updateOptionById);
router.delete('/options/:optionId',accessTo('admin'), QuizController.deleteOptionById);
router.get('/admin/quizzes/:quizId/analytics',accessTo('admin'), QuizController.getOverallQuizAnalytics);
router.get('/admin/quizzes/:quizId/user-analytics/:userId',accessTo('admin'),QuizController.getSpecificUserQuizAnalytics);
router.get('/admin/quizzes/:quizId/user-analytics/:userId/questions',accessTo('admin'), QuizController.getUserQuestionPerformance);
router.get('/admin/quizzes/:quizId/submission_status',accessTo('admin'), QuizController.getSubmissionStatusByQuizId);
router.get('/admin/quizzes/:quizId/scores',accessTo('admin'), QuizController.getQuizScores);



// Routes of the quiz (User side)
router.post('/user/:userId/quizzes/:quizId/start', QuizController.startQuizAttempt);
router.post('/user/:userId/quizzes/:quizId/submit', QuizController.submitQuiz);
router.get('/user/:userId/quizzes/:quizId/status', QuizController.getQuizStatus);
router.get('/user/quiz/attempts/:attemptId', QuizController.getAttemptSummary);
router.get('/user/:userId/quizzes/:quizId/remaining-attempts', QuizController.getRemainingAttempts);
router.get('/user/:userId/quizzes', QuizController.getAllQuizzesForUser)

module.exports = router;
