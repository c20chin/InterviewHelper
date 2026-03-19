import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studyPlan } from '../data/studyPlan';
import type { DayTask } from '../data/studyPlan';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getSprintProgress, getDayProgress, getCurrentSprintDay } from '../utils/planProgress';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  Code,
  Users,
  Server,
  Coffee,
  Briefcase,
  Sun,
  CalendarClock,
  Lightbulb,
  X,
  SquareCheckBig,
  Square,
} from 'lucide-react';

const themeIcons: Record<string, typeof BookOpen> = {
  'Hash': Code, 'Sliding': Code, 'BFS': Code, 'Binary': Code, 'Dynamic': Code,
  'System': Server, 'Rest': Coffee, 'Pattern': Code, 'Stack': Code, 'Hotel': Server,
  'Mock': Users, 'Full': Users, 'Final': BookOpen,
};

function getIcon(theme: string) {
  for (const [key, Icon] of Object.entries(themeIcons)) {
    if (theme.includes(key)) return Icon;
  }
  return BookOpen;
}

// ── Task Detail Modal ─────────────────────────────────────────────
interface TaskModalProps {
  task: DayTask;
  dayNum: number;
  taskIdx: number;
  isDone: boolean;
  completedTasks: Record<string, boolean>;
  onToggleTask: () => void;
  onToggleProblem: (key: string) => void;
  onClose: () => void;
}

function TaskModal({ task, dayNum, taskIdx, isDone, completedTasks, onToggleTask, onToggleProblem, onClose }: TaskModalProps) {
  // close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const problemCount = task.leetcodeProblems?.length ?? 0;
  const problemsDone = task.leetcodeProblems?.filter((_, pi) => completedTasks[`${dayNum}-${taskIdx}-p${pi}`]).length ?? 0;
  const resourceCount = task.resources?.length ?? 0;
  const resourcesDone = task.resources?.filter((_, ri) => completedTasks[`${dayNum}-${taskIdx}-r${ri}`]).length ?? 0;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 z-50" onClick={onClose} />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white shadow-xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-5 border-b border-slate-200">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={12} className="text-slate-400" />
              <span className="text-xs text-slate-400">{task.time}</span>
            </div>
            <h3 className="font-semibold text-slate-900">{task.title}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 -m-1">
            <X size={20} />
          </button>
        </div>

        {/* Body (scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Task completion toggle */}
          <button
            onClick={onToggleTask}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors ${
              isDone
                ? 'bg-green-50 border-green-200 text-green-700'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-blue-300'
            }`}
          >
            {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} />}
            <span className="font-medium text-sm">{isDone ? 'Completed' : 'Mark as complete'}</span>
          </button>

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase mb-1.5">Description</h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{task.description}</p>
          </div>

          {/* Pattern Notes */}
          {task.patternNotes && (
            <div className="bg-violet-50 border border-violet-200 rounded-lg px-4 py-3 flex gap-2.5">
              <Lightbulb size={16} className="text-violet-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-violet-600 uppercase mb-0.5">Pattern Trigger</p>
                <p className="text-sm text-violet-700 whitespace-pre-line">{task.patternNotes}</p>
              </div>
            </div>
          )}

          {/* LeetCode Problems — each checkable */}
          {task.leetcodeProblems && task.leetcodeProblems.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase">Problems</h4>
                <span className="text-xs text-slate-400">{problemsDone}/{problemCount} solved</span>
              </div>
              <div className="space-y-1.5">
                {task.leetcodeProblems.map((problem, pi) => {
                  const pKey = `${dayNum}-${taskIdx}-p${pi}`;
                  const pDone = completedTasks[pKey];
                  return (
                    <button
                      key={pi}
                      onClick={() => onToggleProblem(pKey)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left transition-colors ${
                        pDone
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-slate-200 hover:border-amber-300'
                      }`}
                    >
                      {pDone ? (
                        <SquareCheckBig size={16} className="text-green-600 flex-shrink-0" />
                      ) : (
                        <Square size={16} className="text-slate-300 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${pDone ? 'text-green-700 line-through' : 'text-slate-700'}`}>
                        {problem}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Resources — checkable */}
          {task.resources && task.resources.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase">Reading / Resources</h4>
                <span className="text-xs text-slate-400">{resourcesDone}/{resourceCount} done</span>
              </div>
              <div className="space-y-1.5">
                {task.resources.map((r, ri) => {
                  const rKey = `${dayNum}-${taskIdx}-r${ri}`;
                  const rDone = completedTasks[rKey];
                  return (
                    <button
                      key={ri}
                      onClick={() => onToggleProblem(rKey)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left transition-colors ${
                        rDone
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      {rDone ? (
                        <SquareCheckBig size={16} className="text-green-600 flex-shrink-0" />
                      ) : (
                        <Square size={16} className="text-slate-300 flex-shrink-0" />
                      )}
                      <BookOpen size={12} className={`flex-shrink-0 ${rDone ? 'text-green-500' : 'text-blue-400'}`} />
                      <span className={`text-sm ${rDone ? 'text-green-700 line-through' : 'text-slate-700'}`}>
                        {r}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────
export default function StudyPlanPage() {
  const [completedTasks, setCompletedTasks] = useLocalStorage<Record<string, boolean>>(
    'bip_study_plan_tasks',
    {}
  );
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);
  const [expandedDay, setExpandedDay] = useState<number | null>(currentDay ?? 1);
  const [activeModal, setActiveModal] = useState<{ dayNum: number; taskIdx: number } | null>(null);

  const toggle = (key: string) => {
    setCompletedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const { totalTasks, totalDone, pct: overallPct } = getSprintProgress(completedTasks);

  const activeTask = activeModal
    ? studyPlan[activeModal.dayNum - 1]?.tasks[activeModal.taskIdx]
    : null;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">14-Day Study Sprint</h1>
        <p className="text-sm text-slate-500 mt-1">
          Mornings before work + evenings after work on weekdays. Longer sessions on weekends. Click any task to see details.
        </p>
      </div>

      {/* Sprint start prompt */}
      {!sprintStart && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-900">Ready to start your sprint?</p>
            <p className="text-xs text-blue-600 mt-0.5">Set a start date on the <Link to="/goals" className="underline font-medium">Goals page</Link> to track which day you're on.</p>
          </div>
          <CalendarClock size={24} className="text-blue-400 flex-shrink-0" />
        </div>
      )}

      {currentDay && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
            {currentDay}
          </div>
          <div>
            <p className="text-sm font-medium text-blue-900">
              Today is Day {currentDay}: {studyPlan[currentDay - 1]?.theme}
            </p>
            <p className="text-xs text-blue-600 mt-0.5">
              {studyPlan[currentDay - 1]?.dayType === 'weekend' ? 'Weekend — longer study blocks available' : 'Weekday — morning + evening sessions'}
            </p>
          </div>
        </div>
      )}

      {/* Overall progress */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Sprint Progress</span>
          <span className="text-sm text-slate-500">{totalDone}/{totalTasks} tasks</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-400">
          <span>Week 1: Learn the Patterns</span>
          <span>Week 2: Apply Patterns + Mock Interviews</span>
        </div>
      </div>

      {/* Day cards — compact */}
      <div className="space-y-3">
        {studyPlan.map(day => {
          const isExpanded = expandedDay === day.day;
          const Icon = getIcon(day.theme);
          const done = getDayProgress(completedTasks, day.day, day.tasks.length);
          const total = day.tasks.length;
          const dayComplete = done === total;
          const isCurrent = currentDay === day.day;

          return (
            <div
              key={day.day}
              className={`bg-white rounded-xl border overflow-hidden ${
                isCurrent ? 'border-blue-400 ring-1 ring-blue-200' : 'border-slate-200'
              }`}
            >
              {/* Day header */}
              <button
                onClick={() => setExpandedDay(isExpanded ? null : day.day)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition-colors"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    dayComplete
                      ? 'bg-green-100 text-green-600'
                      : isCurrent
                      ? 'bg-blue-600 text-white'
                      : done > 0
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {dayComplete ? <CheckCircle2 size={18} /> : isCurrent ? <span className="font-bold text-xs">{day.day}</span> : <Icon size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-blue-600">Day {day.day}</span>
                    {day.day <= 7 ? (
                      <span className="text-[9px] px-1 py-px bg-slate-100 text-slate-500 rounded">W1</span>
                    ) : (
                      <span className="text-[9px] px-1 py-px bg-indigo-100 text-indigo-600 rounded">W2</span>
                    )}
                    {day.dayType === 'weekend' ? (
                      <Sun size={10} className="text-amber-500" />
                    ) : (
                      <Briefcase size={10} className="text-sky-500" />
                    )}
                    {isCurrent && (
                      <span className="text-[9px] px-1.5 py-px bg-blue-600 text-white rounded font-semibold">TODAY</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm truncate">{day.theme}</h3>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-slate-400">{done}/{total}</span>
                  {isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                </div>
              </button>

              {/* Compact task list */}
              {isExpanded && (
                <div className="border-t border-slate-100 px-4 py-2">
                  {day.tasks.map((task, idx) => {
                    const taskKey = `${day.day}-${idx}`;
                    const taskDone = completedTasks[taskKey];
                    const problemCount = task.leetcodeProblems?.length ?? 0;
                    const problemsDone = task.leetcodeProblems?.filter((_, pi) => completedTasks[`${day.day}-${idx}-p${pi}`]).length ?? 0;
                    const resCount = task.resources?.length ?? 0;
                    const resDone = task.resources?.filter((_, ri) => completedTasks[`${day.day}-${idx}-r${ri}`]).length ?? 0;

                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-3 py-2.5 border-b border-slate-50 last:border-0"
                      >
                        {/* Task checkbox */}
                        <button
                          onClick={(e) => { e.stopPropagation(); toggle(taskKey); }}
                          className={`flex-shrink-0 ${taskDone ? 'text-green-600' : 'text-slate-300 hover:text-slate-500'}`}
                        >
                          {taskDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                        </button>

                        {/* Clickable row → opens modal */}
                        <button
                          onClick={() => setActiveModal({ dayNum: day.day, taskIdx: idx })}
                          className="flex-1 min-w-0 text-left flex items-center gap-2 hover:bg-slate-50 -my-1 py-1 px-1 -mx-1 rounded transition-colors"
                        >
                          <div className="flex-1 min-w-0">
                            <h4 className={`text-sm font-medium truncate ${taskDone ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                              {task.title}
                            </h4>
                            <span className="text-xs text-slate-400">{task.time}</span>
                          </div>

                          {/* Mini badges */}
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {problemCount > 0 && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                problemsDone === problemCount
                                  ? 'bg-green-100 text-green-700'
                                  : problemsDone > 0
                                  ? 'bg-amber-50 text-amber-600'
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {problemsDone}/{problemCount} LC
                              </span>
                            )}
                            {resCount > 0 && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                resDone === resCount
                                  ? 'bg-green-100 text-green-700'
                                  : resDone > 0
                                  ? 'bg-blue-50 text-blue-600'
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {resDone}/{resCount} read
                              </span>
                            )}
                            {task.patternNotes && (
                              <Lightbulb size={12} className="text-violet-400" />
                            )}
                            <ChevronRight size={14} className="text-slate-300" />
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Task Detail Modal */}
      {activeModal && activeTask && (
        <TaskModal
          task={activeTask}
          dayNum={activeModal.dayNum}
          taskIdx={activeModal.taskIdx}
          isDone={completedTasks[`${activeModal.dayNum}-${activeModal.taskIdx}`] ?? false}
          completedTasks={completedTasks}
          onToggleTask={() => toggle(`${activeModal.dayNum}-${activeModal.taskIdx}`)}
          onToggleProblem={(key) => toggle(key)}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
