import Card from "../../atoms/Card/Card";
import Loading from "../../atoms/Loading/Loading";
import { useGdpPerCapita } from "../../features/gdp-per-capita/hooks/useGdpPerCapita";
import type { GdpPerCapitaQuery } from "../../features/gdp-per-capita/model/types";
import GdpPerCapitaTable from "../../molecules/GdpPerCapitaTable/GdpPerCapitaTable";

type Props = {
  query: GdpPerCapitaQuery;
};

export default function GdpPerCapitaPanel({ query }: Props) {
  const { data, loading, error } = useGdpPerCapita(query);

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold">GDP per Capita</h2>

      {loading && <Loading lines={8} />}

      {!loading && error && (
        <p className="rounded bg-rose-50 p-3 text-sm text-rose-700">{error}</p>
      )}

      {!loading && !error && data && (
        <>
          <p className="mb-3 text-xs text-slate-500">
            dataset: {data.dataset} / count: {data.count}
          </p>
          <GdpPerCapitaTable items={data.items} />
        </>
      )}
    </Card>
  );
}