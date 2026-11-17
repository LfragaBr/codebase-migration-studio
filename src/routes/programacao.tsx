import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/programacao")({
  beforeLoad: () => {
    throw redirect({ to: "/programacoes", replace: true });
  },
});
