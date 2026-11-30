import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Programacoes";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/programacoes")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.cultoVigilia },
      { name: "twitter:image", content: imagens.cultoVigilia },
      { title: "Programações — IP Central de Vilar dos Teles" },
      { name: "description", content: "Programações fixas da igreja: Café com Deus na feira, Culto Matutino, Escola Bíblica Dominical, Culto Vespertino, Culto da Família e PGs." },
      { property: "og:title", content: "Programações — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Programações fixas da igreja: Café com Deus na feira, Culto Matutino, Escola Bíblica Dominical, Culto Vespertino, Culto da Família e PGs." },
    ],
  }),
  component: Page,
});
