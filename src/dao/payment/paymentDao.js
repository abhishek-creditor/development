const prisma = require('../../config/prismaClient');

// Fetch all order statuses for a user
async function getOrderStatusesByUserId ({ userId, status, startDate, endDate }) {
   const whereClause = {
    user_id: userId,
    order_date: {
      gte: startDate,
      lte: endDate
    }
  };

   if (status && status.trim() !== "") {
    whereClause.order_status = status;
  }
  return await prisma.orders.findMany({
    where: { ...whereClause },
    select: {
      id: true,
      order_status: true,
      order_date: true,
      total_amount: true
    },
    orderBy: {
      order_date: 'desc'
    }
  });
}

// Create a paid order with items & grant access
async function createPaidOrder  (userId, items, paymentMethod, transactionId, paymentUrl,status) {
  const totalAmount = items.reduce((sum, item) => sum + parseFloat(item.price), 0);

  // Step 1: Create order
  const order = await prisma.orders.create({
    data: {
      user_id: userId,
      total_amount: totalAmount,
      order_status: status === 'SUCCESS' ? 'COMPLETED' : 'PENDING',
      payment_method: paymentMethod
    }
  });

  // Step 2: Create order items
  await prisma.order_items.createMany({
    data: items.map(item => ({
      order_id: order.id,
      price: item.price,
      catalog_id: item.catalogId || null,
      course_id: item.courseId || null
    }))
  });

  // Step 3: Create payment record
  await prisma.payments.create({
    data: {
      order_id: order.id,
      amount: totalAmount,
      status: status,
      transaction_id: transactionId || null,
      payment_method: paymentMethod,
      payment_url: paymentUrl || null
    }
  });

  // Step 4: Grant access
  for (const item of items) {
    if (item.courseId) {
      await prisma.user_course_access.create({
        data: {
          user_id: userId,
          course_id: item.courseId
        }
      }).catch(err => {
        // Ignore duplicate key errors
        if (err.code !== 'P2002') throw err;
      });
    }
    if (item.catalogId) {
      const catalogCourses = await prisma.catalog_courses.findMany({
        where: { catalog_id: item.catalogId },
        select: { course_id: true }
      });
      if (catalogCourses.length) {
        await prisma.user_course_access.createMany({
          data: catalogCourses.map(c => ({
            user_id: userId,
            course_id: c.course_id
          })),
          skipDuplicates: true
        });
      }
    }
  }

  return order;
}




async function grantCourseAccess(userId, courseId) {
  return prisma.userCourse.create({
    data: {
      userId: Number(userId),
      courseId: Number(courseId),
      accessGrantedAt: new Date(),
    },
  });
}

async function grantModuleAccess(userId, moduleId) {
  return prisma.userModule.create({
    data: {
      userId: Number(userId),
      moduleId: Number(moduleId),
      accessGrantedAt: new Date(),
    },
  });
}

async function checkPreviousModule(userId, moduleId) {
  return prisma.userModule.findFirst({
    where: { userId: Number(userId), moduleId: moduleId - 1 },
  });
}




module.exports = {
  getOrderStatusesByUserId,
    grantCourseAccess,
  grantModuleAccess,
  checkPreviousModule,
  createPaidOrder
};
