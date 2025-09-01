const express = require("express");
const router = express.Router();
const { scormUpload } = require("../../middleware/multerAws");
const { uploadScorm,serveScorm } = require("../../controllers/scorm/scorm");

router.post("/upload", scormUpload, uploadScorm);
router.get("/:packageId", serveScorm);       // base URL (opens index.html)
router.get("/:packageId/*", serveScorm);     // all nested SCORM files


module.exports = router;
