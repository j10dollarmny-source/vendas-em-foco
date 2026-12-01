import { describe, it, expect } from "vitest";
import { attribute, summarize, verifyCakto, hmacHex, type SaleTracking } from "../lib/attribution";

const empty: SaleTracking = { utm_source: null, utm_medium: null, utm_campaign: null, utm_content: null, utm_term: null, sck: null, src: null, fbclid: null };
const known = { ads: new Map([["120001", { adset_id: "220001", campaign_id: "320001" }]]), adsets: new Map([["220001", "320001"]]), campaigns: new Set(["320001"]) };

describe("atribuição", () => {
  it("sem dados de origem = venda sem atribuição", () => expect(attribute(empty, known).attribution).toBe("none"));
  it("UTM sem id conhecido não é atribuída a anúncio", () => expect(attribute({ ...empty, utm_source: "facebook", utm_content: "criativo-a" }, known).attribution).toBe("utm_unmatched"));
  it("utm_content com id do anúncio atribui ao anúncio", () => expect(attribute({ ...empty, utm_content: "120001" }, known)).toMatchObject({ attribution: "ad", campaign_id: "320001" }));
});

describe("resumo", () => {
  it("reembolso sai da receita líquida e CPA usa só vendas pagas", () => {
    const s = summarize([{ campaign_id: "c", campaign_name: null, adset_id: null, adset_name: null, ad_id: "a", ad_name: null, spend: 20, impressions: 0, reach: 0, clicks: 0, meta_purchases: 0, meta_purchase_value: 0 }],
      [{ amount: 19.9, status: "paid", product_name: null, utm_source: null, attribution: "none", ad_id: null, adset_id: null, campaign_id: null },
       { amount: 19.9, status: "refunded", product_name: null, utm_source: null, attribution: "none", ad_id: null, adset_id: null, campaign_id: null }]);
    expect(s.gross).toBeCloseTo(39.8); expect(s.net).toBeCloseTo(19.9); expect(s.cpa).toBeCloseTo(20); expect(s.confirmed).toBe(1);
  });
});

describe("webhook Cakto", () => {
  it("aceita assinatura válida e recusa inválida ou antiga", async () => {
    const raw = '{"event":"purchase_approved"}';
    const sig = `v1=${await hmacHex("s3cret", `1000.${raw}`)}`;
    expect(await verifyCakto(raw, "s3cret", "1000", sig, 1010)).toBe(true);
    expect(await verifyCakto(raw, "outro", "1000", sig, 1010)).toBe(false);
    expect(await verifyCakto(raw, "s3cret", "1000", sig, 2000)).toBe(false);
  });
  it("sem header, valida pelo campo secret do corpo", async () => {
    expect(await verifyCakto('{"secret":"abc"}', "abc", null, null, 0)).toBe(true);
    expect(await verifyCakto('{"secret":"xyz"}', "abc", null, null, 0)).toBe(false);
  });
});
