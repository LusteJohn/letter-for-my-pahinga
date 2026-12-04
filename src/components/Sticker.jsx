const STICKERS = {
  sparkles: "heart-bow",
  chat: "open-envelope",
  idea: "envelope-heart",
  waves: "heart-balloon",
  camera: "mailbox",
  gift: "gift-box",
  star: "winged-heart",
  heart: "hug-heart",
  hearts: "heart-cluster",
};

export default function Sticker({ name, delay }) {
  return (
    <span className={`sticker sticker-${name}`} style={{ "--sticker-delay": `${delay.toFixed(2)}s` }} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}stickers/${STICKERS[name]}.png`} alt="" />
    </span>
  );
}
