/**
 * Parse a duration string like "2 hrs", "45 mins", "1 hr 30 mins", "2H", "1.5h" to hours.
 * @param {string} durationStr
 * @returns {number} Hours as a float (e.g. 1.5, 0.75, 2.0)
 */
export function parseDurationToHours(durationStr) {
  if (!durationStr || typeof durationStr !== 'string') return 0;
  const str = durationStr.toLowerCase().trim();
  let totalHours = 0;

  // Hours: e.g. "2 hrs", "1.5 hr", "2h"
  const hrMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours?|h)(?![a-z])/i);
  if (hrMatch) {
    totalHours += parseFloat(hrMatch[1]);
  }

  // Minutes: e.g. "45 mins", "30 min", "15m"
  const minMatch = str.match(/(\d+)\s*(?:mins?|minutes?|m)(?![a-z])/i);
  if (minMatch) {
    totalHours += parseInt(minMatch[1], 10) / 60;
  }

  // If no unit matched but string is a plain number
  if (!hrMatch && !minMatch) {
    const num = parseFloat(str);
    if (!isNaN(num) && num > 0) {
      totalHours = num;
    }
  }

  return Math.round(totalHours * 100) / 100;
}

/**
 * Returns dynamic 7 days of the current week (Monday through Sunday) with hours from studyHistory and today's schedule.
 * @param {Object} studyHistory - Map of "YYYY-MM-DD" to hours
 * @param {Array} todaySchedule - Today's schedule items
 * @returns {Array} Array of { day: 'Mon', date: '2026-11-30', hours: number, isToday: boolean }
 */
export function getDynamicWeeklyOverview(studyHistory = {}, todaySchedule = []) {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 is Sunday, 1 is Mon...
  const distanceToMonday = (dayOfWeek + 6) % 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - distanceToMonday);

  const weekDayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayStr = now.toISOString().split('T')[0];

  return weekDayNames.map((name, index) => {
    const dayDate = new Date(monday);
    dayDate.setDate(monday.getDate() + index);
    const dateStr = dayDate.toISOString().split('T')[0];
    const isToday = dateStr === todayStr;

    let hours = Number(studyHistory?.[dateStr] || 0);

    if (isToday) {
      const planHours = (todaySchedule || [])
        .filter((item) => item.completed)
        .reduce((sum, item) => sum + parseDurationToHours(item.duration), 0);
      hours = Math.max(hours, planHours);
    }

    return {
      day: name,
      date: dateStr,
      hours: Math.round(hours * 10) / 10,
      isToday,
    };
  });
}
