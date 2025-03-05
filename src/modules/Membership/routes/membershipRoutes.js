const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../../middleware/authMiddleware');
const { CreateMembership } = require('../controller/membershipController');


router.get('/', (req,res) => {
    res.send("Membership checking")
})
router.post('/create', CreateMembership);


module.exports = router;