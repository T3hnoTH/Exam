import { RouterProvider } from 'react-router'
import { AuthProvider } from './context/AuthProvider'
import { WatchlistProvider } from './context/WatchlistProvider'
import { RatingsProvider } from './context/RatingsProvider'
import { router } from './router'

export default function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <RatingsProvider>
          <RouterProvider router={router} />
        </RatingsProvider>
      </WatchlistProvider>
    </AuthProvider>
  )
}