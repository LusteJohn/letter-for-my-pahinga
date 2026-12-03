import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PAGES } from "../data/letter";
import Page from "./Page";

// The scrollable letter. Tracks scroll progress and which sections have been seen.
export default function Letter({ onClose, active }) {
  const scrollRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [seen, setSeen] = useState(() => new Set());
  const [progress, setProgress] = useState(0);
  const [cueOff, setCueOff] = useState(false);
  const [minH, setMinH] = useState(400);

  useEffect(() => {
    const sc = scrollRef.current;
    const fit = () => setMinH(sc.clientHeight - parseFloat(getComputedStyle(sc).paddingTop));
    fit();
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
    return () => { io.disconnect(); window.removeEventListener("resize", fit); };
  }, []);

  useEffect(() => {
    if (active) closeButtonRef.current?.focus();
  }, [active]);

  const onScroll = (e) => {
    const t = e.currentTarget, m = t.scrollHeight - t.clientHeight;
    setProgress(m > 0 ? (t.scrollTop / m) * 100 : 0);
    setCueOff(t.scrollTop > 20);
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
