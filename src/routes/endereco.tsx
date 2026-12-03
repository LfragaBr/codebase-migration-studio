import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/endereco")({
  beforeLoad: () => {
    throw redirect({ to: "/quero-visitar", hash: "endereco", replace: true });
  },
});
