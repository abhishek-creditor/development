// dao/paymentDao.js
const prisma = require('../../config/prismaClient');

// =========================
// MEMBERSHIP
// =========================
async function createMembershipOrder(userId, subscriptionId) {
  return await prisma.orders.create({
    data: {
      user_id: userId,
      type: "SUBSCRIPTION",
      subscription_id: subscriptionId,
      status: "PENDING",
    },
  });
}

async function cancelSubscription(subscriptionId) {
  return await prisma.subscriptions.update({
    where: { id: subscriptionId },
    data: { status: "CANCELED", canceled_at: new Date() },
  });
}

async function getSubscriptionStatus(userId) {
  return await prisma.subscriptions.findFirst({
    where: { user_id: userId, status: "ACTIVE" },
    orderBy: { start_date: "desc" },
  });
}

// =========================
// CREDITS
// =========================
async function createCreditOrder(userId, quantity, amount) {
  return await prisma.orders.create({
    data: {
      user_id: userId,
      type: "CREDIT_PURCHASE",
      status: "PENDING",
      credits_added: quantity,
      total_amount: amount,
    },
  });
}

async function getUserCredits(userId) {
  const user = await prisma.users.findUnique({
    where: { id: userId },
    select: { total_credits: true },
  });
  return user ? user.total_credits : 0;
}

async function getCreditOrders(userId) {
  return await prisma.orders.findMany({
    where: { user_id: userId, type: "CREDIT_PURCHASE" },
    orderBy: { order_date: "desc" },
  });
}

async function getCreditUsages(userId) {
  return await prisma.credit_usages.findMany({
    where: { user_id: userId },
    orderBy: { used_at: "desc" },
  });
}

// =========================
// ORDERS & PAYMENTS
// =========================
async function getOrders(userId) {
  return await prisma.orders.findMany({
    where: { user_id: userId },
    orderBy: { order_date: "desc" },
  });
}

async function getPaymentByOrder(orderId) {
  return await prisma.payments.findFirst({
    where: { order_id: orderId },
  });
}

// =========================
// UNLOCK CONTENT
// =========================
async function unlockContent(userId, unlock_type, unlock_id, credits_spent) {
  // Deduct credits
  await prisma.users.update({
    where: { id: userId },
    data: { total_credits: { decrement: credits_spent } },
  });

  // Record usage
  return await prisma.credit_usages.create({
    data: { user_id: userId, unlock_type, unlock_id, credits_spent },
  });
}

async function getUnlockHistory(userId) {
  return await prisma.credit_usages.findMany({
    where: { user_id: userId },
    orderBy: { used_at: "desc" },
  });
}

// =========================
// ADMIN
// =========================
async function getAllOrders() {
  return await prisma.orders.findMany({
    orderBy: { order_date: "desc" },
  });
}

async function getAllPayments() {
  return await prisma.payments.findMany({
    orderBy: { created_at: "desc" },
  });
}

async function getAllSubscriptions() {
  return await prisma.subscriptions.findMany({
    where: { status: "ACTIVE" },
    orderBy: { start_date: "desc" },
  });
}

async function getCreditsSummary() {
  const sold = await prisma.orders.aggregate({
    _sum: { credits_added: true },
    where: { type: "CREDIT_PURCHASE" },
  });

  const used = await prisma.credit_usages.aggregate({
    _sum: { credits_spent: true },
  });

  return {
    total_credits_sold: sold._sum.credits_added || 0,
    total_credits_used: used._sum.credits_spent || 0,
    balance: (sold._sum.credits_added || 0) - (used._sum.credits_spent || 0),
  };
}

async function grantFreeCredits(userIds, credits) {
  if (!Array.isArray(userIds) || userIds.length === 0) {
    throw new Error("userIds must be a non-empty array");
  }

  // Update credits in bulk
  const updates = await Promise.all(
    userIds.map((id) =>
      prisma.users.update({
        where: { id },
        data: { total_credits: { increment: credits } },
      })
    )
  );

  // Record usage in credit_usages table
  await prisma.credit_usages.createMany({
    data: userIds.map((id) => ({
      user_id: id,
      credits_spent: -credits, // negative to indicate "added" credits
      unlock_type: "ADMIN_GRANT",
      unlock_id: "system",
    })),
  });

  return updates;
}

module.exports = {
  createMembershipOrder,
  cancelSubscription,
  getSubscriptionStatus,
  createCreditOrder,
  getUserCredits,
  getCreditOrders,
  getCreditUsages,
  getOrders,
  getPaymentByOrder,
  unlockContent,
  getUnlockHistory,
  getAllOrders,
  getAllPayments,
  getAllSubscriptions,
  getCreditsSummary,
   grantFreeCredits,
};
