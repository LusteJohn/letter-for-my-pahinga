import { useEffect, useRef, useState } from "react";
import { useFx } from "../lib/fx";

// A shooting star streaks across the sky now and then. Tap it to make a wish.
const WISHES = ["Wish made ✨ I hope it comes true", "Make it a good one, lablab ✨"];

export default function ShootingStars() {
  const [stars, setStars] = useState([]);
  const { burst, toast } = useFx();
  const n = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t;
    const shoot = () => {
      if (!document.hidden) {
        const id = ++n.current;
        const d = Math.min(window.innerWidth * 0.75, 460);
        setStars((s) => [...s, {
          id,
          left: window.innerWidth * 0.5 + Math.random() * window.innerWidth * 0.4,
          top: window.innerHeight * (0.1 + Math.random() * 0.2),
          tx: -d,
          ty: d * 0.31,
        }]);
        setTimeout(() => setStars((s) => s.filter((x) => x.id !== id)), 4400);
      }
      t = setTimeout(shoot, 9000 + Math.random() * 6000);
    };
    shoot();
    return () => clearTimeout(t);
  }, []);

  const wish = (e, id) => {
    e.stopPropagation();
    setStars((s) => s.filter((x) => x.id !== id));
    burst(8);
    toast(WISHES[Math.random() > 0.5 ? 1 : 0]);
  };

  return stars.map((s) => (
    <div
      key={s.id}
      className="ss"
      role="button"
      tabIndex={0}
      aria-label="Shooting star, tap to make a wish"
      style={{ left: s.left, top: s.top, "--tx": s.tx + "px", "--ty": s.ty + "px" }}
      onPointerDown={(e) => wish(e, s.id)}
      onKeyDown={(e) => e.key === "Enter" && wish(e, s.id)}
    >
      <svg viewBox="0 0 120 44" width="120" height="44">
        <defs>
          <linearGradient id={`tg${s.id}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        <path d="M118 4L14 37" stroke={`url(#tg${s.id})`} strokeWidth="3" strokeLinecap="round" />
        <path d="M12 30l2.6 6 6.4.6-4.9 4.2 1.5 6.2L12 43.6l-5.6 3.4 1.5-6.2L3 36.6l6.4-.6z" fill="#f6d27a" transform="translate(0 -6)" />
      </svg>
    </div>
  ));
}
