import { describe, expect, it } from "vitest";
import { extrairYoutubeId, lerVideosCanal } from "@/site/utils/youtube";

describe("Vídeos oficiais", () => {
  it("extrai os onze caracteres do link ou guid", () => {
    expect(extrairYoutubeId("https://www.youtube.com/watch?v=r1IIjzvZp3I", "")).toBe("r1IIjzvZp3I");
    expect(extrairYoutubeId("", "yt:video:kllkwi-hWPk")).toBe("kllkwi-hWPk");
    expect(extrairYoutubeId("https://example.com/watch?v=r1IIjzvZp3I", "invalid")).toBeNull();
  });
  it("retorna somente oito vídeos na ordem recente do feed com imagens oficiais", () => {
    const items = Array.from({ length: 10 }, (_, i) => ({ title: `Vídeo ${i}`, guid: `yt:video:abcdefghij${i}` }));
    const result = lerVideosCanal({ status: "ok", items });
    expect(result).toHaveLength(8);
    expect(result[0]?.thumbnailUrl).toBe("https://i.ytimg.com/vi/abcdefghij0/hqdefault.jpg");
    expect(result[7]?.title).toBe("Vídeo 7");
  });
  it("rejeita falhas e feeds vazios para conservar a reserva local", () => {
    expect(() => lerVideosCanal({ status: "error", items: [] })).toThrow();
    expect(() => lerVideosCanal({ status: "ok", items: [{ guid: "yt:video:invalid" }] })).toThrow();
  });
});