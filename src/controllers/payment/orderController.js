const ordersDao = require('../../dao/payment/paymentDao');
const messages = require('../../utils/messages');

// GET /orders/status/:userId
const getOrderStatuses = async (req, res) => {
  try {
    const { userId } = req.params;
     const { endDate, status } = req.query;
      const parsedEndDate = endDate ? new Date(endDate) : new Date();

    if (isNaN(parsedEndDate)) {
      return res.status(400).json({ message: "Invalid endDate format" });
    }
    
     const startDate = new Date(parsedEndDate);
    startDate.setDate(startDate.getDate() - 29);

       const orders = await ordersDao.getOrderStatusesByUserId({
      userId,
      status,
      startDate,
      endDate: parsedEndDate
    });


    if (!orders.length) {
      return res.status(404).json({ message: "no order found"});
    }

    res.json({ message: "data fetched successfully", data: orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

// POST /orders/create-paid
const createPaidOrder = async (req, res) => {

  try {
    const { userId, items, paymentMethod, transactionId, paymentUrl,status } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ message:"some fields not provided or no courses are purchased" });
    }

    const order = await ordersDao.createPaidOrder(
      userId,
      items,
      paymentMethod,
      transactionId || null,
      paymentUrl || null,
      status
    );

    res.status(201).json({
      message:"payment status posted successfully",
      data: order
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

module.exports = {
  getOrderStatuses,
  createPaidOrder
};
