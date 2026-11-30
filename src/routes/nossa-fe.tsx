import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/NossaFe";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/nossa-fe")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.escritura },
      { name: "twitter:image", content: imagens.escritura },
      { title: "Nossa Doutrina Reformada — IP Central de Vilar dos Teles" },
      { name: "description", content: "A doutrina reformada em cinco afirmações (5 Solas), a Confissão de Westminster, os Catecismos e os credos ecumênicos." },
      { property: "og:title", content: "Nossa Doutrina Reformada — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "A doutrina reformada em cinco afirmações (5 Solas), a Confissão de Westminster, os Catecismos e os credos ecumênicos." },
    ],
  }),
  component: Page,
});
