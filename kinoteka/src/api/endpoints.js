const USE_BACKUP = false

const BASE_URL = USE_BACKUP ? '/backup' : 'https://ghibliapi.vercel.app'
const EXTENSION = USE_BACKUP ? '.json' : ''

export const FILMS_URL = `${BASE_URL}/films${EXTENSION}`

export function getFilmUrl(id) {
  return `${BASE_URL}/films/${id}${EXTENSION}`
}

export const LOGIN_URL = 'https://dummyjson.com/auth/login'