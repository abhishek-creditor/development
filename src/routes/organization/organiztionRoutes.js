const express = require('express');
const router = express.Router();
const organizationController = require('../../controllers/organization/organizationController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');



router.use(verifyToken);
router.use(accessTo('super_admin'));

router.post('/create',organizationController.createOrg);
router.delete('/delete/:id',organizationController.deleteOrganization);
router.get('/allOrg',organizationController.getAllOrg);
router.get('/org/:id',organizationController.getOrgById);
router.put('/orgUpdate/:id',organizationController.updateOrganization);
router.patch('/status/:id',organizationController.changeStatus);
router.get('/countOrg',organizationController.countAllOrg);
router.get('/countUsers',organizationController.countAllUsers);
router.get('/activeUsers',organizationController.getActiveUsers);
router.patch('/assign-organization',organizationController.assignOrganizationToUsers);
router.patch('/assign-all-users',organizationController.assignAllUsersToOrganization);
router.get('/get-all-users',organizationController.getAllUsers);


module.exports = router;