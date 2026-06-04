import styles from './Recommendations.module.css'

const DIFF_COLORS = { Easy: '#00b8a3', Medium: '#ffc01e', Hard: '#ef4743' }

export default function Recommendations({ items }) {
  if (!items?.length) return null

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Recommended problems</span>
        <span className={styles.sub}>based on your weak topics</span>
      </div>
      <div className={styles.list}>
        {items.map((p, i) => (
          <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className={styles.row}>
            <div className={styles.dot} style={{ background: DIFF_COLORS[p.difficulty] || '#888' }} />
            <div className={styles.info}>
              <div className={styles.problemTitle}>{p.title}</div>
              <div className={styles.meta}>{p.topic} · {p.difficulty}</div>
            </div>
            <div className={styles.arrow}>→</div>
          </a>
        ))}
      </div>
    </div>
  )
}
