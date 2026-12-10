import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../../context/useAuth'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectTo = location.state?.from || '/watchlist'

  function validate() {
    const errors = {}
    if (!username.trim()) {
      errors.username = 'Введіть логін'
    }
    if (!password) {
      errors.password = 'Введіть пароль'
    } else if (password.length < 6) {
      errors.password = 'Пароль — щонайменше 6 символів'
    }
    return errors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setServerError('')

    const errors = validate()
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      await login(username, password)
      navigate(redirectTo, { replace: true })
    } catch {
      setServerError('Неправильний логін або пароль')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.box}>
      <h1 className={styles.heading}>Вхід</h1>

      <p className={styles.hint}>
        Тестовий акаунт: логін <code>emilys</code>, пароль <code>emilyspass</code>
      </p>

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="login-username">Логін</label>
          <input
            id="login-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
          {fieldErrors.username && (
            <span className={styles.err}>{fieldErrors.username}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="login-password">Пароль</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          {fieldErrors.password && (
            <span className={styles.err}>{fieldErrors.password}</span>
          )}
        </div>

        {serverError && <p className={styles.serverErr}>{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.submitBtn}
        >
          {isSubmitting ? 'Входимо...' : 'Увійти'}
        </button>
      </form>
    </section>
  )
}