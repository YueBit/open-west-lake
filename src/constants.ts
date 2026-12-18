export const TYPE_COLORS: Record<string, string> = {
  桥堤: "#4b8f8a",
  园林: "#6f9a4e",
  古迹: "#b25e3d",
  寺观: "#a8762e",
  山水: "#4a7ea8",
};

export const FALLBACK_COLOR = "#6b6255";

export function typeColor(type: string): string {
  return TYPE_COLORS[type] ?? FALLBACK_COLOR;
}
