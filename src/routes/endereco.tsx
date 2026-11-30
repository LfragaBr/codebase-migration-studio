import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Contato";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/endereco")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.comunhao },
      { name: "twitter:image", content: imagens.comunhao },
      { title: "Contato — IP Central de Vilar dos Teles" },
      { name: "description", content: "Fale com a IP Central de Vilar dos Teles: WhatsApp, canais oficiais, secretaria e localização." },
      { property: "og:title", content: "Contato — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Fale com a IP Central de Vilar dos Teles: WhatsApp, canais oficiais, secretaria e localização." },
    ],
  }),
  component: Page,
});
