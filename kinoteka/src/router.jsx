import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage/HomePage'
import FilmPage from './pages/FilmPage/FilmPage'
import LoginPage from './pages/LoginPage/LoginPage'
import WatchlistPage from './pages/WatchlistPage/WatchlistPage'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'film/:id', element: <FilmPage /> },
      { path: 'login', element: <LoginPage /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: 'watchlist', element: <WatchlistPage /> }],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])