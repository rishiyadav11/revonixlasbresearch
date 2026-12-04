/* Revonix Class 3 character kit: Anaya, Kabir, Robo Raju, Dadi + props. Shared by the Class 3 books. */
/* ---------- tiny illustration kit (watercolor-ish vector) ---------- */
const SKIN="#a8673f", SKIN_D="#8d5332", HAIR="#1f1a17";
const defs=`<defs>
 <filter id="wc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
 <filter id="wash"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="28"/><feGaussianBlur stdDeviation="6"/></filter>
 <pattern id="kurta" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#e9b52f"/><circle cx="4" cy="4" r="1.8" fill="#fff8e6"/><circle cx="11" cy="10" r="1.4" fill="#fff8e6"/></pattern>
 <pattern id="durrie" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#d9734a"/><rect y="8" width="40" height="4" fill="#f2c14e"/><path d="M0 2h40M0 18h40" stroke="#7a3b2a" stroke-width="2"/></pattern>
</defs>`;

function face(cx,cy,r,mood){
  const eyes=`<circle cx="${cx-r*.35}" cy="${cy-r*.05}" r="${r*.09}" fill="${HAIR}"/><circle cx="${cx+r*.35}" cy="${cy-r*.05}" r="${r*.09}" fill="${HAIR}"/>
   <circle cx="${cx-r*.55}" cy="${cy+r*.28}" r="${r*.13}" fill="#e88a7a" opacity=".55"/><circle cx="${cx+r*.55}" cy="${cy+r*.28}" r="${r*.13}" fill="#e88a7a" opacity=".55"/>`;
  const m = mood==="laugh" ? `<path d="M${cx-r*.32} ${cy+r*.28} Q${cx} ${cy+r*.85} ${cx+r*.32} ${cy+r*.28} Z" fill="#7a2e22"/>`
          : mood==="o" ? `<ellipse cx="${cx}" cy="${cy+r*.42}" rx="${r*.12}" ry="${r*.16}" fill="#7a2e22"/>`
          : `<path d="M${cx-r*.28} ${cy+r*.33} Q${cx} ${cy+r*.62} ${cx+r*.28} ${cy+r*.33}" stroke="#7a2e22" stroke-width="${r*.09}" fill="none" stroke-linecap="round"/>`;
  return eyes+m;
}
function arm(x,y,len,ang,color,hand=true){
  const a=ang*Math.PI/180, x2=x+Math.cos(a)*len, y2=y+Math.sin(a)*len;
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`+(hand?`<circle cx="${x2}" cy="${y2}" r="7.5" fill="${SKIN}"/>`:"");
}
/* Anaya: braids with orange ribbons, yellow flowered kurta, teal leggings */
function anaya(x,y,s=1,o={}){
  const L=o.l??60, R=o.r??120, mood=o.mood||"smile";
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#wc)">
   <rect x="-17" y="-70" width="13" height="70" rx="6" fill="#2a8c8c"/><rect x="4" y="-70" width="13" height="70" rx="6" fill="#2a8c8c"/>
   <ellipse cx="-11" cy="-1" rx="11" ry="5" fill="${SKIN_D}"/><ellipse cx="11" cy="-1" rx="11" ry="5" fill="${SKIN_D}"/>
   ${arm(-24,-140,46,180-L+180,SKIN)}${arm(24,-140,46,R-180+0,SKIN)}
   <path d="M-27 -150 Q0 -160 27 -150 L36 -62 Q0 -54 -36 -62 Z" fill="url(#kurta)"/>
   <path d="M-27 -150 Q0 -160 27 -150 L29 -138 Q0 -146 -29 -138Z" fill="#d79e1c"/>
   <rect x="-7" y="-168" width="14" height="14" fill="${SKIN}"/>
   <path d="M-30 -196 q-6 30 -8 60" stroke="${HAIR}" stroke-width="11" fill="none" stroke-linecap="round"/>
   <path d="M30 -196 q6 30 8 60" stroke="${HAIR}" stroke-width="11" fill="none" stroke-linecap="round"/>
   <circle cx="-38" cy="-134" r="7" fill="#ff7a1a"/><circle cx="38" cy="-134" r="7" fill="#ff7a1a"/>
   <circle cx="0" cy="-196" r="32" fill="${SKIN}"/>
   <path d="M-33 -200 Q-30 -236 0 -232 Q30 -236 33 -200 Q20 -218 0 -214 Q-20 -218 -33 -200Z" fill="${HAIR}"/>
   ${face(0,-192,30,mood)}
  </g>`;
}
/* Kabir: curly hair, red round glasses, blue rocket tee, brown shorts */
function kabir(x,y,s=1,o={}){
  const L=o.l??60, R=o.r??120, mood=o.mood||"smile";
  let curls=""; for(let i=-4;i<=4;i++) curls+=`<circle cx="${i*7.5}" cy="${-226+Math.abs(i)*2.2}" r="9" fill="${HAIR}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#wc)">
   <rect x="-16" y="-62" width="12" height="62" rx="6" fill="${SKIN}"/><rect x="4" y="-62" width="12" height="62" rx="6" fill="${SKIN}"/>
   <ellipse cx="-11" cy="-1" rx="11" ry="5" fill="#3b3b3b"/><ellipse cx="11" cy="-1" rx="11" ry="5" fill="#3b3b3b"/>
   <path d="M-26 -92 H26 L28 -56 H3 L0 -66 L-3 -56 H-28Z" fill="#8a5a33"/>
   ${arm(-25,-142,44,180-L+180,"#59b4e8")}${arm(25,-142,44,R-180,"#59b4e8")}
   <path d="M-27 -150 Q0 -158 27 -150 L27 -90 H-27Z" fill="#59b4e8"/>
   <path d="M-4 -128 l6 -12 l6 12 v10 h-12z" fill="#ff8a2a"/><path d="M-4 -118 l-4 6 h6zM8 -118 l4 6 h-6z" fill="#e2572b"/>
   <rect x="-7" y="-166" width="14" height="14" fill="${SKIN}"/>
   <circle cx="0" cy="-196" r="32" fill="${SKIN}"/>${curls}
   ${face(0,-192,30,mood)}
   <circle cx="-11" cy="-195" r="9" fill="none" stroke="#d6312b" stroke-width="3.2"/><circle cx="11" cy="-195" r="9" fill="none" stroke="#d6312b" stroke-width="3.2"/>
   <path d="M-2 -195h4" stroke="#d6312b" stroke-width="3"/>
  </g>`;
}
/* Robo Raju: silver shoebox head, green cap eyes, straw antenna + red pom-pom, carton body, cup limbs */
function robo(x,y,s=1,o={}){
  const L=o.l??100, R=o.r??80, mood=o.mood||"smile";
  const cup=(cx,cy,ang)=>`<g transform="translate(${cx} ${cy}) rotate(${ang})"><path d="M-9 0 H9 L12 48 H-12Z" fill="#fbfbf6" stroke="#cfcac0" stroke-width="2"/><ellipse cx="0" cy="48" rx="12" ry="4" fill="#e4dfd4"/></g>`;
  const mouth= mood==="o"?`<circle cx="0" cy="-178" r="6" fill="#3a3a3a"/>`:`<path d="M-16 -182 Q0 -168 16 -182" stroke="#3a3a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#wc)">
   ${cup(-16,-58,0)}${cup(16,-58,0)}
   ${cup(-44,-140,L)}${cup(44,-140,-R)}
   <rect x="-44" y="-150" width="88" height="96" rx="6" fill="#c98f55"/><path d="M-44 -150 h88 v10 h-88z" fill="#b57b45"/>
   <path d="M-30 -120 h40" stroke="#8a5a33" stroke-width="2" stroke-dasharray="5 4"/>
   <circle cx="-20" cy="-98" r="8" fill="#e2453a"/><circle cx="2" cy="-98" r="8" fill="#f2c230"/><circle cx="24" cy="-98" r="8" fill="#3b7fd6"/>
   <rect x="-40" y="-212" width="80" height="58" rx="8" fill="#c9d0d6" stroke="#9aa5ad" stroke-width="2"/>
   <path d="M0 -212 q-4 -18 8 -30 q8 -8 4 -16" stroke="#ff8fb0" stroke-width="5" fill="none" stroke-linecap="round"/>
   <circle cx="12" cy="-260" r="9" fill="#e2453a"/>
   <circle cx="-17" cy="-190" r="10" fill="#3fae5a" stroke="#2d7d40" stroke-width="2.5"/><circle cx="17" cy="-190" r="10" fill="#3fae5a" stroke="#2d7d40" stroke-width="2.5"/>
   <circle cx="-14" cy="-193" r="3" fill="#fff"/><circle cx="20" cy="-193" r="3" fill="#fff"/>
   ${mouth}
  </g>`;
}
function dadi(x,y,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#wc)">
   <rect x="-40" y="-80" width="80" height="12" rx="4" fill="#8a5a33"/><rect x="-36" y="-70" width="8" height="70" fill="#8a5a33"/><rect x="28" y="-70" width="8" height="70" fill="#8a5a33"/>
   <rect x="-40" y="-170" width="10" height="100" fill="#8a5a33"/>
   <path d="M-30 -160 Q0 -170 30 -160 L42 -76 Q10 -66 -34 -76Z" fill="#8e2236"/>
   <path d="M30 -160 L42 -76" stroke="#e5b649" stroke-width="5"/><path d="M-34 -78 Q4 -68 42 -78" stroke="#e5b649" stroke-width="5" fill="none"/>
   <path d="M-30 -160 Q-10 -140 26 -100" stroke="#e5b649" stroke-width="4" fill="none"/>
   <rect x="-7" y="-176" width="14" height="14" fill="${SKIN}"/>
   <circle cx="0" cy="-204" r="30" fill="${SKIN}"/>
   <path d="M-31 -206 Q-28 -240 0 -238 Q28 -240 31 -206 Q16 -224 0 -222 Q-16 -224 -31 -206Z" fill="#cfcfcf"/><circle cx="0" cy="-238" r="12" fill="#bdbdbd"/>
   ${face(0,-200,28,"smile")}
   <circle cx="-10" cy="-202" r="8" fill="none" stroke="#6b5a3a" stroke-width="2"/><circle cx="10" cy="-202" r="8" fill="none" stroke="#6b5a3a" stroke-width="2"/>
  </g>`;
}
const mango=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="12" fill="#f7a823" transform="rotate(-20)"/><ellipse cx="-5" cy="-3" rx="6" ry="4" fill="#ffd36b" opacity=".7"/><path d="M8 -10 q6 -8 14 -6" stroke="#4d8a3a" stroke-width="3" fill="none"/><ellipse cx="18" cy="-12" rx="7" ry="3.5" fill="#5a9e5a" transform="rotate(-20 18 -12)"/></g>`;
const glass=(x,y,fill="")=>`<g transform="translate(${x} ${y})"><path d="M-15 -44 H15 L12 0 H-12Z" fill="#dfe6ea" stroke="#9aa5ad" stroke-width="2"/>${fill?`<path d="M-13.5 -26 H13.5 L12 0 H-12Z" fill="${fill}"/>`:""}<path d="M-9 -38 v30" stroke="#fff" stroke-width="3" opacity=".7"/></g>`;
const bowl=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-26 -18 H26 Q24 6 0 6 Q-24 6 -26 -18Z" fill="#c6ced3"/><ellipse cx="0" cy="-18" rx="26" ry="6" fill="#fbf9f2"/></g>`;
function kitchen(){ return `
  <rect width="1000" height="560" fill="#fbe9cf"/>
  <ellipse cx="500" cy="200" rx="520" ry="260" fill="#ffe2b0" filter="url(#wash)" opacity=".8"/>
  <g transform="translate(640 60)"><rect width="220" height="170" rx="10" fill="#cfe9f7" stroke="#b07a4a" stroke-width="10"/>
   <circle cx="150" cy="120" r="70" fill="#7fbf6a" filter="url(#wash)"/><rect x="142" y="120" width="14" height="60" fill="#7a5233"/>
   <path d="M110 0v170M0 85h220" stroke="#b07a4a" stroke-width="6"/></g>
  <rect y="420" width="1000" height="140" fill="#c98f55"/><rect y="408" width="1000" height="18" fill="#e6c79d"/>
  <g opacity=".9">${[0,1,2,3,4].map(i=>`<rect x="${40+i*190}" y="440" width="160" height="100" rx="8" fill="#b97f48"/><circle cx="${120+i*190}" cy="456" r="5" fill="#7a5233"/>`).join("")}</g>
  <g transform="translate(80 120)"><rect width="200" height="12" fill="#b07a4a"/>${[0,1,2,3].map(i=>`<rect x="${10+i*48}" y="-40" width="32" height="40" rx="6" fill="${["#e2572b","#f2c230","#5a9e5a","#3b7fd6"][i]}" opacity=".85"/>`).join("")}</g>`; }
function floorRoom(){ return `
  <rect width="1000" height="560" fill="#fdf0d8"/><ellipse cx="300" cy="180" rx="480" ry="240" fill="#ffe0b8" filter="url(#wash)"/>
  <rect y="380" width="1000" height="180" fill="#e7cfa6"/>
  <ellipse cx="500" cy="470" rx="390" ry="70" fill="url(#durrie)" filter="url(#wc)"/>
  <g transform="translate(760 70)"><rect width="170" height="150" rx="8" fill="#cfe9f7" stroke="#b07a4a" stroke-width="8"/><circle cx="60" cy="80" r="26" fill="#ffd36b"/></g>`; }
/* Each page gets its own copy of the patterns and filters (ids made unique), so hidden pages never break visible ones. */
let svgN=0;
function svg(inner){
  const n=++svgN, uniq=s=>s.replace(/id="(\w+)"/g,`id="$1-${n}"`).replace(/url\(#(\w+)\)/g,`url(#$1-${n})`);
  return `<svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice">${uniq(defs+inner)}</svg>`;
}

