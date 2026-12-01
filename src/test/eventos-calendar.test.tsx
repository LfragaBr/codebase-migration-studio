import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EventsCalendar } from "@/site/components/EventsCalendar";
import { eventos } from "@/site/data/eventos";

const allEvents: { titulo: string; categoria: string; data: { valueOf(): number } }[] = eventos;

describe("Calendário de eventos integrado", () => {
  it("mantém as próximas datas da mesma fonte usada pelas prévias", () => {
    render(<EventsCalendar />);
    const expected = [...allEvents].sort((a, b) => a.data.valueOf() - b.data.valueOf()).slice(0, 3);
    const rows = screen.getAllByTestId("upcoming-event-row");
    expect(rows).toHaveLength(expected.length);
    expected.forEach((event, index) => {
      const row = rows[index];
      if (!row) throw new Error("Evento ausente no calendário");
      expect(within(row).getByText(event.titulo)).toBeTruthy();
    });
  });

  it("filtra os próximos eventos por categoria", () => {
    render(<EventsCalendar />);
    fireEvent.click(screen.getByTestId("event-filter-conferência"));
    const expected = allEvents.filter((event) => event.categoria === "Conferência");
    expect(expected.length).toBeGreaterThan(0);
    const rows = screen.getAllByTestId("upcoming-event-row");
    expect(rows).toHaveLength(expected.length);
    expected.forEach((event, index) => {
      const row = rows[index];
      if (!row) throw new Error("Evento filtrado ausente no calendário");
      expect(within(row).getByText(event.titulo)).toBeTruthy();
    });
  });
});