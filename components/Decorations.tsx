import { HERO_SPIRAL } from "@/lib/spiral";

/**
 * Scattered background motifs (spiral + ceramics + botanicals) for a section.
 * Deterministic per section index so output is stable between server/client.
 */
const GLAZE = ["#46715a", "#3f9690", "#c97b5e", "#cf9a3f"];
const DARK_PALETTE = ["#e9c893", "#a9cfc8", "#e3b78c"];
const VB: Record<string, string> = {
  leafSingle: "0 0 44 44",
  potSmall: "0 0 44 48",
  dots: "0 0 40 40",
  sprig: "0 0 110 220",
  spiral: "0 0 100 100",
};
const POS: Array<Record<string, string>> = [
  { top: "9%", insetInlineStart: "2%" },
  { top: "13%", insetInlineEnd: "2.5%" },
  { bottom: "12%", insetInlineStart: "3.5%" },
  { bottom: "9%", insetInlineEnd: "3%" },
  { top: "44%", insetInlineStart: "1%" },
  { top: "50%", insetInlineEnd: "1.5%" },
  { top: "7%", insetInlineStart: "33%" },
  { bottom: "7%", insetInlineEnd: "30%" },
];
const KINDS = ["leafSingle", "potSmall", "dots", "sprig", "spiral", "potSmall"];

export default function Decorations({ index = 0, dark = false }: { index?: number; dark?: boolean }) {
  const palette = dark ? DARK_PALETTE : GLAZE;
  const offset = index * 3;
  const items = [];
  for (let n = 0; n < 4; n++) {
    const pos = POS[(offset + n) % POS.length];
    const kind = KINDS[(offset + n) % KINDS.length];
    const color = palette[(index * 4 + n) % palette.length];
    const isSpiral = kind === "spiral";
    const size = kind === "sprig" ? 34 + (n % 2) * 10 : isSpiral ? 58 + (n % 3) * 16 : 30 + (n % 3) * 10;
    const opacity = dark ? 0.22 : isSpiral ? 0.12 : 0.15;
    const cls = ["deco", isSpiral ? "spin" : "", isSpiral && n % 2 === 0 ? "rev" : "", isSpiral && n % 3 === 0 ? "fast" : ""]
      .filter(Boolean)
      .join(" ");
    items.push(
      <svg
        key={n}
        className={cls}
        aria-hidden="true"
        viewBox={VB[kind]}
        style={{ color, width: size, height: size, opacity, ...(pos as React.CSSProperties) }}
      >
        {isSpiral ? (
          <path d={HERO_SPIRAL} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        ) : (
          <use href={`#${kind}`} />
        )}
      </svg>
    );
  }
  return <>{items}</>;
}
