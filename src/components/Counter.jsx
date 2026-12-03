import { useEffect, useState } from "react";
import { MILESTONES } from "../data/letter";

const local = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const daysSince = (iso) => {
  const n = new Date();
  const today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  return Math.max(0, Math.round((today - local(iso)) / 864e5));
};

// Counts up from 0 once the card is visible (after the text has finished appearing).
function Num({ n, active }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf;
    const t0 = performance.now();
    const f = (t) => {
      const p = Math.min(1, (t - t0 - 2600) / 1600);
      setV(Math.round(n * Math.max(0, p)));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [active, n]);
  return <b className="num">{v}</b>;
}

export default function Counter({ active }) {
  return (
    <div className="cnt">
      {MILESTONES.map((m) => (
        <div key={m.iso}>
          <Num n={daysSince(m.iso)} active={active} />
          <span>{m.label}<br />{local(m.iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      ))}
    </div>
  );
}
