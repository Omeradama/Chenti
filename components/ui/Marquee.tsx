import { HERO_SPIRAL } from "@/lib/spiral";

/**
 * A slow, endless ribbon of words (workshop names etc.) between sections.
 * The list is rendered twice and the track slides by exactly one copy, so the
 * loop is seamless. Pauses for reduced-motion users.
 */
export default function Marquee({ items }: { items: string[] }) {
  const words = items.filter(Boolean);
  if (!words.length) return null;
  const run = (copy: number) =>
    words.map((w, i) => (
      <span className="mq-item" key={`${copy}-${i}`} aria-hidden={copy > 0 ? true : undefined}>
        <span className="mq-word">{w}</span>
        <svg className="mq-mark" viewBox="0 0 100 100" aria-hidden="true">
          <path d={HERO_SPIRAL} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
    ));
  return (
    <div className="marquee" role="presentation">
      <div className="mq-track">
        <div className="mq-run">{run(0)}</div>
        <div className="mq-run">{run(1)}</div>
      </div>
    </div>
  );
}
