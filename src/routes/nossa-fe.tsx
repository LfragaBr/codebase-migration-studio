import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/NossaFe";

export const Route = createFileRoute("/nossa-fe")({
  head: () => ({
    meta: [
      { title: "Nossa Doutrina Reformada — IP Central de Vilar dos Teles" },
      { name: "description", content: "A doutrina reformada em cinco afirmações (5 Solas), a Confissão de Westminster, os Catecismos e os credos ecumênicos." },
      { property: "og:title", content: "Nossa Doutrina Reformada — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "A doutrina reformada em cinco afirmações (5 Solas), a Confissão de Westminster, os Catecismos e os credos ecumênicos." },
    ],
  }),
  component: Page,
});
