import { useRatings } from '../../context/useRatings'
import styles from './RatingStars.module.css'

export default function RatingStars({ filmId }) {
  const { getRating, setRating } = useRatings()
  const current = getRating(filmId)

  function handleClick(star) {
    // Повторный клик по той же звезде сбрасывает оценку
    setRating(filmId, current === star ? 0 : star)
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Моя оцінка:</span>
      <div className={styles.stars} role="group" aria-label="Моя оцінка від 1 до 5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= current
          return (
            <button
              key={star}
              type="button"
              onClick={() => handleClick(star)}
              className={`${styles.starBtn} ${filled ? styles.filled : ''}`}
              aria-label={`Оцінити на ${star} з 5`}
              aria-pressed={filled}
            >
              {filled ? '★' : '☆'}
            </button>
          )
        })}
      </div>
      {current > 0 && <span className={styles.value}>{current}/5</span>}
    </div>
  )
}