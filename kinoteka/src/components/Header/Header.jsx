import { NavLink } from 'react-router'
import styles from './Header.module.css'

export default function Header({ title = 'Кінотека Ghibli' }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>🎬 {title}</div>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Фільми
          </NavLink>
        </nav>
      </div>
    </header>
  )
}