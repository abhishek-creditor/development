const express = require("express");
const website_serviceController = require("../../controllers/website_services/website_servicesController");

const router = express.Router();

router.get("/",website_serviceController.getAllWebServices);
router.get("/:userId",website_serviceController.getWebServicesByUSer);
router.patch("/:serviceId/status",website_serviceController.updateWebServiceStatus);
router.delete("/:serviceId",website_serviceController.deleteWebService);
router.post("/",website_serviceController.createWebService);

module.exports = router ;