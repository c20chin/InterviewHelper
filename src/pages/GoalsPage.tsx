import { Link } from 'react-router-dom';
import GoalSetter from '../components/goals/GoalSetter';
import DailyProgress from '../components/goals/DailyProgress';
import WeeklyProgress from '../components/goals/WeeklyProgress';
import StreakCalendar from '../components/goals/StreakCalendar';
import SprintDateSetter from '../components/goals/SprintDateSetter';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getSprintProgress, getCurrentSprintDay } from '../utils/planProgress';
import { studyPlan } from '../data/studyPlan';
import { ArrowRight } from 'lucide-react';

export default function GoalsPage() {
  const [completedTasks] = useLocalStorage<Record<string, boolean>>('bip_study_plan_tasks', {});
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const { totalTasks, totalDone, pct } = getSprintProgress(completedTasks);
  const currentDay = getCurrentSprintDay(sprintStart);

  return (
    <div className="space-y-4 max-w-4xl">
      <h1 className="text-2xl font-bold text-slate-900">Goals & Streaks</h1>

      {/* Sprint section */}
      <SprintDateSetter />

      {/* Sprint + Daily + Weekly side by side */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/plan" className="bg-white rounded-xl border border-slate-200 p-4 hover:border-blue-300 transition-all block">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-slate-900 text-sm">Sprint Tasks</h3>
            <ArrowRight size={14} className="text-slate-400" />
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {totalDone}<span className="text-lg text-slate-400">/{totalTasks}</span>
          </p>
          <p className="text-xs text-slate-500 mb-2">tasks completed ({pct}%)</p>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
          {currentDay && (
            <p className="text-xs text-slate-400 mt-2">
              Today: Day {currentDay} — {studyPlan[currentDay - 1]?.theme}
            </p>
          )}
        </Link>
        <DailyProgress />
        <WeeklyProgress />
      </div>

      <GoalSetter />
      <StreakCalendar />
    </div>
  );
}
