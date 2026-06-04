import { useParams, useNavigate } from 'react-router-dom'
import { useDashboard } from '../hooks/useDashboard'
import StatCards from '../components/dashboard/StatCards'
import TopicChart from '../components/dashboard/TopicChart'
import DifficultyChart from '../components/dashboard/DifficultyChart'
import ContestChart from '../components/dashboard/ContestChart'
import Recommendations from '../components/dashboard/Recommendations'
import ReadinessScore from '../components/dashboard/ReadinessScore'
import AICoach from '../components/dashboard/AICoach'
import styles from './DashboardPage.module.css'

export default function DashboardPage() {
  const { username } = useParams()
  const navigate = useNavigate()
  const { data, loading, error } = useDashboard(username)

  if (loading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
        <p className={styles.loadingText}>Fetching LeetCode data for <strong>{username}</strong>…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.center}>
        <div className={styles.errorBox}>
          <p className={styles.errorTitle}>Could not load profile</p>
          <p className={styles.errorMsg}>{error}</p>
          <button className={styles.backBtn} onClick={() => navigate('/')}>← Try another username</button>
        </div>
      </div>
    )
  }

  if (!data) return null

  const { profile, topics, contests, recommendations, readiness, weak_topics } = data

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backLink} onClick={() => navigate('/')}>← LeetCode Analyzer</button>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{username[0].toUpperCase()}</div>
          <div>
            <div className={styles.username}>{username}</div>
            <div className={styles.ranking}>
              {profile.ranking ? `Rank #${profile.ranking.toLocaleString()}` : 'Unranked'}
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <StatCards profile={profile} />

        <div className={styles.grid2}>
          <DifficultyChart profile={profile} />
          <TopicChart topics={topics} />
        </div>

        <div className={styles.grid2}>
          <ReadinessScore readiness={readiness} weakTopics={weak_topics} />
          <Recommendations items={recommendations} />
        </div>

        {contests?.history?.length > 0 && (
          <ContestChart contests={contests} />
        )}

        <AICoach username={username} />
      </main>
    </div>
  )
}
