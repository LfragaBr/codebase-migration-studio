import { useEffect, useState } from "react";
import { parseAgenda } from "@/site/utils/ical";

// O Google publica o calendário em iCalendar, mas não libera CORS para o
// navegador. Os proxies abaixo permitem a leitura em hospedagem estática.
const GOOGLE_ICS_URL =
  "https://calendar.google.com/calendar/ical/ipbcentralvilar.calendario%40gmail.com/public/basic.ics";
const PROXIES = [
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
];
const LOCAL_ICS_URL = `${import.meta.env.BASE_URL}agenda.ics`;
const VALIDADE = 5 * 60 * 1000;
const TIMEOUT = 12000;

let memoria = null; // { eventos, em }
let pendente = null;

const buscarTexto = async (url) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const resposta = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
      headers: { Accept: "text/calendar,text/plain,*/*" },
    });
    if (!resposta.ok) throw new Error(`Agenda HTTP ${resposta.status}`);
    const texto = await resposta.text();
    if (!texto.includes("BEGIN:VCALENDAR")) {
      throw new Error("A resposta não contém um calendário iCalendar válido.");
    }
    return texto;
  } finally {
    clearTimeout(timeout);
  }
};

const carregar = () => {
  if (memoria && Date.now() - memoria.em < VALIDADE) {
    return Promise.resolve(memoria.eventos);
  }

  pendente ??= (async () => {
    let ultimoErro;

    // Fonte oficial: tenta dois proxies CORS independentes.
    for (const proxy of PROXIES) {
      try {
        const texto = await buscarTexto(proxy(GOOGLE_ICS_URL));
        const eventos = parseAgenda(texto);
        memoria = { eventos, em: Date.now() };
        return eventos;
      } catch (erro) {
        ultimoErro = erro;
      }
    }

    // GitHub Pages não executa /api. O arquivo local é o fallback estático.
    try {
      const texto = await buscarTexto(LOCAL_ICS_URL);
      const eventos = parseAgenda(texto);
      memoria = { eventos, em: Date.now() };
      return eventos;
    } catch (erro) {
      ultimoErro = erro;
    }

    throw ultimoErro ?? new Error("Não foi possível carregar a agenda.");
  })().finally(() => {
    pendente = null;
  });

  return pendente;
};

export const useAgenda = () => {
  const [estado, setEstado] = useState(() => ({
    eventos: memoria?.eventos ?? [],
    status: memoria ? "ok" : "carregando",
    agora: Date.now(),
  }));

  useEffect(() => {
    let ativo = true;

    const atualizar = () =>
      carregar()
        .then((eventos) => {
          if (ativo) setEstado({ eventos, status: "ok", agora: Date.now() });
        })
        .catch(() => {
          if (ativo) {
            setEstado((atual) => ({
              ...atual,
              status: atual.eventos.length ? "ok" : "erro",
            }));
          }
        });

    atualizar();
    const intervalo = setInterval(atualizar, VALIDADE);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  return estado;
};
