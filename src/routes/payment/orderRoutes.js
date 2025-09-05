const express = require('express');
const router = express.Router({ mergeParams: true });
const ordersController = require('../../controllers/payment/orderController');
const { verifyToken, accessTo } = require('../../middleware/authMiddleware');

router.use(verifyToken);


// =========================
// MEMBERSHIP
// =========================
router.post("/membership/subscribe/:userId", ordersController.subscribeMembership);
router.post("/membership/cancel", ordersController.cancelMembership);
router.get("/membership/status/:userId", ordersController.getMembershipStatus);

// =========================
// CREDITS
// =========================
router.post("/credits/purchase/:userId", ordersController.purchaseCredits);
router.get("/credits/balance/:userId", ordersController.getCreditsBalance);
router.get("/credits/history/:userId", ordersController.getCreditsHistory);
router.get("/credits/usages/:userId", ordersController.getCreditsUsages);

// =========================
// ORDERS & PAYMENTS
// =========================
router.get("/orders/:userId", ordersController.getOrders);
router.get("/payments/:orderId", ordersController.getPaymentDetails);

// =========================
// UNLOCK CONTENT
// =========================
router.post("/unlock", ordersController.unlockContent);
router.get("/unlock/history", ordersController.getUnlockHistory);

// =========================
// ADMIN
// =========================
router.get("/admin/orders", ordersController.adminOrders);
router.get("/admin/payments", ordersController.adminPayments);
router.get("/admin/subscriptions", ordersController.adminSubscriptions);
router.get("/admin/credits", ordersController.adminCredits);
router.post("/admin/credits/grant", ordersController.grantFreeCredits);



module.exports = router;
