from fastapi.testclient import TestClient

from app.api.v1.endpoints.gdp_per_capita import get_service
from app.main import app


class FakeService:
    async def get_gdp_per_capita(self, query):
        return {
            "dataset": "OECD.SDD.NAD/DSD_NAMAIN1@DF_QNA/1.0",
            "requested": query.model_dump(),
            "count": 1,
            "items": [{"country": "JPN", "year": 2023, "value": 42000.0}],
        }


def test_gdp_per_capita_ok():
    app.dependency_overrides[get_service] = lambda: FakeService()
    client = TestClient(app)

    response = client.get("/api/v1/gdp-per-capita", params={"countries": "JPN", "year": 2023})
    assert response.status_code == 200
    assert response.json()["items"][0]["country"] == "JPN"

    app.dependency_overrides.clear()


def test_gdp_per_capita_validation_error():
    client = TestClient(app)
    response = client.get("/api/v1/gdp-per-capita", params={"countries": "JPN"})
    assert response.status_code == 400