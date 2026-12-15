from fastapi import FastAPI, HTTPException
from .schemas import ChatRequest
from .providers import complete
app = FastAPI(title="VEXORA AI Service")
@app.get("/health")
async def health(): return {"status": "ok", "service": "vexora-ai-python"}
@app.post("/v1/chat")
async def chat(body: ChatRequest):
    try:
        answer, model = await complete(body.provider, body.model, [m.model_dump() for m in body.messages])
        return {"provider": body.provider, "model": model, "answer": answer}
    except ValueError as e: raise HTTPException(503, str(e)) from e
    except Exception as e: raise HTTPException(502, "Upstream provider failed") from e
