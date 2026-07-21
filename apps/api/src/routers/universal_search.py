from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.services.platform_ai_engine import PlatformAIEngine

router = APIRouter(prefix="/universal-search", tags=["Universal Semantic Search Engine"])

class SearchQuerySchema(BaseModel):
    query: str

@router.post("/query")
async def execute_search(payload: SearchQuerySchema):
    results = PlatformAIEngine.execute_universal_semantic_search(payload.query)
    return {"success": True, "search_results": results}
