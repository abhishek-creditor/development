const express = require('express');
const router = express.Router({ mergeParams: true });
const ordersController = require('../../controllers/payment/orderController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');

router.use(verifyToken);

router.post("/membership/subscribe/:userId",ordersController.subscribeMembership);
router.post("/membership/pay/:userId", ordersController.createOrder);//create pending order
router.post("/membership/webhook-pay-confirmation",ordersController.subscriptioncheck);
router.patch("/membership/:userId/cancel",ordersController.cancelMembership);

router.get("/membership/status/:userId", ordersController.getMembershipStatus);

// CREDITS
router.post("/credits/purchase/:userId", ordersController.purchaseCredits);
router.get("/credits/balance/:userId", ordersController.getCreditsBalance);
router.get("/credits/history/:userId", ordersController.getCreditsHistory);
router.get("/credits/usages/:userId", ordersController.getCreditsUsages);

// ORDERS & PAYMENTS
router.get("/orders/:userId", ordersController.getOrders);
router.get("/payments/:orderId", ordersController.getPaymentDetails);


// UNLOCK CONTENT
router.post("/unlock", ordersController.unlockContent);
router.get("/unlock/history", ordersController.getUnlockHistory);

// ADMIN
router.get("/admin/orders", ordersController.adminOrders);
router.get("/admin/payments", ordersController.adminPayments);
router.get("/admin/subscriptions", ordersController.adminSubscriptions);
router.get("/admin/credits", ordersController.adminCredits);
router.post("/admin/credits/grant", ordersController.grantFreeCredits);
router.post("/admin/credits/deduct",ordersController.deductCredits);

router.post("/credit-pricing", ordersController.createCreditPricing);  
router.get("/credit-pricing", ordersController.getAllCreditPricing);   
router.patch("/credit-pricing/:id", ordersController.updateCreditPricing);


module.exports = router;
