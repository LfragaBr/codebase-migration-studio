import { describe, expect, it } from "vitest";
import { pequenosGrupos } from "@/site/data/pequenos-grupos";

const upa = pequenosGrupos.find((grupo) => grupo.id === "upa");

describe("PG da UPA", () => {
  it("acontece uma vez ao mês", () => {
    expect(upa?.frequencia).toBe("Uma vez ao mês");
  });

  it("começa às 20h", () => {
    expect(upa?.hora).toBe("20h");
  });

  it("acontece online pelo Google Meet", () => {
    expect(upa?.formato).toBe("Online");
    expect(upa?.plataforma).toBe("Google Meet");
  });
});