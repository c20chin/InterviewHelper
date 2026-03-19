import { useLocalStorage } from './useLocalStorage';
import type { TopicCategory, SubtopicStatus } from '../types';
import { defaultTopics } from '../data/defaultTopics';

export function useTopics() {
  const [topics, setTopics] = useLocalStorage<TopicCategory[]>('bip_topics', defaultTopics);

  const updateSubtopicStatus = (categoryId: string, subtopicId: string, status: SubtopicStatus) => {
    setTopics(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? {
              ...cat,
              subtopics: cat.subtopics.map(sub =>
                sub.id === subtopicId ? { ...sub, status } : sub
              ),
            }
          : cat
      )
    );
  };

  const updateSubtopicNotes = (categoryId: string, subtopicId: string, notes: string) => {
    setTopics(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? {
              ...cat,
              subtopics: cat.subtopics.map(sub =>
                sub.id === subtopicId ? { ...sub, notes } : sub
              ),
            }
          : cat
      )
    );
  };

  const resetTopics = () => setTopics(defaultTopics);

  return { topics, updateSubtopicStatus, updateSubtopicNotes, resetTopics };
}
