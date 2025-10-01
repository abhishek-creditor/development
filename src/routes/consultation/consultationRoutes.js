const express = require("express");
const consultationController = require("../../controllers/consultation/consultationController");

const router = express.Router();

router.get("/",consultationController.getAllConsultations);
router.get("/:userId",consultationController.getConsultationsByUser);
router.patch("/:consultationId/status",consultationController.updateConsultationStatus);
router.delete("/:consultationId",consultationController.deleteConsultation);
router.post("/", consultationController.createConsultation);

module.exports = router;