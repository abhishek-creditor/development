const express = require('express');
const router = express.Router()
const {verifyToken, restrictTo} = require('../../../middleware/authMiddleware');
const {createPillarController, getAllPillarsController, getPillarByIdController, updatePillarController} = require('../controller/pillar.controller')
router.use(verifyToken)


router.get('/', async (req, res) => {
    res.status(200).json('This is the pillar router')
})


router.get('/all', restrictTo('admin', 'instructor'), getAllPillarsController)
router.get('/get/:id', getPillarByIdController)
router.post('/create', createPillarController)
router.put('/update/:id', updatePillarController)


module.exports = router;