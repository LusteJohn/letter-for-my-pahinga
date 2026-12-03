import { useMemo } from "react";

const COLORS = ["#4dff7a", "#ff4d5e", "#7fb0ff", "#f6d27a"];

// Twinkling stars and soft glowing "bokeh" lights, like the plaza at night.
export default function Sky() {
  const { stars, bokeh } = useMemo(() => ({
    stars: Array.from({ length: 25 }, () => ({ x: Math.random() * 100, y: Math.random() * 60, r: Math.random() * 1.2 + 0.4, d: Math.random() * 3 })),
    bokeh: Array.from({ length: 30 }, (_, n) => ({ x: Math.random() * 100, y: 25 + Math.random() * 60, r: Math.random() * 8 + 3, c: COLORS[n % 4], d: Math.random() * 6, dur: 4 + Math.random() * 5 })),
  }), []);

  return (
    <svg id="sky" aria-hidden="true">
      {stars.map((s, i) => <circle key={"s" + i} className="star" cx={s.x + "%"} cy={s.y + "%"} r={s.r} style={{ animationDelay: s.d + "s" }} />)}
      {bokeh.map((b, i) => <circle key={"b" + i} className="bk" cx={b.x + "%"} cy={b.y + "%"} r={b.r} fill={b.c} style={{ animationDelay: -b.d + "s", animationDuration: b.dur + "s" }} />)}
    </svg>
  );
}
