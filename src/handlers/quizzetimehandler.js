const redis = require('../config/Redis');
const prisma = require('../config/prismaClient');


redis.config('SET', 'notify-keyspace-events', 'Ex');
redis.psubscribe('__keyevent@0__:expired');

redis.on('pmessage', async (pattern, channel, message) => {
  if (message.startsWith('quiz_timer:')) {
    const attemptId = message.split(':')[1];
    try {
      await prisma.user_quiz_attempts.update({
        where: { id: attemptId },
        data: {
          status: 'SUBMITTED',
          submitted_at: new Date(),
        }
      });
      console.log(`Auto-submitted quiz for attempt ${attemptId}`);
    } catch (err) {
      console.error('Failed to auto-submit:', err);
    }
  }
});
