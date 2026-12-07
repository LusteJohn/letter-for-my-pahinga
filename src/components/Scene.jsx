import { useMemo } from "react";

const R = (a, b) => a + Math.random() * (b - a);
const BLUES = ["#7fb0ff", "#ffffff", "#9ad0ff"];
const TILES = ["#ff7a59", "#f6d27a", "#5fd38d", "#6ec1ff"];
const TONES = ["#0b0f14", "#1a2230", "#2a1d24", "#1c2b22", "#2b2a3a"];

// Hanging curtain lights.
function Curtain({ x0, x1, y0 }) {
  const lines = useMemo(() => {
    const a = [];
    for (let x = x0; x < x1; x += 3.2) a.push({ x, l: R(18, 56), c: BLUES[Math.round(x) % 3], d: R(0, 2) });
    return a;
  }, [x0, x1]);
  return (
    <g className="gl" style={{ color: "#7fb0ff" }}>
      {lines.map((l) => (
        <line key={l.x} className="bulb" x1={l.x} y1={y0} x2={l.x} y2={y0 + l.l} stroke={l.c} strokeWidth="1.1" strokeDasharray="1 2.2" style={{ animationDelay: l.d.toFixed(1) + "s" }} />
      ))}
    </g>
  );
}

// A glowing umbrella-shaped light tower.
function Tower({ cx, base, top, ch, w, c1, c2 }) {
  const tb = top + ch;
  const rings = [];
  for (let y = tb + 3; y < base - 3; y += 5) rings.push(y);
  const strands = [];
  for (let k = -9; k <= 9; k++) strands.push((k / 9) * w);
  return (
    <g className="gl" style={{ color: c1 }}>
      {rings.map((y) => <ellipse key={y} cx={cx} cy={y} rx={w * 0.1} ry="1.3" fill="none" stroke={c1} strokeWidth=".9" />)}
      <line x1={cx} y1={tb} x2={cx} y2={base} stroke={c1} strokeWidth="1" opacity=".6" />
      {strands.map((dx) => <path key={dx} d={`M${cx} ${top} Q${cx + dx * 0.8} ${top + ch * 0.08} ${cx + dx} ${tb}`} fill="none" stroke={c1} strokeWidth="1" />)}
      {[0.5, 0.82].map((f) => <ellipse key={f} cx={cx} cy={top + ch * f} rx={w * (0.45 + 0.5 * f)} ry={w * 0.08} fill="none" stroke={c2} strokeWidth="1.6" />)}
    </g>
  );
}

// The plaza at night: light towers, curtain lights, hedges, a heart sign and a crowd.
export default function Scene() {
  const { hedges, crowd } = useMemo(() => ({
    hedges: Array.from({ length: 5 }, (_, i) => ({ x: 48 + i * 17, y: 100 + R(-4, 2) })),
    crowd: Array.from({ length: 42 }, (_, n) => ({ n, x: R(0, 400), y: R(138, 150) })),
  }), []);

  return (
    <svg id="scene" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <Curtain x0={0} x1={118} y0={52} />
      <Curtain x0={318} x1={400} y0={48} />
      <Tower cx={210} base={130} top={58} ch={34} w={26} c1="#ff4d5e" c2="#4dff7a" />
      <Tower cx={300} base={132} top={14} ch={56} w={54} c1="#4dff7a" c2="#ff5a3c" />
      <rect y="126" width="400" height="34" fill="#05090d" />
      {hedges.map((h) => (
        <g key={h.x}>
          <ellipse cx={h.x + 7} cy="124" rx="11" ry="4" fill="#ffd98a" opacity=".35" />
          <rect x={h.x} y={h.y} width="14" height="24" rx="6" fill="#24562f" />
        </g>
      ))}
      <rect x="14" y="123" width="132" height="5" fill="#3a5a7a" />
      {Array.from({ length: 33 }, (_, i) => 15 + i * 4).map((x) => <rect key={x} x={x} y="124" width="2.5" height="3" fill={TILES[x % 4]} />)}
      <path className="gl" style={{ color: "#9ad0ff" }} transform="translate(80 0)" d="M30 122C18 112 16 106 16 102a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 4-2 10-14 20z" fill="#cfe6ff" stroke="#fff" strokeWidth="1.2" />
      {crowd.map((p) => (
        <g key={p.n}>
          <rect x={p.x - 3.5} y={p.y + 2.5} width="7" height={160 - p.y} rx="3" fill={TONES[p.n % 5]} />
          <circle cx={p.x} cy={p.y} r="2.7" fill={TONES[(p.n + 2) % 5]} />
        </g>
      ))}
    </svg>
  );
}
