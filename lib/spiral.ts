/** Generates an Archimedean-spiral SVG path — the potter's-wheel motif. */
export function spiralD(cx: number, cy: number, turns: number, maxR: number, steps: number): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * 6.2832;
    const r = t * maxR;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1) + " ";
  }
  return d;
}

export const HERO_SPIRAL = spiralD(50, 50, 3.4, 44, 240);
