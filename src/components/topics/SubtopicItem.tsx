import { useState } from 'react';
import type { SubtopicStatus, Subtopic } from '../../types';
import { Circle, Clock, CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';

interface SubtopicItemProps {
  subtopic: Subtopic;
  categoryId: string;
  onStatusChange: (categoryId: string, subtopicId: string, status: SubtopicStatus) => void;
  onNotesChange: (categoryId: string, subtopicId: string, notes: string) => void;
}

const statusConfig: Record<SubtopicStatus, { icon: typeof Circle; color: string; label: string; next: SubtopicStatus }> = {
  not_started: { icon: Circle, color: 'text-slate-400', label: 'Not Started', next: 'in_progress' },
  in_progress: { icon: Clock, color: 'text-amber-500', label: 'In Progress', next: 'completed' },
  completed: { icon: CheckCircle2, color: 'text-green-600', label: 'Completed', next: 'not_started' },
};

export default function SubtopicItem({ subtopic, categoryId, onStatusChange, onNotesChange }: SubtopicItemProps) {
  const [expanded, setExpanded] = useState(false);
  const config = statusConfig[subtopic.status];
  const Icon = config.icon;

  return (
    <div className="border border-slate-200 rounded-lg">
      <div className="flex items-center gap-3 p-3">
        <button
          onClick={() => onStatusChange(categoryId, subtopic.id, config.next)}
          className={`${config.color} hover:opacity-70 transition-opacity flex-shrink-0`}
          title={`Status: ${config.label}. Click to change.`}
        >
          <Icon size={20} />
        </button>
        <span className={`flex-1 text-sm font-medium ${subtopic.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-700'}`}>
          {subtopic.name}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          subtopic.status === 'completed' ? 'bg-green-100 text-green-700' :
          subtopic.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
          'bg-slate-100 text-slate-500'
        }`}>
          {config.label}
        </span>
        <button onClick={() => setExpanded(!expanded)} className="text-slate-400 hover:text-slate-600">
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
      {expanded && (
        <div className="px-3 pb-3 pt-0">
          <textarea
            value={subtopic.notes}
            onChange={(e) => onNotesChange(categoryId, subtopic.id, e.target.value)}
            placeholder="Add notes..."
            className="w-full text-sm border border-slate-200 rounded-md p-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );
}
