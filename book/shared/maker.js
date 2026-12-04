/* Maker notebook theme (Builder level, Classes 6–8): missions, XP, difficulty, dark level-map openers,
   plus helpers for code, browser and phone mockups, micro:bit LEDs and circuit diagrams. */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Code editor box. lines = array of strings; "___" in a line becomes a write-in gap; "?" alone = blank line to write. */
function CODE(lines, opts = {}) {
  const hl = (s) => esc(s)
    .replace(/(&lt;\/?)([a-z0-9]+)/g, '$1<b class="tg">$2</b>')
    .replace(/([a-z-]+)(:)(?=\s)/g, '<b class="pr">$1</b>$2')
    .replace(/___/g, '<span class="cgap"></span>');
  return `<div class="code-box">${opts.file ? `<div class="code-file">${opts.file}</div>` : ""}<div class="code-lines">${lines.map((l, k) =>
    `<div class="cl"><span class="ln">${k + 1}</span><span class="ct">${l === "?" ? '<span class="cline"></span>' : hl(l) || "&nbsp;"}</span></div>`).join("")}</div></div>`;
}

/* Browser window mockup around any content. */
const BROWSER = (inner, url = "my-world.html", h = 0) =>
  `<div class="brw"><div class="brw-bar"><i></i><i></i><i></i><span>${url}</span></div><div class="brw-body" style="${h ? `min-height:${h}mm` : ""}">${inner}</div></div>`;

/* Phone mockup (App Inventor screens). */
const PHONE = (inner, title = "Screen1") =>
  `<div class="phone"><div class="phone-top">${title}</div><div class="phone-body">${inner}</div></div>`;
const PBTN = (t) => `<div class="pbtn">${t}</div>`;
const PLBL = (t) => `<div class="plbl">${t}</div>`;

/* micro:bit 5×5 LED grid. pattern = 25 characters of 1/0, or "" for an empty grid to colour in. */
function MB(pattern = "", size = 46) {
  const p = pattern.padEnd(25, "0");
  return `<div class="mb" style="width:${size}mm;height:${size * 0.82}mm"><div class="mb-grid">${p.split("").slice(0, 25).map((c) => `<i class="${c === "1" ? "on" : ""}"></i>`).join("")}</div><span class="mb-a">A</span><span class="mb-b">B</span></div>`;
}

/* Simple circuit diagrams. kind: "led", "switch", "open", "nores", "reversed", "buzzer". */
function CIRCUIT(kind = "led", w = 70) {
  const s = "#111";
  const bat = `<g transform="translate(16 40)"><line x1="-8" y1="-5" x2="8" y2="-5" stroke="${s}" stroke-width="2.2"/><line x1="-4" y1="2" x2="4" y2="2" stroke="${s}" stroke-width="2.2"/><text x="12" y="-4" font-size="5">+</text><text x="12" y="6" font-size="5">−</text></g>`;
  const res = `<path d="M38 10 l3 -4 l4 8 l4 -8 l4 8 l4 -8 l3 4" fill="none" stroke="${s}" stroke-width="1.6"/>`;
  const led = (rev) => `<g transform="translate(84 40) rotate(${rev ? 180 : 0})"><polygon points="-6,-5 6,-5 0,5" fill="#fff" stroke="${s}" stroke-width="1.6"/><line x1="-6" y1="5" x2="6" y2="5" stroke="${s}" stroke-width="1.6"/><path d="M8 -2 l6 -5 M8 3 l6 -5" stroke="${s}" stroke-width="1"/></g>`;
  const buz = `<g transform="translate(84 40)"><circle r="7" fill="#fff" stroke="${s}" stroke-width="1.6"/><text x="-3" y="2.5" font-size="7" font-weight="700">B</text></g>`;
  const sw = (open) => `<g transform="translate(55 70)"><circle cx="-8" cy="0" r="1.6" fill="${s}"/><circle cx="8" cy="0" r="1.6" fill="${s}"/><line x1="-8" y1="0" x2="${open ? 6 : 8}" y2="${open ? -8 : 0}" stroke="${s}" stroke-width="1.8"/></g>`;
  const hasSw = kind === "switch" || kind === "open";
  const wires = `<path d="M16 35 V10 H38 M64 10 H84 V33 M84 47 V70 H${hasSw ? 63 : 16} ${hasSw ? "M47 70 H16" : ""} V45" fill="none" stroke="${s}" stroke-width="1.6"/>`;
  const resPart = kind === "nores" ? `<line x1="38" y1="10" x2="64" y2="10" stroke="${s}" stroke-width="1.6"/>` : res;
  const comp = kind === "buzzer" ? buz : led(kind === "reversed");
  return `<svg class="circ" viewBox="0 0 100 80" width="${w}mm" height="${w * 0.8}mm">${wires}${bat}${resPart}${comp}${hasSw ? sw(kind === "open") : ""}</svg>`;
}

/* Section label used inside missions: // BRIEF, // BUILD … */
const SEC = (t) => `<div class="sec">// ${t}</div>`;

function setupMaker(cfg) {
  setupBook(cfg);
  WB.book.ansEsc = true; // answers contain code like <p>, so print them as text
  const dots = (n) => [1, 2, 3].map((k) => `<i class="${k <= n ? "on" : ""}"></i>`).join("");

  WB.book.head = (p, u, ui, pn, pi, top) => {
    const lvl = p.lvl || (pi < 3 ? 1 : pi < 6 ? 2 : 3);
    return `<div class="tab mk" style="top:${top}mm">${u.tab}</div>
    <div class="mk-hd">
      <div class="mk-id"><span>MISSION</span><b>${ui + 1}.${pi + 1}</b></div>
      <div class="mk-t"><small>${u.title} · ${p.sub || ""}</small><b>${p.title}</b></div>
      <div class="mk-side">
        <div class="mk-meta"><span>NAME</span><i></i><span>DATE</span><i></i></div>
        <div class="mk-xp"><span>XP</span><i></i><span>/100</span><em title="difficulty">${dots(lvl)}</em></div>
      </div>
    </div>`;
  };

  WB.book.opener = (u, ui, pn, top) => `<section class="pg mk-op">
    <div class="tab mk" style="top:${top}mm">${u.tab}</div>
    <div class="mk-op-top"><span>LEVEL ${cfg.cls} · ${cfg.levelName.toUpperCase()}</span><span>${u.month.toUpperCase()}</span></div>
    <div class="mk-op-num">U${String(ui + 1).padStart(2, "0")}</div>
    <h2 class="mk-op-title">${u.title}</h2>
    <p class="mk-op-q">${u.question}</p>
    <div class="mk-op-art">${u.art.map((a) => `<span>${ic(a, 22)}</span>`).join("")}</div>
    <div class="mk-op-map"><b>// MISSION MAP</b><ol>${u.pages.map((p, k) => `<li><span>${ui + 1}.${k + 1}</span>${p.title}</li>`).join("")}</ol></div>
    <div class="mk-op-badge"><div class="mk-seal">${ic("star", 12)}</div><div><b>Unlock: ${u.badge}</b><span>${u.badgeHow}</span></div></div>
    <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`;

  WB.book.cover = () => `<section class="pg mk-cover">
    <div class="mk-cover-grid"></div>
    <div class="mk-cover-logo"><div class="logo" style="width:66mm"></div></div>
    <div class="mk-cover-lvl"><span>CLASS ${cfg.cls}</span><span>BUILDER LEVEL · AGES ${cfg.ages}</span></div>
    <h1 class="mk-cover-title">${cfg.coverTitle}</h1>
    <p class="mk-cover-line">${cfg.coverLine}</p>
    <div class="mk-cover-art">${cfg.coverIcons.map((i) => `<span>${ic(i, 30)}</span>`).join('<b>+</b>')}</div>
    <div class="mk-cover-foot"><span>MAKER'S LAB NOTEBOOK</span><span>${WB.units.length} units · ${WB.units.reduce((n, x) => n + x.pages.length, 0)} missions</span></div>
  </section>`;
}
