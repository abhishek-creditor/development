const express = require('express');
const router = express.Router();

const { auth } = require('../../middleware/auth');
const { uploadMediaToCloudinary } = require('../../middleware/uploadMiddleware');

const resourceController = require('../../controllers/group/resource_controller');
const isGroupMember = require('../../middleware/isGroupMember');
const canDeleteResource = require('../../middleware/canDeleteResource');
router.post('/', auth, isGroupMember, uploadMediaToCloudinary, resourceController.uploadResource);
router.get('/:group_id', auth, isGroupMember, resourceController.getResourcesByGroup);
router.delete('/:id', auth, canDeleteResource, resourceController.deleteResource);

module.exports = router;
