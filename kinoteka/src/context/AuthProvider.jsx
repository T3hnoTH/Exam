import { useEffect, useState } from 'react'
import { LOGIN_URL } from '../api/endpoints'
import { AuthContext } from './auth-context'

const AUTH_KEY = 'ghibli_auth_user_v1'

function loadUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(AUTH_KEY)
      }
    } catch {

    }
  }, [user])

  async function login(username, password) {
    const response = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.trim(),
        password,
      }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.message || 'Неправильний логін або пароль')
    }

    const authUser = {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      token: data.accessToken || data.token || null,
    }

    setUser(authUser)
    return authUser
  }

  function logout() {
    setUser(null)
  }

  const value = {
    user,
    isAuth: Boolean(user),
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}