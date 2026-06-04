import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './LandingPage.module.css'

export default function LandingPage() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = username.trim()
    if (trimmed) navigate(`/u/${trimmed}`)
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.badge}>Spotify Wrapped · but for LeetCode</div>
        <h1 className={styles.title}>
          Know exactly where<br />
          you stand for <span className={styles.accent}>placements</span>
        </h1>
        <p className={styles.sub}>
          Enter your LeetCode username. Get instant analysis of your weak topics,
          interview readiness score, personalized problem recommendations, and an AI coach.
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            className={styles.input}
            type="text"
            placeholder="your LeetCode username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            autoFocus
          />
          <button className={styles.btn} type="submit" disabled={!username.trim()}>
            Analyze →
          </button>
        </form>
        <p className={styles.hint}>No login required. Uses public LeetCode data.</p>
      </div>

      <div className={styles.features}>
        {FEATURES.map(f => (
          <div key={f.title} className={styles.featureCard}>
            <div className={styles.featureIcon}>{f.icon}</div>
            <div className={styles.featureTitle}>{f.title}</div>
            <div className={styles.featureDesc}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const FEATURES = [
  { icon: '📊', title: 'Topic Breakdown', desc: 'See exactly how many problems you\'ve solved per topic and which ones are dragging you down.' },
  { icon: '🎯', title: 'Weak Area Detection', desc: 'Automatically identifies your weakest topics compared to placement benchmarks.' },
  { icon: '🔗', title: 'Smart Recommendations', desc: 'Get a curated list of problems to solve next, ordered by impact on your readiness.' },
  { icon: '🤖', title: 'AI Coach', desc: 'Ask anything — "Why am I stuck at 1450?" — and get a personalized answer based on your data.' },
  { icon: '🏆', title: 'Readiness Score', desc: 'A single score out of 100 that tells you how ready you are for product-company interviews.' },
  { icon: '📈', title: 'Contest Tracking', desc: 'Track your contest rating over time and see your growth trajectory.' },
]
