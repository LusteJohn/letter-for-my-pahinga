import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

// Tap anywhere and a little burst of hearts and sparkles floats up.
export default function TapHearts() {
  const [bursts, setBursts] = useState([]);
  const n = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const onDown = (e) => {
      const id = ++n.current;
      const parts = Array.from({ length: 6 }, (_, k) => ({
        k,
        size: 12 + Math.random() * 10,
        dx: Math.random() * 90 - 45,
        dy: -30 - Math.random() * 80,
        r: Math.random() * 60 - 30,
      }));
      setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY, parts }]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1000);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [reduce]);

  return bursts.flatMap((b) =>
    b.parts.map((p) => {
      const color = p.k % 3 === 0 ? "#c8354b" : p.k % 3 === 1 ? "#f6d27a" : "#ff8fa3";
      return (
        <motion.div
          key={`${b.id}-${p.k}`}
          className="tp"
          style={{ left: b.x - p.size / 2, top: b.y - p.size / 2 }}
          initial={{ opacity: 1, scale: 0.6, x: 0, y: 0, rotate: 0 }}
          animate={{ opacity: 0, scale: 1.1, x: p.dx, y: p.dy, rotate: p.r }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {p.k % 3 === 1 ? <Sparkles size={p.size} color={color} /> : <Heart size={p.size} fill={color} color={color} />}
        </motion.div>
      );
    })
  );
}
