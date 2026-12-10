import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { VideoCarousel } from "@/site/components/VideoCarousel";

afterEach(() => vi.unstubAllGlobals());
beforeEach(() => vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} }));

it("abre o vídeo real com autoplay e link direto e fecha por Escape", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: "ok", items: [{ title: "Culto oficial", guid: "yt:video:r1IIjzvZp3I" }] }) }));
  render(<VideoCarousel />);
  fireEvent.click(await screen.findByRole("button", { name: "Assistir: Culto oficial" }));
  expect(screen.getByTitle("Culto oficial").getAttribute("src")).toBe("https://www.youtube.com/embed/r1IIjzvZp3I?autoplay=1&rel=0");
  expect(screen.getByRole("link", { name: "Ir para o YouTube" }).getAttribute("href")).toBe("https://www.youtube.com/watch?v=r1IIjzvZp3I");
  fireEvent.keyDown(window, { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("mantém oito imagens locais inativas se a busca falhar", async () => {
  const fetchMock = vi.fn().mockRejectedValue(new Error("offline"));
  vi.stubGlobal("fetch", fetchMock);
  const { container } = render(<VideoCarousel />);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  expect(container.querySelectorAll("article")).toHaveLength(8);
  expect(screen.queryByRole("button", { name: /^Assistir:/ })).toBeNull();
});