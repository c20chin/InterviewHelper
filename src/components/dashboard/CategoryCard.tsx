import { Link } from 'react-router-dom';
import type { TopicCategory } from '../../types';
import { getCategoryProgress } from '../../utils/progress';
import { getPlanDaysForCategory } from '../../utils/planProgress';
import TopicProgressBar from '../topics/TopicProgressBar';
import { Calendar } from 'lucide-react';

interface CategoryCardProps {
  category: TopicCategory;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const progress = getCategoryProgress(category);
  const completed = category.subtopics.filter(s => s.status === 'completed').length;
  const planDays = getPlanDaysForCategory(category.id);

  return (
    <Link
      to={`/topics/${category.id}`}
      className="bg-white rounded-xl border border-slate-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all block"
    >
      <h3 className="font-semibold text-slate-900 text-sm mb-1">{category.name}</h3>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl font-bold text-blue-600">{progress}%</span>
        <span className="text-xs text-slate-400">{completed}/{category.subtopics.length}</span>
      </div>
      <TopicProgressBar percentage={progress} />
      {planDays.length > 0 && (
        <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-400">
          <Calendar size={10} />
          <span>Sprint days {planDays.join(', ')}</span>
        </div>
      )}
    </Link>
  );
}
