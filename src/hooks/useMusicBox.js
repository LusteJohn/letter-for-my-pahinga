import { useCallback, useEffect, useRef, useState } from "react";

// An original music-box melody played with the Web Audio API (no audio files).
const MEL = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33];
const BASS = [261.63, 220, 174.61, 196];

export function useMusicBox() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const r = useRef({ ac: null, master: null, timer: null, step: 0 });

  const bell = (f, t, dur, v) => {
    const { ac, master } = r.current;
    [[1, v], [2, v * 0.25]].forEach(([m, vol]) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur / m);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  };

  const tick = () => {
    const s = r.current;
    const t = s.ac.currentTime + 0.05;
    bell(MEL[s.step % 16], t, 1.5, 0.12);
    if (s.step % 4 === 0) bell(BASS[(s.step / 4) % 4], t, 2, 0.1);
    s.step++;
  };

  const clearError = useCallback(() => setError(""), []);
  const toggle = useCallback(async () => {
    const s = r.current;
    setError("");
    try {
      if (!s.ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error("Audio is not supported in this browser.");
        s.ac = new AC();
        s.master = s.ac.createGain();
        s.master.gain.value = 0.8;
        s.master.connect(s.ac.destination);
      }
      if (s.timer) {
        clearInterval(s.timer);
        s.timer = null;
        setPlaying(false);
        await s.ac.suspend();
        return false;
      } else {
        await s.ac.resume();
        tick();
        s.timer = setInterval(tick, 480);
        setPlaying(true);
        return true;
      }
    } catch (audioError) {
      if (s.timer) clearInterval(s.timer);
      s.timer = null;
      setPlaying(false);
      setError(audioError instanceof Error ? audioError.message : "The music box could not start.");
      return false;
    }
  }, []);

  useEffect(() => () => {
    clearInterval(r.current.timer);
    r.current.ac?.close();
  }, []);

  return { playing, toggle, error, clearError };
}
