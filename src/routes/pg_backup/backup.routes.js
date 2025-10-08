const express = require('express');
const router = express.Router();
const { backup, cleanupBackup } = require('../../controllers/pg_backup/backup.controller');


router.get('/backup', backup);
router.get('/cleanup', cleanupBackup);

module.exports = router;