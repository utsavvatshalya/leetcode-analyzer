from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def list_users():
    # Extend this with DB later for saved profiles
    return {"message": "User management — extend with DB for saved profiles"}
