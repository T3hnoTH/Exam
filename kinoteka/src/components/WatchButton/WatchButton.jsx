import { useWatchlist } from '../../context/useWatchlist'
import styles from './WatchButton.module.css'

export default function WatchButton({ film }) {
  const { isInList, toggle } = useWatchlist()
  const active = isInList(film.id)

  return (
    <button
      type="button"
      onClick={() => toggle(film)}
      className={`${styles.btn} ${active ? styles.active : ''}`}
      aria-pressed={active}
    >
      {active ? '✓ У списку' : '🎬 Хочу подивитись'}
    </button>
  )
}