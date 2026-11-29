import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Programacoes";

export const Route = createFileRoute("/programacoes")({
  head: () => ({
    meta: [
      { title: "Programações — IP Central de Vilar dos Teles" },
      { name: "description", content: "Programações fixas da igreja: Café com Deus na feira, Culto Matutino, Escola Bíblica Dominical, Culto Vespertino, Culto da Família e PGs." },
      { property: "og:title", content: "Programações — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Programações fixas da igreja: Café com Deus na feira, Culto Matutino, Escola Bíblica Dominical, Culto Vespertino, Culto da Família e PGs." },
    ],
  }),
  component: Page,
});
