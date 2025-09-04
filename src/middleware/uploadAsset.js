const multer = require('multer');
const { successResponse,  errorResponse } = require('../utils/apiResponse');
const messages = require('../utils/messages');

const storage = multer.memoryStorage();

const upload = multer({ 
    storage,
    limits : {
        fileSize: 1024 * 1024 * 1024 //1 GB limit
    }
 }).single('assetfile');

const uploadAssetfiles = (req, res, next) => {
    upload(req, res, (err)=>{
        if(err){
            return errorResponse(req, res , 500, messages.ERROR_UPLOADING_ASSET);
        }

        if (!req.file) {
            return errorResponse(req, res, 400, 'Please provide a file');
        }

        next();
    })
}

module.exports = {
    uploadAssetfiles,
}   