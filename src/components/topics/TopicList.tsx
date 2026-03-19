import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getCategoryProgress } from '../../utils/progress';
import { getPlanDaysForCategory, getCurrentSprintDay } from '../../utils/planProgress';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import TopicProgressBar from './TopicProgressBar';
import { ChevronRight, Calendar } from 'lucide-react';

export default function TopicList() {
  const { topics } = useApp();
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);

  return (
    <div className="space-y-3">
      {topics.map(category => {
        const progress = getCategoryProgress(category);
        const completed = category.subtopics.filter(s => s.status === 'completed').length;
        const planDays = getPlanDaysForCategory(category.id);
        const isActiveToday = currentDay !== null && planDays.includes(currentDay);

        return (
          <Link
            key={category.id}
            to={`/topics/${category.id}`}
            className={`block bg-white rounded-xl border p-4 hover:border-blue-300 hover:shadow-sm transition-all ${
              isActiveToday ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{category.name}</h3>
                  {isActiveToday && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-blue-600 text-white rounded font-semibold">TODAY</span>
                  )}
                </div>
                <p className="text-sm text-slate-500">{category.description}</p>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </div>
            <div className="flex items-center gap-3">
              <TopicProgressBar percentage={progress} />
              <span className="text-sm text-slate-500 whitespace-nowrap">
                {completed}/{category.subtopics.length}
              </span>
            </div>
            {planDays.length > 0 && (
              <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                <Calendar size={11} />
                <span>Sprint days {planDays.join(', ')}</span>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}
