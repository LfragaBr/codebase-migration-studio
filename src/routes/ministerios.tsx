import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Ministerios";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/ministerios")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.comunidade },
      { name: "twitter:image", content: imagens.comunidade },
      { title: "Ministérios — IP Central de Vilar dos Teles" },
      { name: "description", content: "Ministérios da igreja: louvor, mídias, transmissão, som, eventos e coral." },
      { property: "og:title", content: "Ministérios — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Ministérios da igreja: louvor, mídias, transmissão, som, eventos e coral." },
    ],
  }),
  component: Page,
});
