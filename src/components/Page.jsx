import { useEffect } from "react";
import { BACKGROUNDS, ME } from "../data/letter";
import { useFx } from "../lib/fx";
import Illustration from "./Illustration";
import Polaroids from "./Polaroids";
import Counter from "./Counter";
import Reply from "./Reply";
import Surprise from "./Surprise";
import Sticker from "./Sticker";

// One section of the letter. Words fade in one by one once the section scrolls into view.
export default function Page({ index, page, vis, last, minH }) {
  const { burst } = useFx();
  useEffect(() => { if (vis && last) burst(14); }, [vis, last, burst]);

  const paper = BACKGROUNDS[page.background];
  const paras = [].concat(page.text || []);
  const total = [...paras, ...(page.list || [])].join(" ").split(" ").length;
  const step = Math.min(0.06, 2.4 / total);
  let d = 0;
  const wrap = (t) => t.split(" ").map((w, i) => (
    <span key={i} className="w" style={{ animationDelay: (d += step).toFixed(2) + "s" }}>{w}&nbsp;</span>
  ));

  return (
    <section
      className={"page" + (vis ? " vis" : "")}
      data-i={index}
      style={{
        minHeight: minH,
        "--page-paper": paper.paper,
        "--page-sticker": `url("${import.meta.env.BASE_URL}stickers/${paper.sticker}")`,
      }}
    >
      {page.photos ? <Polaroids photos={page.photos} /> : <Illustration name={page.icon} />}
      <h2>{page.title}</h2>
      {page.stickerTrail && (
        <div className="sticker-trail" aria-hidden="true">
          {page.stickerTrail.map((name, i) => <Sticker key={name + i} name={name} delay={0.25 + i * 0.14} />)}
        </div>
      )}
      {paras.map((t, i) => (
        <p key={i}>
          {wrap(t)}
          {i === 0 && page.sticker && <Sticker name={page.sticker} delay={d + 0.25} />}
        </p>
      ))}
      {page.list && <ul>{page.list.map((t, i) => <li key={i}>{wrap(t)}</li>)}</ul>}
      {last && <Counter active={vis} />}
      {last && <Surprise />}
      {last && <div className="sign w" style={{ animationDelay: (d + 0.4).toFixed(2) + "s" }}>Yours, {ME}</div>}
      {last && <Reply />}
    </section>
  );
}
