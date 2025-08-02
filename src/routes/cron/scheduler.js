
// //  generateOccurrences to return occurrences within date range
// function generateOccurrences(event, startDate, endDate) {
//   if (!event.recurrenceRule) {
//     // Non-recurring: return single occurrence if in range
//     if (new Date(event.startTime) >= startDate && new Date(event.startTime) <= endDate) {
//       return [new Date(event.startTime)];
//     }
//     return [];
//   }

//   const { frequency, interval, endDate: ruleEndDate } = event.recurrenceRule;
//   const occurrences = [];
//   let current = new Date(event.startTime);

//   const frequencyMs = {
//     DAILY: 24 * 60 * 60 * 1000,
//     WEEKLY: 7 * 24 * 60 * 60 * 1000,
//     MONTHLY: 30 * 24 * 60 * 60 * 1000,
//     YEARLY: 365 * 24 * 60 * 60 * 1000,
//   }[frequency];

//   if (!frequencyMs) return [];

//   const effectiveEndDate = ruleEndDate ? new Date(ruleEndDate) : endDate;

//   while (current <= effectiveEndDate) {
//     if (current >= startDate && current <= endDate) {
//       occurrences.push(new Date(current));
//     }
//     current = new Date(current.getTime() + frequencyMs * interval);
//   }

//   return occurrences;
// }

// module.exports = {
//   generateOccurrences
// };

function generateOccurrencesForEvent(event, rangeStart, rangeEnd) {
  const rule = event.recurrenceRule?.[0];
  if (!rule || !event.startTime || !event.endTime) return [];

  const frequency = rule.frequency;
  const interval = rule.interval || 1;
  const endDate = rule.endDate ? new Date(rule.endDate) : null;

  const occurrences = [];
  let current = new Date(event.startTime);
  const end = new Date(event.endTime);
  const duration = end - current;

  while (current <= rangeEnd) {
    const occurrenceEnd = new Date(current.getTime() + duration);

    if (current >= rangeStart) {
      if (!endDate || current <= endDate) {
        occurrences.push({
          startTime: new Date(current),
          endTime: new Date(occurrenceEnd),
        });
      }
    }

    switch (frequency) {
      case 'DAILY':
        current.setDate(current.getDate() + interval);
        break;
      case 'WEEKLY':
        current.setDate(current.getDate() + 7 * interval);
        break;
      case 'MONTHLY':
        current.setMonth(current.getMonth() + interval);
        break;
      case 'YEARLY':
        current.setFullYear(current.getFullYear() + interval);
        break;
      default:
        return occurrences;
    }
  }

  return occurrences;
}

module.exports = { generateOccurrencesForEvent };
