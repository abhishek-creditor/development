const ordersDao = require('../../dao/payment/paymentDao');
const messages = require('../../utils/messages');
const {successResponse,errorResponse} = require('../../utils/apiResponse');

// =========================
// MEMBERSHIP
// =========================
async function subscribeMembership(req, res) {
  try {
    const { userId } = req.params;
    const { subscriptionId } = req.body; 
    if (!userId || !subscriptionId) {
      return res.status(400).json({ error: "userId and subscriptionId required" });
    }

    const order = await paymentDao.createMembershipOrder(userId, subscriptionId);
    res.json(order);
  } catch (err) {
    console.error("subscribeMembership error:", err);
    res.status(500).json({ error: "Failed to save membership" });
  }
}

async function cancelMembership(req, res) {
  try {
    const { subscriptionId } = req.body;
    if (!subscriptionId) return res.status(400).json({ error: "subscriptionId required" });

    await paymentDao.cancelSubscription(subscriptionId);
    res.json({ message: "Membership canceled successfully" });
  } catch (err) {
    console.error("cancelMembership error:", err);
    res.status(500).json({ error: "Failed to cancel membership" });
  }
}

async function getMembershipStatus(req, res) {
  try {
    const { userId } = req.params;
    const status = await paymentDao.getSubscriptionStatus(userId);
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch membership status" });
  }
}

// =========================
// CREDITS
// =========================
async function purchaseCredits(req, res) {
  try {
    const { userId } = req.params;
    const { quantity, amount } = req.body; 
    if (!userId || !quantity || !amount) {
      return res.status(400).json({ error: "userId, quantity, and amount required" });
    }

    const order = await paymentDao.createCreditOrder(userId, quantity, amount);
    res.json(order);
  } catch (err) {
    console.error("purchaseCredits error:", err);
    res.status(500).json({ error: "Failed to record credit purchase" });
  }
}

async function getCreditsBalance(req, res) {
  try {
    const { userId } = req.params;
    const balance = await paymentDao.getUserCredits(userId);
    res.json({ balance });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch credits balance" });
  }
}

async function getCreditsHistory(req, res) {
  try {
    const { userId } = req.params;
    const history = await paymentDao.getCreditOrders(userId);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch credit history" });
  }
}

async function getCreditsUsages(req, res) {
  try {
    const { userId } = req.params;
    const usages = await paymentDao.getCreditUsages(userId);
    res.json(usages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch credit usages" });
  }
}

// =========================
// ORDERS & PAYMENTS
// =========================
async function getOrders(req, res) {
  try {
    const { userId } = req.params;
    const orders = await paymentDao.getOrders(userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
}

async function getPaymentDetails(req, res) {
  try {
    const { orderId } = req.params;
    const payment = await paymentDao.getPaymentByOrder(orderId);
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch payment" });
  }
}

// =========================
// UNLOCK CONTENT
// =========================
async function unlockContent(req, res) {
  try {
    const { userId } = req.params;
    const { unlock_type, unlock_id, credits_spent } = req.body;
    if (!userId || !unlock_type || !unlock_id || !credits_spent)
      return res.status(400).json({ error: "Missing fields" });

    const unlocked = await paymentDao.unlockContent(userId, unlock_type, unlock_id, credits_spent);
    res.json(unlocked);
  } catch (err) {
    res.status(500).json({ error: "Failed to unlock content" });
  }
}

async function getUnlockHistory(req, res) {
  try {
    const { userId } = req.params;
    const history = await paymentDao.getUnlockHistory(userId);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch unlock history" });
  }
}

// =========================
// ADMIN
// =========================
async function adminOrders(req, res) {
  try {
    const orders = await paymentDao.getAllOrders();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin orders" });
  }
}

async function adminPayments(req, res) {
  try {
    const payments = await paymentDao.getAllPayments();
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin payments" });
  }
}

async function adminSubscriptions(req, res) {
  try {
    const subs = await paymentDao.getAllSubscriptions();
    res.json(subs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin subscriptions" });
  }
}

async function adminCredits(req, res) {
  try {
    const credits = await paymentDao.getCreditsSummary();
    res.json(credits);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch credits summary" });
  }
}
async function grantFreeCredits(req, res) {
  try {
    const { userIds, credits } = req.body;

    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({ error: "userIds must be a non-empty array" });
    }
    if (!credits || credits <= 0) {
      return res.status(400).json({ error: "credits must be greater than 0" });
    }

    const result = await paymentDao.grantFreeCredits(userIds, credits);
    res.json({
      message: "Credits granted successfully",
      usersUpdated: result.map((u) => u.id),
    });
  } catch (err) {
    console.error("grantFreeCredits error:", err);
    res.status(500).json({ error: "Unable to grant free credits" });
  }
}

module.exports = {
  subscribeMembership,
  cancelMembership,
  getMembershipStatus,
  purchaseCredits,
  getCreditsBalance,
  getCreditsHistory,
  getCreditsUsages,
  getOrders,
  getPaymentDetails,
  unlockContent,
  getUnlockHistory,
  adminOrders,
  adminPayments,
  adminSubscriptions,
  adminCredits,
  grantFreeCredits,
};
