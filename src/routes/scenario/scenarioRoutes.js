const express = require('express');
const router = express.Router();
const scenarioController = require('../../controllers/scenario/scenarioController');
const {verifyToken ,accessTo} = require('../../middleware/authMiddleware');
router.use(verifyToken);

router.post('/createscenario', scenarioController.createScenario);
router.put('/:id/updatescenario', scenarioController.updateScenario);
router.delete("/:scenarioId/deletescenario", scenarioController.deleteScenario);
router.post('/:scenarioId/createdecisions', scenarioController.createDecision);
router.post('/admin/decisions/:decisionId/choices', scenarioController.createChoices);
router.get("/:module_id/allscenarios", scenarioController.getScenariosByModule);
router.get("/:scenarioId/getspecificscenario", scenarioController.getScenario);



module.exports = router;
