from __future__ import annotations

import csv
import io
import os
from typing import Any

from app.clients.oecd_client import OecdClient
from app.schemas.gdp_per_capita import GdpPerCapitaItem, GdpPerCapitaQuery, GdpPerCapitaResponse

OECD_BASE_URL = "https://sdmx.oecd.org/public/rest/v2/data/dataflow"
SDMX_CSV_V2 = "application/vnd.sdmx.data+csv; charset=utf-8; version=2"


class GdpPerCapitaService:
    def __init__(self, client: OecdClient | None = None) -> None:
        self.client = client or OecdClient()
        self.agency_id = os.getenv("OECD_AGENCY_ID", "OECD.SDD.NAD")
        self.dataflow_id = os.getenv("OECD_DATAFLOW_ID", "DSD_NAMAIN1@DF_QNA")
        self.version = os.getenv("OECD_DATAFLOW_VERSION", "1.0")

    async def get_gdp_per_capita(self, query: GdpPerCapitaQuery) -> GdpPerCapitaResponse:
        url = f"{OECD_BASE_URL}/{self.agency_id}/{self.dataflow_id}/{self.version}/*"
        params = self._build_params(query)
        headers = {
            "Accept": SDMX_CSV_V2,
            "Accept-Language": query.accept_language,
            "Accept-Encoding": "gzip, deflate, br",
        }

        csv_text = await self.client.fetch_csv(url=url, params=params, headers=headers)
        items = self._parse_csv(csv_text)
        items = self._filter_items(items, query)
        items = self._sort_items(items, query.sort_by.value, query.sort_order.value)[: query.limit]

        return GdpPerCapitaResponse(
            dataset=f"{self.agency_id}/{self.dataflow_id}/{self.version}",
            requested=query,
            count=len(items),
            items=items,
        )

    def _build_params(self, query: GdpPerCapitaQuery) -> dict[str, Any]:
        params: dict[str, Any] = {
            "attributes": query.attributes.value,
            "measures": query.measures.value,
            "c[REF_AREA]": "+".join(c.upper() for c in query.countries),
        }
        if query.year is not None:
            params["c[TIME_PERIOD]"] = str(query.year)
        else:
            params["c[TIME_PERIOD]"] = f"ge:{query.start_year}+le:{query.end_year}"

        if query.updated_after is not None:
            params["updatedAfter"] = query.updated_after.isoformat()

        return params

    def _parse_csv(self, csv_text: str) -> list[GdpPerCapitaItem]:
        reader = csv.DictReader(io.StringIO(csv_text))
        items: list[GdpPerCapitaItem] = []

        for row in reader:
            country = (row.get("REF_AREA") or row.get("LOCATION") or row.get("Country") or "").strip()
            year_str = (row.get("TIME_PERIOD") or row.get("Year") or "").strip()
            value_str = (row.get("OBS_VALUE") or row.get("Value") or "").strip()

            if not country or not year_str or not value_str:
                continue

            try:
                year = int(str(year_str)[:4])
                value = float(value_str)
            except ValueError:
                continue

            items.append(GdpPerCapitaItem(country=country, year=year, value=value))

        return items

    def _filter_items(self, items: list[GdpPerCapitaItem], query: GdpPerCapitaQuery) -> list[GdpPerCapitaItem]:
        country_set = {c.strip().upper() for c in query.countries if c.strip()}
        filtered: list[GdpPerCapitaItem] = []

        for item in items:
            country = item.country.strip().upper()
            if country_set and country not in country_set:
                continue

            if query.year is not None and item.year != query.year:
                continue

            if query.year is None:
                if query.start_year is not None and item.year < query.start_year:
                    continue
                if query.end_year is not None and item.year > query.end_year:
                    continue

            filtered.append(GdpPerCapitaItem(country=country, year=item.year, value=item.value))

        return filtered

    def _sort_items(
        self, items: list[GdpPerCapitaItem], sort_by: str, sort_order: str
    ) -> list[GdpPerCapitaItem]:
        reverse = sort_order == "desc"
        if sort_by == "country":
            return sorted(items, key=lambda x: x.country, reverse=reverse)
        if sort_by == "year":
            return sorted(items, key=lambda x: x.year, reverse=reverse)
        return sorted(items, key=lambda x: x.value, reverse=reverse)