import type { Difficulty } from '../../types';

interface PracticeFiltersProps {
  difficulty: Difficulty | 'all';
  categoryId: string;
  categories: { id: string; name: string }[];
  onDifficultyChange: (d: Difficulty | 'all') => void;
  onCategoryChange: (id: string) => void;
}

export default function PracticeFilters({ difficulty, categoryId, categories, onDifficultyChange, onCategoryChange }: PracticeFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={difficulty}
        onChange={e => onDifficultyChange(e.target.value as Difficulty | 'all')}
        className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All Difficulties</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
      <select
        value={categoryId}
        onChange={e => onCategoryChange(e.target.value)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All Categories</option>
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
    </div>
  );
}
