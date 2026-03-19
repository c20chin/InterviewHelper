import { useApp } from '../../context/AppContext';
import { getRecentActivity } from '../../utils/progress';
import { ExternalLink } from 'lucide-react';

const difficultyColors: Record<string, string> = {
  easy: 'text-green-600',
  medium: 'text-amber-600',
  hard: 'text-red-600',
};

export default function RecentActivity() {
  const { entries, topics } = useApp();
  const recent = getRecentActivity(entries);

  if (recent.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="font-semibold text-slate-900 mb-3">Recent Activity</h3>
        <p className="text-sm text-slate-400">No activity yet. Start solving problems!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h3 className="font-semibold text-slate-900 mb-3">Recent Activity</h3>
      <div className="space-y-2">
        {recent.map(entry => {
          const cat = topics.find(c => c.id === entry.categoryId);
          return (
            <div key={entry.id} className="flex items-center justify-between text-sm py-1.5 border-b border-slate-50 last:border-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-slate-800 truncate">{entry.problemName}</span>
                {entry.url && (
                  <a href={entry.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 flex-shrink-0">
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <span className={`text-xs font-medium ${difficultyColors[entry.difficulty]}`}>{entry.difficulty}</span>
                <span className="text-xs text-slate-400">{cat?.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
