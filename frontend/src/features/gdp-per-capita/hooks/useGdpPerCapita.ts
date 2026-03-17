import { useEffect, useState } from "react";
import { fetchGdpPerCapita } from "../api/fetchGdpPerCapita";
import type { GdpPerCapitaQuery, GdpPerCapitaResponse } from "../model/types";

export function useGdpPerCapita(query: GdpPerCapitaQuery) {
  const [data, setData] = useState<GdpPerCapitaResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchGdpPerCapita(query, controller.signal);
        setData(result);
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [
    query.accept_language,
    query.countries.join(","),
    query.end_year,
    query.limit,
    query.sort_by,
    query.sort_order,
    query.start_year,
    query.year
  ]);

  return { data, loading, error };
}