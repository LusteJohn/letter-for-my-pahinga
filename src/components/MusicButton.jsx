import { useState } from "react";
import { Music } from "lucide-react";
import { useMusicBox } from "../hooks/useMusicBox";

export default function MusicButton() {
  const { playing, toggle } = useMusicBox();
  const [nudge, setNudge] = useState(true);
  return (
    <button
      id="music"
      className={(nudge ? "nudge " : "") + (playing ? "on" : "")}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      title="Music"
      onClick={() => { setNudge(false); toggle(); }}
    >
      <Music size={22} />
    </button>
  );
}
