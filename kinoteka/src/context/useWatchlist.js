import { useContext } from 'react'
import { WatchlistContext } from './watchlist-context'

export function useWatchlist() {
  const ctx = useContext(WatchlistContext)
  if (!ctx) {
    throw new Error('useWatchlist має використовуватися всередині WatchlistProvider')
  }
  return ctx
}