import { Link } from 'react-router'
import { useWatchlist } from '../../context/useWatchlist'
import styles from './WatchlistPage.module.css'

export default function WatchlistPage() {
  const { items, remove } = useWatchlist()

  return (
    <section>
      <h1 className={styles.heading}>Хочу подивитись</h1>

      {items.length === 0 ? (
        <div className={styles.emptyBox}>
          <p className={styles.emptyText}>Список порожній</p>
          <Link to="/" className={styles.catalogLink}>
            Перейти до каталогу фільмів
          </Link>
        </div>
      ) : (
        <ul className={styles.list}>
          {items.map((film) => (
            <li key={film.id} className={styles.item}>
              <Link to={`/film/${film.id}`} className={styles.thumbLink}>
                <img
                  src={film.image}
                  alt={film.title}
                  className={styles.thumb}
                />
              </Link>

              <div className={styles.info}>
                <Link to={`/film/${film.id}`} className={styles.title}>
                  {film.title}
                </Link>
                <p className={styles.meta}>
                  {film.release_date} · {film.director}
                </p>
              </div>

              <button
                type="button"
                onClick={() => remove(film.id)}
                className={styles.removeBtn}
              >
                Прибрати
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}