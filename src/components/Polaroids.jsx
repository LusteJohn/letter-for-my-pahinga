export default function Polaroids({ photos }) {
  return (
    <div className="polas">
      {photos.map((p, i) => (
        <figure key={p.cap} className="pola" style={{ "--rot": `${i % 2 ? 4 : -5}deg`, "--i": i }}>
          <img src={p.src} alt={p.cap} />
          <figcaption>{p.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}
