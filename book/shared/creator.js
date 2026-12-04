/* Creator studio theme (Creator level, Classes 9–10): a product-studio journal.
   Every page has a side rail (task number, time, skills, self-check); unit openers are sprint briefs.
   Reuses CODE, BROWSER, PHONE and friends from maker.js. */

function setupCreator(cfg) {
  setupBook(cfg);
  WB.book.ansEsc = true;
  WB.book.ansPer = 22;
  document.body.classList.add("creator");
  const minutes = (pi) => (pi < 3 ? 15 : pi < 6 ? 20 : 25);

  WB.book.head = (p, u, ui, pn, pi, top) => `
    <div class="tab cr" style="top:${top}mm">${u.tab}</div>
    <aside class="cr-rail">
      <div class="cr-task"><span>TASK</span><b>${ui + 1}.${pi + 1}</b></div>
      <dl>
        <dt>Sprint</dt><dd>${u.title}</dd>
        <dt>Time</dt><dd>about ${p.time || minutes(pi)} min</dd>
        <dt>Skill</dt><dd><span class="chip">${p.sub || "practice"}</span></dd>
        <dt>AI gear</dt><dd>${p.gear || cfg.defaultGear}</dd>
      </dl>
      <div class="cr-self"><b>Self-check</b><span><i></i>Got it</span><span><i></i>Almost</span><span><i></i>Not yet</span></div>
      <div class="cr-id"><b>Name</b><i></i><b>Date</b><i></i></div>
    </aside>
    <header class="cr-hd"><small>${p.sub || ""}</small><h2>${p.title}</h2></header>`;

  WB.book.opener = (u, ui, pn, top) => `<section class="pg cr-op">
    <div class="tab cr" style="top:${top}mm">${u.tab}</div>
    <div class="cr-op-side"><span class="cr-op-k">SPRINT</span><b>${String(ui + 1).padStart(2, "0")}</b><span class="cr-op-m">${u.month}</span>
      <div class="cr-op-art">${u.art.map((a) => ic(a, 16)).join("")}</div></div>
    <div class="cr-op-main">
      <span class="cr-op-k">SPRINT BRIEF · CLASS ${cfg.cls} ${cfg.levelName.toUpperCase()}</span>
      <h2>${u.title}</h2>
      <div class="cr-brief"><div><i>The question</i><p>${u.question}</p></div><div><i>Deliverable</i><p>${u.badgeHow}</p></div></div>
      <div class="cr-skills"><i>You will be able to</i><div>${u.learn.map((l) => `<span class="chip">${l}</span>`).join("")}</div></div>
      <div class="cr-line"><i>Checkpoints</i><ol>${u.pages.map((p, k) => `<li><b>${ui + 1}.${k + 1}</b>${p.title}</li>`).join("")}</ol></div>
      <div class="cr-badge"><span>${ic("star", 10)}</span><div><b>Milestone: ${u.badge}</b></div></div>
    </div>
    <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`;

  WB.book.cover = () => `<section class="pg cr-cover ${cfg.coverDark ? "dark" : ""}">
    <div class="cr-cover-top"><div class="logo" style="width:60mm"></div><span>CREATOR LEVEL · CLASS ${cfg.cls} · AGES ${cfg.ages}</span></div>
    <span class="cr-cover-k">PRODUCT STUDIO JOURNAL</span>
    <h1>${cfg.coverTitle}</h1>
    <p>${cfg.coverLine}</p>
    <div class="cr-cover-cards">${cfg.coverCards.map(([i, t]) => `<div>${ic(i, 20)}<b>${t}</b></div>`).join("")}</div>
    <div class="cr-cover-foot"><span>${WB.units.length} sprints · ${WB.units.reduce((n, x) => n + x.pages.length, 0)} tasks</span><span>Design it. Build it. Ship it.</span></div>
  </section>`;
}
