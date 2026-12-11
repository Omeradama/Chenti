"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Horizontal, swipeable carousel built on native scroll-snap (smooth on touch,
 * trackpad and keyboard; works in RTL and LTR). How many slides are visible
 * comes from the CSS variable --per on the .carousel element, so each section
 * sets its own per-breakpoint layout in CSS.
 *
 * Controls: prev/next pages by one "screen" of slides, a progress track that
 * shows where you are, and a "1–4 / 34" counter.
 */
export default function Carousel({
  children,
  label,
  prevLabel,
  nextLabel,
  className = "",
  tone = "light",
  autoplayMs = 0,
  resetKey,
}: {
  children: ReactNode;
  label: string;
  prevLabel: string;
  nextLabel: string;
  className?: string;
  tone?: "light" | "dark";
  /** Advance one page every N ms (0 = off). Pauses on hover, focus, touch
   *  and when off-screen; disabled for reduced-motion users. */
  autoplayMs?: number;
  /** Change this to jump back to the first slide (e.g. on re-sort). */
  resetKey?: string;
}) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const visibleOnScreen = useRef(false);
  const [state, setState] = useState({ first: 0, last: 0, canPrev: false, canNext: false, thumb: 1, offset: 0 });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + gap;
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    const perView = Math.max(1, Math.floor((el.clientWidth + gap + 2) / step));
    const first = Math.min(total - 1, Math.round(pos / step));
    setState({
      first,
      last: Math.min(total, first + perView),
      canPrev: pos > 4,
      canNext: pos < max - 4,
      thumb: el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
      offset: el.scrollWidth ? pos / el.scrollWidth : 0,
    });
  }, [total]);

  const page = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + gap;
    const perView = Math.max(1, Math.floor((el.clientWidth + gap + 2) / step));
    el.scrollBy({ left: (rtl ? -1 : 1) * dir * perView * step, behavior: "smooth" });
  }, []);

  // Track scroll position + size.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  // Back to the start when the content order changes.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [resetKey]);

  // Gentle autoplay.
  useEffect(() => {
    if (!autoplayMs || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => (visibleOnScreen.current = e.isIntersecting), { threshold: 0.4 });
    io.observe(root);
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el || paused.current || !visibleOnScreen.current || document.hidden) return;
      const max = el.scrollWidth - el.clientWidth;
      if (Math.abs(el.scrollLeft) >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else page(1);
    }, autoplayMs);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [autoplayMs, total, page]);

  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  return (
    <div
      ref={rootRef}
      className={`carousel carousel-${tone} ${className}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
    >
      <div
        ref={trackRef}
        className="carousel-track"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
      >
        {slides.map((s, i) => (
          <div className="carousel-slide" key={i} aria-roledescription="slide" aria-label={`${i + 1} / ${total}`}>
            {s}
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" onClick={() => page(-1)} disabled={!state.canPrev} aria-label={prevLabel}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="carousel-meter" aria-hidden="true">
            <div className="carousel-meter-track">
              <span
                className="carousel-meter-thumb"
                style={{ width: `${state.thumb * 100}%`, insetInlineStart: `${state.offset * 100}%` }}
              />
            </div>
            <span className="carousel-count">
              {state.last > state.first + 1 ? `${state.first + 1}–${state.last}` : state.first + 1}
              <span className="carousel-count-total"> / {total}</span>
            </span>
          </div>

          <button type="button" className="carousel-btn" onClick={() => page(1)} disabled={!state.canNext} aria-label={nextLabel}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
