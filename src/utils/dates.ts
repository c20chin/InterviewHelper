export function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export function getStartOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function isToday(dateStr: string): boolean {
  return dateStr === getToday();
}

export function isSameWeek(dateStr: string, referenceDate: Date = new Date()): boolean {
  const date = new Date(dateStr + 'T00:00:00');
  const weekStart = getStartOfWeek(referenceDate);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);
  return date >= weekStart && date < weekEnd;
}

export function getLast12Weeks(): { date: Date; dateStr: string }[][] {
  const weeks: { date: Date; dateStr: string }[][] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startOfThisWeek = getStartOfWeek(today);
  const start = new Date(startOfThisWeek);
  start.setDate(start.getDate() - 11 * 7);

  for (let w = 0; w < 12; w++) {
    const week: { date: Date; dateStr: string }[] = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(start);
      day.setDate(day.getDate() + w * 7 + d);
      week.push({ date: day, dateStr: day.toISOString().split('T')[0] });
    }
    weeks.push(week);
  }
  return weeks;
}

export function getCurrentStreak(practiceDates: string[]): number {
  if (practiceDates.length === 0) return 0;

  const uniqueDates = [...new Set(practiceDates)].sort().reverse();
  const today = getToday();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterdayStr) return 0;

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = new Date(uniqueDates[i - 1] + 'T00:00:00');
    const curr = new Date(uniqueDates[i] + 'T00:00:00');
    const diffDays = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
