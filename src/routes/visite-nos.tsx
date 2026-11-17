import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/visite-nos")({
  beforeLoad: () => {
    throw redirect({ to: "/quero-visitar", replace: true });
  },
});
