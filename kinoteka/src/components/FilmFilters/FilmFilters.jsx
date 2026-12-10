import styles from './FilmFilters.module.css'

export default function FilmFilters({ filters, onChange, onReset }) {
  return (
    <div className={styles.panel}>
      <label className={styles.field}>
        <span>Пошук за назвою</span>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={onChange}
          placeholder="Наприклад: totoro"
        />
      </label>

      <label className={styles.field}>
        <span>Режисер</span>
        <select
          name="director"
          value={filters.director}
          onChange={onChange}
        >
          <option value="all">Усі режисери</option>
          <option value="Hayao Miyazaki">Хаяо Міядзакі</option>
          <option value="Isao Takahata">Ісао Такахата</option>
          <option value="other">Інші режисери</option>
        </select>
      </label>

      <label className={styles.field}>
        <span>Сортування</span>
        <select
          name="sort"
          value={filters.sort}
          onChange={onChange}
        >
          <option value="old">Спочатку старі</option>
          <option value="new">Спочатку нові</option>
          <option value="rating">За рейтингом (від найвищого)</option>
        </select>
      </label>

      <button type="button" onClick={onReset} className={styles.resetBtn}>
        Скинути
      </button>
    </div>
  )
}