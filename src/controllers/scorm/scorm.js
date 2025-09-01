const unzipper = require("unzipper");
const { s3Client } = require("../../utils/sc");
const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const mime = require("mime-types");
const { v4: uuidv4 } = require("uuid");

const uploadScorm = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No SCORM file uploaded" });
    }

    const packageId = uuidv4();
    const directory = await unzipper.Open.buffer(req.file.buffer);

    for (const file of directory.files) {
      if (!file.type || file.type !== "File") continue;

      const content = await file.buffer();
      const key = `scormabc/${packageId}/${file.path}`;

      const command = new PutObjectCommand({
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
        Body: content,
        ContentType: mime.lookup(file.path) || "application/octet-stream",
      });

      await s3Client.send(command);
    }

    // ✅ Always return the path pointing to scormcontent/index.html
    const launchUrl = `/api/scorm_upload/${packageId}/scormcontent/index.html`;

    res.json({ success: true, packageId, launchUrl });
  } catch (err) {
    console.error("SCORM upload error:", err);
    res.status(500).json({ error: "SCORM upload failed" });
  }
};

const serveScorm = async (req, res) => {
  try {
    const { packageId } = req.params;

    // If no file path is provided, default to index.html
    let filePath = req.params[0] || "scormcontent/index.html";

    const key = `scormabc/${packageId}/${filePath}`;

    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: key,
    });

    const data = await s3Client.send(command);

    // ✅ Headers to allow embedding in iframe
    res.removeHeader("X-Frame-Options");
    res.setHeader("X-Frame-Options", "ALLOWALL");
    res.setHeader("Content-Security-Policy", "frame-ancestors *");

    // ✅ Set correct MIME type
    res.setHeader(
      "Content-Type",
      mime.lookup(filePath) || "application/octet-stream"
    );

    // Stream file from S3 to client
    data.Body.pipe(res);

  } catch (err) {
    console.error("SCORM serve error:", err);
    res.status(404).json({ error: "SCORM file not found" });
  }
};


module.exports = { uploadScorm, serveScorm };
