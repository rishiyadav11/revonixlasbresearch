/* Founder studio theme (Founder level, Classes 11–12): the Revonix Studio Handbook.
   Every page is a studio document: a doc strip (ID, role, time, gear, status) on top and a Studio Lead
   review box at the foot. Unit openers are project briefs with a stage track. Reuses maker.js helpers. */

function setupFounder(cfg) {
  setupBook(cfg);
  WB.book.ansEsc = true;
  WB.book.ansPer = 22;
  WB.book.tipLabel = "Studio note:";
  WB.book.footer = `Revonix Labs · Class ${cfg.cls} ${cfg.footerName || "Studio Handbook"}`;
  document.body.classList.add("founder");
  const minutes = (pi) => (pi < 3 ? 20 : pi < 6 ? 25 : 30);
  const docId = (ui, pi) => `RVX-${cfg.cls}-${String(ui + 1).padStart(2, "0")}.${pi + 1}`;
  const stageOf = (ui) => cfg.stages.find((s) => ui <= s.upto) || cfg.stages[cfg.stages.length - 1];

  WB.book.head = (p, u, ui, pn, pi, top) => `
    <div class="tab fd" style="top:${top}mm">${u.tab}</div>
    <div class="fd-strip">
      <div><i>Doc</i><b>${docId(ui, pi)}</b></div>
      <div><i>Role</i><b>${p.role || "Team"}</b></div>
      <div><i>Time</i><b>${p.time || minutes(pi)} min</b></div>
      <div><i>AI</i><b>${p.gear || cfg.defaultGear}</b></div>
      <div class="fd-status"><i>Status</i><span><s></s>Draft</span><span><s></s>Review</span><span><s></s>Done</span></div>
    </div>
    <header class="fd-hd"><small>${u.title} · ${p.sub || ""}</small><h2>${p.title}</h2></header>
    <div class="fd-sign"><span>Studio Lead review</span><i></i><span>Initials</span><i style="flex:.4"></i></div>`;

  WB.book.opener = (u, ui, pn, top) => {
    const st = stageOf(ui);
    return `<section class="pg fd-op">
    <div class="tab fd" style="top:${top}mm">${u.tab}</div>
    <div class="fd-op-top"><span>PROJECT BRIEF · ${String(ui + 1).padStart(2, "0")} / ${String(WB.units.length).padStart(2, "0")}</span><span>${u.month.toUpperCase()}</span></div>
    <h2>${u.title}</h2>
    <p class="fd-op-q">${u.question}</p>
    <div class="fd-stages">${cfg.stages.map((s) => `<div class="${s === st ? "on" : ""}"><b>${s.name}</b><span>${s.line}</span></div>`).join("")}</div>
    <table class="fd-sow">
      <tr><th>Deliverable</th><td>${u.badgeHow}</td></tr>
      <tr><th>Skills</th><td>${u.learn.map((l) => `<span class="chip">${l}</span>`).join("")}</td></tr>
      <tr><th>Work orders</th><td><ol>${u.pages.map((p, k) => `<li><b>${docId(ui, k)}</b>${p.title}</li>`).join("")}</ol></td></tr>
      <tr><th>Badge</th><td><b>${u.badge}</b></td></tr>
    </table>
    <div class="fd-op-art">${u.art.map((a) => ic(a, 14)).join("")}</div>
    <div class="ft"><span>${WB.book.footer}</span><span>${pn}</span></div></section>`;
  };

  WB.book.cover = () => `<section class="pg fd-cover">
    <div class="fd-cover-top"><div class="logo" style="width:58mm"></div><span>FOUNDER LEVEL · CLASS ${cfg.cls}<br>AGES ${cfg.ages}</span></div>
    <div class="fd-cover-mid">
      <span class="fd-cover-k">REVONIX ${(cfg.footerName || "Studio Handbook").toUpperCase()}</span>
      <h1>${cfg.coverTitle}</h1>
      <p>${cfg.coverLine}</p>
    </div>
    <div class="fd-cover-track">${cfg.stages.map((s, k) => `<div><i>0${k + 1}</i><b>${s.name}</b><span>${s.line}</span></div>`).join("")}</div>
    <div class="fd-cover-foot"><span>${cfg.motto}</span><span>${WB.units.length} ${cfg.unitWord || "projects"} · ${WB.units.reduce((n, x) => n + x.pages.length, 0)} work orders</span></div>
  </section>`;
}
