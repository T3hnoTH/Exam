import { NavLink, useNavigate } from 'react-router'
import { useWatchlist } from '../../context/useWatchlist'
import { useAuth } from '../../context/useAuth'
import styles from './Header.module.css'

export default function Header({ title = 'Кінотека Ghibli' }) {
  const { count } = useWatchlist()
  const { user, isAuth, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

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

          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <span>Хочу подивитись</span>
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </NavLink>

          {isAuth ? (
            <div className={styles.authBox}>
              <span className={styles.user}>
                👤 {user?.firstName || user?.username}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className={styles.logoutBtn}
              >
                Вийти
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Увійти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}