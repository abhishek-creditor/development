const { SubscriptionStatus, OrderType } = require('@prisma/client');
const prisma = require('../../config/prismaClient');

async function createOrder(orderData) {
  return prisma.orders.create({ data: orderData });
}

// Update order status only
async function updateOrderStatus(orderId, status) {
  return prisma.orders.update({
    where: { id: orderId },
    data: { status }
  });
}

// On webhook success: mark order complete + create subscription
async function completeOrderAndHandleSubscription(orderId, plan_type,stripeSubscriptionId) {
 // Update the order status
  const order = await prisma.orders.update({
    where: { id: orderId },
    data: { status: "COMPLETED" }
  });

  //  Check if user already has a subscription
  const existingSub = await prisma.subscriptions.findFirst({
    where: { user_id: order.user_id }
  });

  let subscription;

  if (existingSub) {
    // User already subscribed → update existing
    subscription = await prisma.subscriptions.update({
      where: { id: existingSub.id },
      data: {
        status: "ACTIVE",
        plan_type, // could update plan if changed
        order_id: order.id,
        stripe_subscription_id:stripeSubscriptionId,
        canceled_at: null // reset if previously cancelled
      }
    });
  } else {
    // New subscription
    subscription = await prisma.subscriptions.create({
      data: {
        user_id: order.user_id,
        order_id: order.id,
        plan_type,
        status: "ACTIVE",
        stripe_subscription_id,
      }
    });
  }

  return { order, subscription };
}

async function cancelSubscription(userId) {
  return prisma.subscriptions.updateMany({
    where: { user_id: userId, status:SubscriptionStatus.ACTIVE},
    data: { status: SubscriptionStatus.CANCELED,canceled_at: new Date() }
  });
}

async function getSubscriptionStatus(userId) {
  return prisma.subscriptions.findFirst({
   where: { user_id: userId },
   
    select: {
      id: true,
      user_id: true,
      status: true,        // returns ACTIVE / CANCELLED / EXPIRED
      canceled_at: true,
     
    },
  });
}

async function purchaseCredits(userId, orderData, credits) {
  const order = await prisma.orders.create({ data: orderData });
  await prisma.users.update({
    where: { id: userId },
    data: { total_credits: { increment: credits } }
  });
  return order;
}

async function getCreditsBalance(userId) {
  const user = await prisma.users.findUnique({ where: { id: userId } });
  return user?.total_credits || 0;
}

async function getCreditsHistory(userId) {
  return prisma.orders.findMany({
    where: { user_id: userId, type: OrderType.CREDIT_PURCHASE },
    orderBy: { order_date: "desc" }
  });
}

async function getCreditsUsages(userId) {
  return prisma.credit_usages.findMany({
    where: { user_id: userId },
    orderBy: { used_at: "desc" }
  });
}

/* ========================
   ORDERS & PAYMENTS
======================== */
async function getOrders(userId) {
  return prisma.orders.findMany({
    where: { user_id: userId },
    include: { payments: true, order_items: true },
    orderBy: { order_date: "desc" }
  });
}

async function getPaymentDetails(orderId) {
  return prisma.payments.findMany({
    where: { order_id: orderId },
    orderBy: { created_at: "desc" }
  });
}

async function unlockContent(userId, usageData) {
  return prisma.credit_usages.create({
    data: { ...usageData, user_id: userId },
  });
}

async function grantLessonAccess(userId, moduleId) {
  // fetch course_id & order from module
  const module = await prisma.modules.findUnique({
    where: { id: moduleId },
    select: { course_id: true, order: true },
  });

  if (!module) throw new Error("Module not found");

  return prisma.user_module_access.create({
    data: {
      user_id: userId,
      course_id: module.course_id,
      module_id: moduleId,
      module_order: module.order,
    },
  });
}

async function grantCourseAccess(userId, courseId) {
  return prisma.user_course_access.create({
    data: {
      user_id: userId,
      course_id: courseId,
    },
  });
}

async function grantCatalogAccess(userId, catalogId) {
  // fetch all courses for catalog
  const catalog = await prisma.catalogs.findUnique({
    where: { id: catalogId },
    include: { catalog_courses: { select: { course_id: true } } },
  });

  if (!catalog) throw new Error("Catalog not found");

  const courseAccessData = catalog.catalog_courses.map((cc) => ({
    user_id: userId,
    course_id: cc.course_id,
  }));

  // bulk insert
  return prisma.user_course_access.createMany({
    data: courseAccessData,
    skipDuplicates: true, // avoids errors if already inserted
  });
}

async function getUnlockHistory(userId) {
  return prisma.credit_usages.findMany({
    where: { user_id: userId },
    orderBy: { used_at: "desc" }
  });
}

async function getAllOrders() {
   return prisma.orders.findMany({
    orderBy: { order_date: "desc" },
    include: {
      user: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          total_credits: true,
        },
      },
    },
  });
}

async function getAllPayments() {
    return prisma.payments.findMany({
    orderBy: { created_at: "desc" },
    select: {
      id: true,
      order_id: true,
      amount: true,
      status: true,
      payment_method: true,
      created_at: true,
      order: {
        select: {
          id: true,
          user_id: true,
          type: true,
          total_amount: true,
          credits_added: true,
          order_date: true,
          status: true,
          payment_method: true,
          payment_id: true,
          stripe_session_id: true,
          updated_at: true,
        },
      },
    },
  });

}
async function getAllSubscriptions() {
  return prisma.subscriptions.findMany({
    orderBy: { start_date: "desc" },
    include: {
      user: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          total_credits: true
        },
      },
    },
  });
}
async function getAllCredits() {
  return prisma.users.findMany({
    select: { id: true, first_name: true,last_name:true, total_credits: true }
  });
}

async function grantFreeCredits(userIds, credits) {
  return Promise.all(
    userIds.map(userId =>
      prisma.users.update({
        where: { id: userId },
        data: { total_credits: { increment:credits } }, //  make sure field name matches schema
        select:{id:true, first_name:true,last_name:true,total_credits:true}
      })
    )
  );
}


module.exports = {
  cancelSubscription,
  getSubscriptionStatus,
  purchaseCredits,
  getCreditsBalance,
  getCreditsHistory,
  getCreditsUsages,
  getOrders,
  getPaymentDetails,
  unlockContent,
  getUnlockHistory,
  getAllOrders,
  getAllPayments,
  getAllSubscriptions,
  getAllCredits,
  grantFreeCredits,
   createOrder,
  updateOrderStatus,
  completeOrderAndHandleSubscription,
  updateModulePrice
};
