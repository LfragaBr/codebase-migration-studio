import dayjs from "dayjs";

// Gera arquivo .ics (RFC 5545) para o visitante salvar o evento
// no calendário do celular ou computador.
const pad = (n) => String(n).padStart(2, "0");

const fmt = (x) =>
  `${x.year()}${pad(x.month() + 1)}${pad(x.date())}T${pad(x.hour())}${pad(x.minute())}00`;

const esc = (s) =>
  String(s)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");

export const eventoParaIcs = (evento, local = "") => {
  const inicio = fmt(evento.data);
  const fim = fmt(evento.data.add(90, "minute"));
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IP Central de Vilar dos Teles//Portal//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${evento.id}@portal-ipcvt`,
    `DTSTAMP:${fmt(dayjs())}`,
    `DTSTART:${inicio}`,
    `DTEND:${fim}`,
    `SUMMARY:${esc(evento.titulo)}`,
    `DESCRIPTION:${esc(evento.descricao || "")}`,
    `LOCATION:${esc(local)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};

export const baixarIcs = (evento, local = "") => {
  const blob = new Blob([eventoParaIcs(evento, local)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${
    evento.titulo
      .replace(/[^\w\sÀ-ÿ-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase()
  }.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
