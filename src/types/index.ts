export type SubtopicStatus = 'not_started' | 'in_progress' | 'completed';

export interface Subtopic {
  id: string;
  name: string;
  status: SubtopicStatus;
  notes: string;
}

export interface TopicCategory {
  id: string;
  name: string;
  description: string;
  subtopics: Subtopic[];
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface PracticeEntry {
  id: string;
  problemName: string;
  url: string;
  difficulty: Difficulty;
  categoryId: string;
  date: string;
  timeSpentMinutes: number;
  notes: string;
  createdAt: string;
}

export interface Goals {
  dailyProblemTarget: number;
  weeklyProblemTarget: number;
  weeklyHoursTarget: number;
}
