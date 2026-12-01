import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { buildUtmUrl, rowMetrics, verdict, type CreativeRow } from "@/lib/metrics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rastro — painel de vendas por criativo" },
      { name: "description", content: "Veja qual campanha, conjunto e criativo do Meta Ads gerou cada venda e quanto lucro trouxe." },
      { property: "og:title", content: "Rastro — painel de vendas por criativo" },
      { property: "og:description", content: "Veja qual criativo do Meta Ads gerou cada venda e quanto lucro trouxe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const initial: CreativeRow[] = [
  { id: "a", campaign: "Ebook — Conversão", adset: "Público aberto", creative: "Criativo A", spend: 10, sales: 3 },
  { id: "b", campaign: "Ebook — Conversão", adset: "Público aberto", creative: "Criativo B", spend: 10, sales: 0 },
  { id: "c", campaign: "Ebook — Conversão", adset: "Interesses", creative: "Criativo C", spend: 10, sales: 5 },
];
const badge = { escalar: "bg-success/15 text-success", pausar: "bg-destructive/15 text-destructive", observar: "bg-muted text-muted-foreground" };
const input = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function Index() {
  const [price, setPrice] = useState(19.9);
  const [rows, setRows] = useState<CreativeRow[]>(initial);
  const [utm, setUtm] = useState({ base: "https://seusite.com/ebook", source: "facebook", medium: "cpc", campaign: "Ebook Conversao", content: "Criativo A", term: "" });
  const [copied, setCopied] = useState(false);

  const totals = rows.reduce((t, r) => { const m = rowMetrics(r, price); return { spend: t.spend + r.spend, sales: t.sales + r.sales, revenue: t.revenue + m.revenue }; }, { spend: 0, sales: 0, revenue: 0 });
  const profit = totals.revenue - totals.spend;
  const best = [...rows].sort((a, b) => rowMetrics(b, price).profit - rowMetrics(a, price).profit)[0];
  const maxRev = Math.max(1, ...rows.map((r) => rowMetrics(r, price).revenue));
  const url = buildUtmUrl(utm.base, utm);
  const update = (id: string, k: keyof CreativeRow, v: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [k]: k === "spend" || k === "sales" ? Math.max(0, Number(v) || 0) : v } : r)));

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Rastro · Meta Ads</p>
            <h1 className="text-2xl font-semibold tracking-tight">Vendas por criativo</h1>
          </div>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            Preço do produto
            <input aria-label="Preço do produto" type="number" step="0.01" value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))} className={`${input} w-28`} />
          </label>
        </header>

        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[["Investimento", brl(totals.spend)], ["Vendas", String(totals.sales)], ["Faturamento", brl(totals.revenue)], ["Lucro", brl(profit)]].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{l}</p>
              <p className={`mt-2 text-2xl font-semibold ${l === "Lucro" ? (profit >= 0 ? "text-success" : "text-destructive") : ""}`}>{v}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium">Criativos</h2>
              <button onClick={() => setRows((rs) => [...rs, { id: String(Date.now()), campaign: "Nova campanha", adset: "Conjunto", creative: `Criativo ${rs.length + 1}`, spend: 0, sales: 0 }])} className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">+ Adicionar criativo</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="text-left text-muted-foreground">
                  <tr>{["Campanha / conjunto", "Criativo", "Investimento", "Vendas", "Faturamento", "Custo/venda", "ROAS", "Ação"].map((h) => <th key={h} className="pb-2 pr-3 font-normal">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r) => { const m = rowMetrics(r, price); const v = verdict(r, price); return (
                    <tr key={r.id} className="border-t border-border">
                      <td className="py-2 pr-3"><input aria-label="Campanha" className="w-full bg-transparent" value={r.campaign} onChange={(e) => update(r.id, "campaign", e.target.value)} /><input aria-label="Conjunto" className="w-full bg-transparent text-xs text-muted-foreground" value={r.adset} onChange={(e) => update(r.id, "adset", e.target.value)} /></td>
                      <td className="pr-3"><input aria-label="Criativo" className="w-28 bg-transparent font-medium" value={r.creative} onChange={(e) => update(r.id, "creative", e.target.value)} /></td>
                      <td className="pr-3"><input aria-label={`Investimento ${r.creative}`} type="number" className="w-20 rounded bg-muted px-2 py-1" value={r.spend} onChange={(e) => update(r.id, "spend", e.target.value)} /></td>
                      <td className="pr-3"><input aria-label={`Vendas ${r.creative}`} type="number" className="w-16 rounded bg-muted px-2 py-1" value={r.sales} onChange={(e) => update(r.id, "sales", e.target.value)} /></td>
                      <td className="pr-3">{brl(m.revenue)}</td>
                      <td className="pr-3">{m.cpa === null ? "—" : brl(m.cpa)}</td>
                      <td className="pr-3">{m.roas === null ? "—" : `${m.roas.toFixed(2)}x`}</td>
                      <td><span className={`rounded-full px-2 py-0.5 text-xs capitalize ${badge[v]}`}>{v}</span></td>
                    </tr>); })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-medium">Faturamento por criativo</h2>
            {best && <p className="mt-1 text-sm text-muted-foreground">Melhor resultado: <span className="text-foreground">{best.creative}</span></p>}
            <div className="mt-5 space-y-4">
              {rows.map((r) => { const rev = rowMetrics(r, price).revenue; return (
                <div key={r.id}>
                  <div className="mb-1 flex justify-between text-sm"><span>{r.creative}</span><span className="text-muted-foreground">{brl(rev)}</span></div>
                  <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${(rev / maxRev) * 100}%` }} /></div>
                </div>); })}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-border bg-card p-5">
          <h2 className="font-medium">Gerador de link com UTM</h2>
          <p className="mt-1 text-sm text-muted-foreground">Use um link diferente em cada criativo para saber de onde veio cada venda.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {([["base", "Link da página"], ["source", "Origem (utm_source)"], ["medium", "Mídia (utm_medium)"], ["campaign", "Campanha (utm_campaign)"], ["content", "Criativo (utm_content)"], ["term", "Conjunto (utm_term)"]] as const).map(([k, l]) => (
              <label key={k} className="text-sm text-muted-foreground">{l}<input className={`${input} mt-1 text-foreground`} value={utm[k]} onChange={(e) => setUtm({ ...utm, [k]: e.target.value })} /></label>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <code data-testid="utm-url" className="min-w-0 truncate rounded-md bg-muted px-3 py-2 text-sm">{url || "Link inválido"}</code>
            <button disabled={!url} onClick={() => { void navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">{copied ? "Copiado!" : "Copiar link"}</button>
          </div>
        </section>
      </div>
    </div>
  );
}
