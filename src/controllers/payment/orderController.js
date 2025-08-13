const ordersDao = require('../../dao/payment/paymentDao');
const messages = require('../../utils/messages');
const {successResponse,errorResponse} = require('../../utils/apiResponse');

// GET /orders/status/:userId
const getOrderStatuses = async (req, res) => {
  try {
    const { userId } = req.params;
     const { endDate, status } = req.query;
      const parsedEndDate = endDate ? new Date(endDate) : new Date();

    if (isNaN(parsedEndDate)) {
     return errorResponse(req,res, 400, messages.INVALID_DATE_FORMAT);    }
    
     const startDate = new Date(parsedEndDate);
    startDate.setDate(startDate.getDate() - 29);

       const orders = await ordersDao.getOrderStatusesByUserId({
      userId,
      status,
      startDate,
      endDate: parsedEndDate
    });


    if (!orders.length) {
     return errorResponse(req,res,404, messages.NO_ORDER_FOUND);
    }

    return successResponse(req,res, orders,200,messages.DATA_FETCHED_SUCCESSFULLY);
  } catch (error) {
    console.error(error);
    return errorResponse(req,res,500, messages.SERVER_ERROR);
  }
};

// POST /orders/create-paid
const createPaidOrder = async (req, res) => {

  try {
    const { userId, items, paymentMethod, transactionId, paymentUrl,status } = req.body;

    if (!userId || !items || items.length === 0) {
    return errorResponse(req,res,400, messages.MISSING_REQUIRED_FIELDS);
    }

    const order = await ordersDao.createPaidOrder(
      userId,
      items,
      paymentMethod,
      transactionId || null,
      paymentUrl || null,
      status
    );

  return successResponse(req,res, order, 201, messages.PAYMENT_STATUS_POSTED);

  } catch (error) {
    console.error(error);
    return errorResponse(req,res, 500,messages.SERVER_ERROR);
  }
};

module.exports = {
  getOrderStatuses,
  createPaidOrder
};
