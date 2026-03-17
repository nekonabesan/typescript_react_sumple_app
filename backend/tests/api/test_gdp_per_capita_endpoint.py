import pytest

from app.schemas.gdp_per_capita import GdpPerCapitaQuery, SortBy, SortOrder
from app.services.gdp_per_capita_service import GdpPerCapitaService


class DummyClient:
    async def fetch_csv(self, url, params, headers, timeout=30.0):
        return """REF_AREA,TIME_PERIOD,OBS_VALUE
JPN,2023,42000
USA,2023,76000
DEU,2023,55000
FRA,2023,58000
"""


@pytest.mark.asyncio
async def test_get_gdp_per_capita_sorted_desc_by_value():
    service = GdpPerCapitaService(client=DummyClient())
    query = GdpPerCapitaQuery(
        countries=["JPN", "USA", "DEU"],
        year=2023,
        sort_by=SortBy.value,
        sort_order=SortOrder.desc,
        limit=2,
    )

    result = await service.get_gdp_per_capita(query)

    assert result.count == 2
    assert result.items[0].country == "USA"
    assert result.items[1].country == "DEU"


@pytest.mark.asyncio
async def test_get_gdp_per_capita_filters_by_countries():
    service = GdpPerCapitaService(client=DummyClient())
    query = GdpPerCapitaQuery(
        countries=["JPN", "DEU"],
        year=2023,
        sort_by=SortBy.country,
        sort_order=SortOrder.asc,
        limit=100,
    )

    result = await service.get_gdp_per_capita(query)

    assert [item.country for item in result.items] == ["DEU", "JPN"]


@pytest.mark.asyncio
async def test_get_gdp_per_capita_filters_by_countries_and_year():
    service = GdpPerCapitaService(client=DummyClient())
    query = GdpPerCapitaQuery(
        countries=["JPN", "DEU"],
        year=2023,
        sort_by=SortBy.country,
        sort_order=SortOrder.asc,
        limit=100,
    )

    result = await service.get_gdp_per_capita(query)

    assert [item.country for item in result.items] == ["DEU", "JPN"]
    assert all(item.year == 2023 for item in result.items)