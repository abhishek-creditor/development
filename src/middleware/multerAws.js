const multer = require('multer');

// Store files in memory for direct upload to S3
const storage = multer.memoryStorage();

const scormFileFilter = (req, file, cb) => {
  if (!file.originalname.match(/\.zip$/i)) {
    return cb(new Error('Only ZIP files are allowed for SCORM uploads'), false);
  }
  cb(null, true);
};

const scormUpload = multer({
  storage,
  fileFilter: scormFileFilter
}).single('scorm');

const lessonResource = (req,file,cb)=>{
   const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "video/mp4",
    "video/mpeg",
    "application/pdf",
    "audio/mpeg",
    "audio/wav",
    "audio/mp3",
  ];

 if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error("Only images, videos, PDFs, and audio files are allowed"), false);
  }
  cb(null, true);
};
const resourceUpload = multer({
  storage:multer.memoryStorage(),
  fileFilter: lessonResource,
}).single("resource");


module.exports ={
  scormUpload,resourceUpload,
};
