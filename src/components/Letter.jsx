import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Contrast, X } from "lucide-react";
import { PAGES } from "../data/letter";
import Page from "./Page";

function getCenteredPage(container) {
  const pages = Array.from(container.querySelectorAll(".page"));
  if (!pages.length) return 0;

  const middle = container.getBoundingClientRect().top + container.clientHeight / 2;
  return pages.reduce((bestIndex, page, pageIndex) => {
    const rect = page.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - middle);
    const bestRect = pages[bestIndex].getBoundingClientRect();
    const bestDistance = Math.abs(bestRect.top + bestRect.height / 2 - middle);
    return distance < bestDistance ? pageIndex : bestIndex;
  }, 0);
}

// The scrollable letter. Tracks scroll progress and which sections have been seen.
export default function Letter({ onClose, onSectionChange, active }) {
  const scrollRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [seen, setSeen] = useState(() => new Set());
  const [progress, setProgress] = useState(0);
  const [cueOff, setCueOff] = useState(false);
  const [minH, setMinH] = useState(400);
  const [activeIndex, setActiveIndex] = useState(0);
  const [readingMode, setReadingMode] = useState(false);

  const updateActivePage = (container) => {
    const index = getCenteredPage(container);
    setActiveIndex(index);
    onSectionChange(index);
  };

  useEffect(() => {
    const sc = scrollRef.current;
    const fit = () => setMinH(sc.clientHeight - parseFloat(getComputedStyle(sc).paddingTop));
    const update = () => updateActivePage(sc);
    fit();
    const frame = requestAnimationFrame(update);
    window.addEventListener("resize", fit);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = +e.target.dataset.i;
        setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
      }),
      { root: sc, threshold: 0, rootMargin: "0px 0px -22% 0px" }
    );
    sc.querySelectorAll(".page").forEach((p) => io.observe(p));
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
    };
  }, [onSectionChange]);

  useEffect(() => {
    if (active) closeButtonRef.current?.focus();
  }, [active]);

  const onScroll = (e) => {
    const t = e.currentTarget, m = t.scrollHeight - t.clientHeight;
    setProgress(m > 0 ? (t.scrollTop / m) * 100 : 0);
    setCueOff(t.scrollTop > 20);
    updateActivePage(t);
  };

  const goToSection = (index) => {
    const container = scrollRef.current;
    const target = container.querySelector(`.page[data-i="${index}"]`);
    if (!target) return;

    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const paddingTop = parseFloat(getComputedStyle(container).paddingTop);
    const top = container.scrollTop + targetTop - containerTop - paddingTop;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      container.scrollTop = top;
    } else {
      container.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <article className={"letter" + (readingMode ? " reading-mode" : "")} aria-live="polite">
      <button
        type="button"
        className="reading-toggle"
        aria-pressed={readingMode}
        onClick={() => setReadingMode((enabled) => !enabled)}
      >
        <Contrast size={16} aria-hidden="true" />
        <span>{readingMode ? "Soft paper" : "High contrast"}</span>
      </button>
      <button ref={closeButtonRef} className="x" onClick={onClose} aria-label="Close the letter"><X size={14} strokeWidth={2.5} /> Close</button>
      <div className="bar" style={{ width: progress + "%" }} />
      <div className="scroll" ref={scrollRef} onScroll={onScroll}>
        {PAGES.map((p, i) => <Page key={i} index={i} page={p} vis={seen.has(i)} last={i === PAGES.length - 1} minH={minH} />)}
      </div>
      <div className={"cue" + (cueOff ? " off" : "")}>Scroll to read ↓</div>
      <nav className="section-nav" aria-label="Letter section navigation">
        <button
          type="button"
          className="section-arrow"
          aria-label="Previous section"
          disabled={activeIndex === 0}
          onClick={() => goToSection(activeIndex - 1)}
        >
          <ChevronLeft size={17} aria-hidden="true" />
        </button>
        <span className="section-count" aria-live="polite">
          {activeIndex + 1} / {PAGES.length}
        </span>
        <span className="section-title">{PAGES[activeIndex].title}</span>
        <div className="section-dots" aria-label="Jump to a section">
          {PAGES.map((page, index) => (
            <button
              key={page.title}
              type="button"
              className="section-dot"
              aria-label={`Go to section ${index + 1}: ${page.title}`}
              aria-current={activeIndex === index ? "step" : undefined}
              onClick={() => goToSection(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="section-arrow"
          aria-label="Next section"
          disabled={activeIndex === PAGES.length - 1}
          onClick={() => goToSection(activeIndex + 1)}
        >
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </nav>
    </article>
  );
}
