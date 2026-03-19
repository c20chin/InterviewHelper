import { Link } from 'react-router-dom';
import TopicList from '../components/topics/TopicList';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getCurrentSprintDay, dayTopicMapping } from '../utils/planProgress';
import { useApp } from '../context/AppContext';
import { studyPlan } from '../data/studyPlan';
import { Calendar, ArrowRight } from 'lucide-react';

export default function TopicsPage() {
  const { topics } = useApp();
  const [sprintStart] = useLocalStorage<string | null>('bip_sprint_start', null);
  const currentDay = getCurrentSprintDay(sprintStart);

  const todayCategories = currentDay ? (dayTopicMapping[currentDay] || []) : [];
  const todayTopicNames = todayCategories
    .map(id => topics.find(t => t.id === id)?.name)
    .filter(Boolean);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">Interview Topics</h1>

      {currentDay && todayTopicNames.length > 0 && (
        <Link
          to="/plan"
          className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 hover:bg-blue-100 transition-colors"
        >
          <Calendar size={18} className="text-blue-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-blue-900">
              Day {currentDay}: Focus on {todayTopicNames.join(' & ')}
            </p>
            <p className="text-xs text-blue-600">{studyPlan[currentDay - 1]?.theme}</p>
          </div>
          <ArrowRight size={16} className="text-blue-400" />
        </Link>
      )}

      <TopicList />
    </div>
  );
}
