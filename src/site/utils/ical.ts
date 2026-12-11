import dayjs, { type Dayjs } from "dayjs";
import "dayjs/locale/pt-br";

// Leitura da agenda oficial (.ics do Google Agenda) — RFC 5545.
export const FUSO = "America/Sao_Paulo";

export type EventoAgenda = {
  id: string;
  titulo: string;
  categoria: string;
  data: Dayjs; // início no horário de Brasília
  diaTodo: boolean;
  dias: string[]; // YYYY-MM-DD marcados no calendário
  hora: string; // "16:00" ou "Dia todo"
  descricao: string;
  local: string;
  organizacao?: string;
  inicioMs: number;
  fimMs: number;
};

type Prop = { params: Record<string, string>; value: string };

const desdobrar = (texto: string) => texto.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "");

const desescapar = (v: string) =>
  v.replace(/\\([\\,;nN])/g, (_, c: string) => (c === "n" || c === "N" ? "\n" : c));

const lerLinha = (linha: string): [string, Prop] | null => {
  const i = linha.indexOf(":");
  if (i < 0) return null;
  const [nome = "", ...params] = linha.slice(0, i).split(";");
  const p: Record<string, string> = {};
  for (const par of params) {
    const [k, val] = par.split("=");
    if (k) p[k.toUpperCase()] = val ?? "";
  }
  return [nome.toUpperCase(), { params: p, value: linha.slice(i + 1) }];
};

const partesNoFuso = (ms: number) => {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(ms));
  const g = (t: string) => f.find((x) => x.type === t)?.value ?? "00";
  return { data: `${g("year")}-${g("month")}-${g("day")}`, hora: `${g("hour")}:${g("minute")}` };
};

// Brasil sem horário de verão desde 2019: horário local = UTC-3.
const msDeLocal = (y: number, m: number, d: number, h = 0, mi = 0) => Date.UTC(y, m - 1, d, h + 3, mi);

type Instante = { ms: number; diaTodo: boolean; dataLocal: string; horaLocal: string };

const lerData = (p: Prop | undefined): Instante | null => {
  if (!p) return null;
  const m = p.value.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dataLocal = `${m[1]}-${m[2]}-${m[3]}`;
  if (!m[4] || p.params["VALUE"] === "DATE") {
    return { ms: msDeLocal(y, mo, d), diaTodo: true, dataLocal, horaLocal: "" };
  }
  const h = Number(m[4]), mi = Number(m[5]);
  if (m[7]) {
    const ms = Date.UTC(y, mo - 1, d, h, mi);
    const l = partesNoFuso(ms);
    return { ms, diaTodo: false, dataLocal: l.data, horaLocal: l.hora };
  }
  return { ms: msDeLocal(y, mo, d, h, mi), diaTodo: false, dataLocal, horaLocal: `${m[4]}:${m[5]}` };
};

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

const LINHAS_INTERNAS = [/^fonte:/i, /^o documento n[aã]o informa/i, /t[eé]rmino provis[oó]rio/i];

export const limparDescricao = (texto: string) =>
  texto
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>\s*<p[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (s, n: string) => ENTIDADES[n.toLowerCase()] ?? s)
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !LINHAS_INTERNAS.some((r) => r.test(l)))
    .join("\n");

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const REGRAS: [string, string[]][] = [
  ["Mocidade", ["organizacao: ump", "organizacao: upa", "federacao de ump", "federacao de upa", "cineump", "louvorzao"]],
  ["Conferência", ["congresso", "inspirativa", "conferencia", "seminario", "treinamento"]],
  ["Culto Especial", ["culto", "pascoa", "natal", "reforma protestante", "aniversario", "acao de gracas"]],
  ["Ação Social", ["projeto generosidade", "trabalho social", "evangelismo", "doador de sangue"]],
  ["Família", ["organizacao: saf", "organizacao: uph", "federacao de saf", "federacao de uph", "3ª idade", "3a idade", "dia da familia", "dia das maes", "dia dos pais", "dia das criancas"]],
];

export const classificar = (titulo: string, descricao: string) => {
  const t = norm(`${titulo}\n${descricao}`);
  return REGRAS.find(([, termos]) => termos.some((x) => t.includes(x)))?.[0] ?? "Agenda";
};

export const parseAgenda = (ics: string): EventoAgenda[] => {
  const blocos = desdobrar(ics).split("BEGIN:VEVENT").slice(1);
  const eventos: EventoAgenda[] = [];
  for (const bloco of blocos) {
    const props: Record<string, Prop> = {};
    for (const linha of bloco.split("END:VEVENT")[0]!.split("\n")) {
      const r = lerLinha(linha);
      if (r && !props[r[0]]) props[r[0]] = r[1];
    }
    if (props["STATUS"]?.value === "CANCELLED") continue;
    const ini = lerData(props["DTSTART"]);
    if (!ini) continue;
    const fim = lerData(props["DTEND"]);
    const titulo = desescapar(props["SUMMARY"]?.value ?? "").trim() || "Evento";
    const descricao = limparDescricao(desescapar(props["DESCRIPTION"]?.value ?? ""));
    const local = desescapar(props["LOCATION"]?.value ?? "").trim() || "Templo";
    const organizacao = [
      props["ORGANIZER"]?.params?.CN,
      props["ORGANIZER"]?.value,
      props["CATEGORIES"]?.value,
      props["X-ORGANIZATION"]?.value,
      props["X-ORGANIZACAO"]?.value,
    ].filter(Boolean).map((valor) => desescapar(valor)).join(" ");
    const fimMs = fim && fim.ms > ini.ms ? fim.ms : ini.ms + (ini.diaTodo ? 864e5 : 36e5);
    const dias: string[] = [];
    if (ini.diaTodo) {
      for (let d = dayjs(ini.dataLocal), n = 0; n < 366; d = d.add(1, "day"), n++) {
        const ms = msDeLocal(d.year(), d.month() + 1, d.date());
        if (n > 0 && ms >= fimMs) break;
        dias.push(d.format("YYYY-MM-DD"));
      }
    } else dias.push(ini.dataLocal);
    eventos.push({
      id: props["UID"]?.value ?? `${titulo}-${ini.ms}`,
      titulo,
      categoria: classificar(titulo, descricao),
      data: dayjs(ini.diaTodo ? ini.dataLocal : `${ini.dataLocal}T${ini.horaLocal}`).locale("pt-br"),
      diaTodo: ini.diaTodo,
      dias,
      hora: ini.diaTodo ? "Dia todo" : ini.horaLocal,
      descricao,
      local,
      organizacao,
      inicioMs: ini.ms,
      fimMs,
    });
  }
  return eventos.sort((a, b) => a.inicioMs - b.inicioMs);
};

export const proximosEventos = (lista: EventoAgenda[], agora: number, limite: number, categoria = "Todos") =>
  lista
    .filter((e) => e.fimMs > agora && (categoria === "Todos" || e.categoria === categoria))
    .slice(0, limite);
