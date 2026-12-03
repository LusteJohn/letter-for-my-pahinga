import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Heart } from "lucide-react";

// Shared effects: floating hearts and the small "toast" message.
const Fx = createContext(null);
export const useFx = () => useContext(Fx);

export function FxProvider({ children }) {
  const [hearts, setHearts] = useState([]);
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const id = useRef(0);
  const timer = useRef();

  const burst = useCallback((n) => {
    const items = Array.from({ length: n }, () => ({
      id: ++id.current,
      left: Math.random() * 100,
      dur: 4 + Math.random() * 4,
      delay: Math.random() * 1.2,
      size: 14 + Math.random() * 18,
      color: Math.random() > 0.5 ? "#c8354b" : "#f6d27a",
    }));
    setHearts((h) => [...h, ...items]);
    setTimeout(() => setHearts((h) => h.filter((x) => !items.includes(x))), 9500);
  }, []);

  const toast = useCallback((m) => {
    setMsg(m);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 2800);
  }, []);

  return (
    <Fx.Provider value={{ burst, toast }}>
      {children}
      {hearts.map((h) => (
        <div key={h.id} className="fl" style={{ left: h.left + "vw", animationDuration: h.dur + "s", animationDelay: h.delay + "s" }}>
          <Heart size={h.size} fill={h.color} color={h.color} />
        </div>
      ))}
      <div id="toast" role="status" className={show ? "show" : ""}>{msg}</div>
    </Fx.Provider>
  );
}
