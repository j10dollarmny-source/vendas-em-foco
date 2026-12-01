// Pure helpers shared by the Cakto webhook, the dashboard and tests.
export type Attribution = "ad" | "adset" | "campaign" | "utm_unmatched" | "none";

export type SaleTracking = {
  utm_source: string | null; utm_medium: string | null; utm_campaign: string | null;
  utm_content: string | null; utm_term: string | null; sck: string | null; src: string | null; fbclid: string | null;
};

const candidates = (v: string | null) => (v ? v.split(/[|:]/).map((s) => s.trim()).filter(Boolean) : []);

/** Links a sale to a Meta object only when a UTM value equals a known synced id. */
export function attribute(
  t: SaleTracking,
  known: { ads: Map<string, { adset_id: string | null; campaign_id: string | null }>; adsets: Map<string, string | null>; campaigns: Set<string> },
): { attribution: Attribution; ad_id: string | null; adset_id: string | null; campaign_id: string | null } {
  const fields = [t.utm_content, t.utm_term, t.utm_campaign, t.utm_medium, t.sck, t.src];
  for (const f of fields) for (const c of candidates(f)) {
    const ad = known.ads.get(c);
    if (ad) return { attribution: "ad", ad_id: c, adset_id: ad.adset_id, campaign_id: ad.campaign_id };
  }
  for (const f of fields) for (const c of candidates(f)) {
    if (known.adsets.has(c)) return { attribution: "adset", ad_id: null, adset_id: c, campaign_id: known.adsets.get(c) ?? null };
  }
  for (const f of fields) for (const c of candidates(f)) {
    if (known.campaigns.has(c)) return { attribution: "campaign", ad_id: null, adset_id: null, campaign_id: c };
  }
  const hasAny = Object.values(t).some((v) => v && v.trim());
  return { attribution: hasAny ? "utm_unmatched" : "none", ad_id: null, adset_id: null, campaign_id: null };
}

export const HANDLED_EVENTS = ["purchase_approved", "refund", "chargeback", "subscription_canceled"] as const;

export function statusForEvent(event: string, dataStatus: string | null): string {
  if (event === "purchase_approved") return "paid";
  if (event === "refund") return "refunded";
  if (event === "chargeback") return "chargedback";
  if (event === "subscription_canceled") return "canceled";
  return dataStatus ?? "unknown";
}

export async function hmacHex(key: string, msg: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/** Cakto: header X-Cakto-Signature = v1=HMAC_SHA256(secret, `${ts}.${rawBody}`), 5 min tolerance; fallback body.secret. */
export async function verifyCakto(raw: string, secret: string, ts: string | null, sig: string | null, nowSec: number): Promise<boolean> {
  if (ts && sig) {
    if (!/^\d+$/.test(ts) || Math.abs(nowSec - Number(ts)) > 300) return false;
    const expected = `v1=${await hmacHex(secret, `${ts}.${raw}`)}`;
    return sig.split(",").some((s) => safeEqual(s.trim(), expected));
  }
  try {
    const body = JSON.parse(raw) as { secret?: unknown };
    return typeof body.secret === "string" && safeEqual(body.secret, secret);
  } catch { return false; }
}

export type InsightRow = { campaign_id: string | null; campaign_name: string | null; adset_id: string | null; adset_name: string | null; ad_id: string; ad_name: string | null; spend: number; impressions: number; reach: number; clicks: number; meta_purchases: number; meta_purchase_value: number };
export type SaleRow = { amount: number; status: string; product_name: string | null; utm_source: string | null; attribution: string; ad_id: string | null; adset_id: string | null; campaign_id: string | null };

const APPROVED = new Set(["paid", "refunded", "chargedback", "canceled"]);
const REVERSED = new Set(["refunded", "chargedback"]);

export function summarize(ins: InsightRow[], sales: SaleRow[]) {
  const spend = ins.reduce((s, r) => s + r.spend, 0);
  const metaPurchases = ins.reduce((s, r) => s + r.meta_purchases, 0);
  const metaValue = ins.reduce((s, r) => s + r.meta_purchase_value, 0);
  const approved = sales.filter((s) => APPROVED.has(s.status));
  const gross = approved.reduce((s, r) => s + r.amount, 0);
  const refunds = approved.filter((s) => REVERSED.has(s.status)).reduce((s, r) => s + r.amount, 0);
  const confirmed = sales.filter((s) => s.status === "paid").length;
  const attributed = sales.filter((s) => s.status === "paid" && ["ad", "adset", "campaign"].includes(s.attribution)).length;
  const net = gross - refunds;
  return {
    spend, metaPurchases, metaValue, metaRoas: spend > 0 ? metaValue / spend : null,
    confirmed, attributed, gross, refunds, net,
    cpa: confirmed > 0 ? spend / confirmed : null,
    roas: spend > 0 ? net / spend : null,
    profit: net - spend,
  };
}

type Group = { key: string; name: string; spend: number; impressions: number; clicks: number; metaPurchases: number; sales: number; revenue: number };

/** Groups spend and UTM-attributed paid sales by campaign, adset or ad. */
export function groupBy(level: "campaign" | "adset" | "ad", ins: InsightRow[], sales: SaleRow[]): Group[] {
  const m = new Map<string, Group>();
  const get = (key: string, name: string) => { let g = m.get(key); if (!g) { g = { key, name, spend: 0, impressions: 0, clicks: 0, metaPurchases: 0, sales: 0, revenue: 0 }; m.set(key, g); } return g; };
  for (const r of ins) {
    const key = (level === "ad" ? r.ad_id : level === "adset" ? r.adset_id : r.campaign_id) ?? "?";
    const name = (level === "ad" ? r.ad_name : level === "adset" ? r.adset_name : r.campaign_name) ?? key;
    const g = get(key, name);
    g.spend += r.spend; g.impressions += r.impressions; g.clicks += r.clicks; g.metaPurchases += r.meta_purchases;
  }
  for (const s of sales) {
    if (s.status !== "paid") continue;
    const key = level === "ad" ? s.ad_id : level === "adset" ? s.adset_id : s.campaign_id;
    if (!key) continue;
    const g = get(key, m.get(key)?.name ?? key);
    g.sales += 1; g.revenue += s.amount;
  }
  return [...m.values()].sort((a, b) => b.spend - a.spend);
}

export function groupSales(by: "product" | "source", sales: SaleRow[]) {
  const labels: Record<string, string> = { ad: "Anúncio identificado", adset: "Conjunto identificado", campaign: "Campanha identificada", utm_unmatched: "UTM sem anúncio identificado", none: "Venda sem atribuição" };
  const m = new Map<string, { name: string; sales: number; revenue: number; refunds: number }>();
  for (const s of sales) {
    if (!APPROVED.has(s.status)) continue;
    const name = by === "product" ? s.product_name ?? "Sem produto" : `${labels[s.attribution] ?? s.attribution}${s.utm_source ? ` · ${s.utm_source}` : ""}`;
    const g = m.get(name) ?? { name, sales: 0, revenue: 0, refunds: 0 };
    if (s.status === "paid") { g.sales += 1; g.revenue += s.amount; }
    if (REVERSED.has(s.status)) g.refunds += s.amount;
    m.set(name, g);
  }
  return [...m.values()].sort((a, b) => b.revenue - a.revenue);
}
