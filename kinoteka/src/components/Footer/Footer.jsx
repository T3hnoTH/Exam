import styles from './Footer.module.css'

export default function Footer({ author }) {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        © {year} · {author} · дані: Studio Ghibli API
      </div>
    </footer>
  )
}