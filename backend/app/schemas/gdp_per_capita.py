from __future__ import annotations

from typing import Any

import httpx
from datetime import datetime
from enum import Enum

from pydantic import BaseModel, Field


class SortBy(str, Enum):
    value = "value"
    country = "country"
    year = "year"


class SortOrder(str, Enum):
    asc = "asc"
    desc = "desc"


class Attributes(str, Enum):
    none = "none"
    dsd = "dsd"
    msd = "msd"
    all = "all"


class Measures(str, Enum):
    none = "none"
    all = "all"


class GdpPerCapitaItem(BaseModel):
    country: str
    year: int
    value: float


class GdpPerCapitaQuery(BaseModel):
    countries: list[str] = Field(min_length=1)
    year: int | None = None
    start_year: int | None = None
    end_year: int | None = None
    sort_by: SortBy = SortBy.value
    sort_order: SortOrder = SortOrder.desc
    attributes: Attributes = Attributes.dsd
    measures: Measures = Measures.all
    updated_after: datetime | None = None
    accept_language: str = "en"
    limit: int = Field(default=200, ge=1, le=1000)


class GdpPerCapitaResponse(BaseModel):
    dataset: str
    requested: GdpPerCapitaQuery
    count: int
    items: list[GdpPerCapitaItem]