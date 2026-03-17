import { useMemo, useState } from "react";
import type { GdpPerCapitaQuery } from "../features/gdp-per-capita/model/types";
import GdpPerCapitaPanel from "../organisms/GdpPerCapitaPanel/GdpPerCapitaPanel";
import Card from "../atoms/Card/Card";

export default function GdpPerCapitaPage() {
  const [countriesText, setCountriesText] = useState("JPN,USA,DEU");
  const [year, setYear] = useState(2023);

  const query = useMemo<GdpPerCapitaQuery>(() => {
    const countries = countriesText
      .split(",")
      .map((v) => v.trim().toUpperCase())
      .filter(Boolean);

    return {
      countries: countries.length > 0 ? countries : ["JPN"],
      year,
      sort_by: "value",
      sort_order: "desc",
      limit: 100,
      accept_language: "en"
    };
  }, [countriesText, year]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">GDP per Capita Viewer</h1>
            <p className="mt-1 text-slate-600">Backend API: /api/v1/gdp-per-capita</p>
          </div>
          <a href="/" className="text-sm text-blue-600 hover:underline">
            ダッシュボードへ戻る
          </a>
        </header>

        <Card className="mb-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm">
              Countries (comma separated)
              <input
                className="rounded border border-slate-300 px-3 py-2"
                value={countriesText}
                onChange={(e) => setCountriesText(e.target.value)}
                placeholder="JPN,USA,DEU"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Year
              <input
                className="rounded border border-slate-300 px-3 py-2"
                type="number"
                min={1900}
                max={2100}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
              />
            </label>
          </div>
        </Card>

        <GdpPerCapitaPanel query={query} />
      </div>
    </main>
  );
}