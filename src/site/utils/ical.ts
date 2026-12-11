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


const deslocarData = (prop: Prop, dias: number): Prop => {
  const m = prop.value.match(/^(\\d{4})(\\d{2})(\\d{2})(.*)$/);
  if (!m) return prop;
  const data = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + dias));
  const y = String(data.getUTCFullYear()).padStart(4, "0");
  const mo = String(data.getUTCMonth() + 1).padStart(2, "0");
  const d = String(data.getUTCDate()).padStart(2, "0");
  return { ...prop, value: `${y}${mo}${d}${m[4]}` };
};

const ocorrenciasRecorrentes = (
  inicioProp: Prop,
  fimProp: Prop | undefined,
  inicio: Instante,
  fim: Instante | null,
  regraProp: Prop | undefined,
): { inicio: Instante; fimMs: number }[] => {
  const duracao = fim && fim.ms > inicio.ms ? fim.ms - inicio.ms : (inicio.diaTodo ? 864e5 : 36e5);
  if (!regraProp) return [{ inicio, fimMs: inicio.ms + duracao }];

  const regra = Object.fromEntries(
    regraProp.value.split(";").map((parte) => {
      const [chave, ...valor] = parte.split("=");
      return [chave.toUpperCase(), valor.join("=")];
    }),
  ) as Record<string, string>;
  const freq = regra["FREQ"]?.toUpperCase();
  if (!["DAILY", "WEEKLY", "MONTHLY", "YEARLY"].includes(freq ?? "")) {
    return [{ inicio, fimMs: inicio.ms + duracao }];
  }

  const intervalo = Math.max(1, Number(regra["INTERVAL"] || 1));
  const limite = Math.max(1, Number(regra["COUNT"] || 1000));
  const ate = regra["UNTIL"]
    ? lerData({ params: { VALUE: regra["UNTIL"].length === 8 ? "DATE" : "" }, value: regra["UNTIL"] })?.ms
    : undefined;
  const inicioUtc = new Date(Date.UTC(
    Number(inicio.dataLocal.slice(0, 4)),
    Number(inicio.dataLocal.slice(5, 7)) - 1,
    Number(inicio.dataLocal.slice(8, 10)),
  ));
  const diaInicial = inicioUtc.getUTCDay();
  const diasSemana = (regra["BYDAY"]?.split(",").map((v) => v.replace(/^[+-]?\\d+/, "").toUpperCase()) ??
    [["SU", "MO", "TU", "WE", "TH", "FR", "SA"][diaInicial]]) as string[];
  const mapaDias: Record<string, number> = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
  const porDia = diasSemana.map((v) => mapaDias[v]).filter((v) => v !== undefined);
  const porMes = regra["BYMONTH"]?.split(",").map(Number);
  const porDiaMes = regra["BYMONTHDAY"]?.split(",").map(Number);
  const primeiroDiaMs = inicioUtc.getTime();
  const janelaMinima = Date.now() - 366 * 864e5;
  const janelaMaxima = Date.now() + 730 * 864e5;
  const resultado: { inicio: Instante; fimMs: number }[] = [];
  let contagem = 0;

  // Itera por datas civis para preservar o horário local e os parâmetros TZID.
  for (let deslocamento = 0; deslocamento <= 20000; deslocamento++) {
    const data = new Date(primeiroDiaMs + deslocamento * 864e5);
    const ano = data.getUTCFullYear();
    const mes = data.getUTCMonth() + 1;
    const dia = data.getUTCDate();
    const semanas = Math.floor((deslocamento + ((diaInicial + 6) % 7)) / 7);
    const meses = (ano - inicioUtc.getUTCFullYear()) * 12 + (mes - (inicioUtc.getUTCMonth() + 1));
    let corresponde = false;

    if (freq === "DAILY") corresponde = deslocamento % intervalo === 0;
    if (freq === "WEEKLY") corresponde = semanas % intervalo === 0 && porDia.includes(data.getUTCDay());
    if (freq === "MONTHLY") {
      const diaValido = porDiaMes
        ? porDiaMes.some((v) => v > 0 ? dia === v : dia === new Date(Date.UTC(ano, mes, 0)).getUTCDate() + v + 1)
        : dia === inicioUtc.getUTCDate();
      corresponde = meses % intervalo === 0 && diaValido;
    }
    if (freq === "YEARLY") {
      const mesesValidos = porMes ?? [inicioUtc.getUTCMonth() + 1];
      const diaValido = porDiaMes
        ? porDiaMes.some((v) => v > 0 ? dia === v : dia === new Date(Date.UTC(ano, mes, 0)).getUTCDate() + v + 1)
        : dia === inicioUtc.getUTCDate();
      corresponde = (ano - inicioUtc.getUTCFullYear()) % intervalo === 0 && mesesValidos.includes(mes) && diaValido;
    }

    if (!corresponde) continue;
    const propOcorrencia = deslocarData(inicioProp, deslocamento);
    const instante = lerData(propOcorrencia);
    if (!instante) continue;
    if (ate !== undefined && instante.ms > ate) break;
    contagem += 1;
    if (contagem > limite) break;
    if (instante.ms >= janelaMinima && instante.ms <= janelaMaxima) {
      resultado.push({ inicio: instante, fimMs: instante.ms + duracao });
    }
    if (regra["COUNT"] && contagem >= limite) break;
    if (instante.ms > janelaMaxima) break;
  }

  return resultado.length ? resultado : [{ inicio, fimMs: inicio.ms + duracao }];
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
    const ocorrencias = ocorrenciasRecorrentes(
      props["DTSTART"]!,
      props["DTEND"],
      ini,
      fim,
      props["RRULE"],
    );
    for (const ocorrencia of ocorrencias) {
      const inicioEvento = ocorrencia.inicio;
      const fimMs = ocorrencia.fimMs;
      const dias: string[] = [];
      if (inicioEvento.diaTodo) {
        for (let d = dayjs(inicioEvento.dataLocal), n = 0; n < 366; d = d.add(1, "day"), n++) {
          const ms = msDeLocal(d.year(), d.month() + 1, d.date());
          if (n > 0 && ms >= fimMs) break;
          dias.push(d.format("YYYY-MM-DD"));
        }
      } else dias.push(inicioEvento.dataLocal);
      const uid = props["UID"]?.value ?? titulo;
      eventos.push({
        id: ocorrencias.length > 1 ? `${uid}-${inicioEvento.ms}` : uid,
        titulo,
        categoria: classificar(titulo, descricao),
        data: dayjs(inicioEvento.diaTodo ? inicioEvento.dataLocal : `${inicioEvento.dataLocal}T${inicioEvento.horaLocal}`).locale("pt-br"),
        diaTodo: inicioEvento.diaTodo,
        dias,
        hora: inicioEvento.diaTodo ? "Dia todo" : inicioEvento.horaLocal,
        descricao,
        local,
        inicioMs: inicioEvento.ms,
        fimMs,
      });
    }
  }
  return eventos.sort((a, b) => a.inicioMs - b.inicioMs);
};

export const proximosEventos = (lista: EventoAgenda[], agora: number, limite: number, categoria = "Todos") =>
  lista
    .filter((e) => e.fimMs > agora && (categoria === "Todos" || e.categoria === categoria))
    .slice(0, limite);
