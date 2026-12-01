import { describe, expect, it } from "vitest";
import { videoScrollTarget } from "@/site/utils/video-scroll";

describe("Video carousel wheel behavior", () => {
  it("converts downward wheel movement to horizontal movement to the right", () => {
    expect(videoScrollTarget(200, 1000, 120)).toBe(320);
  });
  it("converts upward wheel movement to horizontal movement to the left", () => {
    expect(videoScrollTarget(200, 1000, -120)).toBe(80);
  });
  it("releases upward scrolling to the page at the left edge", () => {
    expect(videoScrollTarget(0, 1000, -120)).toBeNull();
  });
  it("releases downward scrolling to the page at the right edge", () => {
    expect(videoScrollTarget(1000, 1000, 120)).toBeNull();
  });
  it("does not overshoot either edge", () => {
    expect(videoScrollTarget(950, 1000, 120)).toBe(1000);
    expect(videoScrollTarget(50, 1000, -120)).toBe(0);
  });
  it("leaves the page scrollable when there is no horizontal overflow", () => {
    expect(videoScrollTarget(0, 0, 120)).toBeNull();
  });
});