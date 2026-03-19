import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getOverallProgress } from '../../utils/progress';

export default function OverallProgress() {
  const { topics } = useApp();
  const progress = getOverallProgress(topics);

  const total = topics.reduce((s, c) => s + c.subtopics.length, 0);
  const completed = topics.reduce((s, c) => s + c.subtopics.filter(sub => sub.status === 'completed').length, 0);
  const inProgress = topics.reduce((s, c) => s + c.subtopics.filter(sub => sub.status === 'in_progress').length, 0);

  return (
    <Link to="/topics" className="bg-white rounded-xl border border-slate-200 p-4 block hover:border-blue-300 transition-all">
      <h3 className="font-semibold text-slate-900 text-sm mb-2">Topic Mastery</h3>
      <div className="flex items-end gap-2 mb-1.5">
        <span className="text-2xl font-bold text-blue-600">{progress}%</span>
        <span className="text-xs text-slate-400 mb-0.5">{completed}/{total}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
        <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex gap-3 text-xs">
        <span className="text-green-600">{completed} done</span>
        <span className="text-amber-500">{inProgress} active</span>
        <span className="text-slate-400">{total - completed - inProgress} todo</span>
      </div>
    </Link>
  );
}
