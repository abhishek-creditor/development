const express = require("express");
const bodyParser = require("body-parser");
const paymentController = require("../../controllers/payment/paymentController");

const router = express.Router();

// Checkout session
router.post("/create-checkout-session/credits", paymentController.createCreditsCheckoutSession);
router.post("/create-checkout-session/subscription",paymentController.createSubscriptionCheckoutSession);
// handlestripewebhook is in index.js

module.exports = router;