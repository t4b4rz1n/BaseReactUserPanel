import { Layout } from "react-grid-layout";

/**
 * Detects if the current language is RTL
 */
export function isRTL(): boolean {
  const lang = localStorage.getItem("lang") || "fa";
  return lang === "fa";
}

/**
 * Converts a layout from LTR coordinates to RTL
 * In RTL, the x position is mirrored: x' = cols - x - w
 */
export function toRTL(layout: Layout[], cols: number): Layout[] {
  return layout.map((item) => ({
    ...item,
    x: cols - item.x - item.w,
  }));
}

/**
 * Converts a layout from RTL coordinates to LTR
 * This is the inverse of toRTL
 */
export function toLTR(layout: Layout[], cols: number): Layout[] {
  return layout.map((item) => ({
    ...item,
    x: cols - item.x - item.w,
  }));
}

/**
 * Normalizes a layout to the current direction
 * This ensures layouts are always stored in LTR coordinates
 */
export function normalizeLayout(
  layout: Layout[],
  cols: number,
  isCurrentlyRTL: boolean
): Layout[] {
  return isCurrentlyRTL ? toLTR(layout, cols) : [...layout];
}

/**
 * Applies the current direction to a layout
 * This converts LTR coordinates to the display coordinate system
 */
export function applyDirection(
  layout: Layout[],
  cols: number,
  toRTLDirection: boolean
): Layout[] {
  return toRTLDirection ? toRTL(layout, cols) : [...layout];
}
