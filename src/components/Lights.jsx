import { useEffect, useState } from "react";

const COLS = ["#ff4d5e", "#f6d27a", "#5fd38d", "#6ec1ff"];

function useWidth() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const f = () => setW(window.innerWidth);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return w;
}

// A string of blinking Christmas lights across the top of the screen.
export default function Lights() {
  const w = useWidth();
  const n = Math.max(6, Math.round(w / 46));
  const step = w / n;
  let d = "M0 4";
  const bulbs = [];
  for (let k = 0; k < n; k++) {
    const x0 = k * step, x1 = x0 + step, mx = x0 + step / 2, y = 19, c = COLS[k % 4];
    d += ` Q${mx} 34 ${x1} 4`;
    bulbs.push(
      <g key={k} className="bulb" style={{ animationDelay: ((k * 0.37) % 2).toFixed(2) + "s" }}>
        <circle cx={mx} cy={y + 14} r="16" fill={c} opacity=".25" />
        <rect x={mx - 2.5} y={y} width="5" height="6" fill="#222" />
        <path d={`M${mx - 5} ${y + 5}h10l-2 14a3 3 0 0 1-6 0z`} fill={c} />
      </g>
    );
  }
  return (
    <div id="lights" aria-hidden="true">
      <svg viewBox={`0 0 ${w} 70`}>
        <path d={d} fill="none" stroke="#111" strokeWidth="2" />
        {bulbs}
      </svg>
    </div>
  );
}
