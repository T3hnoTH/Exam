import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '16px',
        padding: '32px',
        textAlign: 'center',
      }}
    >
      <h1 style={{ marginTop: 0 }}>404 · Сторінку не знайдено</h1>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '12px',
          fontWeight: 600,
          color: '#4f46e5',
          textDecoration: 'none',
        }}
      >
        ← На головну
      </Link>
    </div>
  )
}