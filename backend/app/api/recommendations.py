from fastapi import APIRouter
from app.services.recommendation_service import get_recommendations, PROBLEM_BANK

router = APIRouter()


@router.get("/topics")
def list_topics():
    return list(PROBLEM_BANK.keys())


@router.get("/{topic}")
def problems_for_topic(topic: str, limit: int = 5):
    return get_recommendations([topic], limit_per_topic=limit)
