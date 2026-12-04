/* Photo cover and photo credits for Revonix workbooks (one look for every class).
   Call photoCover() after setupBook(); needs WB.cfg.coverPhoto and, optionally, PHOTO_CREDITS from photos/credits.js. */
function photoCover() {
  const cfg = WB.cfg;
  const pages = () => WB.units.reduce((n, u) => n + u.pages.length + (u.read || []).length, 0);
  WB.book.cover = () => `<section class="pg cv">
    <div class="cv-photo" style="background-image:url(${cfg.coverPhoto})"></div>
    <div class="cv-top"><div class="logo" style="width:70mm"></div><span class="cv-class">CLASS<b>${cfg.cls}</b></span></div>
    <div class="cv-slash"></div>
    <div class="cv-text">
      <span class="cv-level">${cfg.levelName} · Ages ${cfg.ages}</span>
      <h1>${cfg.coverTitle}</h1>
      <p>${cfg.coverLine}</p>
      <div class="cv-chips">${(cfg.coverChips || []).map((c) => `<span>${c}</span>`).join("")}</div>
    </div>
    <div class="cv-foot"><span>${WB.units.length} units · ${pages()} pages · Let’s-learn pages + activities + answers</span><span>Learn it. Build it. Show it.</span></div>
  </section>`;
  const base = WB.book.copyright;
  WB.book.copyright = () => base().replace(/<\/div>$/, "") + (typeof PHOTO_CREDITS === "undefined" ? "" :
    `<p style="margin:4mm 0 0;font-size:8pt;color:#555"><b>Photo credits</b> (Wikimedia Commons): ${Object.values(PHOTO_CREDITS).map((c) => `${c.title.replace(/^File:/, "")} — ${c.author.split(/[.;\n]/)[0].slice(0, 60)}, ${c.license}`).join("; ")}.</p>`) + "</div>";
}
