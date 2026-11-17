import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Eventos";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos — IP Central de Vilar dos Teles" },
      { name: "description", content: "Calendário de eventos da igreja: conferências, cultos especiais, ações sociais e encontros dos ministérios." },
      { property: "og:title", content: "Eventos — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Calendário de eventos da igreja: conferências, cultos especiais, ações sociais e encontros dos ministérios." },
    ],
  }),
  component: Page,
});
