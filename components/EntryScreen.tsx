"use client";
import { useEffect, useState } from "react";

/**
 * Brand loading screen, shown once per browser session.
 *
 * Timing is driven by CSS from the very first paint (not by React), so it is
 * always ~2s regardless of how long hydration takes: the screen is opaque from
 * frame one (no flash of the page underneath), a progress line fills over 2s,
 * then it fades away. The inline script in the root layout <head> locks
 * scrolling during that time and hides the screen pre-paint for visitors who
 * have already seen it this session. This component only unmounts it after.
 */
export default function EntryScreen() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("entry-seen")) {
      setGone(true);
      return;
    }
    // Matches the CSS: 2s hold + .7s fade-out.
    const t = setTimeout(() => setGone(true), 2800);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div className="entry-screen" aria-hidden="true">
      <div className="entry-bg" />
      <div className="entry-overlay" />

      <div className="entry-inner">
        <span className="entry-mark" role="img" aria-label="Chenti Ceramics" />
        <div className="entry-progress">
          <span />
        </div>
        <p className="entry-heb">כלי קרמיקה בעבודת יד</p>
      </div>
    </div>
  );
}
