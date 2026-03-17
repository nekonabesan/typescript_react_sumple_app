export type SortBy = "value" | "country" | "year";
export type SortOrder = "asc" | "desc";

export type GdpPerCapitaItem = {
  country: string;
  year: number;
  value: number;
};

export type GdpPerCapitaQuery = {
  countries: string[];
  year?: number;
  start_year?: number;
  end_year?: number;
  sort_by?: SortBy;
  sort_order?: SortOrder;
  limit?: number;
  accept_language?: string;
};

export type GdpPerCapitaResponse = {
  dataset: string;
  requested: {
    countries: string[];
    year?: number | null;
    start_year?: number | null;
    end_year?: number | null;
    sort_by: SortBy;
    sort_order: SortOrder;
    limit: number;
    accept_language: string;
  };
  count: number;
  items: GdpPerCapitaItem[];
};