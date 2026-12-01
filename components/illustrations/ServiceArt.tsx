import type { ReactNode } from "react";
import type { ServiceKey } from "@/lib/site";
import { c, Cross, Svg, Tube } from "./parts";

const VB = "0 0 360 280";

function Backdrop({ tone = c.mist }: { tone?: string }) {
  return <polygon points="76,18 352,18 284,262 8,262" fill={tone} />;
}

function Ground() {
  return <rect x="34" y="236" width="292" height="8" rx="4" fill={c.navy} />;
}

function Supply() {
  return (
    <>
      <Backdrop />
      <Ground />
      <rect x="62" y="130" width="134" height="106" rx="10" fill={c.card} />
      <rect x="119" y="130" width="20" height="106" fill={c.cardDark} />
      <rect x="74" y="202" width="34" height="20" rx="3" fill={c.white} />
      <rect x="86" y="58" width="98" height="74" rx="10" fill={c.brand} />
      <circle cx="135" cy="95" r="23" fill={c.white} />
      <Cross cx={135} cy={95} s={28} t={9} />
      {/* reagent bottle */}
      <rect x="230" y="104" width="24" height="22" fill={c.white} />
      <rect x="226" y="88" width="32" height="20" rx="6" fill={c.navy} />
      <rect x="214" y="122" width="56" height="114" rx="12" fill={c.white} />
      <rect x="214" y="152" width="56" height="42" fill={c.pink} />
      <rect x="224" y="164" width="30" height="5" rx="2.5" fill={c.white} />
      <rect x="224" y="176" width="20" height="5" rx="2.5" fill={c.white} opacity="0.7" />
      <Tube x={286} y={150} w={20} h={86} fill={0.55} liquid={c.sun} cap={c.deep} />
    </>
  );
}

function Installation() {
  return (
    <>
      <Backdrop />
      <rect x="28" y="34" width="304" height="12" rx="6" fill={c.navy} />
      <rect x="150" y="27" width="64" height="27" rx="8" fill={c.brand} />
      <rect x="170" y="54" width="24" height="46" fill={c.sky} />
      <rect x="174" y="100" width="16" height="40" fill={c.white} />
      <rect x="122" y="150" width="20" height="9" rx="4.5" fill={c.navy} />
      <rect x="222" y="150" width="20" height="9" rx="4.5" fill={c.navy} />
      <rect x="138" y="136" width="88" height="42" rx="15" fill={c.brand} />
      <circle cx="160" cy="157" r="6" fill={c.white} opacity="0.85" />
      <rect x="164" y="178" width="36" height="16" rx="4" fill={c.navy} />
      <polygon points="166,194 198,194 236,236 128,236" fill={c.sun} opacity="0.5" />
      <rect x="66" y="236" width="228" height="10" rx="5" fill={c.navy} />
      <rect x="92" y="246" width="10" height="18" fill={c.navy} />
      <rect x="258" y="246" width="10" height="18" fill={c.navy} />
      {/* wrench */}
      <g transform="translate(292 96) rotate(32)">
        <rect x="-7" y="6" width="14" height="78" rx="7" fill={c.pink} />
        <circle r="18" fill={c.pink} />
        <rect x="-7" y="-22" width="14" height="20" fill={c.mist} />
      </g>
      {/* gear */}
      <circle cx="74" cy="118" r="17" fill="none" stroke={c.deep} strokeWidth="9" strokeDasharray="7.2 6.15" />
      <circle cx="74" cy="118" r="14" fill={c.deep} />
      <circle cx="74" cy="118" r="5.5" fill={c.mist} />
    </>
  );
}

function Screening() {
  return (
    <>
      <Backdrop />
      <circle cx="296" cy="62" r="24" fill={c.sun} />
      {/* tree */}
      <rect x="64" y="128" width="14" height="110" rx="4" fill={c.woodDark} />
      <circle cx="44" cy="124" r="28" fill={c.leafDark} />
      <circle cx="102" cy="118" r="30" fill={c.leafDark} />
      <circle cx="72" cy="88" r="44" fill={c.leaf} />
      <Ground />
      {/* table */}
      <rect x="136" y="180" width="12" height="56" fill={c.woodDark} />
      <rect x="292" y="180" width="12" height="56" fill={c.woodDark} />
      <rect x="120" y="168" width="200" height="13" rx="6" fill={c.wood} />
      {/* rack */}
      <Tube x={142} y={112} w={14} h={50} fill={0.5} liquid={c.pink} cap={c.navy} />
      <Tube x={162} y={112} w={14} h={50} fill={0.6} liquid={c.sunLight} cap={c.sun} />
      <Tube x={182} y={112} w={14} h={50} fill={0.45} liquid={c.blush} cap={c.pink} />
      <rect x="134" y="146" width="70" height="22" rx="6" fill={c.white} />
      {/* clipboard */}
      <g transform="rotate(-5 240 140)">
        <rect x="216" y="106" width="50" height="62" rx="6" fill={c.white} />
        <rect x="230" y="100" width="22" height="11" rx="4" fill={c.navy} />
        <rect x="225" y="122" width="32" height="5" rx="2.5" fill={c.sky} />
        <rect x="225" y="133" width="24" height="5" rx="2.5" fill={c.sky} />
        <rect x="225" y="144" width="28" height="5" rx="2.5" fill={c.sky} />
        <path d="M244 156l4 4 7-8" stroke={c.pink} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* kit box */}
      <rect x="276" y="134" width="36" height="34" rx="6" fill={c.brand} />
      <Cross cx={294} cy={151} s={18} t={6} fill={c.white} />
    </>
  );
}

function Courier() {
  return (
    <>
      <Backdrop />
      <Ground />
      {/* speed lines */}
      <rect x="14" y="98" width="38" height="6" rx="3" fill={c.sky} />
      <rect x="26" y="118" width="26" height="6" rx="3" fill={c.sky} />
      <rect x="10" y="138" width="32" height="6" rx="3" fill={c.sky} />
      {/* delivery box */}
      <rect x="72" y="62" width="94" height="78" rx="10" fill={c.white} />
      <path d="M72 84 v-12 a10 10 0 0 1 10 -10 h74 a10 10 0 0 1 10 10 v12 z" fill={c.pink} />
      <Cross cx={119} cy={112} s={26} t={8} />
      {/* scooter */}
      <path d="M252 196 L226 112" stroke={c.deep} strokeWidth="12" strokeLinecap="round" />
      <path d="M206 108 L242 102" stroke={c.navy} strokeWidth="9" strokeLinecap="round" />
      <polygon points="214,128 240,120 258,190 230,198" fill={c.brand} />
      <circle cx="252" cy="134" r="8" fill={c.sun} />
      <path d="M66 198 C66 164 92 152 128 152 L180 152 L180 198 Z" fill={c.brand} />
      <rect x="172" y="186" width="68" height="13" rx="6.5" fill={c.brand} />
      <rect x="90" y="138" width="88" height="16" rx="8" fill={c.navy} />
      <circle cx="98" cy="206" r="30" fill={c.navy} />
      <circle cx="98" cy="206" r="11" fill={c.mist} />
      <circle cx="264" cy="206" r="30" fill={c.navy} />
      <circle cx="264" cy="206" r="11" fill={c.mist} />
    </>
  );
}

function IT() {
  return (
    <>
      <Backdrop />
      <Ground />
      <rect x="150" y="182" width="22" height="46" fill={c.navy} />
      <rect x="116" y="226" width="90" height="11" rx="5.5" fill={c.navy} />
      <rect x="56" y="44" width="212" height="142" rx="14" fill={c.navy} />
      <rect x="68" y="56" width="188" height="118" rx="6" fill={c.white} />
      <path d="M68 76 v-14 a6 6 0 0 1 6 -6 h176 a6 6 0 0 1 6 6 v14 z" fill={c.sky} />
      <circle cx="80" cy="66" r="3.2" fill={c.pink} />
      <circle cx="91" cy="66" r="3.2" fill={c.sun} />
      <circle cx="102" cy="66" r="3.2" fill={c.brand} />
      <rect x="78" y="86" width="42" height="78" rx="4" fill={c.mist} />
      <rect x="85" y="95" width="26" height="5" rx="2.5" fill={c.brand} />
      <rect x="85" y="107" width="20" height="5" rx="2.5" fill={c.sky} />
      <rect x="85" y="119" width="24" height="5" rx="2.5" fill={c.sky} />
      <rect x="130" y="88" width="62" height="7" rx="3.5" fill={c.navy} />
      <rect x="130" y="102" width="108" height="5" rx="2.5" fill={c.sky} />
      <rect x="130" y="113" width="84" height="5" rx="2.5" fill={c.sky} />
      <rect x="130" y="146" width="13" height="18" rx="2" fill={c.brand} />
      <rect x="149" y="134" width="13" height="30" rx="2" fill={c.brand} />
      <rect x="168" y="140" width="13" height="24" rx="2" fill={c.pink} />
      <rect x="187" y="126" width="13" height="38" rx="2" fill={c.brand} />
      <rect x="206" y="132" width="13" height="32" rx="2" fill={c.brand} />
      {/* handheld */}
      <rect x="248" y="122" width="74" height="114" rx="13" fill={c.brand} />
      <rect x="256" y="132" width="58" height="88" rx="6" fill={c.white} />
      <circle cx="285" cy="158" r="14" fill={c.blush} />
      <Cross cx={285} cy={158} s={16} t={5} />
      <rect x="266" y="184" width="38" height="5" rx="2.5" fill={c.sky} />
      <rect x="266" y="196" width="26" height="5" rx="2.5" fill={c.sky} />
    </>
  );
}

const art: Record<ServiceKey, { el: () => ReactNode; title: string }> = {
  supply: { el: Supply, title: "Stacked supply boxes, a reagent bottle and a sample tube" },
  installation: { el: Installation, title: "A ceiling-mounted X-ray unit on its rail above a table, with a wrench and gear" },
  screening: { el: Screening, title: "A screening table under a tree with sample tubes, a clipboard and a test kit" },
  courier: { el: Courier, title: "A delivery scooter carrying a medical supply box" },
  it: { el: IT, title: "A desktop monitor showing a dashboard beside a handheld device" },
};

export function ServiceArt({ name, className = "" }: { name: ServiceKey; className?: string }) {
  const { el: El, title } = art[name];
  return (
    <Svg viewBox={VB} className={className} title={title}>
      <El />
    </Svg>
  );
}
