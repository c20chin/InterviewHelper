import { useApp } from '../../context/AppContext';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { getLast12Weeks } from '../../utils/dates';
import { getCurrentSprintDay } from '../../utils/planProgress';
import { studyPlan } from '../../data/studyPlan';

export default function StreakCalendar() {
  const { entries } = useApp();
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const [completedTasks] = useLocalStorage<Record<string, boolean>>('bip_study_plan_tasks', {});
  const weeks = getLast12Weeks();

  // Count practice problems per date
  const dateCounts = new Map<string, number>();
  entries.forEach(e => {
    dateCounts.set(e.date, (dateCounts.get(e.date) || 0) + 1);
  });

  // Mark sprint days that have completed tasks
  const sprintDayDates = new Set<string>();
  if (sprintStart) {
    studyPlan.forEach(day => {
      const d = new Date(sprintStart + 'T00:00:00');
      d.setDate(d.getDate() + day.day - 1);
      const dateStr = d.toISOString().split('T')[0];
      // Check if any task on that day is done
      const hasCompleted = day.tasks.some((_, idx) => completedTasks[`${day.day}-${idx}`]);
      if (hasCompleted) sprintDayDates.add(dateStr);
    });
  }

  // Current sprint day date for highlighting
  const currentDay = getCurrentSprintDay(sprintStart);
  let currentDayDate: string | null = null;
  if (sprintStart && currentDay) {
    const d = new Date(sprintStart + 'T00:00:00');
    d.setDate(d.getDate() + currentDay - 1);
    currentDayDate = d.toISOString().split('T')[0];
  }

  const getColor = (dateStr: string) => {
    const count = dateCounts.get(dateStr) || 0;
    const hasSprintWork = sprintDayDates.has(dateStr);

    if (count === 0 && !hasSprintWork) return 'bg-slate-100';
    if (hasSprintWork && count === 0) return 'bg-blue-300';
    if (count === 1) return 'bg-green-200';
    if (count <= 3) return 'bg-green-400';
    return 'bg-green-600';
  };

  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-900 mb-3">Activity (Last 12 Weeks)</h3>
      <div className="flex gap-1 overflow-x-auto">
        <div className="flex flex-col gap-1 mr-1">
          {dayLabels.map((d, i) => (
            <div key={i} className="w-3 h-3 text-[8px] text-slate-400 flex items-center justify-center">{d}</div>
          ))}
        </div>
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map(({ dateStr }) => {
              const count = dateCounts.get(dateStr) || 0;
              const hasSprintWork = sprintDayDates.has(dateStr);
              const isCurrent = dateStr === currentDayDate;
              return (
                <div
                  key={dateStr}
                  className={`w-3 h-3 rounded-sm ${getColor(dateStr)} ${
                    isCurrent ? 'ring-1 ring-blue-600' : ''
                  }`}
                  title={`${dateStr}: ${count} problems${hasSprintWork ? ' + sprint tasks' : ''}`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400">
        <div className="flex items-center gap-1">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-slate-100" />
          <div className="w-3 h-3 rounded-sm bg-green-200" />
          <div className="w-3 h-3 rounded-sm bg-green-400" />
          <div className="w-3 h-3 rounded-sm bg-green-600" />
          <span>More</span>
        </div>
        <span className="mx-1">|</span>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-sm bg-blue-300" />
          <span>Sprint tasks only</span>
        </div>
      </div>
    </div>
  );
}
