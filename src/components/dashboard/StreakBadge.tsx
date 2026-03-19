import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getCurrentStreak } from '../../utils/dates';
import { getCurrentSprintDay } from '../../utils/planProgress';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Flame, Calendar } from 'lucide-react';

export default function StreakBadge() {
  const { entries } = useApp();
  const dates = entries.map(e => e.date);
  const streak = getCurrentStreak(dates);
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4">
      <div className={`p-2 rounded-lg ${streak > 0 ? 'bg-orange-100' : 'bg-slate-100'}`}>
        <Flame size={24} className={streak > 0 ? 'text-orange-500' : 'text-slate-400'} />
      </div>
      <div className="flex-1">
        <p className="text-2xl font-bold text-slate-900">{streak}</p>
        <p className="text-xs text-slate-500">day streak</p>
      </div>
      {currentDay && (
        <Link to="/plan" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors" title="Go to today's plan">
          <Calendar size={14} className="text-blue-600" />
          <span className="text-xs font-semibold text-blue-700">Day {currentDay}/14</span>
        </Link>
      )}
    </div>
  );
}
