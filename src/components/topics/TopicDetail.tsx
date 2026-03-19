import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getCategoryProgress } from '../../utils/progress';
import SubtopicItem from './SubtopicItem';
import TopicProgressBar from './TopicProgressBar';
import { ArrowLeft } from 'lucide-react';

export default function TopicDetail() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { topics, updateSubtopicStatus, updateSubtopicNotes } = useApp();
  const category = topics.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Category not found.</p>
        <Link to="/topics" className="text-blue-600 hover:underline text-sm mt-2 inline-block">Back to Topics</Link>
      </div>
    );
  }

  const progress = getCategoryProgress(category);

  return (
    <div>
      <Link to="/topics" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-4">
        <ArrowLeft size={16} /> Back to Topics
      </Link>
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-4">
        <h2 className="text-xl font-bold text-slate-900">{category.name}</h2>
        <p className="text-sm text-slate-500 mt-1">{category.description}</p>
        <div className="flex items-center gap-3 mt-3">
          <TopicProgressBar percentage={progress} />
          <span className="text-sm font-medium text-slate-600">{progress}%</span>
        </div>
      </div>
      <div className="space-y-2">
        {category.subtopics.map(subtopic => (
          <SubtopicItem
            key={subtopic.id}
            subtopic={subtopic}
            categoryId={category.id}
            onStatusChange={updateSubtopicStatus}
            onNotesChange={updateSubtopicNotes}
          />
        ))}
      </div>
    </div>
  );
}
