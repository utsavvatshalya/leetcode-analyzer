import { useState, useRef, useEffect } from 'react'
import { askCoach } from '../../utils/api'
import styles from './AICoach.module.css'

const PROMPTS = [
  'Why am I stuck at my current rating?',
  'Give me a 4-week plan to improve',
  'What should I focus on this week?',
  'Am I ready for product company interviews?',
]

export default function AICoach({ username }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async (text) => {
    if (!text.trim() || loading) return
    const q = text.trim()
    setInput('')

    const userMsg = { role: 'user', content: q }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }))
      const { answer } = await askCoach(username, q, history)
      setMessages(prev => [...prev, { role: 'assistant', content: answer }])
    } catch (err) {
      const detail = err.response?.data?.detail || 'AI Coach unavailable. Make sure ANTHROPIC_API_KEY is set in backend .env'
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ ${detail}`, error: true }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.title}>AI Coach</div>
          <div className={styles.sub}>Personalized advice based on your LeetCode data</div>
        </div>
        <div className={styles.badge}>Powered by Claude</div>
      </div>

      {messages.length === 0 && (
        <div className={styles.prompts}>
          {PROMPTS.map(p => (
            <button key={p} className={styles.promptBtn} onClick={() => send(p)}>{p}</button>
          ))}
        </div>
      )}

      {messages.length > 0 && (
        <div className={styles.chatLog}>
          {messages.map((m, i) => (
            <div key={i} className={`${styles.msg} ${m.role === 'user' ? styles.user : styles.assistant} ${m.error ? styles.error : ''}`}>
              <div className={styles.msgLabel}>{m.role === 'user' ? 'You' : 'Coach'}</div>
              <div className={styles.msgContent}>{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className={`${styles.msg} ${styles.assistant}`}>
              <div className={styles.msgLabel}>Coach</div>
              <div className={styles.typing}><span/><span/><span/></div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      <form className={styles.inputRow} onSubmit={e => { e.preventDefault(); send(input) }}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask anything about your preparation…"
          disabled={loading}
        />
        <button className={styles.sendBtn} type="submit" disabled={!input.trim() || loading}>→</button>
      </form>
    </div>
  )
}
