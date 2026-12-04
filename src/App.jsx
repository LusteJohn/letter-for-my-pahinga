import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import Sky from "./components/Sky";
import Scene from "./components/Scene";
import Lights from "./components/Lights";
import Envelope from "./components/Envelope";
import Letter from "./components/Letter";
import MusicButton from "./components/MusicButton";
import ShootingStars from "./components/ShootingStars";
import TapHearts from "./components/TapHearts";
import SectionBackground from "./components/SectionBackground";
import { BACKGROUNDS, PAGES } from "./data/letter";
import { useFx } from "./lib/fx";

export default function App() {
  const { burst } = useFx();
  const envelopeRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const [flap, setFlap] = useState(false);       // envelope flap is open
  const [gone, setGone] = useState(false);       // letter popped up (envelope slides away)
  const [mounted, setMounted] = useState(false); // letter is in the page
  const [run, setRun] = useState(0);             // remount key so the letter restarts from the top
  const [closing, setClosing] = useState(false);

  const open = () => {
    if (flap) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setFlap(true);
    if (!reduceMotion) burst(6);
    if (reduceMotion) {
      setMounted(true);
      setRun((r) => r + 1);
      setGone(true);
      return;
    }
    setTimeout(() => { setMounted(true); setRun((r) => r + 1); }, 900);
    setTimeout(() => setGone(true), 950);
  };

  const close = () => {
    if (closing) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    setGone(false);                                              // letter slides back down
    setActivePage(0);
    if (reduceMotion) {
      setFlap(false);
      setMounted(false);
      setClosing(false);
      envelopeRef.current?.focus();
      return;
    }
    setTimeout(() => { setFlap(false); burst(4); }, 1000);       // flap folds shut, seal returns
    setTimeout(() => {
      setMounted(false);
      setClosing(false);
      envelopeRef.current?.focus();
    }, 1800);
  };

  return (
    <>
      <Sky />
      <SectionBackground scene={BACKGROUNDS[PAGES[activePage].background]} active={mounted && gone} />
      <Scene />
      <Lights />
      <MusicButton />
      <ShootingStars />
      <TapHearts />
      <main>
        <div className={"stage" + (flap ? " open" : "") + (gone ? " gone" : "") + (closing ? " closing" : "")} id="stage">
          <Envelope envelopeRef={envelopeRef} onClick={open} />
          <p className="hint"><Sparkles size={20} color="#f6d27a" fill="#f6d27a" />Tap or press Enter to open your letter</p>
          {mounted && <Letter key={run} active={gone} onClose={close} onSectionChange={setActivePage} />}
        </div>
      </main>
    </>
  );
}
