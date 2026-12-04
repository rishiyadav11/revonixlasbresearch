/* Revonix workbook line-art: simple black-outline drawings on a 100×100 grid, workbook style.
   ic(name, size, fill) returns an inline SVG. Fill is a soft tint used sparingly. */
const LA = {
  phone: `<rect x="32" y="10" width="36" height="80" rx="7"/><rect x="37" y="20" width="26" height="54" rx="2"/><circle cx="50" cy="82" r="3"/>`,
  calculator: `<rect x="26" y="10" width="48" height="80" rx="6"/><rect x="33" y="17" width="34" height="16" rx="2"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${33+c*12}" y="${41+r*14}" width="9" height="9" rx="2"/>`).join("")).join("")}`,
  umbrella: `<path d="M12 50 Q50 0 88 50 Q78 42 69 50 Q59 42 50 50 Q41 42 31 50 Q22 42 12 50Z"/><path d="M50 50 V82 Q50 90 42 90 Q35 90 35 83"/><path d="M50 14 V8"/>`,
  pencil: `<path d="M20 80 L70 30 L80 40 L30 90 L16 94 Z"/><path d="M64 36 L74 46"/><path d="M20 80 L30 90"/><path d="M70 30 L76 24 Q80 20 84 24 L86 26 Q90 30 86 34 L80 40"/>`,
  fan: `<circle cx="50" cy="38" r="6"/><path d="M50 32 Q40 8 60 10 Q66 22 54 33"/><path d="M56 41 Q80 52 66 64 Q56 58 53 44"/><path d="M44 41 Q22 54 34 64 Q44 58 47 44"/><path d="M50 44 V82"/><path d="M34 90 H66"/>`,
  atm: `<rect x="20" y="8" width="60" height="84" rx="4"/><rect x="28" y="16" width="44" height="26" rx="2"/><path d="M34 50 H66"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${33+c*12}" y="${56+r*9}" width="8" height="6" rx="1"/>`).join("")).join("")}<path d="M36 86 H64"/>`,
  signal: `<rect x="36" y="6" width="28" height="64" rx="8"/><circle cx="50" cy="19" r="7"/><circle cx="50" cy="38" r="7"/><circle cx="50" cy="57" r="7"/><path d="M50 70 V94"/>`,
  laptop: `<rect x="22" y="22" width="56" height="40" rx="3"/><rect x="28" y="28" width="44" height="28"/><path d="M12 70 H88 L82 78 H18 Z"/>`,
  chair: `<path d="M32 10 V56"/><path d="M68 10 V56"/><path d="M32 18 H68"/><path d="M32 32 H68"/><rect x="26" y="54" width="48" height="8" rx="2"/><path d="M30 62 V92"/><path d="M70 62 V92"/>`,
  tv: `<rect x="12" y="24" width="76" height="52" rx="5"/><rect x="19" y="31" width="62" height="38" rx="2"/><path d="M38 8 L50 22 L62 8"/><path d="M36 84 H64"/><path d="M50 76 V84"/>`,
  bicycle: `<circle cx="24" cy="66" r="16"/><circle cx="76" cy="66" r="16"/><path d="M24 66 L42 40 H66 L76 66"/><path d="M42 40 L52 66 L66 40"/><path d="M38 30 H48"/><path d="M66 40 L62 26 H70"/>`,
  scale: `<rect x="16" y="52" width="68" height="34" rx="4"/><rect x="34" y="60" width="32" height="12" rx="2"/><path d="M22 52 Q50 36 78 52"/>`,
  chappal: `<path d="M30 14 Q50 4 64 18 Q76 32 70 62 Q66 92 44 92 Q24 90 24 64 Q22 30 30 14Z"/><path d="M34 40 L48 30 L62 40"/>`,
  toothbrush: `<path d="M14 72 L70 30"/><path d="M18 78 L74 36"/><path d="M14 72 L18 78"/><rect x="66" y="18" width="20" height="14" rx="2" transform="rotate(-37 76 25)"/><path d="M68 16 v-6 M74 13 v-6 M80 10 v-6" transform="rotate(-37 76 25)"/>`,
  paste: `<path d="M10 54 L62 42 Q72 40 74 50 Q76 60 66 62 L14 72 Z"/><rect x="74" y="44" width="14" height="14" rx="2"/>`,
  cup: `<path d="M24 34 H70 L64 84 Q63 90 56 90 H38 Q31 90 30 84 Z"/><path d="M70 44 Q86 44 84 58 Q82 70 67 68"/><path d="M38 24 Q34 16 40 10"/><path d="M50 24 Q46 16 52 10"/>`,
  glass: `<path d="M30 14 H70 L64 88 H36 Z"/><path d="M33 40 H67"/>`,
  kettle: `<path d="M22 84 Q16 46 50 42 Q84 46 78 84 Z"/><path d="M78 56 L92 44"/><path d="M36 42 Q36 22 50 22 Q64 22 64 42"/><path d="M44 30 H56"/>`,
  balloon: `<ellipse cx="50" cy="36" rx="22" ry="28"/><path d="M46 64 L50 70 L54 64"/><path d="M50 70 Q42 82 52 94"/>`,
  calf: `<ellipse cx="54" cy="58" rx="28" ry="16"/><circle cx="24" cy="44" r="13"/><path d="M14 36 L8 30 M30 34 L36 28"/><circle cx="20" cy="44" r="1.8" fill="#111"/><path d="M34 70 V88 M46 72 V90 M64 72 V90 M76 70 V88"/><path d="M82 52 Q92 48 90 60"/>`,
  mother: `<circle cx="50" cy="24" r="13"/><path d="M38 20 Q50 2 62 20"/><path d="M30 92 Q32 50 50 42 Q68 50 70 92 Z"/><path d="M36 60 L64 52"/>`,
  mango: `<path d="M30 70 Q16 40 40 26 Q66 14 78 40 Q88 66 64 80 Q42 92 30 70Z"/><path d="M58 20 Q64 10 74 10"/><path d="M60 18 Q72 4 84 12 Q72 22 60 18Z"/>`,
  puddle: `<path d="M14 62 Q12 46 32 46 Q40 34 58 40 Q80 36 86 52 Q94 68 72 72 Q50 82 30 74 Q12 74 14 62Z"/><path d="M34 58 Q42 54 50 58"/>`,
  star: `<path d="M50 8 L61 36 L91 38 L68 57 L76 88 L50 71 L24 88 L32 57 L9 38 L39 36 Z"/>`,
  robot: `<path d="M50 16 V8"/><circle cx="50" cy="6" r="4"/><rect x="28" y="16" width="44" height="30" rx="4"/><circle cx="40" cy="30" r="5"/><circle cx="60" cy="30" r="5"/><path d="M42 39 H58"/><rect x="30" y="50" width="40" height="32" rx="3"/><circle cx="40" cy="62" r="3"/><circle cx="50" cy="62" r="3"/><circle cx="60" cy="62" r="3"/><path d="M30 56 L18 70 M70 56 L82 70"/><path d="M40 82 V94 M60 82 V94"/>`,
  cat: `<path d="M24 40 L22 14 L40 28 Q50 24 60 28 L78 14 L76 40 Q82 64 50 70 Q18 64 24 40Z"/><circle cx="40" cy="44" r="3" fill="#111"/><circle cx="60" cy="44" r="3" fill="#111"/><path d="M46 54 Q50 58 54 54"/><path d="M34 70 Q30 92 44 92 H58 Q72 92 66 70"/>`,
  door: `<rect x="28" y="8" width="44" height="86" rx="2"/><circle cx="62" cy="54" r="3"/>`,
  board: `<rect x="10" y="16" width="80" height="52" rx="3"/><path d="M30 68 L22 92 M70 68 L78 92"/><path d="M22 34 H54 M22 46 H44"/>`,
  lemon: `<ellipse cx="50" cy="52" rx="32" ry="24"/><path d="M18 52 L10 50 M82 52 L90 54"/><path d="M50 30 Q56 18 66 20"/>`,
  socks: `<path d="M34 10 H58 V50 Q74 54 76 68 Q78 84 60 84 H40 Q30 84 32 70 Z"/><path d="M34 22 H58"/>`,
  shoe: `<path d="M14 70 Q14 48 30 46 L48 50 Q60 38 74 50 Q90 56 88 70 Z"/><path d="M12 76 H90"/><path d="M38 54 L44 48 M46 58 L52 52"/>`,
  key: `<circle cx="30" cy="50" r="16"/><path d="M46 50 H88 M74 50 V62 M84 50 V60"/>`,
  house: `<path d="M14 50 L50 16 L86 50"/><rect x="24" y="48" width="52" height="42"/><rect x="42" y="64" width="16" height="26"/>`,
  school: `<path d="M10 44 L50 18 L90 44"/><rect x="18" y="42" width="64" height="48"/><rect x="44" y="64" width="12" height="26"/><path d="M50 18 V6 L62 10 L50 14"/><rect x="26" y="52" width="10" height="10"/><rect x="64" y="52" width="10" height="10"/>`,
  smile: `<circle cx="50" cy="50" r="36"/><circle cx="38" cy="42" r="3.5" fill="#111"/><circle cx="62" cy="42" r="3.5" fill="#111"/><path d="M34 58 Q50 74 66 58"/>`,
  palette: `<path d="M50 12 Q88 12 88 46 Q88 64 70 62 Q58 60 60 72 Q62 88 46 88 Q12 86 12 50 Q12 12 50 12Z"/><circle cx="34" cy="38" r="5"/><circle cx="52" cy="28" r="5"/><circle cx="70" cy="38" r="5"/>`,
  ice: `<path d="M34 46 L50 92 L66 46"/><circle cx="50" cy="34" r="17"/>`,
  click: `<path d="M38 20 L38 76 L50 64 L60 86 L68 82 L58 60 L74 60 Z"/>`,
  speaker: `<path d="M20 40 H34 L54 22 V78 L34 60 H20 Z"/><path d="M64 36 Q74 50 64 64 M72 28 Q88 50 72 72"/>`,
};
function ic(name, size = 22, fill = "none") {
  return `<svg class="ic" viewBox="0 0 100 100" width="${size}mm" height="${size}mm" fill="${fill}" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${LA[name]}</svg>`;
}
/* Arrow card: f = forward, l = turn left, r = turn right */
function arrow(dir, size = 13) {
  const p = { f: `<path d="M50 82 V20 M30 40 L50 20 L70 40"/>`, l: `<path d="M64 82 V48 Q64 32 48 32 H24 M38 18 L24 32 L38 46"/>`, r: `<path d="M36 82 V48 Q36 32 52 32 H76 M62 18 L76 32 L62 46"/>`, u: `<path d="M50 80 V20 M32 38 L50 20 L68 38"/>`, d: `<path d="M50 20 V80 M32 62 L50 80 L68 62"/>`, lt: `<path d="M80 50 H20 M38 32 L20 50 L38 68"/>`, rt: `<path d="M20 50 H80 M62 32 L80 50 L62 68"/>` }[dir] || "";
  return `<svg class="arrow" viewBox="0 0 100 100" width="${size}mm" height="${size}mm" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="92" height="92" rx="12" stroke-width="4"/>${p}</svg>`;
}
/* ATM: wide body, screen, card slot, keypad lines and cash tray (so it does not look like the calculator). */
LA.atm = `<rect x="14" y="8" width="72" height="62" rx="4"/><rect x="22" y="15" width="34" height="22" rx="2"/><path d="M26 24 H44 M26 30 H38"/><rect x="62" y="16" width="16" height="5" rx="1"/><path d="M64 30 H76 M64 36 H76 M64 42 H76"/><rect x="26" y="52" width="48" height="6" rx="2"/><path d="M32 58 V90 H68 V58"/><path d="M40 66 H60 M40 74 H60"/>`;
