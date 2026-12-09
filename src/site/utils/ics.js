import dayjs from "dayjs";

// Gera arquivo .ics (RFC 5545) ou abre diretamente o Google Agenda
// conforme o dispositivo do visitante.
const pad = (n) => String(n).padStart(2, "0");

const dia = (x) => `${x.year()}${pad(x.month() + 1)}${pad(x.date())}`;

const fmt = (x) => `${x.year()}${pad(x.month() + 1)}${pad(x.date())}T${pad(x.hour())}${pad(x.minute())}00`;

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

const calcularPeriodo = (evento) => {
  const inicioObj = dayjs(evento.data);
  const ultimo = evento.dias?.length ? dayjs(evento.dias[evento.dias.length - 1]) : inicioObj;

  if (evento.diaTodo) {
    return {
      inicio: dia(inicioObj),
      fim: dia(ultimo.add(1, "day")),
    };
  }

  const fimObj = evento.fimMs ? inicioObj.add(evento.fimMs - evento.inicioMs, "ms") : inicioObj.add(90, "minute");

  return {
    inicio: fmt(inicioObj),
    fim: fmt(fimObj),
  };
};

export const eventoParaIcs = (evento, local = "") => {
  const { inicio, fim } = calcularPeriodo(evento);
  const prefixo = evento.diaTodo ? ";VALUE=DATE:" : ":";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IP Central de Vilar dos Teles//Portal//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${evento.id}@portal-ipcvt`,
    `DTSTAMP:${fmt(dayjs())}`,
    `DTSTART${prefixo}${inicio}`,
    `DTEND${prefixo}${fim}`,
    `SUMMARY:${esc(evento.titulo)}`,
    `DESCRIPTION:${esc(evento.descricao || "")}`,
    `LOCATION:${esc(local)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};

export const baixarIcs = (evento, local = "") => {
  const isIOS =
    typeof navigator !== "undefined" &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

  if (!isIOS && typeof window !== "undefined") {
    const { inicio, fim } = calcularPeriodo(evento);
    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", evento.titulo || "");
    url.searchParams.set("dates", `${inicio}/${fim}`);
    url.searchParams.set("ctz", "America/Sao_Paulo");
    if (evento.descricao) {
      url.searchParams.set("details", evento.descricao);
    }
    if (local) {
      url.searchParams.set("location", local);
    }

    window.open(url.toString(), "_blank", "noopener,noreferrer");
    return;
  }

  const blob = new Blob([eventoParaIcs(evento, local)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${evento.titulo
    .replace(/[^\w\sÀ-ÿ-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
