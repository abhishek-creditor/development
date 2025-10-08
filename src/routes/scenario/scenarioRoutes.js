const express = require('express');
const router = express.Router();
const scenarioController = require('../../controllers/scenario/scenarioController');
const {verifyToken ,accessTo} = require('../../middleware/authMiddleware');
router.use(verifyToken);

router.post('/createscenario',accessTo('admin','instructor'), scenarioController.createScenario);
router.put('/:id/updatescenario',accessTo('admin','instructor'), scenarioController.updateScenario);
router.delete('/delete_scenario/:scenarioId',accessTo('admin','instructor'), scenarioController.deleteScenario);
router.post('/:scenarioId/createdecisions',accessTo('admin','instructor'), scenarioController.createDecision);
router.post('/admin/decisions/:decisionId/choices',accessTo('admin','instructor'), scenarioController.createChoices);
router.get('/:scenarioId/attempts',accessTo('admin','instructor'), scenarioController.getScenarioUserAttempts);

router.get("/:module_id/allscenarios", scenarioController.getScenariosByModule);
router.get("/:scenarioId/getspecificscenario", scenarioController.getScenario);
router.post("/:scenarioId/start", scenarioController.startScenarioAttempt);
router.post('/submit-response', scenarioController.submitScenarioResponse);
router.get("/:scenarioId/score", scenarioController.getScenarioScore);
router.get("/:scenarioId/remaining-attempts", scenarioController.getRemainingScenarioAttempts);



module.exports = router;
