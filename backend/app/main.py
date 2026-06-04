from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import users, leetcode, recommendations, ai_coach

app = FastAPI(
    title="LeetCode Performance Analyzer",
    description="Analyze your LeetCode progress, find weak areas, and get personalized recommendations.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(leetcode.router, prefix="/api/leetcode", tags=["leetcode"])
app.include_router(recommendations.router, prefix="/api/recommendations", tags=["recommendations"])
app.include_router(ai_coach.router, prefix="/api/coach", tags=["ai-coach"])


@app.get("/")
def root():
    return {"message": "LeetCode Analyzer API", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}
