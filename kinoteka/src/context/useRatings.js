import { useContext } from 'react'
import { RatingsContext } from './ratings-context'

export function useRatings() {
  const ctx = useContext(RatingsContext)
  if (!ctx) {
    throw new Error('useRatings має використовуватися всередині RatingsProvider')
  }
  return ctx
}