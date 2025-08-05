const express = require('express');
const router = express.Router();
const searchController = require('../../controllers/search/search_controller');
router.get('/', searchController.searchAll);

module.exports = router;

