const express = require('express');
const router = express.Router();
const {verifyToken , accessTo } = require('../../middleware/authMiddleware');
const {createAsset, getAssets} = require('../../controllers/asset/assetController');
const {uploadAssetfiles} = require('../../middleware/uploadAsset');

router.use(verifyToken);

router.post('/create-asset', uploadAssetfiles , createAsset);
router.post('/getAssets', getAssets);


module.exports = router;