import { useEffect, useState } from 'react'
import { WatchlistContext } from './watchlist-context'

const STORAGE_KEY = 'ghibli_watchlist_v1'

function loadList() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function WatchlistProvider({ children }) {
  const [items, setItems] = useState(loadList)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {

    }
  }, [items])

  function isInList(id) {
    return items.some((item) => item.id === id)
  }

  function toggle(film) {
    if (!film || !film.id) return
    setItems((prev) => {
      const exists = prev.some((item) => item.id === film.id)
      if (exists) {
        return prev.filter((item) => item.id !== film.id)
      }
      const compactFilm = {
        id: film.id,
        title: film.title,
        image: film.image,
        release_date: film.release_date,
        director: film.director,
      }
      return [...prev, compactFilm]
    })
  }

  function remove(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const value = {
    items,
    count: items.length,
    isInList,
    toggle,
    remove,
  }

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  )
}