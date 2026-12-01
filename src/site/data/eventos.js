import dayjs from "dayjs";
import "dayjs/locale/pt-br";

// ─────────────────────────────────────────────────────────────
// EVENTOS — datas fixas para demonstração do
// calendário. São EXEMPLOS PROVISÓRIOS: substitua pela agenda
// oficial. Campos: titulo, categoria, data (dayjs), descricao.
// ─────────────────────────────────────────────────────────────

export const categorias = [
  "Todos",
  "Culto Especial",
  "Conferência",
  "Ação Social",
  "Mocidade",
  "Família",
];

// Base estável: as prévias e o calendário não mudam de data entre
// a primeira renderização e a navegação. Substitua pela agenda oficial.
const base = dayjs("2026-11-30").locale("pt-br");

export const eventos = [
  {
    id: "ev-1",
    titulo: "Conferência Reformada — Sola Scriptura",
    categoria: "Conferência",
    data: base.add(12, "day").hour(19).minute(30),
    descricao:
      "Evento ilustrativo — aguardando agenda oficial: conferência de abertura sobre a autoridade das Escrituras.",
    provisorio: true,
  },
  {
    id: "ev-2",
    titulo: "Mutirão da Diaconia",
    categoria: "Ação Social",
    data: base.add(19, "day").hour(9).minute(0),
    descricao:
      "Evento ilustrativo — aguardando agenda oficial: manhã de serviço prático em favor de famílias do bairro.",
    provisorio: true,
  },
  {
    id: "ev-3",
    titulo: "Noite de Oração pela Cidade",
    categoria: "Culto Especial",
    data: base.add(26, "day").hour(19).minute(30),
    descricao:
      "Evento ilustrativo — aguardando agenda oficial: culto especial de intercessão por Vilar dos Teles e São João de Meriti.",
    provisorio: true,
  },
  {
    id: "ev-4",
    titulo: "Encontro de Mocidade",
    categoria: "Mocidade",
    data: base.add(8, "day").hour(18).minute(0),
    descricao:
      "Evento ilustrativo — aguardando agenda oficial: noite de comunhão, estudo e louvor dos jovens da UMP.",
    provisorio: true,
  },
  {
    id: "ev-5",
    titulo: "Café dos Casais",
    categoria: "Família",
    data: base.add(33, "day").hour(15).minute(0),
    descricao:
      "Evento ilustrativo — aguardando agenda oficial: tarde de comunhão para casais e famílias da igreja.",
    provisorio: true,
  },
];
