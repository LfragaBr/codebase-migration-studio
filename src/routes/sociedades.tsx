import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/Sociedades";

export const Route = createFileRoute("/sociedades")({
  head: () => ({
    meta: [
      { title: "Sociedades Internas — IP Central de Vilar dos Teles" },
      { name: "description", content: "Sociedades internas da igreja: UCP (crianças), UPA (adolescentes), UMP (mocidade), SAF (mulheres) e UPH (homens)." },
      { property: "og:title", content: "Sociedades Internas — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "Sociedades internas da igreja: UCP (crianças), UPA (adolescentes), UMP (mocidade), SAF (mulheres) e UPH (homens)." },
    ],
  }),
  component: Page,
});
