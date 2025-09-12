const orderDao = require('../../dao/payment/orderDao');
const messages = require('../../utils/messages');
const {successResponse,errorResponse} = require('../../utils/apiResponse');
const { SubscriptionStatus,OrderStatus, OrderType } = require('@prisma/client');


const orderController = {

  // async subscribeMembership(req, res) {

  //   try {
  //     const { userId } = req.params;
  //     const { plan_type, total_amount,type}=req.body;

  //     const orderData = {
  //       user_id: userId,
  //       type,
  //       total_amount,
  //       status: "COMPLETED"
  //     };

  //     const subscriptionData = { plan_type };

  //     const result = await orderDao.createSubscription(userId, orderData, subscriptionData);
  //     res.json({ success: true, data: result });
  //   } catch (err) {
  //     res.status(500).json({ success: false, message: err.message });
  //   }
  // },
  // create order with pending status
async  createOrder(req, res) {
  try {
    const { userId } = req.params;
    const { total_amount, type } = req.body;

    const orderData = {
      user_id: userId,
      type,
      total_amount,
      status: "PENDING", // initially pending
    };

    const order = await orderDao.createOrder(orderData);
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
},
async subscriptioncheck(req, res) {
  try {
    const { orderId, status, plan_type } = req.body;

    if (status === "COMPLETED") {
      const result = await orderDao.completeOrderAndHandleSubscription(orderId, plan_type);
      return res.json({ success: true, data: result });
    }

    await orderDao.updateOrderStatus(orderId, status);
    return res.json({ success: true, message: `Order updated to ${status}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
,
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
async  unlockContent(req, res) {
  try {
    const { userId, credits_spent, unlock_type, unlock_id } = req.body;

    const usageData = { credits_spent, unlock_type, unlock_id };

    // log credit usage
    const usage = await orderDao.unlockContent(userId, usageData);

    let accessResult;

    if (unlock_type === "lesson") {
      accessResult = await orderDao.grantLessonAccess(userId, unlock_id);
    } else if (unlock_type === "course") {
      accessResult = await orderDao.grantCourseAccess(userId, unlock_id);
    } else if (unlock_type === "catalog") {
      accessResult = await orderDao.grantCatalogAccess(userId, unlock_id);
    }

    res.json({
      success: true,
      message: `Unlocked ${unlock_type} successfully`,
      usage,
      access: accessResult,
    });
  } catch (err) {
    console.error("unlockContent error:", err);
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
