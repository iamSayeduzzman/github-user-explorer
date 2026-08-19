import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout.jsx';
import SearchPage from '@/features/user-search/SearchPage.jsx';
import ProfilePage from '@/features/user-profile/ProfilePage.jsx';
import NotFoundPage from '@/common/components/NotFoundPage.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <SearchPage /> },
      { path: 'user/:username', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
