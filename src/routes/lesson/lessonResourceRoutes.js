const express = require("express");
const { uploadLessonResource,
     deleteLessonResource, 
     updateLessonResource } = require("../../controllers/lesson/lessonResource");

const router = express.Router();

router.post("/upload-resource", uploadLessonResource);
router.delete("/delete-resource", deleteLessonResource);
router.put("/update-resource", updateLessonResource);

module.exports = router;
