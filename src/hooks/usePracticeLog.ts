import { useLocalStorage } from './useLocalStorage';
import type { PracticeEntry } from '../types';

export function usePracticeLog() {
  const [entries, setEntries] = useLocalStorage<PracticeEntry[]>('bip_practice_log', []);

  const addEntry = (entry: Omit<PracticeEntry, 'id' | 'createdAt'>) => {
    const newEntry: PracticeEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setEntries(prev => [newEntry, ...prev]);
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const updateEntry = (id: string, updates: Partial<PracticeEntry>) => {
    setEntries(prev => prev.map(e => (e.id === id ? { ...e, ...updates } : e)));
  };

  return { entries, addEntry, deleteEntry, updateEntry };
}
