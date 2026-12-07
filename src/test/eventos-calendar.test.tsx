import { fireEvent, render, screen } from "@testing-library/react";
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
});
