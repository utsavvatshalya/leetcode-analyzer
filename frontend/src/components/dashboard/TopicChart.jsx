import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import styles from './Card.module.css'

const WEAK_THRESHOLD = 15

export default function TopicChart({ topics }) {
  const entries = Object.entries(topics || {})
    .slice(0, 10)
    .map(([name, count]) => ({
      name: name.length > 14 ? name.slice(0, 13) + '…' : name,
      fullName: name,
      count,
      weak: count < WEAK_THRESHOLD,
    }))

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Topic breakdown</span>
        <span className={styles.sub}>top 10 topics</span>
      </div>
      <div className={styles.legend}>
        <span className={styles.legendDot} style={{ background: '#378ADD' }}></span>
        <span>strong</span>
        <span className={styles.legendDot} style={{ background: '#ef4743', marginLeft: 12 }}></span>
        <span>weak (&lt;15 solved)</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={entries} layout="vertical" margin={{ left: 4, right: 24, top: 4, bottom: 4 }}>
          <XAxis type="number" tick={{ fill: '#888', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#888', fontSize: 12 }} axisLine={false} tickLine={false} width={96} />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6 }}
            labelStyle={{ color: '#e8e8e8' }}
            formatter={(val, _, props) => [val + ' solved', props.payload.fullName]}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {entries.map((e, i) => (
              <Cell key={i} fill={e.weak ? '#ef4743' : '#378ADD'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
