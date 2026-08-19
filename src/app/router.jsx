import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout.jsx';
import SearchPage from '@/features/user-search/SearchPage.jsx';
import ProfilePage from '@/features/user-profile/ProfilePage.jsx';
import NotFoundPage from '@/common/components/NotFoundPage.jsx';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <SearchPage /> },
        { path: 'user/:username', element: <ProfilePage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    // In dev this is '/'; in the GitHub Pages build (vite.config.js sets
    // base: '/github-user-explorer/') it becomes '/github-user-explorer/',
    // so every <Link to="..."> and route match is automatically scoped
    // under the repo subpath without hardcoding it here.
    basename: import.meta.env.BASE_URL,
  }
);
