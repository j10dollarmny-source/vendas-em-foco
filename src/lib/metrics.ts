export type CreativeRow = { id: string; campaign: string; adset: string; creative: string; spend: number; sales: number };

export function rowMetrics(r: CreativeRow, price: number) {
  const revenue = r.sales * price;
  const profit = revenue - r.spend;
  const cpa = r.sales > 0 ? r.spend / r.sales : null;
  const roas = r.spend > 0 ? revenue / r.spend : null;
  return { revenue, profit, cpa, roas };
}

export function verdict(r: CreativeRow, price: number): "escalar" | "pausar" | "observar" {
  const { profit } = rowMetrics(r, price);
  if (r.sales === 0 && r.spend > 0) return "pausar";
  if (profit > 0) return "escalar";
  return "observar";
}

const slug = (v: string) => v.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function buildUtmUrl(base: string, p: { source: string; medium: string; campaign: string; content: string; term: string }) {
  let url: URL;
  try { url = new URL(base); } catch { return ""; }
  const entries: [string, string][] = [["utm_source", p.source], ["utm_medium", p.medium], ["utm_campaign", p.campaign], ["utm_content", p.content], ["utm_term", p.term]];
  for (const [k, v] of entries) if (v.trim()) url.searchParams.set(k, slug(v));
  return url.toString();
}
