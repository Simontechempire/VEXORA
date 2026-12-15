from fastapi.testclient import TestClient
from vexora_ai.main import app
def test_health():
    r = TestClient(app).get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"
