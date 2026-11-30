import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/VisiteNos";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/quero-visitar")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.hero },
      { name: "twitter:image", content: imagens.hero },
      { title: "Visite-nos — IP Central de Vilar dos Teles" },
      { name: "description", content: "Tudo o que você precisa saber para o seu primeiro culto: o que esperar, horários, endereço, mapa e perguntas frequentes." },
      { property: "og:title", content: "Visite-nos — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Tudo o que você precisa saber para o seu primeiro culto: o que esperar, horários, endereço, mapa e perguntas frequentes." },
    ],
  }),
  component: Page,
});
