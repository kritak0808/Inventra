from fastapi import APIRouter, Depends
from src.services.saas_ai_engine import SaasAIEngine

router = APIRouter(prefix="/release-candidate", tags=["Release Candidate & Deployment Readiness Score"])

@router.get("/readiness-score")
async def get_release_readiness():
    readiness = SaasAIEngine.evaluate_release_readiness()
    tour = SaasAIEngine.get_product_tour_steps()
    return {"success": True, "readiness": readiness, "product_tour": tour}
