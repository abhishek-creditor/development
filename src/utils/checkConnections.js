// checkConnections.js
const prisma = require('../config/prismaClient');

async function checkConnections() {
  try {
    // Warm up the connection with a simple query
    await prisma.$queryRaw`SELECT 1`;
    const metrics = await prisma.$metrics.json();
    console.log('Raw Metrics:', metrics);

    console.log('=== Database Connection Metrics ===');
    const gaugeMetrics = metrics.gauges.reduce((acc, gauge) => {
      acc[gauge.key] = gauge.value;
      return acc;
    }, {});
    const counterMetrics = metrics.counters.reduce((acc, counter) => {
      acc[counter.key] = counter.value;
      return acc;
    }, {});

    console.log('Active Connections (Busy):', gaugeMetrics['prisma_pool_connections_busy'] || 'N/A');
    console.log('Idle Connections:', gaugeMetrics['prisma_pool_connections_idle'] || 'N/A');
    console.log('Total Open Connections:', gaugeMetrics['prisma_pool_connections_open'] || 'N/A');
    console.log('Pending Queries:', gaugeMetrics['prisma_client_queries_wait'] || 'N/A');
    console.log('Total Connections Opened:', counterMetrics['prisma_pool_connections_opened_total'] || 'N/A');
    console.log('Total Connections Closed:', counterMetrics['prisma_pool_connections_closed_total'] || 'N/A');
    console.log('Timestamp:', new Date().toISOString());
  } catch (error) {
    console.error('Error checking database connections:', {
      message: error.message,
      stack: error.stack,
      code: error.code,
    });
    process.exit(1);
  }
}

checkConnections();