import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lufiy Track — rastreamento de campanhas e vendas" },
      { name: "description", content: "Conecte Meta Ads e Cakto para ver qual anúncio gerou cada venda." },
      { property: "og:title", content: "Lufiy Track" },
      { property: "og:description", content: "Conecte Meta Ads e Cakto para ver qual anúncio gerou cada venda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="max-w-md rounded-xl border border-border bg-card p-6 text-center">
        <h1 className="text-xl font-semibold">Lufiy Track</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          As integrações com Meta Ads e Cakto estão em construção. Nenhum dado é exibido até que as conexões reais estejam ativas.
        </p>
      </div>
    </div>
  );
}
