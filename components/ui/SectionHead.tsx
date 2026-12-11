/**
 * Editorial section heading: a numbered label ("01 —— STUDIO"), a large
 * title and an optional lead. Used by every section so the site reads like
 * one magazine. `accent` colours the label, so each section carries one of
 * the studio's colours.
 */
export default function SectionHead({
  no,
  eyebrow,
  title,
  lead,
  align = "center",
  tone = "light",
  accent = "coral",
}: {
  no: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "start";
  tone?: "light" | "dark";
  accent?: "coral" | "green" | "teal" | "ochre";
}) {
  return (
    <div className={`sec-head sec-${align} sec-${tone} accent-${accent} reveal`}>
      <div className="sec-label">
        <span className="sec-no">{no}</span>
        <span className="sec-rule" aria-hidden="true" />
        <span className="sec-eyebrow">{eyebrow}</span>
      </div>
      <h2 className="sec-title">{title}</h2>
      {lead ? <p className="sec-lead">{lead}</p> : null}
    </div>
  );
}
