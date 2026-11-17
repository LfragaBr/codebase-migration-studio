import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/AcoesSociais";

export const Route = createFileRoute("/acoes-sociais")({
  head: () => ({
    meta: [
      { title: "Ações Sociais — IP Central de Vilar dos Teles" },
      { name: "description", content: "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Brechó — e como ajudar." },
      { property: "og:title", content: "Ações Sociais — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Brechó — e como ajudar." },
    ],
  }),
  component: Page,
});
