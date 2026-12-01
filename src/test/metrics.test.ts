import { describe, it, expect } from "vitest";
import { rowMetrics, verdict, buildUtmUrl } from "../lib/metrics";

const r = (spend: number, sales: number) => ({ id: "1", campaign: "c", adset: "a", creative: "x", spend, sales });
describe("métricas", () => {
  it("faturamento = vendas × preço", () => expect(rowMetrics(r(10, 5), 19.9).revenue).toBeCloseTo(99.5));
  it("custo por venda = investimento ÷ vendas", () => expect(rowMetrics(r(10, 5), 19.9).cpa).toBeCloseTo(2));
  it("criativo sem vendas com gasto deve ser pausado", () => expect(verdict(r(10, 0), 19.9)).toBe("pausar"));
  it("criativo com lucro deve ser escalado", () => expect(verdict(r(10, 3), 19.9)).toBe("escalar"));
  it("link recebe UTMs", () => expect(buildUtmUrl("https://site.com/ebook", { source: "facebook", medium: "cpc", campaign: "Ebook Junho", content: "Criativo C", term: "" })).toBe("https://site.com/ebook?utm_source=facebook&utm_medium=cpc&utm_campaign=ebook-junho&utm_content=criativo-c"));
});
