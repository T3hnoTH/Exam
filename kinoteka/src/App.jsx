import { RouterProvider } from 'react-router'
import { AuthProvider } from './context/AuthProvider'
import { WatchlistProvider } from './context/WatchlistProvider'
import { router } from './router'

export default function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <RouterProvider router={router} />
      </WatchlistProvider>
    </AuthProvider>
  )
}