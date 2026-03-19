import { useLocalStorage } from './useLocalStorage';
import type { Goals } from '../types';

const defaultGoals: Goals = {
  dailyProblemTarget: 3,
  weeklyProblemTarget: 15,
  weeklyHoursTarget: 10,
};

export function useGoals() {
  const [goals, setGoals] = useLocalStorage<Goals>('bip_goals', defaultGoals);

  const updateGoals = (updates: Partial<Goals>) => {
    setGoals(prev => ({ ...prev, ...updates }));
  };

  return { goals, updateGoals };
}
