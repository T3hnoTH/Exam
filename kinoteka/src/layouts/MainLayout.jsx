import { Outlet } from 'react-router'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import styles from './MainLayout.module.css'

export default function MainLayout() {
  return (
    <div className={styles.wrapper}>
      <Header title="Кінотека Ghibli" />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer author="Пономаренко Євген" />
    </div>
  )
}