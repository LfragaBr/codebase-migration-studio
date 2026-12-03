import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/contato")({
  beforeLoad: () => {
    throw redirect({ to: "/quero-visitar", hash: "endereco", replace: true });
  },
});
