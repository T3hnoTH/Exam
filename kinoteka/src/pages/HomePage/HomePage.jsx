import { useEffect, useState } from 'react'
import { FILMS_URL } from '../../api/endpoints'
import FilmCard from '../../components/FilmCard/FilmCard'
import FilmFilters from '../../components/FilmFilters/FilmFilters'
import styles from './HomePage.module.css'

const INITIAL_FILTERS = {
  search: '',
  director: 'all',
  sort: 'old',
}

export default function HomePage() {
  const [films, setFilms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  useEffect(() => {
    let active = true

    async function loadFilms() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(FILMS_URL)
        if (!response.ok) {
          throw new Error(`Помилка сервера (${response.status})`)
        }
        const data = await response.json()
        if (active) {
          setFilms(data)
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Невідома помилка')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    loadFilms()

    return () => {
      active = false
    }
  }, [])

  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  function handleReset() {
    setFilters(INITIAL_FILTERS)
  }

  if (isLoading) {
    return <p className={styles.status}>⏳ Завантажуємо фільми...</p>
  }

  if (error) {
    return (
      <p className={styles.error}>
        ⚠️ Не вдалося завантажити фільми: {error}
      </p>
    )
  }

  const query = filters.search.trim().toLowerCase()

  const filteredFilms = films.filter((film) => {
    const matchesSearch =
      !query || film.title.toLowerCase().includes(query)

    let matchesDirector = true
    if (filters.director === 'Hayao Miyazaki') {
      matchesDirector = film.director === 'Hayao Miyazaki'
    } else if (filters.director === 'Isao Takahata') {
      matchesDirector = film.director === 'Isao Takahata'
    } else if (filters.director === 'other') {
      matchesDirector =
        film.director !== 'Hayao Miyazaki' &&
        film.director !== 'Isao Takahata'
    }

    return matchesSearch && matchesDirector
  })

  const sortedFilms = [...filteredFilms].sort((a, b) => {
    if (filters.sort === 'new') {
      return Number(b.release_date) - Number(a.release_date)
    }
    if (filters.sort === 'rating') {
      return Number(b.rt_score) - Number(a.rt_score)
    }
    return Number(a.release_date) - Number(b.release_date)
  })

  return (
    <section>
      <h1 className={styles.heading}>Фільми студії Ghibli</h1>

      <FilmFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      <p className={styles.counter}>
        Знайдено: {sortedFilms.length} з {films.length}
      </p>

      {sortedFilms.length === 0 ? (
        <p className={styles.empty}>🔍 Нічого не знайдено</p>
      ) : (
        <div className={styles.grid}>
          {sortedFilms.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  )
}