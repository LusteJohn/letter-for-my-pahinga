import { useState } from "react";
import { Music, Waves } from "lucide-react";
import { useMusicBox } from "../hooks/useMusicBox";
import { useShoreline } from "../hooks/useShoreline";

const SOUND_OPTIONS = [
  { id: "off", label: "Sound off" },
  { id: "music", label: "Music box" },
  { id: "shoreline", label: "Shoreline" },
];

export default function MusicButton() {
  const musicBox = useMusicBox();
  const shoreline = useShoreline();
  const [mode, setMode] = useState("off");
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [nudge, setNudge] = useState(true);

  const chooseSound = async (choice) => {
    if (busy) return;
    setBusy(true);
    setNudge(false);
    musicBox.clearError();
    shoreline.clearError();

    try {
      const nextMode = choice === mode ? "off" : choice;
      if (mode === "music") await musicBox.toggle();
      if (mode === "shoreline") await shoreline.toggle();

      let started = true;
      if (nextMode === "music") started = await musicBox.toggle();
      if (nextMode === "shoreline") started = await shoreline.toggle();
      setMode(started ? nextMode : "off");
    } finally {
      setBusy(false);
    }
  };

  const error = musicBox.error || shoreline.error;
  const Icon = mode === "shoreline" ? Waves : Music;

  return (
    <div className="sound-controls">
      <div className="sound-menu" id="sound-menu" aria-label="Optional background sound" hidden={!menuOpen}>
        <p>Choose a sound; it starts only when you tap.</p>
        <div className="sound-options">
          {SOUND_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={mode === option.id}
              disabled={busy}
              onClick={() => chooseSound(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        {error && <p className="sound-error" role="status">{error}</p>}
      </div>
      <button
        id="music"
        className={(nudge ? "nudge " : "") + (mode !== "off" ? "on" : "")}
        aria-label="Choose optional background sound"
        aria-expanded={menuOpen}
        aria-controls="sound-menu"
        title="Optional background sound"
        onClick={() => { setNudge(false); setMenuOpen((open) => !open); }}
      >
        <Icon size={22} />
      </button>
    </div>
  );
}
