import type { GdpPerCapitaQuery, GdpPerCapitaResponse } from "../model/types";

const ENDPOINT = "/api/v1/gdp-per-capita";

export async function fetchGdpPerCapita(
  query: GdpPerCapitaQuery,
  signal?: AbortSignal
): Promise<GdpPerCapitaResponse> {
  const params = new URLSearchParams();

  for (const country of query.countries) {
    params.append("countries", country);
  }

  if (query.year !== undefined) params.set("year", String(query.year));
  if (query.start_year !== undefined) params.set("start_year", String(query.start_year));
  if (query.end_year !== undefined) params.set("end_year", String(query.end_year));
  if (query.sort_by) params.set("sort_by", query.sort_by);
  if (query.sort_order) params.set("sort_order", query.sort_order);
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.accept_language) params.set("accept_language", query.accept_language);

  const response = await fetch(`${ENDPOINT}?${params.toString()}`, {
    method: "GET",
    signal
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error: ${response.status} ${text}`);
  }

  return (await response.json()) as GdpPerCapitaResponse;
}