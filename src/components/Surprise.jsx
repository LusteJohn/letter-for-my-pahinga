import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import { SURPRISES } from "../data/letter";
import { useFx } from "../lib/fx";

const ICONS = { wish: Sparkles, hug: Heart, reminder: Gift };

export default function Surprise() {
  const [selected, setSelected] = useState(null);
  const { burst } = useFx();

  const choose = (surprise) => {
    setSelected(surprise);
    burst(8);
  };

  return (
    <div className="surprise">
      <h3>A tiny surprise for you</h3>
      <p>Pick whichever feels nice. This one is just for fun, no reply needed.</p>
      <div className="surprise-choices">
        {SURPRISES.map((surprise) => {
          const Icon = ICONS[surprise.id];
          return (
            <button
              key={surprise.id}
              type="button"
              className="surprise-choice"
              aria-pressed={selected?.id === surprise.id}
              onClick={() => choose(surprise)}
            >
              <Icon size={17} aria-hidden="true" />
              {surprise.label}
            </button>
          );
        })}
      </div>
      {selected && (
        <motion.p
          key={selected.id}
          className="surprise-message"
          aria-live="polite"
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <Heart size={16} fill="currentColor" aria-hidden="true" />
          {selected.message}
        </motion.p>
      )}
    </div>
  );
}
