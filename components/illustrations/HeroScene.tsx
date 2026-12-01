import { c, Cross, Svg, Tube } from "./parts";

/** Lab bench: analyzer, tube rack and microscope on the profile's slanted blue panel. */
export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <Svg
      viewBox="0 0 640 580"
      className={className}
      title="Illustration of a laboratory bench with a hematology analyzer, a rack of sample tubes and a microscope"
    >
      <defs>
        <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.4" fill={c.white} opacity="0.14" />
        </pattern>
      </defs>

      {/* slanted panel */}
      <polygon points="190,10 630,10 450,570 10,570" fill={c.brand} />
      <polygon points="190,10 630,10 450,570 10,570" fill="url(#hero-dots)" />
      <polygon points="96,150 134,150 98,262 60,262" fill={c.pink} />

      {/* floating: results clipboard */}
      <g className="bob">
        <g transform="translate(176 54) rotate(-7)">
          <rect width="128" height="158" rx="14" fill={c.white} />
          <rect x="42" y="-9" width="44" height="18" rx="6" fill={c.navy} />
          <rect x="20" y="34" width="62" height="8" rx="4" fill={c.navy} />
          <rect x="20" y="56" width="88" height="7" rx="3.5" fill={c.sky} />
          <rect x="20" y="74" width="70" height="7" rx="3.5" fill={c.sky} />
          <rect x="20" y="92" width="80" height="7" rx="3.5" fill={c.sky} />
          <circle cx="94" cy="126" r="15" fill={c.pink} />
          <path d="M87 126l5 5 9-10" stroke={c.white} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20" y="122" width="44" height="7" rx="3.5" fill={c.sky} />
        </g>
      </g>

      {/* floating: supply box */}
      <g className="bob" style={{ animationDelay: "-3s" }}>
        <g transform="translate(424 78) rotate(6)">
          <rect width="124" height="96" rx="12" fill={c.card} />
          <rect x="52" width="20" height="96" fill={c.cardDark} />
          <circle cx="62" cy="50" r="25" fill={c.white} />
          <Cross cx={62} cy={50} s={30} t={10} />
        </g>
      </g>

      {/* small marks */}
      <g fill={c.white} opacity="0.55">
        <rect x="372" y="208" width="18" height="4" rx="2" />
        <rect x="379" y="201" width="4" height="18" rx="2" />
        <rect x="562" y="232" width="14" height="4" rx="2" />
        <rect x="567" y="227" width="4" height="14" rx="2" />
      </g>
      <circle cx="338" cy="262" r="6" fill={c.sun} />

      {/* bench */}
      <rect x="34" y="452" width="574" height="20" rx="10" fill={c.navy} />

      {/* analyzer */}
      <g>
        <rect x="94" y="444" width="30" height="9" rx="3" fill={c.navy} />
        <rect x="248" y="444" width="30" height="9" rx="3" fill={c.navy} />
        <rect x="70" y="252" width="232" height="194" rx="22" fill={c.white} />
        <path d="M70 298 v-24 a22 22 0 0 1 22 -22 h188 a22 22 0 0 1 22 22 v24 z" fill={c.sky} />
        <rect x="92" y="271" width="46" height="9" rx="4.5" fill={c.pink} />
        <circle cx="270" cy="275" r="6" fill={c.white} />
        {/* screen */}
        <rect x="92" y="316" width="122" height="88" rx="10" fill={c.navy} />
        <rect x="104" y="328" width="40" height="5" rx="2.5" fill={c.white} opacity="0.45" />
        <rect x="150" y="328" width="22" height="5" rx="2.5" fill={c.white} opacity="0.25" />
        <path d="M104 390 C118 390 120 346 134 346 S150 390 164 390" stroke={c.pink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M150 390 C164 390 166 362 178 362 S192 390 202 390" stroke={c.sky} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* sample bay */}
        <rect x="230" y="316" width="52" height="112" rx="10" fill={c.mist} />
        <rect x="254" y="316" width="4" height="26" fill={c.navy} />
        <Tube x={247} y={352} w={18} h={64} fill={0.55} liquid={c.pink} cap={c.navy} />
        {/* controls */}
        <circle cx="103" cy="424" r="6.5" fill={c.brand} />
        <circle cx="124" cy="424" r="6.5" fill={c.sun} />
        <rect x="142" y="418" width="72" height="12" rx="6" fill={c.mist} />
      </g>

      {/* tube rack */}
      <g>
        <Tube x={330} y={352} fill={0.5} liquid={c.blush} cap={c.pink} />
        <Tube x={358} y={352} fill={0.62} liquid={c.sunLight} cap={c.sun} />
        <Tube x={386} y={352} fill={0.45} liquid={c.pink} cap={c.navy} />
        <Tube x={414} y={352} fill={0.58} liquid={c.sky} cap={c.white} />
        <rect x="318" y="406" width="126" height="46" rx="10" fill={c.cream} />
        <rect x="334" y="424" width="42" height="7" rx="3.5" fill={c.sky} />
        <rect x="384" y="424" width="20" height="7" rx="3.5" fill={c.blush} />
      </g>

      {/* microscope */}
      <g>
        <rect x="468" y="430" width="128" height="23" rx="10" fill={c.sky} />
        <path d="M566 434 C602 384 596 312 544 284" stroke={c.sky} strokeWidth="21" fill="none" strokeLinecap="round" />
        <rect x="533" y="378" width="12" height="54" fill={c.deep} />
        <rect x="486" y="366" width="100" height="13" rx="5" fill={c.navy} />
        <rect x="518" y="360" width="42" height="6" rx="2" fill={c.pink} />
        <g transform="rotate(-18 520 290)">
          <rect x="512" y="330" width="18" height="24" rx="4" fill={c.sky} />
          <rect x="505" y="236" width="32" height="98" rx="11" fill={c.navy} />
          <rect x="511" y="212" width="20" height="28" rx="5" fill={c.pink} />
        </g>
        <circle cx="585" cy="396" r="14" fill={c.pink} />
        <circle cx="585" cy="396" r="5" fill={c.white} />
      </g>
    </Svg>
  );
}
