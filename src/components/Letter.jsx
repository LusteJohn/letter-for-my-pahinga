import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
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

  useEffect(() => {
    const sc = scrollRef.current;
    const fit = () => setMinH(sc.clientHeight - parseFloat(getComputedStyle(sc).paddingTop));
    const updateActivePage = () => onSectionChange(getCenteredPage(sc));
    fit();
    const frame = requestAnimationFrame(updateActivePage);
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
    onSectionChange(getCenteredPage(t));
  };

  return (
    <article className="letter" aria-live="polite">
      <button ref={closeButtonRef} className="x" onClick={onClose} aria-label="Close the letter"><X size={14} strokeWidth={2.5} /> Close</button>
      <div className="bar" style={{ width: progress + "%" }} />
      <div className="scroll" ref={scrollRef} onScroll={onScroll}>
        {PAGES.map((p, i) => <Page key={i} index={i} page={p} vis={seen.has(i)} last={i === PAGES.length - 1} minH={minH} />)}
      </div>
      <div className={"cue" + (cueOff ? " off" : "")}>Scroll to read ↓</div>
    </article>
  );
}
