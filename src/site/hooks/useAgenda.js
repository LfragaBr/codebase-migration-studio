import { useEffect, useState } from "react";
import { parseAgenda } from "@/site/utils/ical";

// Busca a agenda oficial pelo servidor do site (evita CORS), renovando a cada 5 min.
const VALIDADE = 5 * 60 * 1000;
let memoria = null; // { eventos, em }
let pendente = null;

const carregar = () => {
  if (memoria && Date.now() - memoria.em < VALIDADE) return Promise.resolve(memoria.eventos);
  pendente ??= fetch("/api/public/agenda")
    .then((r) => {
      if (!r.ok) throw new Error(`Agenda ${r.status}`);
      return r.text();
    })
    .then((t) => {
      memoria = { eventos: parseAgenda(t), em: Date.now() };
      return memoria.eventos;
    })
    .finally(() => {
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
        .then((eventos) => ativo && setEstado({ eventos, status: "ok", agora: Date.now() }))
        .catch(() => ativo && setEstado((s) => ({ ...s, status: s.eventos.length ? "ok" : "erro" })));
    atualizar();
    const t = setInterval(atualizar, VALIDADE);
    return () => {
      ativo = false;
      clearInterval(t);
    };
  }, []);
  return estado;
};
