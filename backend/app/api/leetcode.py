from fastapi import APIRouter, HTTPException
from app.services.leetcode_service import (
    get_user_profile,
    get_topic_stats,
    get_contest_history,
    get_recent_submissions,
)
from app.services.recommendation_service import (
    detect_weak_topics,
    get_recommendations,
    calculate_readiness_score,
)

router = APIRouter()


@router.get("/{username}/profile")
async def user_profile(username: str):
    try:
        profile = await get_user_profile(username)
        if not profile:
            raise HTTPException(status_code=404, detail=f"User '{username}' not found on LeetCode")
        return profile
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/{username}/topics")
async def topic_stats(username: str):
    try:
        return await get_topic_stats(username)
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/{username}/contests")
async def contest_history(username: str):
    try:
        return await get_contest_history(username)
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/{username}/recent")
async def recent_submissions(username: str, limit: int = 20):
    try:
        return await get_recent_submissions(username, limit)
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/{username}/dashboard")
async def full_dashboard(username: str):
    """Single endpoint that returns everything needed for the dashboard."""
    try:
        profile = await get_user_profile(username)
        if not profile:
            raise HTTPException(status_code=404, detail=f"User '{username}' not found on LeetCode")

        topics = await get_topic_stats(username)
        contests = await get_contest_history(username)
        recent = await get_recent_submissions(username, 10)

        weak = detect_weak_topics(topics)
        recommendations = get_recommendations(weak)
        readiness = calculate_readiness_score(topics)

        return {
            "profile": profile,
            "topics": topics,
            "contests": contests,
            "recent_submissions": recent,
            "weak_topics": weak,
            "recommendations": recommendations,
            "readiness": readiness,
        }
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))
