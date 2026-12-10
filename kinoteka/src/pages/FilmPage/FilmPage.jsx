import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getFilmUrl } from '../../api/endpoints'
import WatchButton from '../../components/WatchButton/WatchButton'
import RatingStars from '../../components/RatingStars/RatingStars'
import styles from './FilmPage.module.css'

function formatRuntime(minutesStr) {
  const totalMinutes = Number(minutesStr)
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) {
    return `${minutesStr} хв`
  }
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `${minutes} хв`
  return `${hours} год ${minutes} хв`
}

export default function FilmPage() {
  const { id } = useParams()
  const [film, setFilm] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadFilm() {
      setIsLoading(true)
      setNotFound(false)
      setError(null)

      try {
        const response = await fetch(getFilmUrl(id))
        if (response.status === 404) {
          if (active) setNotFound(true)
          return
        }
        if (!response.ok) {
          throw new Error(`Помилка сервера (${response.status})`)
        }
        const data = await response.json()
        if (!data || !data.id) {
          if (active) setNotFound(true)
          return
        }
        if (active) setFilm(data)
      } catch (err) {
        if (active) setError(err.message || 'Невідома помилка')
      } finally {
        if (active) setIsLoading(false)
      }
    }

    loadFilm()

    return () => {
      active = false
    }
  }, [id])

  if (isLoading) {
    return <p className={styles.status}>⏳ Завантажуємо фільм...</p>
  }

  if (notFound) {
    return (
      <div className={styles.card}>
        <h1>Фільм не знайдено</h1>
        <Link to="/" className={styles.backLink}>
          ← До всіх фільмів
        </Link>
      </div>
    )
  }

  if (error || !film) {
    return (
      <div className={styles.card}>
        <p className={styles.error}>
          ⚠️ Не вдалося завантажити фільм: {error || 'Помилка'}
        </p>
        <Link to="/" className={styles.backLink}>
          ← До всіх фільмів
        </Link>
      </div>
    )
  }

  return (
    <article className={styles.article}>
      <Link to="/" className={styles.backLink}>
        ← До всіх фільмів
      </Link>

      {film.movie_banner && (
        <img
          src={film.movie_banner}
          alt={film.title}
          className={styles.banner}
        />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <WatchButton film={film} />
        <RatingStars filmId={film.id} />
      </div>
      <div style={{ marginBottom: '18px' }}>
            <WatchButton film={film} />
      </div>

      <div className={styles.content}>
        <img
          src={film.image}
          alt={film.title}
          className={styles.poster}
        />

        <div className={styles.details}>
          <h1 className={styles.title}>{film.title}</h1>
          <p className={styles.origTitle}>
            {film.original_title} ({film.original_title_romanised})
          </p>

          <dl className={styles.meta}>
            <div>
              <dt>Режисер</dt>
              <dd>{film.director}</dd>
            </div>
            <div>
              <dt>Продюсер</dt>
              <dd>{film.producer}</dd>
            </div>
            <div>
              <dt>Рік</dt>
              <dd>{film.release_date}</dd>
            </div>
            <div>
              <dt>Тривалість</dt>
              <dd>{formatRuntime(film.running_time)}</dd>
            </div>
            <div>
              <dt>Рейтинг</dt>
              <dd>🍅 {film.rt_score}%</dd>
            </div>
          </dl>

          <p className={styles.description}>{film.description}</p>
        </div>
      </div>
    </article>
  )
}