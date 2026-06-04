import styles from './StatCards.module.css'

export default function StatCards({ profile }) {
  const solved = profile.solved || {}
  const total = solved.all || (solved.easy + solved.medium + solved.hard) || 0

  const cards = [
    { label: 'Total solved', value: total, sub: 'problems' },
    { label: 'Easy', value: solved.easy ?? '—', sub: 'problems', color: 'easy' },
    { label: 'Medium', value: solved.medium ?? '—', sub: 'problems', color: 'medium' },
    { label: 'Hard', value: solved.hard ?? '—', sub: 'problems', color: 'hard' },
    { label: 'Acceptance', value: profile.acceptance_rate ? `${profile.acceptance_rate}%` : '—', sub: 'avg first pass' },
    { label: 'LeetCode rank', value: profile.ranking ? `#${profile.ranking.toLocaleString()}` : '—', sub: 'global' },
  ]

  return (
    <div className={styles.grid}>
      {cards.map(c => (
        <div key={c.label} className={styles.card}>
          <div className={styles.label}>{c.label}</div>
          <div className={`${styles.value} ${c.color ? styles[c.color] : ''}`}>{c.value}</div>
          <div className={styles.sub}>{c.sub}</div>
        </div>
      ))}
    </div>
  )
}
