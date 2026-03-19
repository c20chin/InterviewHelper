import { useApp } from '../../context/AppContext';
import { getToday } from '../../utils/dates';

export default function DailyProgress() {
  const { goals, entries } = useApp();
  const today = getToday();
  const todayCount = entries.filter(e => e.date === today).length;
  const target = goals.dailyProblemTarget;
  const pct = target > 0 ? Math.min(100, Math.round((todayCount / target) * 100)) : 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-900 mb-1">Today's Progress</h3>
      <p className="text-3xl font-bold text-blue-600">
        {todayCount}<span className="text-lg text-slate-400">/{target}</span>
      </p>
      <p className="text-xs text-slate-500 mb-2">problems solved</p>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
