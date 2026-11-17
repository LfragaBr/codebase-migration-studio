import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IP Central de Vilar dos Teles — Igreja Presbiteriana do Brasil" },
      { name: "description", content: "Portal da Igreja Presbiteriana Central de Vilar dos Teles: cultos, doutrina reformada, ministérios, ações sociais e como visitar." },
      { property: "og:title", content: "IP Central de Vilar dos Teles — Igreja Presbiteriana do Brasil" },
      { property: "og:description", content: "Portal da Igreja Presbiteriana Central de Vilar dos Teles: cultos, doutrina reformada, ministérios, ações sociais e como visitar." },
    ],
  }),
  component: Page,
});
