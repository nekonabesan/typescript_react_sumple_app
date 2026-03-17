from datetime import datetime
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query

from app.schemas.gdp_per_capita import (
    Attributes,
    GdpPerCapitaQuery,
    GdpPerCapitaResponse,
    Measures,
    SortBy,
    SortOrder,
)
from app.services.gdp_per_capita_service import GdpPerCapitaService

router = APIRouter()


def get_service() -> GdpPerCapitaService:
    return GdpPerCapitaService()


@router.get("/gdp-per-capita", response_model=GdpPerCapitaResponse)
async def get_gdp_per_capita(
    countries: Annotated[list[str], Query(..., min_length=1)],
    year: int | None = Query(default=None, ge=1900, le=2100),
    start_year: int | None = Query(default=None, ge=1900, le=2100),
    end_year: int | None = Query(default=None, ge=1900, le=2100),
    sort_by: SortBy = Query(default=SortBy.value),
    sort_order: SortOrder = Query(default=SortOrder.desc),
    attributes: Attributes = Query(default=Attributes.dsd),
    measures: Measures = Query(default=Measures.all),
    updated_after: datetime | None = Query(default=None),
    accept_language: str = Query(default="en"),
    limit: int = Query(default=200, ge=1, le=1000),
    service: GdpPerCapitaService = Depends(get_service),
) -> GdpPerCapitaResponse:
    if year is None and (start_year is None or end_year is None):
        raise HTTPException(
            status_code=400, detail="year もしくは start_year/end_year の指定が必要です。"
        )
    if year is not None and (start_year is not None or end_year is not None):
        raise HTTPException(
            status_code=400, detail="year と start_year/end_year の同時指定はできません。"
        )
    if start_year is not None and end_year is not None and start_year > end_year:
        raise HTTPException(status_code=400, detail="start_year は end_year 以下にしてください。")

    query = GdpPerCapitaQuery(
        countries=countries,
        year=year,
        start_year=start_year,
        end_year=end_year,
        sort_by=sort_by,
        sort_order=sort_order,
        attributes=attributes,
        measures=measures,
        updated_after=updated_after,
        accept_language=accept_language,
        limit=limit,
    )
    return await service.get_gdp_per_capita(query)