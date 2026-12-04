function SceneArt({ type, accent }) {
  if (type === "chat") {
    return (
      <g fill="none" stroke={accent} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M715 250h170a28 28 0 0 1 28 28v72a28 28 0 0 1-28 28h-83l-43 35v-35h-44a28 28 0 0 1-28-28v-72a28 28 0 0 1 28-28z" />
        <path d="M760 305h95M760 335h62" />
        <path d="M835 445h125a24 24 0 0 1 24 24v54a24 24 0 0 1-24 24h-22v27l-36-27h-67a24 24 0 0 1-24-24v-54a24 24 0 0 1 24-24z" opacity=".55" />
      </g>
    );
  }

  if (type === "moon") {
    return (
      <g fill={accent}>
        <path d="M850 205a112 112 0 1 0 112 112 104 104 0 0 1-112-112z" opacity=".7" />
        <circle cx="727" cy="271" r="5" /><circle cx="1015" cy="320" r="4" />
        <circle cx="936" cy="170" r="3" /><circle cx="694" cy="390" r="3" />
      </g>
    );
  }

  if (type === "shore") {
    return (
      <g fill="none" stroke={accent} strokeLinecap="round" strokeWidth="3">
        <circle cx="865" cy="270" r="60" fill={accent} opacity=".22" />
        <path d="M665 390q45-30 90 0t90 0 90 0 90 0M645 440q50-30 100 0t100 0 100 0 100 0M700 490q45-28 90 0t90 0 90 0" opacity=".65" />
      </g>
    );
  }

  if (type === "memories") {
    return (
      <g fill="none" stroke={accent} strokeWidth="3">
        <g transform="rotate(-9 800 340)">
          <rect x="705" y="235" width="145" height="190" rx="5" />
          <rect x="720" y="250" width="115" height="115" rx="3" fill={accent} opacity=".13" />
        </g>
        <g transform="rotate(8 900 390)" opacity=".65">
          <rect x="840" y="285" width="145" height="190" rx="5" />
          <rect x="855" y="300" width="115" height="115" rx="3" fill={accent} opacity=".13" />
        </g>
      </g>
    );
  }

  if (type === "heart") {
    return (
      <g fill={accent}>
        <path d="M860 430s-138-83-138-174a71 71 0 0 1 138-25 71 71 0 0 1 138 25c0 91-138 174-138 174z" opacity=".35" />
        <circle cx="860" cy="333" r="190" fill="none" stroke={accent} strokeWidth="2" opacity=".35" />
        <circle cx="860" cy="333" r="235" fill="none" stroke={accent} strokeWidth="1.5" opacity=".2" />
      </g>
    );
  }

  if (type === "hills") {
    return (
      <g fill={accent}>
        <circle cx="890" cy="225" r="50" opacity=".45" />
        <path d="M600 510q135-200 270 0 150-245 300 0z" opacity=".22" />
        <path d="M650 540q125-150 250 0 125-170 250 0z" opacity=".35" />
      </g>
    );
  }

  return (
    <g fill={accent}>
      <circle cx="860" cy="300" r="115" opacity=".12" />
      <circle cx="860" cy="300" r="76" opacity=".2" />
      <path d="M860 370s-90-54-90-113a46 46 0 0 1 90-16 46 46 0 0 1 90 16c0 59-90 113-90 113z" opacity=".75" />
      <circle cx="700" cy="210" r="3" /><circle cx="1015" cy="245" r="4" />
      <circle cx="980" cy="405" r="3" /><circle cx="730" cy="450" r="4" />
    </g>
  );
}

export default function SectionBackground({ scene, active }) {
  return (
    <div className={"section-bg" + (active ? " active" : "")} aria-hidden="true">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="section-sky" x1="0" y1="0" x2="0" y2="1">
            <stop className="section-sky-top" offset="0%" stopColor={scene.top} />
            <stop className="section-sky-bottom" offset="100%" stopColor={scene.bottom} />
          </linearGradient>
          <radialGradient id="section-glow">
            <stop className="section-glow-inner" offset="0%" stopColor={scene.glow} stopOpacity=".22" />
            <stop className="section-glow-outer" offset="100%" stopColor={scene.glow} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#section-sky)" />
        <g fill={scene.accent} opacity=".3">
          <circle cx="115" cy="125" r="2" /><circle cx="325" cy="250" r="2.5" />
          <circle cx="505" cy="105" r="1.8" /><circle cx="1080" cy="150" r="2.2" />
          <circle cx="1050" cy="500" r="1.8" /><circle cx="170" cy="570" r="2.4" />
          <circle cx="445" cy="440" r="1.7" /><circle cx="620" cy="210" r="2" />
        </g>
        <ellipse cx="860" cy="330" rx="390" ry="330" fill="url(#section-glow)" />
        <g key={scene.art} className="section-art">
          <SceneArt type={scene.art} accent={scene.accent} />
        </g>
      </svg>
    </div>
  );
}
