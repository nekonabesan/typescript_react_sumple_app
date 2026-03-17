type Kpi = {
  label: string;
  value: string;
  diff: string;
};

const kpis: Kpi[] = [
  { label: "対象国", value: "38", diff: "+2" },
  { label: "データセット", value: "124", diff: "+5" },
  { label: "最新更新", value: "2024-07-22", diff: "today" }
];

const bars = [35, 52, 44, 60, 48, 72, 66, 58, 75, 63, 81, 69];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">OECD Data Dashboard</h1>
            <p className="mt-2 text-slate-600">統計データ可視化（ダミー表示）</p>
          </div>
          <a href="/gdp-per-capita" className="text-sm text-blue-600 hover:underline">
            GDP per Capita ページ
          </a>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-3">
          {kpis.map((kpi) => (
            <article
              key={kpi.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm text-slate-500">{kpi.label}</p>
              <p className="mt-2 text-2xl font-semibold">{kpi.value}</p>
              <p className="mt-1 text-xs text-emerald-600">{kpi.diff}</p>
            </article>
          ))}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Monthly Trend (Dummy)</h2>
          <div className="grid h-64 grid-cols-12 items-end gap-2">
            {bars.map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-blue-500/80"
                  style={{ height: `${v * 2}px` }}
                  aria-label={`bar-${i + 1}`}
                />
                <span className="text-[10px] text-slate-500">{i + 1}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}