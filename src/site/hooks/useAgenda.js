import { useEffect, useState } from "react";
import { parseAgenda } from "@/site/utils/ical";

// A rota server-side funciona no Lovable; no GitHub Pages ela não existe.
// Nesse caso, usamos o ICS real incorporado ao build pelo workflow de deploy.
const API_ICS_URL = "/api/public/agenda";
const STATIC_ICS_URL = `${import.meta.env.BASE_URL}agenda.ics`;
const VALIDADE = 5 * 60 * 1000;
const TIMEOUT = 15000;

let memoria = null;
let pendente = null;

const buscarTexto = async (url) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const resposta = await fetch(url, {
      cache: "no-store",
      credentials: "same-origin",
      signal: controller.signal,
      headers: { Accept: "text/calendar,text/plain,*/*" },
    });
    if (!resposta.ok) throw new Error(`Agenda HTTP ${resposta.status} em ${url}`);
    const texto = await resposta.text();
    if (!/BEGIN:VCALENDAR/i.test(texto) || !/BEGIN:VEVENT/i.test(texto)) {
      throw new Error(`A resposta de ${url} não contém eventos iCalendar; possível fallback HTML ou agenda vazia.`);
    }
    const eventos = parseAgenda(texto);
    if (!eventos.length) {
      throw new Error(`O iCalendar de ${url} foi recebido, mas nenhum evento pôde ser interpretado.`);
    }
    return eventos;
  } finally {
    clearTimeout(timeout);
  }
};

const carregar = () => {
  if (memoria && Date.now() - memoria.em < VALIDADE) {
    return Promise.resolve(memoria.eventos);
  }

  pendente ??= (async () => {
    let erroApi;
    try {
      const eventos = await buscarTexto(API_ICS_URL);
      memoria = { eventos, em: Date.now() };
      return eventos;
    } catch (erro) {
      erroApi = erro;
    }

    try {
      const eventos = await buscarTexto(STATIC_ICS_URL);
      memoria = { eventos, em: Date.now() };
      return eventos;
    } catch (erroEstatico) {
      throw new Error(
        `Não foi possível carregar a agenda oficial. API: ${erroApi?.message ?? "indisponível"}. Arquivo estático: ${erroEstatico?.message ?? "indisponível"}.`
      );
    }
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
        .catch((erro) => {
          console.error("[Agenda] Falha ao carregar calendário oficial:", erro);
          if (ativo) {
            setEstado((atual) => ({
              ...atual,
              status: atual.eventos.length ? "ok" : "erro",
              agora: Date.now(),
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
