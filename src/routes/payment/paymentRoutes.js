const express = require("express");
const bodyParser = require("body-parser");
const paymentController = require("../../controllers/payment/paymentController");

const router = express.Router();

// Checkout session
router.post("/create-checkout-session/credits", paymentController.createCreditsCheckoutSession);
router.post("/create-checkout-session/subscription",paymentController.createSubscriptionCheckoutSession);

// Stripe webhook (must use raw body parser)
// router.post("/webhook", bodyParser.raw({ type: "application/json" }), paymentController.handleStripeWebhook);

module.exports = router;