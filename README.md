# LeetCode Performance Analyzer

> "Spotify Wrapped — but for your LeetCode prep"

Analyze any LeetCode profile: topic breakdown, weak area detection, interview readiness score, personalized recommendations, and an AI coach powered by Claude.

![stack](https://img.shields.io/badge/FastAPI-backend-009688?style=flat-square) ![stack](https://img.shields.io/badge/React-frontend-61dafb?style=flat-square) ![stack](https://img.shields.io/badge/Claude-AI_Coach-f5a623?style=flat-square)

---

## Features

| Feature | Description |
|---|---|
| 📊 Topic Breakdown | Bar chart of problems solved per topic, color-coded by strength |
| 🎯 Weak Area Detection | Automatically flags topics below placement threshold |
| 🔗 Smart Recommendations | Curated problem list based on your weakest topics |
| 🏆 Readiness Score | Score out of 100 with per-topic breakdown |
| 📈 Contest History | Rating chart over your last 20 contests |
| 🤖 AI Coach | Chat with Claude — asks you real questions about your prep |

---

## Tech Stack

- **Backend**: FastAPI + Python (LeetCode GraphQL API, Anthropic SDK)
- **Frontend**: React + Vite + Recharts + React Router
- **AI**: Claude via Anthropic API
- **Deploy**: Docker + Docker Compose (Render / Railway ready)

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/leetcode-analyzer
cd leetcode-analyzer
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env — add your ANTHROPIC_API_KEY
```

### 3. Frontend setup

```bash
cd frontend
npm install
```

### 4. Run locally

**Terminal 1 — backend:**
```bash
cd backend
uvicorn app.main:app --reload
# Runs at http://localhost:8000
# API docs at http://localhost:8000/docs
```

**Terminal 2 — frontend:**
```bash
cd frontend
npm run dev
# Runs at http://localhost:5173
```

### 5. Or use Docker

```bash
# From project root
cp backend/.env.example backend/.env
# Edit backend/.env with your API key

docker-compose up --build
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

---

## Environment Variables

Create `backend/.env`:

```env
ANTHROPIC_API_KEY=sk-ant-...    # Get from console.anthropic.com
DEBUG=true
```

The AI Coach only requires the Anthropic API key. All other features (profile, topics, recommendations, readiness score) work without it.

---

## API Reference

| Endpoint | Description |
|---|---|
| `GET /api/leetcode/{username}/dashboard` | Full dashboard data in one call |
| `GET /api/leetcode/{username}/profile` | Solved count, ranking |
| `GET /api/leetcode/{username}/topics` | Topic-wise problem counts |
| `GET /api/leetcode/{username}/contests` | Contest rating history |
| `POST /api/coach/ask` | AI Coach chat |

Full interactive docs: `http://localhost:8000/docs`

---

## Deployment

### Render (free tier)

1. Push to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Backend: root dir `backend`, build `pip install -r requirements.txt`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Frontend: root dir `frontend`, build `npm run build`, publish `dist`
5. Set `ANTHROPIC_API_KEY` in Render environment variables

### Railway

```bash
npm install -g railway
railway login
railway up
```

---

## Project Structure

```
leetcode-analyzer/
├── backend/
│   ├── app/
│   │   ├── api/              # Route handlers
│   │   ├── services/         # LeetCode GraphQL, recommendations, AI coach
│   │   ├── core/             # Config, settings
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/dashboard/   # All dashboard UI components
│   │   ├── pages/                  # Landing + Dashboard pages
│   │   ├── hooks/                  # useDashboard data hook
│   │   └── utils/                  # API client
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml
```

---

## Roadmap

- [ ] Version 3: Contest rating prediction (linear regression / sklearn)
- [ ] Version 3: Daily progress tracking with DB persistence
- [ ] Version 4: Multi-turn AI Coach with full conversation memory
- [ ] Version 4: Company-wise problem tracker (Google, Amazon, etc.)
- [ ] Compare two users side by side

---

## License

MIT
