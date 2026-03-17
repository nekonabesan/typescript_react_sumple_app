from fastapi import APIRouter

from app.api.v1.endpoints.gdp_per_capita import router as gdp_router

router = APIRouter()
router.include_router(gdp_router)