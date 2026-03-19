import { useApp } from '../../context/AppContext';
import type { Goals } from '../../types';

export default function GoalSetter() {
  const { goals, updateGoals } = useApp();

  const handleChange = (key: keyof Goals, value: string) => {
    const num = Number(value);
    if (num >= 0) updateGoals({ [key]: num });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-900 mb-3">Set Your Goals</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-500 font-medium">Daily Problems</label>
          <input
            type="number"
            min={0}
            value={goals.dailyProblemTarget}
            onChange={e => handleChange('dailyProblemTarget', e.target.value)}
            className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 font-medium">Weekly Problems</label>
          <input
            type="number"
            min={0}
            value={goals.weeklyProblemTarget}
            onChange={e => handleChange('weeklyProblemTarget', e.target.value)}
            className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 font-medium">Weekly Hours</label>
          <input
            type="number"
            min={0}
            value={goals.weeklyHoursTarget}
            onChange={e => handleChange('weeklyHoursTarget', e.target.value)}
            className="mt-1 w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
