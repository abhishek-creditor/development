// controllers/payment.controller.js
const Stripe = require("stripe");
const paymentDao = require("../../dao/payment/paymentDao");
const orderDao = require("../../dao/payment/orderDao");
const { OrderStatus } = require("@prisma/client");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create checkout session
 async function createCreditsCheckoutSession(req, res) {
  try {
    const { userId, credits } = req.body;

    if (!userId || !credits) {
      return res.status(400).json({ error: "Missing userId or credits" });
    }

    const creditPrice = 100; // $1 per credit (in cents)
    const totalAmount = creditPrice * credits;

    //  pending order 
    const order = await orderDao.createOrder({
      user_id: userId,
      type: "CREDIT_PURCHASE",
      total_amount: totalAmount / 100, // store in dollars
      credits_added: credits,
      status: OrderStatus.PENDING,
    });

    //  checkout session with metadata
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: `Purchase ${credits} credits` },
            unit_amount: creditPrice * credits,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`,
      metadata: { userId, credits, orderId: order.id },
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error (credits):", err);
    res.status(500).json({ error: "Unable to create checkout session" });
  }
}

//subscription checkout
async function createSubscriptionCheckoutSession(req, res) {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "Missing userId" });
    }

    const planType = "MONTHLY";
    const totalAmount = 6900 / 100; // $69

    // Creating pending order 

    const order = await orderDao.createOrder({
      user_id: userId,
      type: "MEMBERSHIP",
      total_amount: totalAmount,
      status: OrderStatus.PENDING,
    });

    //  Create checkout session with metadata
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            recurring: { interval: "month" },
            product_data: { name: "Monthly Subscription" },
            unit_amount: 6900, // cents
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/subscription-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/subscription-cancel`,
      metadata: { userId, planType, orderId: order.id },
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error (subscription):", err);
    res.status(500).json({ error: "Unable to create subscription session" });
  }
}

//webhook
async function handleStripeWebhook(req, res) {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      //  Checkout session finished 
      case "checkout.session.completed": {
        const session = event.data.object;
        const { userId, credits, planType, orderId } = session.metadata;

        if (session.mode === "payment" && credits) {
          // CREDIT PURCHASE
          await orderDao.updateOrderStatus(orderId, "COMPLETED");
          await paymentDao.recordCreditPurchase({
            userId,
            credits: parseInt(credits, 10),
            amount: session.amount_total / 100,
            stripeSessionId: session.id,
            paymentId: session.payment_intent,
          });
        }

        if (session.mode === "subscription" && planType) {
          // SUBSCRIPTION START
          await orderDao.completeOrderAndHandleSubscription(orderId, planType,session.subscription);
         
        }
        break;
      }

      /*  Autopay subscription renewal */
      case "invoice.payment_succeeded": {
        const invoice = event.data.object;
        const subscriptionId = invoice.subscription;

        // Find subscription
         if (invoice.billing_reason === "subscription_create") {
    // First invoice — already handled in checkout.session.completed
    console.log("Skipping duplicate order creation for first subscription payment.");
  } else {
        const sub = await stripe.subscriptions.retrieve(subscriptionId);

        // 1. Create a new COMPLETED order
        await orderDao.createOrder({
          user_id: sub.metadata.userId,
          type: "SUBSCRIPTION",
          total_amount: invoice.amount_paid / 100,
          status: "COMPLETED",
        });
      
        // 2. Update next billing in DB
        await paymentDao.updateSubscriptionBilling(subscriptionId, invoice.period_end);
      }
        break;
      }

      /*  Payment failure */
      case "invoice.payment_failed": {
        const invoice = event.data.object;
        await paymentDao.markSubscriptionPastDue(invoice.subscription);
        break;
      }

      case "payment_intent.payment_failed": {
        const pi = event.data.object;
        if (pi.metadata?.orderId) {
          await orderDao.updateOrderStatus(pi.metadata.orderId, "FAILED");
        }
        break;
      }

      /*  Subscription canceled */
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        await paymentDao.cancelSubscription(subscription.id);
        break;
      }

      /*  Refund issued */
      case "charge.refunded": {
        const charge = event.data.object;
        // Optional: implement orderDao.handleRefund(charge.payment_intent);
        break;
      }
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook handling error:", err);
    res.status(500).json({ error: "Webhook handler failed" });
  }
}

// async function handleStripeWebhook(req, res) {
//   const sig = req.headers["stripe-signature"];
//   let event;

//   try {
//     event = stripe.webhooks.constructEvent(
//       req.body,
//       sig,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );
//   } catch (err) {
//     console.error("Webhook signature verification failed:", err.message);
//     return res.status(400).send(`Webhook Error: ${err.message}`);
//   }

//   try {
//     switch (event.type) {
//       case "checkout.session.completed": {
//         const session = event.data.object;
//         const { userId, credits, planType } = session.metadata;

//         if (session.mode === "payment" && credits) {
//           // Credits purchase completed
//           await paymentDao.recordCreditPurchase({
//             userId,
//             credits: parseInt(credits, 10),
//             amount: session.amount_total / 100,
//             stripeSessionId: session.id,
//             paymentId: session.payment_intent,
//           });
//         }

//         if (session.mode === "subscription" && planType) {
//           // Subscription started
//           const subscriptionId = session.subscription;
//           await paymentDao.recordSubscriptionStart({
//             userId,
//             planType,
//             stripeSubscriptionId: subscriptionId,
//             orderId: null,
//           });
//         }
//         break;
//       }

//       case "invoice.paid": {
//         const invoice = event.data.object;
//         const subscriptionId = invoice.subscription;
//         await paymentDao.updateSubscriptionBilling(subscriptionId, invoice.period_end);
//         break;
//       }

//       case "invoice.payment_failed": {
//         const invoice = event.data.object;
//         const subscriptionId = invoice.subscription;
//         await paymentDao.markSubscriptionPastDue(subscriptionId);
//         break;
//       }

//       case "customer.subscription.deleted": {
//         const subscription = event.data.object;
//         await paymentDao.cancelSubscription(subscription.id);
//         break;
//       }
//     }

//     res.json({ received: true });
//   } catch (err) {
//     console.error("Webhook handling error:", err);
//     res.status(500).json({ error: "Webhook handler failed" });
//   }
// }

module.exports = {
  createCreditsCheckoutSession,
  createSubscriptionCheckoutSession,
  handleStripeWebhook,
};