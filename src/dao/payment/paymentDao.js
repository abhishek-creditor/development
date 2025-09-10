const prisma = require('../../config/prismaClient');

async function recordCreditPurchase({ userId, credits, amount, stripeSessionId, paymentId }) {
  const order = await prisma.orders.create({
    data: {
      user_id: userId,
      type: "CREDIT_PURCHASE",
      total_amount: amount,
      credits_added: credits,
      status: "PAID",
      payment_method: "stripe",
      stripe_session_id: stripeSessionId,
      payment_id: paymentId,
    },
  });

  await prisma.payments.create({
    data: {
      order_id: order.id,
      amount,
      status: "SUCCESS",
      transaction_id: paymentId,
      payment_method: "stripe",
    },
  });

  await prisma.users.update({
    where: { id: userId },
    data: { total_credits: { increment: credits } },
  });

  return order;
}

/**
 * Record start of a subscription
 */
async function recordSubscriptionStart({ userId, planType, stripeSubscriptionId, orderId }) {
  return prisma.subscriptions.create({
    data: {
      user_id: userId,
      order_id: orderId,
      status: "ACTIVE",
      plan_type: planType,
      stripe_subscription_id: stripeSubscriptionId,
    },
  });
}

/**
 * Update subscription billing cycle
 */
async function updateSubscriptionBilling(stripeSubscriptionId, nextBilling) {
  return prisma.subscriptions.updateMany({
    where: { stripe_subscription_id: stripeSubscriptionId },
    data: { next_billing: new Date(nextBilling * 1000) },
  });
}

/**
 * Mark subscription as past due
 */
async function markSubscriptionPastDue(stripeSubscriptionId) {
  return prisma.subscriptions.updateMany({
    where: { stripe_subscription_id: stripeSubscriptionId },
    data: { status: "PAST_DUE" },
  });
}

/**
 * Cancel subscription
 */
async function cancelSubscription(stripeSubscriptionId) {
  return prisma.subscriptions.updateMany({
    where: { stripe_subscription_id: stripeSubscriptionId },
    data: { status: "CANCELED", canceled_at: new Date() },
  });
}

module.exports = {
  recordCreditPurchase,
  recordSubscriptionStart,
  updateSubscriptionBilling,
  markSubscriptionPastDue,
  cancelSubscription,
};