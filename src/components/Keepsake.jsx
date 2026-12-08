import { Heart } from "lucide-react";
import { KEEPSAKE_DATE, ME } from "../data/letter";

export default function Keepsake() {
  return (
    <aside className="keepsake">
      <img src={`${import.meta.env.BASE_URL}stickers/hug-heart.png`} alt="" />
      <p className="keepsake-title">A little moment to keep</p>
      <time dateTime={KEEPSAKE_DATE.iso}>{KEEPSAKE_DATE.label}</time>
      <p className="keepsake-signoff"><Heart size={14} fill="currentColor" aria-hidden="true" /> With care, {ME}</p>
    </aside>
  );
}
