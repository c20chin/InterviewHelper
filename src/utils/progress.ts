import type { TopicCategory, PracticeEntry } from '../types';

export function getCategoryProgress(category: TopicCategory) {
  const total = category.subtopics.length;
  if (total === 0) return 0;
  const completed = category.subtopics.filter(s => s.status === 'completed').length;
  return Math.round((completed / total) * 100);
}

export function getOverallProgress(topics: TopicCategory[]) {
  const total = topics.reduce((sum, cat) => sum + cat.subtopics.length, 0);
  if (total === 0) return 0;
  const completed = topics.reduce(
    (sum, cat) => sum + cat.subtopics.filter(s => s.status === 'completed').length,
    0
  );
  return Math.round((completed / total) * 100);
}

export function getRecentActivity(entries: PracticeEntry[], limit = 5): PracticeEntry[] {
  return [...entries]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}
