import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Ministerios";

export const Route = createFileRoute("/ministerios")({
  head: () => ({
    meta: [
      { title: "Ministérios — IP Central de Vilar dos Teles" },
      { name: "description", content: "Ministérios da igreja: louvor, mídias, transmissão, som, eventos e coral." },
      { property: "og:title", content: "Ministérios — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Ministérios da igreja: louvor, mídias, transmissão, som, eventos e coral." },
    ],
  }),
  component: Page,
});
