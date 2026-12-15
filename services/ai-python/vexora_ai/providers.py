import httpx
from .settings import settings
async def complete(provider, model, messages):
    async with httpx.AsyncClient(timeout=90) as client:
        if provider == "groq":
            if not settings.groq_api_key: raise ValueError("Groq is not configured")
            model = model or "llama-3.3-70b-versatile"
            r = await client.post("https://api.groq.com/openai/v1/chat/completions", headers={"Authorization": "Bearer " + settings.groq_api_key}, json={"model": model, "messages": messages})
            r.raise_for_status(); return r.json()["choices"][0]["message"]["content"], model
        if provider == "gemini":
            if not settings.gemini_api_key: raise ValueError("Gemini is not configured")
            model = model or "gemini-2.5-flash"
            contents = [{"role": "model" if m["role"] == "assistant" else "user", "parts": [{"text": m["content"]}]} for m in messages if m["role"] != "system"]
            system = next((m["content"] for m in messages if m["role"] == "system"), "")
            r = await client.post("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", params={"key": settings.gemini_api_key}, json={"systemInstruction": {"parts": [{"text": system}]} if system else None, "contents": contents})
            r.raise_for_status(); return "".join(p.get("text", "") for p in r.json()["candidates"][0]["content"]["parts"]), model
    raise ValueError("Unsupported provider")
