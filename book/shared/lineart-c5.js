/* Extra line drawings and page helpers for the Class 5 (Young Inventors) workbook. */
Object.assign(LA, {
  bulb: `<path d="M34 60 Q20 48 22 32 Q26 10 50 10 Q74 10 78 32 Q80 48 66 60 Q62 64 62 72 H38 Q38 64 34 60Z"/><path d="M38 80 H62 M40 88 H60"/><path d="M44 46 L50 56 L56 46"/>`,
  gear: `<circle cx="50" cy="50" r="14"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="45" y="12" width="10" height="14" rx="2" transform="rotate(${a} 50 50)"/>`).join("")}<circle cx="50" cy="50" r="28"/>`,
  broom: `<path d="M70 8 L48 52"/><path d="M36 50 L62 60 L56 92 Q34 92 20 80 Z"/><path d="M30 72 L42 88 M38 64 L50 90 M46 60 L56 86"/>`,
  tap: `<path d="M12 30 H52 Q66 30 66 44 V54"/><path d="M12 22 V38"/><path d="M30 30 V16 H44 V30"/><path d="M60 54 H72"/><path d="M66 64 Q60 76 66 80 Q72 76 66 64Z"/>`,
  shield: `<path d="M50 8 L84 20 V48 Q84 76 50 92 Q16 76 16 48 V20 Z"/><path d="M36 50 L46 60 L66 38"/>`,
  chart: `<path d="M14 86 H90 M14 86 V12"/><rect x="24" y="52" width="12" height="34"/><rect x="44" y="30" width="12" height="56"/><rect x="64" y="42" width="12" height="44"/>`,
  team: `<circle cx="30" cy="34" r="10"/><circle cx="70" cy="34" r="10"/><circle cx="50" cy="26" r="11"/><path d="M14 80 Q14 52 30 50 M86 80 Q86 52 70 50 M32 86 Q32 46 50 44 Q68 46 68 86"/>`,
  folder: `<path d="M10 24 H40 L48 32 H90 V84 H10 Z"/><path d="M10 40 H90"/>`,
  gradcap: `<path d="M8 40 L50 22 L92 40 L50 58 Z"/><path d="M26 48 V70 Q50 84 74 70 V48"/><path d="M88 42 V68"/><circle cx="88" cy="72" r="3"/>`,
  chatbot: `<rect x="18" y="26" width="64" height="44" rx="10"/><circle cx="38" cy="46" r="5"/><circle cx="62" cy="46" r="5"/><path d="M40 58 Q50 64 60 58"/><path d="M50 26 V14"/><circle cx="50" cy="10" r="4"/><path d="M36 70 L30 86 L48 70"/>`,
  smoke: `<path d="M20 70 Q8 58 22 48 Q20 30 40 32 Q48 18 64 26 Q82 24 82 42 Q94 52 82 64 Q74 76 56 70 Q40 80 20 70Z"/>`,
  platform: `<rect x="8" y="70" width="40" height="10"/><rect x="56" y="46" width="36" height="10"/><circle cx="24" cy="56" r="9"/><path d="M28 48 Q46 24 66 40" stroke-dasharray="4 4"/>`,
  envelope: `<rect x="10" y="24" width="80" height="54" rx="4"/><path d="M10 28 L50 56 L90 28"/>`,
  microbit: `<rect x="10" y="22" width="80" height="56" rx="6"/>${[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=>`<rect x="${32+c*8}" y="${32+r*7}" width="3" height="3" fill="#111"/>`).join("")).join("")}<circle cx="20" cy="50" r="5"/><circle cx="80" cy="50" r="5"/>`,
  web: `<rect x="8" y="14" width="84" height="66" rx="4"/><path d="M8 28 H92"/><circle cx="16" cy="21" r="2"/><circle cx="24" cy="21" r="2"/><rect x="16" y="36" width="34" height="20"/><path d="M58 38 H84 M58 46 H84 M58 54 H76 M16 64 H84 M16 72 H70"/>`,
});

/* Vertical flowchart. Nodes: ["start", text] ["act", text] ["dec", text, noText] ["end", text]. Empty text leaves a blank to fill in. */
function FC(nodes) {
  const box = (t, s) => {
    const txt = s || "&nbsp;";
    if (t === "dec") return `<div class="fc-dec"><svg viewBox="0 0 100 50" preserveAspectRatio="none"><polygon points="50,1 99,25 50,49 1,25" fill="#fff" stroke="#111" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg><span>${txt}</span></div>`;
    return `<div class="fc-${t === "act" ? "act" : "oval"}">${txt}</div>`;
  };
  return `<div class="fc">${nodes.map(([t, s, no], k) => `${k ? '<div class="fc-arrow">↓<i>' + (nodes[k - 1][0] === "dec" ? "Yes" : "") + "</i></div>" : ""}<div class="fc-row">${box(t, s)}${t === "dec" ? `<span class="fc-no">No →</span><div class="fc-act">${no || "&nbsp;"}</div>` : ""}</div>`).join("")}</div>`;
}

/* Bar chart. data = [[label, value]], max = top of the scale, blank = no bars (child draws them). */
function BARS(data, max = 10, blank = false, h = 70, step = 2) {
  const ticks = Array.from({ length: max / step + 1 }, (_, k) => k * step);
  return `<div class="bars" style="height:${h}mm"><div class="bars-y">${ticks.reverse().map((t) => `<span>${t}</span>`).join("")}</div>
  <div class="bars-plot" style="background-size:100% calc(100% / ${max / step})">${data.map(([l, v]) => `<div class="bar-col"><div class="bar" style="height:${blank ? 0 : (v / max) * 100}%"></div><span>${l}</span></div>`).join("")}</div></div>`;
}
