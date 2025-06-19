const express = require('express');
const router = express.Router();
const debateController = require('../../controllers/debate/debateController');

router.post('/createDebate',debateController.createDebate);
router.get('/debate/:debate_id',debateController.getDebateById);
router.put(
  '/debate/:debate_id',
  debateController.updateDebate
);

module.exports = router;