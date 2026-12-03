import { ENVELOPE_DATE, HER } from "../data/letter";

export default function Envelope({ onClick, envelopeRef }) {
  return (
    <button ref={envelopeRef} className="env" onClick={onClick} aria-label={`Open the letter for ${HER}`}>
      <svg viewBox="0 0 300 200" aria-hidden="true">
        <rect x="4" y="10" width="292" height="186" rx="10" fill="#a81f36" />
        <path d="M4 196 L150 100 L296 196Z" fill="#8c1a2d" />
        <text x="150" y="164" textAnchor="middle" fontFamily="Caveat,cursive" fontWeight="600" fontSize="24" fill="#f6d27a">For {HER}</text>
        <text x="150" y="184" textAnchor="middle" fontFamily="Cormorant Garamond,Georgia,serif" fontSize="10" letterSpacing="1.5" fill="#f3c4cc">SEALED · {ENVELOPE_DATE}</text>
        <path d="M4 12 L150 118 L296 12Z" fill="#c52e46" className="flap" />
        <g className="seal">
          <circle cx="150" cy="112" r="24" fill="#2f7a56" stroke="#f6d27a" strokeWidth="2" />
          <path d="M150 124c-12-8-16-14-16-19a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 5-4 11-16 19z" fill="#f6d27a" />
        </g>
      </svg>
    </button>
  );
}
