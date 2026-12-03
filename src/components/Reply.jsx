import { useState } from "react";
import { motion } from "framer-motion";
import { REPLIES } from "../data/letter";
import { useFx } from "../lib/fx";

// A gentle, no-pressure reply. It only shows on her screen.
export default function Reply() {
  const [pick, setPick] = useState(null);
  const { burst } = useFx();
  const choose = (k) => { setPick(k); burst(12); };

  return (
    <div className="reply">
      {pick ? (
        <motion.div className="rmsg" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{REPLIES[pick]}</motion.div>
      ) : (
        <>
          <small>If you’d like to answer, you can tap one. No pressure at all, lablab.</small>
          <button className="rb" onClick={() => choose("thanks")}>Thank you po</button>
          <button className="rb alt" onClick={() => choose("time")}>Take your time</button>
          <button className="rb alt" onClick={() => choose("hug")}>Send a hug</button>
        </>
      )}
    </div>
  );
}
