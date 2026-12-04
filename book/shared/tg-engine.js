/* Revonix teacher guide engine.
   A guide loads the class's workbook unit files first (for page numbers and answers), then its own guide files.
   Guide files describe months with month() and sessions with session(); renderGuide() writes the book.
   Unlike the workbook, guide pages flow: each month and each session starts on a new printed page. */

const TG = { months: [], cfg: {} };

/* m = { unit: workbook unit number (1-based), id, title, month, sessions, badge, criteria: [], rubric: [[level, description]],
         awardIn, catchUp, prep: [], materials: [], vocab: [[word, meaning]], project, troubleshoot: [[problem, fix]], parent } */
function month(m) { m.list = []; TG.months.push(m); return m; }

/* s = { id, title, minutes, objectives: [], materials: [], prep, wb: [workbook page titles], ring: [], flow: [[min, segment, what]],
         say: "script line", mistakes: [[mistake, fix]], support, stretch, exit, answers: [[question, answer]], badge: true, notes } */
function session(s) { TG.months[TG.months.length - 1].list.push(s); }

/* Workbook page numbers, counted the same way as wb-engine render(): cover and copyright unnumbered, parents' page = 1, contents = 2,
   then each unit is an opener followed by its pages. */
function wbIndex() {
  const idx = [];
  let n = 2;
  WB.units.forEach((u) => { n++; idx.push({ u, opener: n, pages: u.pages.map((p) => ({ p, n: ++n })) }); });
  return idx;
}

/* maker.js already declares esc() for Builder classes; Explorer guides get this copy. */
if (typeof esc === "undefined") window.esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const L = (list, tag = "ul") => list && list.length ? `<${tag}>${list.map((x) => `<li>${x}</li>`).join("")}</${tag}>` : "";
const BOXED = (title, inner, cls = "") => inner ? `<div class="tg-box ${cls}"><b class="tg-bt">${title}</b>${inner}</div>` : "";

function renderGuide() {
  const cfg = TG.cfg, idx = wbIndex(), out = [], toc = [];
  const wbRef = (m, title) => {
    const u = idx[m.unit - 1], hit = u && u.pages.find((x) => x.p.title === title);
    if (!hit) { console.warn("Workbook page not found:", m.unit, title); return { title, n: "?" }; }
    return { title, n: hit.n, ans: hit.p.ans };
  };
  const foot = `<div class="tg-ft">Revonix Labs · Class ${cfg.cls} Teacher Guide · For facilitators only</div>`;

  out.push(`<section class="tg-pg tg-cover">
    <div class="logo" style="width:70mm"></div>
    <div class="tg-chip"><span>CLASS ${cfg.cls}</span>${cfg.levelName} · ${cfg.subject} · Ages ${cfg.ages}</div>
    <h1>Teacher<br>Guide</h1>
    <p class="tg-cl">${cfg.coverLine}</p>
    <div class="tg-band">${(cfg.coverIcons || []).map((i) => `<div>${ic(i, 26)}</div>`).join("")}</div>
    <div class="tg-cf"><span>${TG.months.length} months · ${TG.months.reduce((n, m) => n + m.list.length, 0)} sessions</span><span>Lesson flow · timings · materials · answers · common mistakes · badges</span></div>
  </section>`);

  out.push(`<section class="tg-pg">
    <h2 class="tg-h">How to use this guide</h2>
    <p>This guide goes with the <b>${cfg.wbName}</b> that every child has. It follows the Revonix Class ${cfg.cls} plan session by session, from April to March. One session is <b>${cfg.minutes} minutes</b>.</p>
    <div class="tg-grid2">
      ${BOXED("Every session page has", L(["<b>Objectives</b>: what children can do by the end", "<b>Materials and prep</b>: what to get ready before class", "<b>Workbook pages</b> to use in class or send home, with page numbers", "<b>Lesson flow</b> with minute-by-minute timings that add up to " + cfg.minutes, "<b>Say this</b>: a key line to use word for word", "<b>Common mistakes</b> and how to fix them", "<b>Support and stretch</b> for children who need more or less", "<b>Answer key</b> for the exit ticket and the workbook pages"]))}
      ${BOXED("Every month opens with", L(["The month's question and the project", "A materials and prep list for the whole month", "Key words and child-friendly meanings", "<b>How to award the badge</b>: the criteria, a 4-level rubric and when to award it", "Troubleshooting and the note to send parents"]))}
    </div>
    ${BOXED("Before your first session", L(cfg.firstSteps || [], "ol"))}
    ${BOXED("Ground rules for every session", L(cfg.rules || []))}
    ${BOXED("Awarding badges", `<p>${cfg.badgeRules}</p>`, "lime")}
    ${foot}</section>`);

  const tocAt = out.length; out.push("");

  TG.months.forEach((m, mi) => {
    const u = idx[m.unit - 1];
    toc.push({ m, mi, sessions: m.list.length });
    out.push(`<section class="tg-pg tg-month" id="m${mi + 1}">
      <div class="tg-mtop"><span class="tg-mno">${m.label || "MONTH " + (mi + 1)}</span><span>${m.month}</span><span class="tg-wbu">Workbook Unit ${m.unit}${u ? `, pages ${u.opener}–${u.pages[u.pages.length - 1].n}` : ""}</span></div>
      <h2 class="tg-mt">${m.title}</h2>
      ${m.question ? `<p class="tg-mq">${m.question}</p>` : ""}
      <div class="tg-grid2">
        ${BOXED("By the end of the month, children can", L(m.outcomes))}
        ${BOXED("Monthly project", m.project ? `<p>${m.project}</p>` : "")}
      </div>
      <div class="tg-grid2">
        ${BOXED("Materials for the month", L(m.materials))}
        ${BOXED("Prep before the month starts", L(m.prep, "ol"))}
      </div>
      ${m.vocab && m.vocab.length ? BOXED("Key words", `<table class="tg-tbl">${m.vocab.map(([w, d]) => `<tr><td><b>${w}</b></td><td>${d}</td></tr>`).join("")}</table>`) : ""}
      <div class="tg-badge">
        <div class="tg-seal">${ic("star", 14)}</div>
        <div><b class="tg-bn">Badge: ${m.badge}</b>
          ${L(m.criteria, "ol")}
          <p class="tg-when"><b>Award in:</b> ${m.awardIn} &nbsp;·&nbsp; <b>Missed it?</b> ${m.catchUp}</p>
          ${m.rubric ? `<table class="tg-tbl tg-rub"><tr><th>Level</th><th>What you see</th></tr>${m.rubric.map(([l, d]) => `<tr><td><b>${l}</b></td><td>${d}</td></tr>`).join("")}</table>` : ""}
        </div>
      </div>
      ${m.troubleshoot && m.troubleshoot.length ? BOXED("Troubleshooting", `<table class="tg-tbl"><tr><th>If this happens…</th><th>Try this</th></tr>${m.troubleshoot.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`) : ""}
      ${m.parent ? BOXED("Note to parents (send at the end of the month)", `<p class="tg-quote">${m.parent}</p>`) : ""}
      ${foot}</section>`);

    m.list.forEach((s, si) => {
      const refs = (s.wb || []).map((t) => wbRef(m, t));
      const total = (s.flow || []).reduce((n, f) => n + (+String(f[0]).split(/[–-]/).map(Number).reduce((a, b) => b - a) || 0), 0);
      out.push(`<section class="tg-pg tg-sess">
        <div class="tg-shd"><div class="tg-sno">S${si + 1}</div><div class="tg-st"><small>${m.label || "Month " + (mi + 1)} · ${m.title} · ${s.id}</small><b>${s.title}</b></div><div class="tg-min">${s.minutes || cfg.minutes}<i>min</i></div></div>
        ${s.badge ? `<div class="tg-award">${ic("star", 8)} <b>Badge session:</b> award <b>${m.badge}</b> today. See the month page for criteria.</div>` : ""}
        <div class="tg-grid2">
          ${BOXED("Objectives: children will be able to", L(s.objectives, "ol"))}
          ${BOXED("Materials and prep", L([...(s.materials || []), ...(s.prep ? [`<b>Prep:</b> ${s.prep}`] : [])]))}
        </div>
        ${refs.length ? `<div class="tg-wb"><b>Workbook:</b> ${refs.map((r) => `<span>p. ${r.n} · ${r.title}</span>`).join("")}</div>` : ""}
        ${s.ring && s.ring.length ? BOXED("Remember Ring (warm-up questions)", L(s.ring, "ol")) : ""}
        <table class="tg-tbl tg-flow"><tr><th style="width:17mm">Min</th><th style="width:30mm">Segment</th><th>What happens</th></tr>
          ${(s.flow || []).map(([t, seg, w]) => `<tr><td><b>${t}</b></td><td><b>${seg}</b></td><td>${w}</td></tr>`).join("")}</table>
        ${total && total !== (s.minutes || cfg.minutes) ? `<p class="tg-warn">Timings add up to ${total} min.</p>` : ""}
        ${s.say ? `<div class="tg-say"><b>Say this:</b> “${s.say}”</div>` : ""}
        <div class="tg-grid2">
          ${BOXED("Common mistakes and fixes", s.mistakes && s.mistakes.length ? `<table class="tg-tbl">${s.mistakes.map(([a, b]) => `<tr><td>${a}</td><td>→ ${b}</td></tr>`).join("")}</table>` : "")}
          ${BOXED("Support and stretch", (s.support ? `<p><b>Support:</b> ${s.support}</p>` : "") + (s.stretch ? `<p><b>Stretch:</b> ${s.stretch}</p>` : ""))}
        </div>
        <div class="tg-key"><b class="tg-bt">Answer key</b>
          ${s.exit ? `<p><b>Exit ticket:</b> ${s.exit}</p>` : ""}
          ${(s.answers || []).map(([q, a]) => `<p><b>${q}</b> ${a}</p>`).join("")}
          ${refs.filter((r) => r.ans).map((r) => `<p><b>Workbook p. ${r.n} (${r.title}):</b> ${cfg.ansEsc ? esc(r.ans) : r.ans}</p>`).join("")}
        </div>
        ${s.notes ? `<p class="tg-notes"><b>Facilitator notes:</b> ${s.notes}</p>` : ""}
        ${foot}</section>`);
    });
  });

  out[tocAt] = `<section class="tg-pg"><h2 class="tg-h">Contents</h2>
    <table class="tg-tbl tg-toc"><tr><th>Month</th><th>Title</th><th>Badge</th><th>Sessions</th></tr>
    ${toc.map(({ m, mi, sessions }) => `<tr><td><b>${m.label || mi + 1}</b> · ${m.month}</td><td><a href="#m${mi + 1}">${m.title}</a></td><td>${m.badge}</td><td>${sessions}</td></tr>`).join("")}</table>
    ${foot}</section>`;

  document.write(out.join(""));
}
