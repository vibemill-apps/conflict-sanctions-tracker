// Utility helpers (if needed, but not used currently)
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}
