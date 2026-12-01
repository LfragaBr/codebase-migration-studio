import { describe, expect, it } from "vitest";

import { site } from "@/site/data/site";

type Item = { hora: string; nome: string; descricao: string; local?: string };
type Dia = { dia: string; itens: Item[] };

const dias = site.programacaoSemanal.dias as Dia[];
const segunda = dias.find((d) => d.dia === "Segunda");
const cafe = segunda?.itens.find((i) => i.nome === "Café com Deus");

describe("Programação semanal — Café com Deus", () => {
  it("aparece na segunda-feira às 05h00", () => {
    expect(cafe).toBeDefined();
    expect(cafe?.hora).toBe("05h00");
  });

  it("acontece na feira de Vilar dos Teles, atrás da igreja", () => {
    const local = cafe?.local?.toLowerCase() ?? "";
    expect(local).toContain("feira de vilar dos teles");
    expect(local).toContain("atrás da igreja");
    expect(cafe?.descricao.toLowerCase()).toContain("feira de vilar dos teles");
  });
});

const terca = dias.find((d) => d.dia === "Terça");
const reuniaoSAF = terca?.itens.find((i) => i.nome === "Reunião de Oração da SAF");

describe("Programação semanal — Reunião de Oração da SAF", () => {
  it("aparece na terça-feira às 08h00", () => {
    expect(reuniaoSAF).toBeDefined();
    expect(reuniaoSAF?.hora).toBe("08h00");
  });

  it("é da Sociedade Auxiliadora Feminina", () => {
    expect(reuniaoSAF?.descricao.toLowerCase()).toContain("sociedade auxiliadora feminina");
  });
});
