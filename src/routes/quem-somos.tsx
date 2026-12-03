import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/QuemSomos";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.interior },
      { name: "twitter:image", content: imagens.interior },
      { title: "Quem Somos — IP Central de Vilar dos Teles" },
      { name: "description", content: "História da IP Central de Vilar dos Teles, a denominação presbiteriana, liderança, doutrina reformada, missão e valores." },
      { property: "og:title", content: "Quem Somos — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "História da IP Central de Vilar dos Teles, a denominação presbiteriana, liderança, doutrina reformada, missão e valores." },
    ],
  }),
  component: Page,
});
