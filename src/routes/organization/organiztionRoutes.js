const express = require('express');
const router = express.Router();
const organizationController = require('../../controllers/organization/organizationController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');



router.use(verifyToken);

router.post('/create',accessTo('super_admin'),organizationController.createOrg);
router.delete('/delete/:id',accessTo('super_admin'),organizationController.deleteOrganization);
router.get('/allOrg',accessTo('super_admin'),organizationController.getAllOrg);
router.get('/org/:id',accessTo('super_admin'),organizationController.getOrgById);
router.put('/orgUpdate/:id',accessTo('super_admin'),organizationController.updateOrganization);
router.patch('/status/:id',accessTo('super_admin'),organizationController.changeStatus);
router.get('/countOrg',accessTo('super_admin'),organizationController.countAllOrg);
router.get('/countUsers',accessTo('super_admin'),organizationController.countAllUsers);
router.get('/activeUsers',accessTo('super_admin'),organizationController.getActiveUsers);
router.patch('/assign-organization',accessTo('super_admin'),organizationController.assignOrganizationToUsers);
router.patch('/assign-all-users', accessTo('super_admin'),organizationController.assignAllUsersToOrganization);


module.exports = router;