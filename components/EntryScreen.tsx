"use client";
import { useEffect, useState } from "react";

export default function EntryScreen() {
  // Start visible so it is part of the very first paint (no flash of the page
  // behind it). Returning visitors are hidden pre-paint by an inline script in
  // the layout <head> (.entry-seen), and unmounted here on mount.
  const [show, setShow] = useState(true);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("chenti-seen")) {
      setShow(false);
      return;
    }
    const t1 = setTimeout(() => setHiding(true), 3200);
    const t2 = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("chenti-seen", "1");
    }, 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const dismiss = () => {
    if (hiding) return;
    setHiding(true);
    setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("chenti-seen", "1");
    }, 800);
  };

  if (!show) return null;

  return (
    <div
      className={`entry-screen${hiding ? " entry-hide" : ""}`}
      onClick={dismiss}
      role="presentation"
    >
      <div className="entry-bg" />
      <div className="entry-overlay" />

      <div className="entry-inner">
        <p className="entry-name">Chenti</p>
        <p className="entry-ceramics">Ceramics Studio</p>
        <div className="entry-line" />
        <p className="entry-heb">כלי קרמיקה בעבודת יד</p>
      </div>

      <div className="entry-cta">
        <span className="entry-cta-text">לחצי להמשך</span>
        <div className="entry-pulse" />
      </div>
    </div>
  );
}
