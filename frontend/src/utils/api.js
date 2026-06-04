import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

export const fetchDashboard = (username) =>
  api.get(`/leetcode/${username}/dashboard`).then(r => r.data)

export const askCoach = (username, question, history = []) =>
  api.post('/coach/ask', { username, question, history }).then(r => r.data)

export default api
