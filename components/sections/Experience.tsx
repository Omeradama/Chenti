import type { SiteContent, Workshop } from "@/lib/types";
import Decorations from "@/components/Decorations";
import LeafDivider from "./LeafDivider";
import WorkshopIcon from "./WorkshopIcon";

export default function Experience({ site, workshops }: { site: SiteContent; workshops: Workshop[] }) {
  const s = site.sections.experience;
  return (
    <section id="experience" style={{ background: "#f3f7f5" }}>
      <Decorations index={2} />
      <div className="wrap">
        <div className="center" style={{ maxWidth: 600 }}>
          <LeafDivider />
          <div className="eyebrow" style={{ color: "var(--teal)" }}>{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
          <p className="lead center">{s.lead}</p>
        </div>
        <div className="ex-grid">
          {workshops.map((w, i) => (
            <div className="ex-item reveal" key={i}>
              <div className="ico">
                <WorkshopIcon name={w.icon} />
              </div>
              <h3>{w.title}</h3>
              <p>{w.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
