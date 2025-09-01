// controllers/payment.controller.js
const Stripe = require("stripe");
const paymentDao = require("../../dao/payment/paymentDao");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create checkout session
async function createCheckoutSession(req, res) {
  try {
    const { userId, courseId, moduleId, type } = req.body;
    
    if (!userId || !type || (type === 'course' && !courseId) || (type === 'module' && !moduleId)) {
      return res.status(400).json({ error: "Missing or invalid request parameters" });
    }

    // If type === "module", check previous module access
    if (type === "module") {
      console.log("module will be purchased");
      // const prev = await paymentDao.checkPreviousModule(userId, moduleId);
      // if (!prev) {
      //   return res.status(400).json({ error: "Unlock modules in order" });
      // }
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: type === "course" ? `Course ${courseId}` : `Module ${moduleId}` },
            unit_amount: 5000, 
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // success_url: `http://localhost:9000/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      // cancel_url: `http://localhost:9000/payment-cancel`,
      success_url: `http://localhost:9000/payment-success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:9000/payment-cancel.html`,
      metadata: { userId, courseId, moduleId, type }, 
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error:", err);
    res.status(500).json({ error: "Unable to create checkout session" });
  } 
}

// Stripe Webhook
async function handleStripeWebhook(req, res) {
   console.log("👉 Stripe webhook hit");
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
      console.log("✅ Event constructed:", event.type);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);

    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    // const { userId, courseId, moduleId, type } = session.metadata;
   //test
    const {
        userId = null,
        courseId = null,
        moduleId = null,
        type = null,
      } = (session && session.metadata) || {};

    console.log("payment is complete ");
    if (type === "course") {
      // await paymentDao.grantCourseAccess(userId, courseId);
      // console.log(` Course ${courseId} unlocked for user ${userId}`);
      console.log("user granted a course");
    } else if (type === "module") {
      // await paymentDao.grantModuleAccess(userId, moduleId);
      // console.log(` Module ${moduleId} unlocked for user ${userId}`);
       console.log("user granted a course");

    }
  }

  res.json({ received: true });
}

module.exports = {
  createCheckoutSession,
  handleStripeWebhook,
};
