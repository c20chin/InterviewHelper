import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import TopicsPage from './pages/TopicsPage';
import TopicDetailPage from './pages/TopicDetailPage';
import PracticePage from './pages/PracticePage';
import GoalsPage from './pages/GoalsPage';
import StudyPlanPage from './pages/StudyPlanPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'plan', element: <StudyPlanPage /> },
      { path: 'topics', element: <TopicsPage /> },
      { path: 'topics/:categoryId', element: <TopicDetailPage /> },
      { path: 'practice', element: <PracticePage /> },
      { path: 'goals', element: <GoalsPage /> },
    ],
  },
]);
