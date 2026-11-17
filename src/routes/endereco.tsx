import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Contato";

export const Route = createFileRoute("/endereco")({
  head: () => ({
    meta: [
      { title: "Contato — IP Central de Vilar dos Teles" },
      { name: "description", content: "Fale com a IP Central de Vilar dos Teles: WhatsApp, canais oficiais, secretaria e localização." },
      { property: "og:title", content: "Contato — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Fale com a IP Central de Vilar dos Teles: WhatsApp, canais oficiais, secretaria e localização." },
    ],
  }),
  component: Page,
});
