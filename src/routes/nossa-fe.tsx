import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/nossa-fe")({
  beforeLoad: () => {
    throw redirect({ to: "/quem-somos", hash: "nossa-doutrina", replace: true, statusCode: 301 });
  },
});
