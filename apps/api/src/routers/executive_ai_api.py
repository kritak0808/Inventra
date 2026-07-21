from fastapi import APIRouter, Depends
from pydantic import BaseModel
from src.services.executive_ai_engine import ExecutiveAIEngine

router = APIRouter(prefix="/executive-ai", tags=["Executive AI Decision Intelligence & Board Reports"])

class BoardReportQuerySchema(BaseModel):
    prompt: str

@router.get("/board-report")
async def generate_board_report():
    report = ExecutiveAIEngine.generate_boardroom_report()
    return {"success": True, "report": report}

@router.post("/query")
async def executive_nl_query(payload: BoardReportQuerySchema):
    result = ExecutiveAIEngine.process_executive_nl_query(payload.prompt)
    return {"success": True, "query_result": result}
