const express = require('express');
const router = express.Router();
const organizationController = require('../../controllers/organization/organizationController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');



router.use(verifyToken);

router.post('/create',accessTo('admin'),organizationController.createOrg);
router.delete('/delete/:id',accessTo('admin'),organizationController.deleteOrganization);
router.get('/allOrg',accessTo('admin'),organizationController.getAllOrg);
router.get('/org/:id',accessTo('admin'),organizationController.getOrgById);
router.put('/orgUpdate/:id',accessTo('admin'),organizationController.updateOrganization);
router.patch('/status/:id',accessTo('admin'),organizationController.changeStatus);


module.exports = router;