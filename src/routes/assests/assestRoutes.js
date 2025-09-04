const express = require('express');
const router = express.Router();
const {verifyToken , accessTo } = require('../../middleware/authMiddleware');
const {createAsset, getAssets, createcategory, createOrganization, getOrganization, getCategory, deleteAsset, editasset, editCategory, editOrganization, deletecategory, deleteorganization, SearchAssets} = require('../../controllers/asset/assetController');
const {uploadAssetfiles} = require('../../middleware/uploadAsset');

router.use(verifyToken);

router.post('/create-asset', uploadAssetfiles , createAsset);
router.post('/getAssets', getAssets);
router.post('/createcategory', createcategory );
router.post('/createOrganization', createOrganization);
router.get('/getOrganizations', getOrganization);
router.get('/organizations/:organizationid/getCategories', getCategory);

router.delete('/delete-asset/:assetid', deleteAsset);
router.put('/editasset/:assetid', editasset);
router.put('/editcategory/:categoryid', editCategory);
router.put('/editorganization/:organizationid', editOrganization);

router.delete('/deletecategory/:categoryid', deletecategory);
router.delete('/deleteorganization/:organizationid', deleteorganization );

router.post('/search', SearchAssets);


module.exports = router;