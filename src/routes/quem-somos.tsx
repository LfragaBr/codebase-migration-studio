import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/QuemSomos";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos — IP Central de Vilar dos Teles" },
      { name: "description", content: "História da IP Central de Vilar dos Teles, a denominação presbiteriana, liderança, missão e valores." },
      { property: "og:title", content: "Quem Somos — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "História da IP Central de Vilar dos Teles, a denominação presbiteriana, liderança, missão e valores." },
    ],
  }),
  component: Page,
});
