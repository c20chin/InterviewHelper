import { useLocalStorage } from '../../hooks/useLocalStorage';
import { getCurrentSprintDay } from '../../utils/planProgress';
import { getToday } from '../../utils/dates';
import { Calendar, Play, RotateCcw } from 'lucide-react';

export default function SprintDateSetter() {
  const [sprintStart, setSprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);
  const today = getToday();

  const sprintEnd = sprintStart
    ? (() => {
        const d = new Date(sprintStart + 'T00:00:00');
        d.setDate(d.getDate() + 13);
        return d.toISOString().split('T')[0];
      })()
    : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
        <Calendar size={16} className="text-blue-600" />
        Sprint Schedule
      </h3>

      {!sprintStart ? (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            Set your sprint start date to track which day you're on across the whole app.
          </p>
          <div className="flex items-center gap-2">
            <input
              type="date"
              defaultValue={today}
              id="sprint-start-input"
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => {
                const input = document.getElementById('sprint-start-input') as HTMLInputElement;
                setSprintStart(input.value || today);
              }}
              className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Play size={14} /> Start Sprint
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">
                Started: <span className="font-medium text-slate-800">{sprintStart}</span>
                <span className="mx-1.5 text-slate-300">→</span>
                Ends: <span className="font-medium text-slate-800">{sprintEnd}</span>
              </p>
              {currentDay ? (
                <p className="text-lg font-bold text-blue-600 mt-1">
                  Day {currentDay} <span className="text-sm font-normal text-slate-400">of 14</span>
                </p>
              ) : (
                <p className="text-sm text-slate-400 mt-1">Sprint completed or not yet started</p>
              )}
            </div>
            <button
              onClick={() => setSprintStart(null)}
              className="text-slate-400 hover:text-slate-600 p-1"
              title="Reset sprint"
            >
              <RotateCcw size={16} />
            </button>
          </div>
          {/* Day progress dots */}
          <div className="flex gap-0.5">
            {Array.from({ length: 14 }, (_, i) => i + 1).map(d => (
              <div
                key={d}
                className={`flex-1 h-1.5 rounded-full ${
                  currentDay && d < currentDay
                    ? 'bg-green-400'
                    : d === currentDay
                    ? 'bg-blue-600'
                    : 'bg-slate-200'
                }`}
                title={`Day ${d}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
