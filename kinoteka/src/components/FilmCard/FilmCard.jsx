import { Link } from 'react-router'
import { useRatings } from '../../context/useRatings'
import WatchButton from '../WatchButton/WatchButton'
import styles from './FilmCard.module.css'

export default function FilmCard({ film }) {
  const { getRating } = useRatings()
  const myRating = getRating(film.id)

  return (
    <article className={styles.card}>
      <Link to={`/film/${film.id}`} className={styles.posterLink}>
        <img
          src={film.image}
          alt={film.title}
          className={styles.poster}
          loading="lazy"
        />
      </Link>

      <div className={styles.body}>
        <div className={styles.score}>
          🍅 {film.rt_score}%
          {myRating > 0 && ` · ⭐ ${myRating}/5`}
        </div>
        <h2 className={styles.title}>
          <Link to={`/film/${film.id}`} className={styles.titleLink}>
            {film.title}
          </Link>
        </h2>
        <p className={styles.meta}>
          {film.release_date} · {film.director}
        </p>
        <WatchButton film={film} />
      </div>
    </article>
  )
}