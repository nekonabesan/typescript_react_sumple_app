import type { GdpPerCapitaItem } from "../../features/gdp-per-capita/model/types";

type Props = {
  items: GdpPerCapitaItem[];
};

export default function GdpPerCapitaTable({ items }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-600">
            <th className="px-3 py-2">Country</th>
            <th className="px-3 py-2">Year</th>
            <th className="px-3 py-2">GDP per Capita</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={`${item.country}-${item.year}`} className="border-b border-slate-100">
              <td className="px-3 py-2 font-medium">{item.country}</td>
              <td className="px-3 py-2">{item.year}</td>
              <td className="px-3 py-2">{item.value.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}