from __future__ import annotations

from typing import Any

import httpx


class OecdClient:
    async def fetch_csv(
        self,
        url: str,
        params: dict[str, Any],
        headers: dict[str, str],
        timeout: float = 30.0,
    ) -> str:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(url, params=params, headers=headers)
            response.raise_for_status()
            return response.text