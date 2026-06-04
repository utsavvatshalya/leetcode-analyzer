import { useState, useEffect } from 'react'
import { fetchDashboard } from '../utils/api'

export function useDashboard(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return
    setLoading(true)
    setError(null)
    fetchDashboard(username)
      .then(setData)
      .catch(err => setError(err.response?.data?.detail || 'Failed to load data'))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}
