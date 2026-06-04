from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.services.ai_coach_service import ask_coach
from app.services.leetcode_service import get_user_profile, get_topic_stats
from app.services.recommendation_service import detect_weak_topics, calculate_readiness_score
from app.core.config import settings

router = APIRouter()


class Message(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class CoachRequest(BaseModel):
    username: str
    question: str
    history: Optional[List[Message]] = []


@router.post("/ask")
async def coach_ask(req: CoachRequest):
    if not settings.ANTHROPIC_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="AI Coach is not configured. Add ANTHROPIC_API_KEY to .env to enable it."
        )
    try:
        profile = await get_user_profile(req.username)
        if not profile:
            raise HTTPException(status_code=404, detail=f"User '{req.username}' not found")

        topics = await get_topic_stats(req.username)
        weak = detect_weak_topics(topics)
        readiness = calculate_readiness_score(topics)

        history = [{"role": m.role, "content": m.content} for m in (req.history or [])]

        answer = await ask_coach(
            question=req.question,
            profile=profile,
            topic_stats=topics,
            weak_topics=weak,
            readiness=readiness,
            conversation_history=history,
        )
        return {"answer": answer}
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))
