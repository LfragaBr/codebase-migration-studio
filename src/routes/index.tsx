import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Home";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.hero },
      { name: "twitter:image", content: imagens.hero },
      { title: "IP Central de Vilar dos Teles — Igreja Presbiteriana do Brasil" },
      { name: "description", content: "Portal da Igreja Presbiteriana Central de Vilar dos Teles: cultos, doutrina reformada, ministérios, ações sociais e como visitar." },
      { property: "og:title", content: "IP Central de Vilar dos Teles — Igreja Presbiteriana do Brasil" },
      { property: "og:description", content: "Portal da Igreja Presbiteriana Central de Vilar dos Teles: cultos, doutrina reformada, ministérios, ações sociais e como visitar." },
    ],
  }),
  component: Page,
});
