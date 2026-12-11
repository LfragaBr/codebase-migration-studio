import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EventsCalendar } from "@/site/components/EventsCalendar";
import { classificar, limparDescricao, parseAgenda, proximosEventos } from "@/site/utils/ical";

const ics = [
  "BEGIN:VCALENDAR",
  "BEGIN:VEVENT",
  "UID:a",
  "DTSTART:20261208T190000Z",
  "DTEND:20261208T200000Z",
  "SUMMARY:Culto de Natal\\, com ceia",
  "DESCRIPTION:<p>Fonte: Agenda 2026 (IPCVT).\\nOrganização: IPB.\\nO documento não informa a duração",
  " \\; término provisório 1 hora após o início.\\nTraga sua família &#x27;hoje&#x27;.</p>",
  "END:VEVENT",
  "BEGIN:VEVENT",
  "UID:b",
  "DTSTART;VALUE=DATE:20261212",
  "DTEND;VALUE=DATE:20261215",
  "SUMMARY:Acampamento — Federação de UMP",
  "DESCRIPTION:Organização: Federação de UMP.",
  "LOCATION:Sítio Esperança",
  "END:VEVENT",
  "BEGIN:VEVENT",
  "UID:c",
  "DTSTART;VALUE=DATE:20260101",
  "DTEND;VALUE=DATE:20260102",
  "SUMMARY:Seminário antigo",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");

const eventos = parseAgenda(ics);
const agora = Date.UTC(2026, 11, 4, 12);

describe("Agenda oficial (.ics)", () => {
  it("converte horário UTC para Brasília", () => {
    expect(eventos.find((e) => e.id === "a")?.hora).toBe("16:00");
  });

  it("mantém dia inteiro na data local e marca todos os dias", () => {
    const e = eventos.find((x) => x.id === "b");
    expect(e?.hora).toBe("Dia todo");
    expect(e?.dias).toEqual(["2026-12-12", "2026-12-13", "2026-12-14"]);
  });

  it("limpa HTML, entidades e linhas internas; local padrão é Templo", () => {
    const e = eventos.find((x) => x.id === "a");
    expect(e?.titulo).toBe("Culto de Natal, com ceia");
    expect(e?.descricao).toBe("Organização: IPB.\nTraga sua família 'hoje'.");
    expect(e?.local).toBe("Templo");
    expect(limparDescricao("<p>Fonte: X.</p>")).toBe("");
  });

  it("classifica nas abas", () => {
    expect(classificar("Louvorzão", "")).toBe("Mocidade");
    expect(classificar("Congresso", "")).toBe("Conferência");
    expect(classificar("Culto de Ação de Graças", "")).toBe("Culto Especial");
    expect(classificar("Campanha", "Doador de Sangue")).toBe("Ação Social");
    expect(classificar("Encontro", "Organização: SAF.")).toBe("Família");
  });

  it("expande eventos recorrentes semanais até a janela futura", () => {
    const recorrente = parseAgenda([
      "BEGIN:VCALENDAR",
      "BEGIN:VEVENT",
      "UID:domingo-semanal",
      "DTSTART;TZID=America/Sao_Paulo:20261206T180000",
      "DTEND;TZID=America/Sao_Paulo:20261206T190000",
      "RRULE:FREQ=WEEKLY;BYDAY=SU;COUNT=8",
      "SUMMARY:Culto recorrente",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\\r\\n"));
    expect(recorrente.length).toBeGreaterThan(1);
    expect(new Set(recorrente.map((evento) => evento.id)).size).toBe(recorrente.length);
    expect(recorrente.every((evento) => evento.hora === "18:00")).toBe(true);
  });

  it("lista só eventos futuros em ordem", () => {
    expect(proximosEventos(eventos, agora, 5).map((e) => e.id)).toEqual(["a", "b"]);
  });

  it("calendário mostra próximos e filtra por categoria", () => {
    render(<EventsCalendar eventos={eventos} agora={agora} />);
    expect(screen.getAllByTestId("upcoming-event-row")).toHaveLength(2);
    fireEvent.click(screen.getByTestId("event-filter-mocidade"));
    expect(screen.getAllByTestId("upcoming-event-row")).toHaveLength(1);
    expect(screen.queryByText(/agenda de demonstração/i)).toBeNull();
  });

  it("divide a agenda em páginas de 15 eventos e monta apenas a página selecionada", () => {
    const lista = parseAgenda([
      "BEGIN:VCALENDAR",
      ...Array.from({ length: 32 }, (_, i) => [
        "BEGIN:VEVENT", `UID:pagina-${i}`, "DTSTART;VALUE=DATE:20260101",
        `SUMMARY:Evento ${i + 1}`, "END:VEVENT",
      ].join("\n")),
      "END:VCALENDAR",
    ].join("\n"));
    render(<EventsCalendar eventos={lista} agora={agora} />);
    fireEvent.click(screen.getByTestId("open-all-events"));
    const modal = within(screen.getByTestId("all-events-modal"));
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(15);
    expect(modal.queryByText("Evento 16")).toBeNull();
    fireEvent.click(modal.getByTestId("agenda-page-2"));
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(15);
    expect(modal.queryByText("Evento 1")).toBeNull();
    expect(modal.getByText("Evento 16")).toBeTruthy();
    fireEvent.click(modal.getByTestId("agenda-page-3"));
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(2);
    expect(modal.getByText("Evento 32")).toBeTruthy();
  });

  it("permite todos os meses ou um mês incluindo eventos passados e de vários dias", () => {
    render(<EventsCalendar eventos={eventos} agora={agora} />);
    fireEvent.click(screen.getByTestId("open-all-events"));
    const modal = within(screen.getByTestId("all-events-modal"));
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(3);
    fireEvent.change(modal.getByTestId("all-events-month-filter"), { target: { value: "2026-01" } });
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(1);
    expect(modal.getByText("Seminário antigo")).toBeTruthy();
    fireEvent.change(modal.getByTestId("all-events-month-filter"), { target: { value: "2026-12" } });
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(2);
    fireEvent.change(modal.getByTestId("all-events-month-filter"), { target: { value: "todos" } });
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(3);
  });

  it("volta à primeira página ao trocar o mês", () => {
    const lista = parseAgenda([
      "BEGIN:VCALENDAR",
      ...Array.from({ length: 16 }, (_, i) => [
        "BEGIN:VEVENT", `UID:mes-${i}`, `DTSTART;VALUE=DATE:${i === 15 ? "20260201" : "20260101"}`,
        `SUMMARY:Encontro ${i + 1}`, "END:VEVENT",
      ].join("\n")), "END:VCALENDAR",
    ].join("\n"));
    render(<EventsCalendar eventos={lista} agora={agora} />);
    fireEvent.click(screen.getByTestId("open-all-events"));
    const modal = within(screen.getByTestId("all-events-modal"));
    fireEvent.click(modal.getByTestId("agenda-page-2"));
    fireEvent.change(modal.getByTestId("all-events-month-filter"), { target: { value: "2026-01" } });
    expect(modal.getAllByTestId("all-events-event-row")).toHaveLength(15);
    expect(modal.queryByText("Encontro 16")).toBeNull();
  });
});
