const express = require('express');
const router = express.Router();
const QuizController = require('../../controllers/Quiz/QuizController');

// Route to create a quiz
router.post('/Quiz', QuizController.createQuiz);
router.post('/quiz/start', QuizController.startQuizAttempt);
router.get('/getQuiz', QuizController.getAllQuizzes);
router.get('/:id/getQuizById', QuizController.getQuizById);
router.put('/:id/updateQuizz', QuizController.updateQuizById);
router.post('/:quizId/questions', QuizController.addQuestionToQuiz);
router.delete('/admin/quizzes/:id', QuizController.deleteQuiz);
router.post('/admin/quizzes/:quizId/questions/bulk-upload', QuizController.bulkUploadQuestions);
router.put('/admin/quizzes/:quizId/questions/:questionId', QuizController.updateQuestion);
router.put('/admin/quizzes/:quizId/updatebulkquestion', QuizController.bulkUpdateQuestions);
router.delete('/admin/quizzes/:quizId/questions/:questionId', QuizController.deleteQuestion);
router.get('/admin/quizzes/:quizId/questions', QuizController.getAllQuestionsByQuizId);
router.get('/admin/quizzes/:quizId/attempts', QuizController.getAllAttemptsByQuizId);
router.post('/questions/:questionId/options', QuizController.addOptionsToQuestion);
router.put('/options/:optionId', QuizController.updateOptionById);
router.delete('/options/:optionId', QuizController.deleteOptionById);
router.get('/admin/quizzes/:quizId/analytics', QuizController.getOverallQuizAnalytics);
router.get('/admin/quizzes/:quizId/user-analytics/:userId',QuizController.getSpecificUserQuizAnalytics);

module.exports = router;
