const express = require('express');
const router = express.Router();
const {verifyToken , accessTo } = require('../../middleware/authMiddleware');
const {createAsset, getAssets, createcategory, createOrganization, getOrganization, getCategory, deleteAsset} = require('../../controllers/asset/assetController');
const {uploadAssetfiles} = require('../../middleware/uploadAsset');

router.use(verifyToken);

router.post('/create-asset', uploadAssetfiles , createAsset);
router.post('/getAssets', getAssets);
router.post('/createcategory', createcategory );
router.post('/createOrganization', createOrganization);
router.get('/getOrganization/:organizationid', getOrganization);
router.get('/getCategory/:categoryid', getCategory);

router.delete('/delete-asset/:assetid', deleteAsset);

module.exports = router;