const express = require('express');
const router = express.Router({ mergeParams: true });
const ordersController = require('../../controllers/payment/orderController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');

router.use(verifyToken);

// GET all orders & status for a user
router.get('/status/:userId', accessTo('admin', 'instructor'), ordersController.getOrderStatuses);

// POST create a paid order (course/catalog purchase)
router.post('/create-paid', accessTo('admin', 'instructor'), ordersController.createPaidOrder);

module.exports = router;
