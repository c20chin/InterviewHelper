import { useApp } from '../../context/AppContext';
import { isSameWeek } from '../../utils/dates';

export default function WeeklyProgress() {
  const { goals, entries } = useApp();
  const weekEntries = entries.filter(e => isSameWeek(e.date));
  const weekProblems = weekEntries.length;
  const weekHours = Math.round(weekEntries.reduce((sum, e) => sum + e.timeSpentMinutes, 0) / 60 * 10) / 10;

  const problemPct = goals.weeklyProblemTarget > 0 ? Math.min(100, Math.round((weekProblems / goals.weeklyProblemTarget) * 100)) : 0;
  const hoursPct = goals.weeklyHoursTarget > 0 ? Math.min(100, Math.round((weekHours / goals.weeklyHoursTarget) * 100)) : 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <h3 className="font-semibold text-slate-900">This Week</h3>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-600">Problems: {weekProblems}/{goals.weeklyProblemTarget}</span>
          <span className="text-slate-500">{problemPct}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${problemPct}%` }} />
        </div>
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-600">Hours: {weekHours}/{goals.weeklyHoursTarget}</span>
          <span className="text-slate-500">{hoursPct}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div className="bg-purple-500 h-2 rounded-full transition-all" style={{ width: `${hoursPct}%` }} />
        </div>
      </div>
    </div>
  );
}
