import type { Line } from "@/data/products";

function luminance(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * One light surface system for every product line. Lines whose identity
 * colour is dark (Car prirode, HoReCa Premium) keep that colour only as the
 * accent and get a soft tint of it as their surface, so the catalogue reads as
 * one family with a discreet colour accent per category.
 */
export function lineTheme(line: Line) {
  const dark = luminance(line.bg) < 0.2;
  return {
    surface: dark ? `color-mix(in srgb, ${line.accent} 16%, #ffffff)` : line.bg,
    ink: dark ? "#1b1410" : line.ink,
    accent: dark && luminance(line.accent) > 0.35 ? `color-mix(in srgb, ${line.accent} 70%, #000)` : line.accent,
  };
}
