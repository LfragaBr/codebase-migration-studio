/** null lets the wheel event continue to the page at either edge. */
export function videoScrollTarget(position: number, maximum: number, delta: number): number | null {
  if (maximum <= 0 || delta === 0) return null;
  if ((delta < 0 && position <= 1) || (delta > 0 && position >= maximum - 1)) return null;
  return Math.max(0, Math.min(maximum, position + delta));
}