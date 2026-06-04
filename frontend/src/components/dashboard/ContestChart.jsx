import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import styles from './Card.module.css'

export default function ContestChart({ contests }) {
  const history = (contests?.history || [])
    .map(c => ({
      name: c.contest?.title?.replace('Weekly Contest ', 'WC ').replace('Biweekly Contest ', 'BC ') || '',
      rating: Math.round(c.rating),
      rank: c.ranking,
    }))

  const current = contests?.ranking?.rating ? Math.round(contests.ranking.rating) : null

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Contest rating history</span>
        {current && <span className={styles.sub}>current: <strong style={{ color: '#f5a623' }}>{current}</strong></span>}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={history} margin={{ left: 0, right: 12, top: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis dataKey="name" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fill: '#888', fontSize: 11 }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6 }}
            labelStyle={{ color: '#888', fontSize: 12 }}
            formatter={(v) => [v, 'Rating']}
          />
          <Line type="monotone" dataKey="rating" stroke="#f5a623" strokeWidth={2} dot={{ r: 3, fill: '#f5a623' }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
