/* Revonix workbook engine.
   Units register pages with unit() and page(); render() writes the whole book:
   cover, copyright page, parents' page, contents, each unit (opener + pages), optional certificate, answer key and back cover.
   Page numbers, contents and answers are generated, so content files only describe pages. */

const WB = { units: [], book: {} };

function unit(u) { u.pages = []; WB.units.push(u); return u; }
function page(p) { WB.units[WB.units.length - 1].pages.push(p); }

/* ---------- small building blocks used by the unit files ---------- */
const Q = (n, t) => `<div class="q"><span class="n">${n}</span><span>${t}</span></div>`;
const EX = (t) => `<div class="ex">${t}</div>`;
const ANS = (w = 30) => `<span class="ans" style="min-width:${w}mm"></span>`;
const LINES = (n = 2) => Array.from({ length: n }, () => `<div class="line"></div>`).join("");
const DRAW = (h = 50, label = "") => `<div class="draw" style="height:${h}mm">${label ? `<span>${label}</span>` : ""}</div>`;
const OPTS = (list, cols = 1) => `<div class="opts" style="grid-template-columns:repeat(${cols},auto)">${list.map((o) => `<span><i></i>${o}</span>`).join("")}</div>`;
const BOX = (w = 11) => `<span class="box" style="width:${w}mm;height:${w}mm"></span>`;
const ROW = (inner, extra = "") => `<div class="row" style="${extra}">${inner}</div>`;

/* Cells of pictures: items = [[icon, label, extraHTML?]] */
function CELLS(items, cols = 4, size = 26, extraAll = "") {
  return `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${items.map(([i, t, x]) => `<div class="cell">${i ? ic(i, size) : ""}<span>${t}</span>${x ?? extraAll}</div>`).join("")}</div>`;
}
/* Steps with number boxes: items = [[icon|null, text]] */
function ORDER(items, cols = 2) {
  return `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${items.map(([i, t]) => `<div class="cell hz">${BOX(11)}${i ? ic(i, 20) : ""}<span>${t}</span></div>`).join("")}</div>`;
}
/* Flow of steps with "?" as an empty gap */
function FLOW(steps) {
  return `<div class="flow">${steps.map((s, i) => `${i ? '<span class="to">→</span>' : ""}${s === "?" ? '<span class="gap"></span>' : `<span class="st">${s}</span>`}`).join("")}</div>`;
}
/* Two columns to join with lines */
function MATCH(left, right) {
  const n = Math.max(left.length, right.length);
  let h = "";
  for (let k = 0; k < n; k++) h += `<div class="ml">${left[k] ?? ""}<i></i></div><div></div><div class="mr"><i></i>${right[k] ?? ""}</div>`;
  return `<div class="match">${h}</div>`;
}
/* True / false statements */
function TF(list) {
  return `<div class="tf">${list.map((s, k) => `<div><b>${String.fromCharCode(97 + k)})</b><span>${s}</span><span class="yn">True &nbsp;/&nbsp; False</span></div>`).join("")}</div>`;
}
/* Fill in the blanks: words shown in a box, sentences use ___ */
function FILL(words, sentences) {
  return `<div class="wordbox">${words.join(" &nbsp;·&nbsp; ")}</div><div class="fill">${sentences.map((s, k) => `<div><b>${String.fromCharCode(97 + k)})</b> ${s.replace("___", ANS(38))}</div>`).join("")}</div>`;
}
/* Blank table */
function TABLE(heads, rows = 5, h = 12, first = []) {
  return `<table class="tbl"><tr>${heads.map((x) => `<th>${x}</th>`).join("")}</tr>${Array.from({ length: rows }, (_, r) => `<tr style="height:${h}mm">${heads.map((_, c) => `<td>${c === 0 && first[r] ? first[r] : ""}</td>`).join("")}</tr>`).join("")}</table>`;
}
/* Storyboard panels */
function BOARD(n = 3, h = 52, labels = []) {
  return `<div class="grid" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n }, (_, k) => `<div class="panel"><b>${labels[k] ?? "Scene " + (k + 1)}</b><div style="height:${h}mm"></div><div class="line"></div><div class="line"></div></div>`).join("")}</div>`;
}
/* Grid maze: cells = {index: icon} */
function MAZE(cols, rows, cells = {}, size = 15) {
  let h = "";
  for (let i = 0; i < cols * rows; i++) { const c = cells[i]; h += `<div style="width:${size}mm;height:${size}mm">${c ? ic(c, size - 4) : ""}</div>`; }
  return `<div class="mz" style="grid-template-columns:repeat(${cols},${size}mm)">${h}</div>`;
}
const CARDS = (s, size = 12) => `<span class="cards">${s.split("").map((d) => arrow(d, size)).join("")}</span>`;
const EMPTY = (n, size = 12) => `<span class="cards">${Array.from({ length: n }, () => `<span class="ecard" style="width:${size}mm;height:${size}mm"></span>`).join("")}</span>`;

/* Scratch-like blocks, black and white. "h:" hat, "e:" end, ["c:repeat 4", [...]] C-block. */
function STACK(list) {
  const one = (b) => {
    if (Array.isArray(b)) return `<div class="cblk"><span class="blk">${b[0].slice(2)}</span><div class="cin">${b[1].map(one).join("")}</div><span class="cend"></span></div>`;
    if (b === "gap") return `<div style="height:8mm"></div>`;
    if (b.startsWith("h:")) return `<span class="blk hat">${b.slice(2)}</span>`;
    return `<span class="blk">${b}</span>`;
  };
  return `<div class="stk">${list.map(one).join("")}</div>`;
}
const B = (t) => `<span class="blk">${t}</span>`;
const HAT = (t) => `<span class="blk hat">${t}</span>`;

/* ---------- rendering ---------- */
function render() {
  const out = [];
  let pn = 0;
  const answers = [];
  const tabTop = (i) => 18 + i * 23.5;
  // count pages first so the contents can show page numbers
  const FRONT = 3; // cover and copyright are not numbered; numbering starts at the parents' page = 1
  let n = FRONT - 1;
  const toc = WB.units.map((u) => { const start = n + 1; n += 1 + (u.read || []).length + u.pages.length; return { u, start }; });

  const head = (p, u, ui) => `
    <div class="tab" style="top:${tabTop(ui)}mm">${u.tab}</div>
    <div class="hd"><div class="no">${pn}</div>
      <div class="ttl"><small>Unit ${ui + 1} · ${p.sub || u.title}</small><b>${p.title}</b></div>
      <div class="meta"><div>Name<span></span></div><div>Date<span></span></div></div>
      <div class="score">SCORE<i>/100</i></div></div>`;
  const foot = (tip) => `${tip ? `<div class="tip"><b>${WB.book.tipLabel || "To parents:"}</b> ${tip}</div>` : ""}<div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div>`;

  out.push(WB.book.cover());
  if (WB.book.copyright) out.push(`<section class="pg plain">${WB.book.copyright()}</section>`);
  pn++; out.push(`<section class="pg plain">${WB.book.parents()}<div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`);
  pn++; out.push(`<section class="pg plain">
    <h2 class="big">Contents</h2>
    <table class="toc">${toc.map(({ u, start }, i) => `<tr><td class="u">Unit ${i + 1}</td><td><b>${u.title}</b><span>${u.month}</span></td><td class="pp">${start}</td></tr>`).join("")}
    <tr><td class="u">End</td><td><b>${WB.book.certificate ? "Certificate and answers" : "Answers"}</b><span>For parents and teachers</span></td><td class="pp">${n + 1}</td></tr></table>
    <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`);

  WB.units.forEach((u, ui) => {
    pn++;
    /* Themes (for example the Class 6+ maker notebook) can supply their own opener and page header. */
    if (WB.book.opener) out.push(WB.book.opener(u, ui, pn, tabTop(ui))); else out.push(`<section class="pg opener">
      <div class="tab" style="top:${tabTop(ui)}mm">${u.tab}</div>
      <div class="op-top"><span class="op-unit">UNIT ${ui + 1}</span><span class="op-month">${u.month}</span></div>
      <h2 class="op-title">${u.title}</h2>
      <p class="op-q">${u.question}</p>
      ${u.photo ? `<div class="op-photo" style="background-image:url(${u.photo})"></div>` : `<div class="op-art">${u.art.map((a) => ic(a, 34)).join("")}</div>`}
      <div class="op-learn"><b>In this unit I will…</b><ul>${u.learn.map((l) => `<li>${l}</li>`).join("")}</ul></div>
      <div class="op-badge"><div class="seal">${ic("star", 16)}</div><div><b>Badge: ${u.badge}</b><span>${u.badgeHow}</span></div></div>
      <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`);
    /* "Let's learn" reading pages: textbook-style explanation before the activities. */
    (u.read || []).forEach((r) => {
      pn++;
      out.push(`<section class="pg read${r.tight ? " tight" : ""}"><div class="tab" style="top:${tabTop(ui)}mm">${u.tab}</div>
        <div class="rd-top"><span class="rd-tag">LET’S LEARN</span><span class="op-month">Unit ${ui + 1} · ${u.title}</span></div>
        <h2 class="rd-title">${r.title}</h2>
        ${r.photo ? `<figure class="rd-photo"><img src="${r.photo}" alt=""><figcaption>${r.caption || ""}</figcaption></figure>` : ""}
        <div class="rd-body">${r.body}</div>
        ${r.words ? `<div class="rd-words"><b>Key words</b>${r.words.map(([w, d]) => `<div><span>${w}</span>${d}</div>`).join("")}</div>` : ""}
        ${r.know ? `<div class="rd-know"><b>Did you know?</b> ${r.know}</div>` : ""}
        <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`);
    });
    u.pages.forEach((p, pi) => {
      pn++;
      if (p.ans) answers.push([pn, p.ans]);
      out.push(`<section class="pg">${WB.book.head ? WB.book.head(p, u, ui, pn, pi, tabTop(ui)) : head(p, u, ui)}<div class="bd">${p.body}</div>${foot(p.tip)}</section>`);
    });
  });

  if (WB.book.certificate) out.push(WB.book.certificate());
  // answers, about 34 entries per page
  for (let k = 0; k < answers.length; k += (WB.book.ansPer || 34)) {
    pn++;
    out.push(`<section class="pg plain"><h2 class="big">Answers${k ? " (continued)" : ""}</h2>
      <p class="muted">For parents and teachers. Where more than one answer is possible, accept any answer your child can explain.</p>
      <div class="anscol">${answers.slice(k, k + (WB.book.ansPer || 34)).map(([p, a]) => `<p><b>Page ${p}.</b> ${WB.book.ansEsc ? esc(a) : a}</p>`).join("")}</div>
      <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`);
  }
  out.push(WB.book.back());
  document.write(out.join(""));
  const m = location.search.match(/p=(\d+)/);
  if (m) document.querySelectorAll(".pg").forEach((el, k) => { if (k !== +m[1]) el.style.display = "none"; el.style.margin = "0"; });
  window.WB_PAGES = document.querySelectorAll(".pg").length;
}

/* Coordinate grid like the Scratch stage, from -200 to 200 on both axes.
   pts = [[x, y, icon, label?]]; blank = true leaves the grid empty for the child to plot. */
function COORD(pts = [], size = 100) {
  const S = size, m = 12, W = S + m * 2, k = S / 400, X = (x) => m + (x + 200) * k, Y = (y) => m + (200 - y) * k;
  let g = "";
  for (let v = -200; v <= 200; v += 100) {
    g += `<line x1="${X(v)}" y1="${Y(-200)}" x2="${X(v)}" y2="${Y(200)}" stroke="#bbb" stroke-width="0.4"/><line x1="${X(-200)}" y1="${Y(v)}" x2="${X(200)}" y2="${Y(v)}" stroke="#bbb" stroke-width="0.4"/>`;
    g += `<text x="${X(v)}" y="${Y(-200) + 6}" font-size="3.6" text-anchor="middle" font-weight="700">${v}</text><text x="${X(-200) - 2}" y="${Y(v) + 1.3}" font-size="3.6" text-anchor="end" font-weight="700">${v}</text>`;
  }
  g += `<line x1="${X(-200)}" y1="${Y(0)}" x2="${X(200)}" y2="${Y(0)}" stroke="#111" stroke-width="0.8"/><line x1="${X(0)}" y1="${Y(-200)}" x2="${X(0)}" y2="${Y(200)}" stroke="#111" stroke-width="0.8"/>`;
  g += `<text x="${X(200) + 3}" y="${Y(0) + 1.3}" font-size="4.2" font-weight="900">x</text><text x="${X(0)}" y="${Y(200) - 3}" font-size="4.2" font-weight="900" text-anchor="middle">y</text>`;
  const icons = pts.map(([x, y, i, l]) => `<div style="position:absolute;left:${X(x) - 6}mm;top:${Y(y) - 6}mm;width:12mm;height:12mm;display:grid;place-items:center">${i ? ic(i, 10) : `<span style="width:3mm;height:3mm;border-radius:50%;background:#111"></span>`}${l ? `<b style="position:absolute;top:-3.5mm;left:9mm;font-size:9pt">${l}</b>` : ""}</div>`).join("");
  return `<div style="position:relative;width:${W}mm;height:${W}mm;flex:none"><svg viewBox="0 0 ${W} ${W}" width="${W}mm" height="${W}mm" style="position:absolute;inset:0">${g}</svg>${icons}</div>`;
}
