/* Front and back matter shared by every Revonix class workbook.
   setupBook(cfg) fills WB.book; render() in wb-engine.js places the parts. */

const LADDER = [
  ["Explorer", [3, 4, 5]], ["Builder", [6, 7, 8]], ["Creator", [9, 10]], ["Founder", [11, 12]],
];

function setupBook(cfg) {
  WB.cfg = cfg;
  const activity = () => WB.units.reduce((n, u) => n + u.pages.length, 0);
  WB.book.footer = `Revonix Labs · Class ${cfg.cls} Coding Workbook`;

  WB.book.cover = () => `<section class="pg" style="display:flex;flex-direction:column">
    <div style="padding:16mm 18mm 0"><div class="logo" style="width:80mm"></div></div>
    <div style="margin:14mm 0 0 18mm;display:flex;gap:3mm;align-items:center">
      <span class="op-unit">CLASS ${cfg.cls}</span><span class="op-month">${cfg.subject} · Ages ${cfg.ages}</span></div>
    <h1 style="margin:5mm 18mm 0;font-size:52pt;font-weight:900;line-height:.95">${cfg.coverTitle}</h1>
    <p style="margin:5mm 18mm 0;font-size:15pt;font-weight:700;max-width:150mm">${cfg.coverLine}</p>
    <div style="flex:1;margin:10mm 0 0;background:var(--lime);display:flex;align-items:center;justify-content:center;gap:9mm">
      ${cfg.coverIcons.map((i) => `<div style="background:#fff;border-radius:50%;padding:5mm;border:3px solid #111">${ic(i, 30)}</div>`).join("")}
    </div>
    <div style="background:#111;color:#fff;padding:6mm 18mm;display:flex;justify-content:space-between;align-items:center;font-weight:800">
      <span style="font-size:18pt">${cfg.levelName} · ${WB.units.length} units</span><span style="font-size:11pt;color:#ccc">${activity()} activity pages · answers inside</span></div></section>`;

  WB.book.copyright = () => `<div style="height:100%;display:flex;flex-direction:column;justify-content:flex-end;font-size:10pt;line-height:1.55;color:#222">
    <div class="logo" style="width:50mm;margin-bottom:8mm"></div>
    <p style="margin:0;font-weight:900;font-size:12pt">${cfg.coverTitle.replace(/<br>/g, " ")} · Class ${cfg.cls}</p>
    <p style="margin:0 0 5mm">${cfg.levelName} level · ${cfg.subject}</p>
    <p style="margin:0 0 4mm;font-weight:800">© ${cfg.year} Revonix Labs. All rights reserved.</p>
    <p style="margin:0 0 3mm">No part of this book may be reproduced, stored in a retrieval system, or transmitted in any form or by any means, electronic, mechanical, photocopying, recording or otherwise, without the prior written permission of Revonix Labs.</p>
    <p style="margin:0 0 3mm">Schools and families enrolled in a Revonix Labs programme may photocopy single activity pages for use with their own students or children only. Copying for sale, for other schools or for any other organisation is not allowed.</p>
    <p style="margin:0 0 3mm">The Revonix Labs name, logo, characters (including Robo) and course names are the property of Revonix Labs.</p>
    <p style="margin:0 0 3mm">Scratch is a project of the Scratch Foundation in collaboration with the Lifelong Kindergarten Group at the MIT Media Lab, available free at scratch.mit.edu. ${cfg.extraTrademarks || ""} Revonix Labs is not affiliated with or endorsed by these organisations. All other product names are the trademarks of their owners.</p>
    <p style="margin:0 0 3mm">All characters and stories in this book are made up. Folk tales from the Panchatantra and other Indian traditions are retold in our own words.</p>
    <p style="margin:0 0 6mm">Every effort has been made to make this book accurate. If you find a mistake, please tell your Revonix Labs teacher so we can fix it in the next edition.</p>
    <div style="border-top:1.5px solid #111;padding-top:4mm;display:grid;grid-template-columns:1fr 1fr;gap:2mm 8mm;font-size:9.5pt">
      <span><b>First edition:</b> ${cfg.year}</span><span><b>Published by:</b> Revonix Labs, India</span>
      <span><b>ISBN:</b> ____________________</span><span><b>Printed in India</b></span>
    </div></div>`;

  WB.book.parents = () => `<div class="logo" style="width:44mm"></div>
    <h2 class="big" style="margin-top:7mm">To parents and teachers</h2>
    <div style="display:grid;gap:4mm;font-size:12pt;max-width:168mm">
    <p style="margin:0">This workbook follows the Revonix Class ${cfg.cls} <b>${cfg.levelName}</b> course for the whole year, from April to March. There is one unit for each month. Each page practises <b>one small skill</b>, and the pages get a little harder within each unit. Most pages need no computer.</p>
    <div style="border:2px solid #111;border-radius:2mm;padding:5mm 6mm"><b style="font-size:13pt">How to use this book</b>
    <ol style="margin:2mm 0 0;padding-left:6mm;display:grid;gap:1.5mm">
    <li>Do the unit that matches the month your child is learning in class.</li>
    <li>Do <b>one or two pages a day</b>. Short, regular practice works best.</li>
    <li>Read the instructions together. Let your child try before you help.</li>
    <li>Check with the answers at the back and write the score at the top of the page.</li>
    <li>If a page is hard, try it again another day. Mistakes are “bugs”, and finding them is part of coding.</li>
    <li>Pages marked <b>Project</b> are planning pages. Your child brings them to the computer lab.</li></ol></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">
     <div style="border:1.5px solid #c9c9c9;border-radius:2mm;padding:4mm"><b>Safety first</b><p style="margin:1mm 0 0;font-size:11pt">Children use <b>first names only</b> in this book and online. They never write a surname, address, school name or phone number.</p></div>
     <div style="border:1.5px solid #c9c9c9;border-radius:2mm;padding:4mm"><b>Badges</b><p style="margin:1mm 0 0;font-size:11pt">Each unit has a skill badge, earned in class. Badges and the capstone count towards the ${cfg.certName} certificate.</p></div>
    </div>
    <div style="display:flex;gap:5mm;align-items:center;border-top:2px solid #111;padding-top:4mm;margin-top:2mm">${ic("robot", 20)}<p style="margin:0;font-size:11.5pt">Meet <b>Robo</b>, our cardboard robot. Robo only does <b>exactly</b> what you tell it, just like a real computer.</p></div></div>`;

  WB.book.back = () => `<section class="pg back">
    <div class="bk-top"><span class="op-unit" style="background:#111">CLASS ${cfg.cls}</span>
      <h2>${cfg.backTitle}</h2><p>${cfg.backLine}</p></div>
    <div class="bk-body">
      <p class="bk-blurb">${cfg.blurb}</p>
      <div class="bk-inside">${cfg.inside.map(([i, t]) => `<div>${ic(i, 15)}<span>${t}</span></div>`).join("")}</div>
      <div class="bk-ladder"><b>The Revonix ladder</b><div>${LADDER.map(([lv, cls]) => `<div class="${cls.includes(cfg.cls) ? "on" : ""}"><span>${lv}</span><em>${cls.map((c) => `<i class="${c === cfg.cls ? "me" : ""}">${c}</i>`).join("")}</em></div>`).join("")}</div></div>
    </div>
    <div class="bk-foot">
      <div><div class="logo" style="width:62mm;background-color:#fff;border-radius:2mm"></div><p>Learn it. Build it. Show it.</p></div>
      <div class="bk-meta"><span>Ages ${cfg.ages} · ${WB.units.length} units · ${activity()} activity pages</span>
        <div class="barcode"><div>${Array.from({ length: 46 }, (_, k) => `<i style="width:${[0.4, 0.8, 0.4, 1.2, 0.4, 0.6][k % 6]}mm"></i>`).join("")}</div><span>ISBN ____________</span></div></div>
    </div></section>`;
}
