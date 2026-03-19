import { Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { studyPlan } from '../../data/studyPlan';
import { getSprintProgress, getDayProgress, getCurrentSprintDay } from '../../utils/planProgress';
import { Calendar, ArrowRight, CheckCircle2, Circle } from 'lucide-react';

export default function SprintProgress() {
  const [completedTasks] = useLocalStorage<Record<string, boolean>>('bip_study_plan_tasks', {});
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);
  const { totalTasks, totalDone, pct } = getSprintProgress(completedTasks);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
          <Calendar size={16} className="text-blue-600" />
          14-Day Sprint
        </h3>
        <Link to="/plan" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
          View plan <ArrowRight size={12} />
        </Link>
      </div>

      {/* Progress bar */}
      <div className="flex items-end gap-2 mb-1.5">
        <span className="text-3xl font-bold text-blue-600">{pct}%</span>
        <span className="text-sm text-slate-400 mb-0.5">{totalDone}/{totalTasks} tasks</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2.5 mb-4">
        <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      {/* Day dots */}
      <div className="flex gap-1 mb-4">
        {studyPlan.map(day => {
          const done = getDayProgress(completedTasks, day.day, day.tasks.length);
          const total = day.tasks.length;
          const complete = done === total && total > 0;
          const started = done > 0;
          const isCurrent = currentDay === day.day;
          return (
            <Link
              key={day.day}
              to="/plan"
              className={`flex-1 h-2 rounded-full transition-all ${
                complete
                  ? 'bg-green-500'
                  : isCurrent
                  ? 'bg-blue-600'
                  : started
                  ? 'bg-blue-300'
                  : 'bg-slate-200'
              }`}
              title={`Day ${day.day}: ${day.theme} (${done}/${total})`}
            />
          );
        })}
      </div>

      {/* Today's tasks */}
      {currentDay && studyPlan[currentDay - 1] && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
            Today — Day {currentDay}: {studyPlan[currentDay - 1].theme}
          </p>
          <div className="space-y-1.5">
            {studyPlan[currentDay - 1].tasks.map((task, idx) => {
              const isDone = completedTasks[`${currentDay}-${idx}`];
              return (
                <Link
                  key={idx}
                  to="/plan"
                  className="flex items-center gap-2 text-sm py-1 hover:bg-slate-50 rounded px-1 -mx-1"
                >
                  {isDone ? (
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0" />
                  ) : (
                    <Circle size={14} className="text-slate-300 flex-shrink-0" />
                  )}
                  <span className={isDone ? 'text-slate-400 line-through' : 'text-slate-700'}>
                    {task.title}
                  </span>
                  <span className="text-xs text-slate-400 ml-auto flex-shrink-0">{task.time}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {!sprintStart && (
        <p className="text-xs text-slate-400">
          <Link to="/goals" className="text-blue-600 hover:underline">Set a sprint start date</Link> to see today's tasks here.
        </p>
      )}
    </div>
  );
}
