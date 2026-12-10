import { useEffect, useState } from 'react'
import { RatingsContext } from './ratings-context'

const RATINGS_KEY = 'ghibli_my_ratings_v1'

function loadRatings() {
  try {
    const raw = localStorage.getItem(RATINGS_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function RatingsProvider({ children }) {
  const [ratings, setRatings] = useState(loadRatings)

  useEffect(() => {
    try {
      localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings))
    } catch {
      // Игнорируем ошибки хранилища
    }
  }, [ratings])

  function getRating(filmId) {
    return ratings[filmId] || 0
  }

  function setRating(filmId, value) {
    if (!filmId) return
    setRatings((prev) => {
      if (value <= 0) {
        const next = { ...prev }
        delete next[filmId]
        return next
      }
      return { ...prev, [filmId]: value }
    })
  }

  return (
    <RatingsContext.Provider value={{ ratings, getRating, setRating }}>
      {children}
    </RatingsContext.Provider>
  )
}