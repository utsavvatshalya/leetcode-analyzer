import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import styles from './Card.module.css'

const COLORS = { Easy: '#00b8a3', Medium: '#ffc01e', Hard: '#ef4743' }

export default function DifficultyChart({ profile }) {
  const solved = profile.solved || {}
  const data = [
    { name: 'Easy', value: solved.easy || 0 },
    { name: 'Medium', value: solved.medium || 0 },
    { name: 'Hard', value: solved.hard || 0 },
  ].filter(d => d.value > 0)

  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>Difficulty distribution</span>
        <span className={styles.sub}>{total} total</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={72} dataKey="value" strokeWidth={0}>
              {data.map(d => <Cell key={d.name} fill={COLORS[d.name]} />)}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 6 }}
              formatter={(v, n) => [`${v} (${Math.round(v/total*100)}%)`, n]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {data.map(d => (
            <div key={d.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: COLORS[d.name] }}>{d.name}</span>
                <span style={{ fontSize: 13, color: '#888' }}>{d.value} ({Math.round(d.value/total*100)}%)</span>
              </div>
              <div style={{ height: 4, background: '#2a2a2a', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ width: `${Math.round(d.value/total*100)}%`, height: '100%', background: COLORS[d.name], borderRadius: 99 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
