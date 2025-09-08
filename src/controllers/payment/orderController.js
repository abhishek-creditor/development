const orderDao = require('../../dao/payment/orderDao');
const messages = require('../../utils/messages');
const {successResponse,errorResponse} = require('../../utils/apiResponse');
const { OrderStatus, OrderType } = require('@prisma/client');

// =========================
// MEMBERSHIP
// // =========================
// async function subscribeMembership(req, res) {
//    console.log("🎯 subscribeMembership HIT with userId:", req.params.userId);
//   try {
//     const { userId } = req.params;
   
//     if (!userId ) {
//       return res.status(400).json({ error: "userId and  required" });
//     }

//     const order = await ordersDao.createMembershipOrder(userId);
//     console.log("Order returned to controller:", order);
//     res.json(order);
//   } catch (err) {
//     console.error("subscribeMembership error:", err);
//     res.status(500).json({ error: "Failed to save membership" });
//   }
// }

// async function cancelMembership(req, res) {
//   try {
//     const { subscriptionId } = req.body;
//     if (!subscriptionId) return res.status(400).json({ error: "subscriptionId required" });

//     await ordersDao.cancelSubscription(subscriptionId);
//     res.json({ message: "Membership canceled successfully" });
//   } catch (err) {
//     console.error("cancelMembership error:", err);
//     res.status(500).json({ error: "Failed to cancel membership" });
//   }
// }

// async function getMembershipStatus(req, res) {
//   try {
//     const { userId } = req.params;
//     const status = await ordersDao.getSubscriptionStatus(userId);
//     res.json(status);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch membership status" });
//   }
// }

// // =========================
// // CREDITS
// // =========================
// async function purchaseCredits(req, res) {
//   try {
//     const { userId } = req.params;
//     const { quantity, amount } = req.body; 
//     if (!userId || !quantity || !amount) {
//       return res.status(400).json({ error: "userId, quantity, and amount required" });
//     }

//     const order = await ordersDao.createCreditOrder(userId, quantity, amount);
//     res.json(order);
//   } catch (err) {
//     console.error("purchaseCredits error:", err);
//     res.status(500).json({ error: "Failed to record credit purchase" });
//   }
// }

// async function getCreditsBalance(req, res) {
//   try {
//     const { userId } = req.params;
//     const balance = await ordersDao.getUserCredits(userId);
//     res.json({ balance });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch credits balance" });
//   }
// }

// async function getCreditsHistory(req, res) {
//   try {
//     const { userId } = req.params;
//     const history = await ordersDao.getCreditOrders(userId);
//     res.json(history);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch credit history" });
//   }
// }

// async function getCreditsUsages(req, res) {
//   try {
//     const { userId } = req.params;
//     const usages = await ordersDao.getCreditUsages(userId);
//     res.json(usages);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch credit usages" });
//   }
// }

// // =========================
// // ORDERS & PAYMENTS
// // =========================
// async function getOrders(req, res) {
//   try {
//     const { userId } = req.params;
//     const orders = await ordersDao.getOrders(userId);
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch orders" });
//   }
// }

// async function getPaymentDetails(req, res) {
//   try {
//     const { orderId } = req.params;
//     const payment = await ordersDao.getPaymentByOrder(orderId);
//     res.json(payment);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch payment" });
//   }
// }

// // =========================
// // UNLOCK CONTENT
// // =========================
// async function unlockContent(req, res) {
//   try {
//     const { userId } = req.params;
//     const { unlock_type, unlock_id, credits_spent } = req.body;
//     if (!userId || !unlock_type || !unlock_id || !credits_spent)
//       return res.status(400).json({ error: "Missing fields" });

//     const unlocked = await ordersDao.unlockContent(userId, unlock_type, unlock_id, credits_spent);
//     res.json(unlocked);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to unlock content" });
//   }
// }

// async function getUnlockHistory(req, res) {
//   try {
//     const { userId } = req.params;
//     const history = await ordersDao.getUnlockHistory(userId);
//     res.json(history);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch unlock history" });
//   }
// }

// // =========================
// // ADMIN
// // =========================
// async function adminOrders(req, res) {
//   try {
//     const orders = await ordersDao.getAllOrders();
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch admin orders" });
//   }
// }

// async function adminPayments(req, res) {
//   try {
//     const payments = await ordersDao.getAllPayments();
//     res.json(payments);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch admin payments" });
//   }
// }

// async function adminSubscriptions(req, res) {
//   try {
//     const subs = await ordersDao.getAllSubscriptions();
//     res.json(subs);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch admin subscriptions" });
//   }
// }

// async function adminCredits(req, res) {
//   try {
//     const credits = await ordersDao.getCreditsSummary();
//     res.json(credits);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch credits summary" });
//   }
// }
// async function grantFreeCredits(req, res) {
//   try {
//     const { userIds, credits } = req.body;

//     if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
//       return res.status(400).json({ error: "userIds must be a non-empty array" });
//     }
//     if (!credits || credits <= 0) {
//       return res.status(400).json({ error: "credits must be greater than 0" });
//     }

//     const result = await ordersDao.grantFreeCredits(userIds, credits);
//     res.json({
//       message: "Credits granted successfully",
//       usersUpdated: result.map((u) => u.id),
//     });
//   } catch (err) {
//     console.error("grantFreeCredits error:", err);
//     res.status(500).json({ error: "Unable to grant free credits" });
//   }
// }

// module.exports = {
//   subscribeMembership,
//   cancelMembership,
//   getMembershipStatus,
//   purchaseCredits,
//   getCreditsBalance,
//   getCreditsHistory,
//   getCreditsUsages,
//   getOrders,
//   getPaymentDetails,
//   unlockContent,
//   getUnlockHistory,
//   adminOrders,
//   adminPayments,
//   adminSubscriptions,
//   adminCredits,
//   grantFreeCredits,
// };

const orderController = {

  async subscribeMembership(req, res) {
    try {
      const { userId } = req.params;
      const { plan_type, total_amount,type}=req.body;

      const orderData = {
        user_id: userId,
        type,
        total_amount,
        status: "COMPLETED"
      };

      const subscriptionData = { plan_type };

      const result = await orderDao.createSubscription(userId, orderData, subscriptionData);
      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async cancelMembership(req, res) {
    try {
      const { userId } = req.params; // could also come from token
      const result = await orderDao.cancelSubscription(userId);
      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getMembershipStatus(req, res) {
    try {
      const { userId } = req.params;
      const result = await orderDao.getSubscriptionStatus(userId);
      res.json({ success: true, data: result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /* ========================
     CREDITS
  ======================== */
  async purchaseCredits(req, res) {
    try {
      const { userId } = req.params;
      const { total_amount, credits } = req.body;

      const orderData = {
        user_id: userId,
        type: OrderType.CREDIT_PURCHASE,
        total_amount,
        credits_added: credits,
        status: OrderStatus.COMPLETED
      };

      const order = await orderDao.purchaseCredits(userId, orderData, credits);
      res.json({ success: true, data: order });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getCreditsBalance(req, res) {
    try {
      const { userId } = req.params;
      const balance = await orderDao.getCreditsBalance(userId);
      res.json({ success: true, balance });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getCreditsHistory(req, res) {
    try {
      const { userId } = req.params;
      const history = await orderDao.getCreditsHistory(userId);
      res.json({ success: true, data: history });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getCreditsUsages(req, res) {
    try {
      const { userId } = req.params;
      const usages = await orderDao.getCreditsUsages(userId);
      res.json({ success: true, data: usages });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /* ========================
     ORDERS & PAYMENTS
  ======================== */
  async getOrders(req, res) {
    try {
      const { userId } = req.params;
      const orders = await orderDao.getOrders(userId);
      res.json({ success: true, data: orders });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getPaymentDetails(req, res) {
    try {
      const { orderId } = req.params;
      const payments = await orderDao.getPaymentDetails(orderId);
      res.json({ success: true, data: payments });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /* ========================
     UNLOCK CONTENT
  ======================== */
  async unlockContent(req, res) {
    try {
      const { userId, credits_spent, unlock_type, unlock_id } = req.body;

      const usageData = {
        credits_spent,
        unlock_type,
        unlock_id
      };

      const usage = await orderDao.unlockContent(userId, usageData);
      res.json({ success: true, data: usage });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getUnlockHistory(req, res) {
    try {
      const { userId } = req.body; // or from token
      const history = await orderDao.getUnlockHistory(userId);
      res.json({ success: true, data: history });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  /* ========================
     ADMIN
  ======================== */
  async adminOrders(req, res) {
    try {
      const orders = await orderDao.getAllOrders();
      res.json({ success: true, data: orders });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async adminPayments(req, res) {
    try {
      const payments = await orderDao.getAllPayments();
      res.json({ success: true, data: payments });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async adminSubscriptions(req, res) {
    try {
      const subs = await orderDao.getAllSubscriptions();
      res.json({ success: true, data: subs });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async adminCredits(req, res) {
    try {
      const credits = await orderDao.getAllCredits();
      res.json({ success: true, data: credits });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async grantFreeCredits(req, res) {
  try {
    const { userIds, credits } = req.body; 
    const result = await orderDao.grantFreeCredits(userIds, credits);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
};

module.exports = orderController;
