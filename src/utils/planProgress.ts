import { studyPlan } from '../data/studyPlan';

export function getSprintProgress(completedTasks: Record<string, boolean>) {
  const totalTasks = studyPlan.reduce((sum, day) => sum + day.tasks.length, 0);
  const totalDone = Object.values(completedTasks).filter(Boolean).length;
  const pct = totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;
  return { totalTasks, totalDone, pct };
}

export function getDayProgress(completedTasks: Record<string, boolean>, dayNum: number, taskCount: number) {
  let done = 0;
  for (let i = 0; i < taskCount; i++) {
    if (completedTasks[`${dayNum}-${i}`]) done++;
  }
  return done;
}

export function getCurrentSprintDay(startDate: string | null): number | null {
  if (!startDate) return null;
  const start = new Date(startDate + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0 || diff >= 14) return null;
  return diff + 1;
}

/** Map each study plan day to the topic category IDs it covers */
export const dayTopicMapping: Record<number, string[]> = {
  1: ['data-structures'],
  2: ['data-structures', 'coding-patterns'],
  3: ['algorithms', 'behavioral'],
  4: ['algorithms'],
  5: ['algorithms', 'behavioral'],
  6: ['system-design'],
  7: [],
  8: ['coding-patterns', 'data-structures'],
  9: ['system-design', 'behavioral'],
  10: ['data-structures', 'language-fundamentals'],
  11: ['algorithms', 'coding-patterns'],
  12: ['system-design', 'behavioral'],
  13: ['algorithms', 'system-design', 'behavioral'],
  14: ['language-fundamentals', 'behavioral'],
};

/** Get the plan days that cover a given topic category */
export function getPlanDaysForCategory(categoryId: string): number[] {
  const days: number[] = [];
  for (const [day, cats] of Object.entries(dayTopicMapping)) {
    if (cats.includes(categoryId)) days.push(Number(day));
  }
  return days;
}
