import styles from './ReadinessScore.module.css'

function scoreColor(s) {
  if (s >= 75) return '#00b8a3'
  if (s >= 50) return '#ffc01e'
  return '#ef4743'
}

export default function ReadinessScore({ readiness, weakTopics }) {
  const { overall, breakdown } = readiness || {}

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Interview readiness</span>
      </div>

      <div className={styles.scoreRow}>
        <div>
          <div className={styles.score} style={{ color: scoreColor(overall) }}>{overall}</div>
          <div className={styles.scoreLabel}>/ 100</div>
        </div>
        <div className={styles.bars}>
          {Object.entries(breakdown || {}).map(([topic, pct]) => (
            <div key={topic} className={styles.barRow}>
              <span className={styles.barLabel}>{topic.replace('Dynamic Programming', 'Dyn. Prog.').replace('Binary Search', 'Bin. Search')}</span>
              <div className={styles.barBg}>
                <div className={styles.barFill} style={{ width: `${pct}%`, background: scoreColor(pct) }} />
              </div>
              <span className={styles.barPct}>{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {weakTopics?.length > 0 && (
        <div className={styles.tip}>
          💡 Focus on <strong>{weakTopics.slice(0, 2).join(' and ')}</strong> — high impact on your score.
        </div>
      )}
    </div>
  )
}
