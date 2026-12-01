import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useHorizontalScroll } from "@/site/hooks/useHorizontalScroll";

afterEach(() => vi.unstubAllGlobals());

describe("Shared photo and video scrolling", () => {
  it("consumes only in-range wheel events and removes the listener on unmount", () => {
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
    const element = document.createElement("div");
    Object.defineProperties(element, {
      clientWidth: { value: 400 }, scrollWidth: { value: 1400 },
    });
    element.scrollLeft = 200;
    const { result, rerender, unmount } = renderHook(({ enabled }) => useHorizontalScroll(enabled), {
      initialProps: { enabled: false },
    });
    result.current.ref.current = element;
    rerender({ enabled: true });
    const forward = new WheelEvent("wheel", { deltaY: 120, cancelable: true });
    act(() => { element.dispatchEvent(forward); });
    expect(forward.defaultPrevented).toBe(true);
    element.scrollLeft = 0;
    const atStart = new WheelEvent("wheel", { deltaY: -120, cancelable: true });
    element.dispatchEvent(atStart);
    expect(atStart.defaultPrevented).toBe(false);
    element.scrollLeft = 1000;
    const atEnd = new WheelEvent("wheel", { deltaY: 120, cancelable: true });
    element.dispatchEvent(atEnd);
    expect(atEnd.defaultPrevented).toBe(false);
    unmount();
    element.scrollLeft = 200;
    const afterUnmount = new WheelEvent("wheel", { deltaY: 120, cancelable: true });
    element.dispatchEvent(afterUnmount);
    expect(afterUnmount.defaultPrevented).toBe(false);
  });
});