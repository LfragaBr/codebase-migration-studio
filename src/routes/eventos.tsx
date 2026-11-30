import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Eventos";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.comunhao },
      { name: "twitter:image", content: imagens.comunhao },
      { title: "Eventos — IP Central de Vilar dos Teles" },
      { name: "description", content: "Calendário de eventos da igreja: conferências, cultos especiais, ações sociais e encontros dos ministérios." },
      { property: "og:title", content: "Eventos — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Calendário de eventos da igreja: conferências, cultos especiais, ações sociais e encontros dos ministérios." },
    ],
  }),
  component: Page,
});
