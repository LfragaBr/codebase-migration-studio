import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ScheduleDayCards } from "@/site/components/ScheduleDayCards";

describe("Programação semanal em cartões por dia", () => {
  it("mostra horário, nome e local de cada evento fixo sem nenhum clique", () => {
    render(<ScheduleDayCards />);

    const segunda = screen.getByTestId("schedule-day-segunda");
    expect(segunda.textContent).toContain("05h00");
    expect(segunda.textContent).toContain("Café com Deus");
    expect(segunda.textContent).toContain("Feira de Vilar dos Teles");

    const terca = screen.getByTestId("schedule-day-terça");
    expect(terca.textContent).toContain("08h00");
    expect(terca.textContent).toContain("Reunião de Oração da SAF");

    const domingo = screen.getByTestId("schedule-day-domingo");
    expect(domingo.textContent).toContain("18h00");
    expect(domingo.textContent).toContain("Culto Vespertino");
  });

  it("não esconde nada atrás de clique: nenhum cartão é botão", () => {
    const { container } = render(<ScheduleDayCards />);
    expect(container.querySelectorAll("button")).toHaveLength(0);
  });
});
