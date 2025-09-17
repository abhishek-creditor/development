const express = require('express');
const router = express.Router();
const scenarioController = require('../../controllers/scenario/scenarioController');

router.post('/createscenario', scenarioController.createScenario);
router.post('/:scenarioId/createdecisions', scenarioController.createDecision);
router.post('/admin/decisions/:decisionId/choices', scenarioController.createChoices);

module.exports = router;
