import { useApp } from '../context/AppContext';
import OverallProgress from '../components/dashboard/OverallProgress';
import CategoryCard from '../components/dashboard/CategoryCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import StreakBadge from '../components/dashboard/StreakBadge';
import SprintProgress from '../components/dashboard/SprintProgress';

export default function DashboardPage() {
  const { topics } = useApp();

  return (
    <div className="space-y-6 max-w-5xl">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>

      {/* Top row: Sprint + Overall + Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SprintProgress />
        </div>
        <div className="space-y-4">
          <StreakBadge />
          <OverallProgress />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Topic Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {topics.map(cat => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>

      <RecentActivity />
    </div>
  );
}
