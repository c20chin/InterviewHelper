import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { Difficulty } from '../../types';
import PracticeEntryForm from './PracticeEntryForm';
import PracticeEntryRow from './PracticeEntryRow';
import PracticeFilters from './PracticeFilters';

export default function PracticeLog() {
  const { entries, topics } = useApp();
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [categoryId, setCategoryId] = useState('all');

  const filtered = entries.filter(e => {
    if (difficulty !== 'all' && e.difficulty !== difficulty) return false;
    if (categoryId !== 'all' && e.categoryId !== categoryId) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PracticeFilters
          difficulty={difficulty}
          categoryId={categoryId}
          categories={topics}
          onDifficultyChange={setDifficulty}
          onCategoryChange={setCategoryId}
        />
        <PracticeEntryForm />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <p className="text-slate-500 text-sm">No practice entries yet. Start logging problems!</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase">Problem</th>
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase">Difficulty</th>
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase">Category</th>
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase">Time</th>
                <th className="py-2.5 px-3 text-xs font-semibold text-slate-500 uppercase"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(entry => (
                <PracticeEntryRow key={entry.id} entry={entry} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
