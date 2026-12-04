import { createFileRoute } from "@tanstack/react-router";

// Agenda pública oficial da igreja. Somente leitura, sem dados privados.
const AGENDA_URL =
  "https://calendar.google.com/calendar/ical/ipbcentralvilar.calendario%40gmail.com/public/basic.ics";
const CACHE_MS = 5 * 60 * 1000;
let cache: { texto: string; em: number } | null = null;

export const Route = createFileRoute("/api/public/agenda")({
  server: {
    handlers: {
      GET: async () => {
        const headers = {
          "Content-Type": "text/calendar; charset=utf-8",
          "Cache-Control": "public, max-age=300",
        };
        if (cache && Date.now() - cache.em < CACHE_MS) return new Response(cache.texto, { headers });
        try {
          const r = await fetch(AGENDA_URL, { signal: AbortSignal.timeout(10000) });
          if (!r.ok) throw new Error(`Google Agenda respondeu ${r.status}`);
          const texto = await r.text();
          if (!texto.includes("BEGIN:VCALENDAR")) throw new Error("Resposta não é um calendário");
          cache = { texto, em: Date.now() };
          return new Response(texto, { headers });
        } catch (erro) {
          console.error("Falha ao buscar a agenda oficial:", erro);
          if (cache) return new Response(cache.texto, { headers });
          return new Response("Agenda oficial indisponível", { status: 502 });
        }
      },
    },
  },
});
