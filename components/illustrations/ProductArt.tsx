import type { ReactNode } from "react";
import type { ProductKey } from "@/lib/site";
import { c, Svg, Tube } from "./parts";

const VB = "0 0 200 160";

const art: Record<ProductKey, ReactNode> = {
  reagents: (
    <>
      <rect x="66" y="42" width="24" height="18" fill={c.white} />
      <rect x="62" y="28" width="32" height="18" rx="5" fill={c.navy} />
      <rect x="52" y="56" width="52" height="88" rx="10" fill={c.white} />
      <rect x="52" y="80" width="52" height="36" fill={c.pink} />
      <rect x="61" y="90" width="28" height="5" rx="2.5" fill={c.white} />
      <rect x="61" y="101" width="18" height="5" rx="2.5" fill={c.white} opacity="0.7" />
      <rect x="131" y="50" width="8" height="16" rx="3" fill={c.navy} />
      <rect x="124" y="62" width="22" height="22" rx="5" fill={c.navy} />
      <rect x="116" y="82" width="38" height="62" rx="8" fill={c.brand} />
      <rect x="116" y="100" width="38" height="22" fill={c.white} />
      <rect x="123" y="108" width="20" height="5" rx="2.5" fill={c.sky} />
    </>
  ),
  calibrators: (
    <>
      <Tube x={42} y={54} w={30} h={90} fill={0.3} liquid={c.brand} cap={c.navy} />
      <Tube x={85} y={54} w={30} h={90} fill={0.52} liquid={c.brand} cap={c.navy} />
      <Tube x={128} y={54} w={30} h={90} fill={0.74} liquid={c.brand} cap={c.navy} />
      <g fill={c.pink}>
        <rect x="76" y="114" width="6" height="3" rx="1.5" />
        <rect x="119" y="94" width="6" height="3" rx="1.5" />
        <rect x="162" y="74" width="6" height="3" rx="1.5" />
      </g>
    </>
  ),
  controls: (
    <>
      <Tube x={56} y={48} w={38} h={96} fill={0.5} liquid={c.pink} cap={c.navy} />
      <Tube x={104} y={72} w={30} h={72} fill={0.55} liquid={c.sun} cap={c.navy} />
      <circle cx="150" cy="52" r="21" fill={c.brand} />
      <path d="M140 52l7 7 13-14" stroke={c.white} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  kits: (
    <>
      <rect x="146" y="60" width="10" height="16" rx="3" fill={c.navy} />
      <rect x="136" y="72" width="30" height="72" rx="8" fill={c.brand} />
      <rect x="136" y="92" width="30" height="20" fill={c.white} />
      <g transform="rotate(-10 86 96)">
        <rect x="22" y="66" width="128" height="58" rx="14" fill={c.white} />
        <rect x="40" y="82" width="58" height="26" rx="7" fill={c.sky} />
        <rect x="56" y="82" width="5" height="26" fill={c.pink} />
        <rect x="74" y="82" width="5" height="26" fill={c.pink} />
        <circle cx="124" cy="95" r="11" fill={c.sky} />
        <circle cx="124" cy="95" r="5" fill={c.pink} />
      </g>
    </>
  ),
  receptacles: (
    <>
      <path d="M46 68 h62 l-6 70 a6 6 0 0 1 -6 6 h-38 a6 6 0 0 1 -6 -6 z" fill={c.white} />
      <path d="M49.5 106 h55 l-2.6 32 a6 6 0 0 1 -6 6 h-38 a6 6 0 0 1 -6 -6 z" fill={c.sunLight} />
      <rect x="40" y="54" width="74" height="17" rx="6" fill={c.pink} />
      <Tube x={126} y={58} w={18} h={86} fill={0.5} liquid={c.blush} cap={c.navy} />
      <Tube x={152} y={58} w={18} h={86} fill={0.6} liquid={c.sky} cap={c.sun} />
    </>
  ),
  disposables: (
    <>
      <g transform="rotate(-32 100 78)">
        <rect x="14" y="75" width="30" height="6" fill={c.navy} />
        <rect x="8" y="62" width="9" height="32" rx="3.5" fill={c.navy} />
        <rect x="40" y="58" width="7" height="40" rx="3.5" fill={c.navy} />
        <rect x="44" y="65" width="92" height="26" rx="5" fill={c.white} />
        <rect x="86" y="69" width="46" height="18" rx="3" fill={c.blush} />
        <g fill={c.navy} opacity="0.35">
          <rect x="60" y="65" width="2" height="9" />
          <rect x="72" y="65" width="2" height="9" />
          <rect x="84" y="65" width="2" height="9" />
          <rect x="96" y="65" width="2" height="9" />
          <rect x="108" y="65" width="2" height="9" />
        </g>
        <rect x="136" y="71" width="12" height="14" rx="2" fill={c.brand} />
        <rect x="148" y="76.6" width="44" height="2.8" rx="1.4" fill={c.navy} />
      </g>
      <g transform="rotate(18 140 122)">
        <rect x="104" y="110" width="72" height="24" rx="12" fill={c.sunLight} />
        <rect x="128" y="110" width="24" height="24" fill={c.white} />
      </g>
    </>
  ),
  chemistry: (
    <>
      <rect x="42" y="136" width="20" height="8" rx="3" fill={c.navy} />
      <rect x="138" y="136" width="20" height="8" rx="3" fill={c.navy} />
      <rect x="28" y="38" width="144" height="46" rx="16" fill={c.sky} />
      <rect x="28" y="60" width="144" height="80" rx="12" fill={c.white} />
      <circle cx="76" cy="100" r="28" fill={c.mist} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={76 + Math.cos(a) * 18} cy={100 + Math.sin(a) * 18} r="4" fill={i === 2 ? c.pink : c.brand} />;
      })}
      <circle cx="76" cy="100" r="5.5" fill={c.navy} />
      <rect x="116" y="78" width="44" height="32" rx="5" fill={c.navy} />
      <path d="M123 100l8-9 7 6 10-11 6 5" stroke={c.pink} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="122" cy="124" r="5" fill={c.brand} />
      <circle cx="138" cy="124" r="5" fill={c.sun} />
    </>
  ),
  hematology: (
    <>
      <rect x="44" y="26" width="112" height="118" rx="15" fill={c.white} />
      <rect x="56" y="40" width="64" height="48" rx="7" fill={c.navy} />
      <path d="M63 80 C70 80 71 54 79 54 S88 80 95 80" stroke={c.pink} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M88 80 C95 80 96 64 103 64 S109 80 114 80" stroke={c.sky} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <rect x="128" y="40" width="18" height="66" rx="7" fill={c.mist} />
      <Tube x={132} y={62} w={10} h={38} fill={0.55} liquid={c.pink} cap={c.navy} />
      <rect x="56" y="98" width="64" height="8" rx="4" fill={c.mist} />
      <path d="M88 112 q9 12 9 18 a9 9 0 0 1 -18 0 q0 -6 9 -18z" fill={c.pink} />
    </>
  ),
  hormonal: (
    <>
      <rect x="108" y="24" width="56" height="46" rx="7" fill={c.navy} />
      <rect x="117" y="34" width="24" height="5" rx="2.5" fill={c.sky} />
      <rect x="117" y="45" width="38" height="5" rx="2.5" fill={c.white} opacity="0.4" />
      <rect x="117" y="55" width="30" height="5" rx="2.5" fill={c.white} opacity="0.4" />
      <rect x="130" y="66" width="12" height="10" fill={c.navy} />
      <rect x="36" y="136" width="20" height="8" rx="3" fill={c.navy} />
      <rect x="144" y="136" width="20" height="8" rx="3" fill={c.navy} />
      <rect x="24" y="64" width="152" height="76" rx="12" fill={c.white} />
      <path d="M24 86 v-10 a12 12 0 0 1 12 -12 h128 a12 12 0 0 1 12 12 v10 z" fill={c.sky} />
      <rect x="38" y="96" width="70" height="34" rx="8" fill={c.mist} />
      <rect x="47" y="104" width="9" height="19" rx="3" fill={c.pink} />
      <rect x="62" y="104" width="9" height="19" rx="3" fill={c.brand} />
      <rect x="77" y="104" width="9" height="19" rx="3" fill={c.sun} />
      <rect x="92" y="104" width="9" height="19" rx="3" fill={c.navy} />
      <rect x="120" y="108" width="44" height="9" rx="4.5" fill={c.mist} />
    </>
  ),
  centrifuge: (
    <>
      <path d="M52 34 a48 14 0 0 1 96 0 v8 h-96 z" fill={c.sky} />
      <rect x="94" y="40" width="12" height="20" fill={c.navy} />
      <rect x="34" y="68" width="132" height="76" rx="13" fill={c.white} />
      <ellipse cx="100" cy="70" rx="56" ry="17" fill={c.navy} />
      <ellipse cx="100" cy="70" rx="42" ry="11.5" fill={c.sky} />
      {[-28, -10, 10, 28].map((dx) => (
        <ellipse key={dx} cx={100 + dx} cy={70 + (Math.abs(dx) > 20 ? 0 : 5)} rx="6" ry="3.4" fill={dx === 10 ? c.pink : c.brand} />
      ))}
      <rect x="52" y="104" width="50" height="24" rx="5" fill={c.navy} />
      <rect x="60" y="112" width="10" height="8" rx="2" fill={c.pink} />
      <rect x="74" y="112" width="10" height="8" rx="2" fill={c.pink} />
      <rect x="88" y="112" width="6" height="8" rx="2" fill={c.pink} opacity="0.5" />
      <circle cx="134" cy="116" r="12" fill={c.brand} />
      <rect x="132.5" y="106" width="3" height="10" rx="1.5" fill={c.white} />
    </>
  ),
  microscope: (
    <>
      <rect x="56" y="126" width="96" height="18" rx="8" fill={c.navy} />
      <path d="M130 128 C156 96 152 52 118 36" stroke={c.navy} strokeWidth="15" fill="none" strokeLinecap="round" />
      <rect x="104" y="92" width="9" height="36" fill={c.brand} />
      <rect x="70" y="84" width="74" height="10" rx="4" fill={c.navy} />
      <rect x="92" y="79" width="32" height="5" rx="2" fill={c.pink} />
      <g transform="rotate(-18 96 44)">
        <rect x="89" y="68" width="14" height="16" rx="3" fill={c.sky} />
        <rect x="84" y="10" width="24" height="60" rx="8" fill={c.brand} />
        <rect x="88" y="-6" width="16" height="20" rx="4" fill={c.pink} />
      </g>
      <circle cx="144" cy="102" r="10" fill={c.pink} />
      <circle cx="144" cy="102" r="3.6" fill={c.white} />
    </>
  ),
  electrophoresis: (
    <>
      <path d="M152 50 C182 50 182 78 168 96" stroke={c.pink} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M48 50 C18 50 18 78 32 96" stroke={c.navy} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="46" y="30" width="108" height="50" rx="7" fill={c.sky} />
      <rect x="58" y="42" width="84" height="26" rx="3" fill={c.white} />
      <g fill={c.brand}>
        <rect x="66" y="48" width="10" height="3" rx="1.5" />
        <rect x="66" y="58" width="10" height="3" rx="1.5" />
        <rect x="86" y="52" width="10" height="3" rx="1.5" />
        <rect x="106" y="48" width="10" height="3" rx="1.5" />
        <rect x="126" y="55" width="10" height="3" rx="1.5" />
      </g>
      <rect x="106" y="59" width="10" height="3" rx="1.5" fill={c.pink} />
      <rect x="86" y="61" width="10" height="3" rx="1.5" fill={c.pink} />
      <rect x="28" y="84" width="144" height="60" rx="11" fill={c.white} />
      <rect x="42" y="98" width="40" height="24" rx="4" fill={c.navy} />
      <rect x="90" y="98" width="40" height="24" rx="4" fill={c.navy} />
      <g fill={c.pink}>
        <rect x="49" y="105" width="7" height="10" rx="1.5" />
        <rect x="59" y="105" width="7" height="10" rx="1.5" />
        <rect x="69" y="105" width="7" height="10" rx="1.5" />
        <rect x="97" y="105" width="7" height="10" rx="1.5" />
        <rect x="107" y="105" width="7" height="10" rx="1.5" />
      </g>
      <circle cx="152" cy="110" r="9" fill={c.brand} />
      <rect x="42" y="130" width="88" height="5" rx="2.5" fill={c.mist} />
    </>
  ),
  glucometer: (
    <>
      <rect x="84" y="10" width="14" height="36" rx="2" fill={c.white} />
      <rect x="84" y="10" width="14" height="9" rx="2" fill={c.pink} />
      <rect x="54" y="38" width="74" height="106" rx="24" fill={c.brand} />
      <rect x="64" y="52" width="54" height="42" rx="8" fill={c.white} />
      <text x="91" y="81" textAnchor="middle" fontSize="22" fontWeight="700" fill={c.navy} style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
        5.4
      </text>
      <circle cx="91" cy="118" r="11" fill={c.white} />
      <path d="M118 12 q8 11 8 16 a8 8 0 0 1 -16 0 q0 -5 8 -16z" fill={c.pink} />
      <rect x="146" y="72" width="22" height="16" rx="4" fill={c.navy} />
      <rect x="142" y="84" width="30" height="60" rx="8" fill={c.white} />
      <rect x="142" y="100" width="30" height="20" fill={c.sunLight} />
    </>
  ),
};

export function ProductArt({ name, className = "" }: { name: ProductKey; className?: string }) {
  return (
    <Svg viewBox={VB} className={className}>
      {art[name]}
    </Svg>
  );
}
