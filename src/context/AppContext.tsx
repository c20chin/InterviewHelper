import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useTopics } from '../hooks/useTopics';
import { usePracticeLog } from '../hooks/usePracticeLog';
import { useGoals } from '../hooks/useGoals';
import type { TopicCategory, SubtopicStatus, PracticeEntry, Goals } from '../types';

interface AppContextType {
  topics: TopicCategory[];
  updateSubtopicStatus: (categoryId: string, subtopicId: string, status: SubtopicStatus) => void;
  updateSubtopicNotes: (categoryId: string, subtopicId: string, notes: string) => void;
  resetTopics: () => void;
  entries: PracticeEntry[];
  addEntry: (entry: Omit<PracticeEntry, 'id' | 'createdAt'>) => void;
  deleteEntry: (id: string) => void;
  updateEntry: (id: string, updates: Partial<PracticeEntry>) => void;
  goals: Goals;
  updateGoals: (updates: Partial<Goals>) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const topicsHook = useTopics();
  const practiceHook = usePracticeLog();
  const goalsHook = useGoals();

  return (
    <AppContext.Provider value={{ ...topicsHook, ...practiceHook, ...goalsHook }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
