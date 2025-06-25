const express = require('express');
const router = express.Router();
const debateController = require('../../controllers/debate/debateController');
const {verifyToken,accessTo} = require('../../middleware/authMiddleware');


router.use(verifyToken);


//admin Or instructor 
 router.post('/createDebate',accessTo('admin','instructor'),debateController.createDebate);
 router.get('/debate/:debate_id',accessTo('admin','instructor','learner'),debateController.getDebateById);
 router.put('/debate/:debate_id',accessTo('admin','instructor'),debateController.updateDebate);
 router.delete('/debate/:debate_id',accessTo('admin','instructor'),debateController.deleteDebate);
 router.get('/debate/:debate_id/analytics',accessTo('admin','instructor'),debateController.getDebateAnalytics);
 router.post('/addParticipant',accessTo('admin','instructor'),debateController.addParticipant);
 router.delete('/removeParticipant', accessTo('admin', 'instructor'), debateController.removeParticipant);
 router.post('/submit-marks-feedback', accessTo('instructor'), debateController.submitMarksAndFeedback);


// //learner Routes
 router.post('/likeOrDislike',debateController.engageResponse);
 router.put('/response/:response_id',debateController.updateResponse);
 router.delete('/response/:response_id',debateController.deleteResponse);
 router.post('/addResponse',accessTo,debateController.addResponse);
 router.post('/submitDebate',debateController.submitDebate);
 router.get('/myResponse', debateController.getMyDebateResponse);


module.exports = router;