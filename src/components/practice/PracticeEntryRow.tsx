import { useState } from 'react';
import type { PracticeEntry } from '../../types';
import { useApp } from '../../context/AppContext';
import { ExternalLink, Trash2, ChevronDown, ChevronRight, StickyNote } from 'lucide-react';

interface PracticeEntryRowProps {
  entry: PracticeEntry;
}

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-red-100 text-red-700',
};

export default function PracticeEntryRow({ entry }: PracticeEntryRowProps) {
  const { topics, deleteEntry } = useApp();
  const category = topics.find(c => c.id === entry.categoryId);
  const [expanded, setExpanded] = useState(false);
  const hasNotes = entry.notes && entry.notes.trim().length > 0;

  return (
    <>
      <tr className="border-b border-slate-100 hover:bg-slate-50">
        <td className="py-3 px-3 text-sm font-medium text-slate-900">
          <div className="flex items-center gap-1.5">
            {hasNotes && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-slate-400 hover:text-slate-600 flex-shrink-0"
              >
                {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
            )}
            {entry.problemName}
            {hasNotes && (
              <StickyNote size={12} className="text-amber-400 flex-shrink-0" />
            )}
            {entry.url && (
              <a href={entry.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700">
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </td>
        <td className="py-3 px-3">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[entry.difficulty]}`}>
            {entry.difficulty}
          </span>
        </td>
        <td className="py-3 px-3 text-sm text-slate-600">{category?.name || '—'}</td>
        <td className="py-3 px-3 text-sm text-slate-600">{entry.date}</td>
        <td className="py-3 px-3 text-sm text-slate-600">{entry.timeSpentMinutes}m</td>
        <td className="py-3 px-3">
          <button onClick={() => deleteEntry(entry.id)} className="text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 size={16} />
          </button>
        </td>
      </tr>
      {expanded && hasNotes && (
        <tr className="bg-amber-50/50">
          <td colSpan={6} className="px-3 py-2.5 text-sm text-slate-600">
            <p className="whitespace-pre-line pl-5">{entry.notes}</p>
          </td>
        </tr>
      )}
    </>
  );
}
