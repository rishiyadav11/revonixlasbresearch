/* Class 9 workbook (Full-Stack Designer, Creator level), Sprints 1–6 (April to October). Follows curriculum/class-09-full-stack-designer. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`;

Object.assign(LA, {
  wallet: `<rect x="10" y="26" width="80" height="56" rx="6"/><path d="M10 40 H90"/><rect x="62" y="48" width="28" height="18" rx="4"/><circle cx="72" cy="57" r="3"/><path d="M22 26 L66 12 L72 26"/>`,
  interview: `<path d="M10 20 H56 V50 H28 L18 60 V50 H10 Z"/><path d="M44 58 H90 V86 H82 V96 L72 86 H44 Z"/><path d="M20 32 H46 M20 40 H38 M54 70 H80"/>`,
  sheet: `<rect x="14" y="10" width="72" height="80" rx="3"/><path d="M14 30 H86 M14 50 H86 M14 70 H86 M38 10 V90 M62 10 V90"/>`,
  frame: `<rect x="20" y="20" width="60" height="60"/><path d="M8 20 H92 M8 80 H92 M20 8 V92 M80 8 V92" stroke-dasharray="4 3"/>`,
  layout: `<rect x="8" y="12" width="84" height="76" rx="3"/><path d="M8 28 H92 M36 28 V88 M36 60 H92"/>`,
  dom: `<rect x="38" y="8" width="24" height="16" rx="2"/><rect x="10" y="44" width="24" height="16" rx="2"/><rect x="66" y="44" width="24" height="16" rx="2"/><rect x="56" y="78" width="20" height="14" rx="2"/><rect x="80" y="78" width="14" height="14" rx="2"/><path d="M50 24 V34 H22 V44 M50 34 H78 V44 M78 60 V70 H66 V78 M78 70 H87 V78"/>`,
  magnify: `<circle cx="42" cy="42" r="26"/><path d="M62 62 L88 88"/><path d="M30 36 H54 M30 46 H48"/>`,
  api: `<rect x="8" y="30" width="30" height="40" rx="4"/><rect x="62" y="30" width="30" height="40" rx="4"/><path d="M38 42 H62 M54 36 L62 42 L54 48 M62 58 H38 M46 52 L38 58 L46 64"/>`,
  timer: `<circle cx="50" cy="56" r="34"/><path d="M50 56 V34 M50 56 L64 66 M42 12 H58 M50 12 V22"/>`,
  cloud: `<path d="M26 74 Q8 74 10 58 Q12 44 28 46 Q30 24 52 24 Q70 24 74 42 Q92 42 92 58 Q92 74 74 74 Z"/><path d="M40 60 L50 50 L60 60 M50 50 V70"/>`,
  repo: `<path d="M24 10 H76 Q80 10 80 14 V80 H30 Q24 80 24 86 Q24 92 30 92 H80"/><path d="M24 10 V86"/><path d="M38 26 H64 M38 38 H58"/>`,
  bug: `<ellipse cx="50" cy="58" rx="22" ry="28"/><path d="M50 30 V86 M28 50 H12 M72 50 H88 M30 70 L14 80 M70 70 L86 80 M38 34 L30 20 M62 34 L70 20"/>`,
});

/* ======================= SPRINT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Day-One Deployer", question: "Can I design something for a real person and put it live on the very first day?",
  art: ["wallet", "repo", "web"], badge: "Day-One Deployer",
  badgeHow: "A live page about your redesigned wallet, pushed with Git, plus an interview log with your partner.",
  learn: ["run the 5 design-thinking stages", "interview a user", "write a point-of-view statement", "use clone, commit, push", "deploy a static site"] });

page({ sub: "Design thinking", title: "Five stages, one loop",
  body: `${SEC("BRIEF")}${EX("The Stanford d.school process: <b>Empathise → Define → Ideate → Prototype → Test</b>. Designers loop back whenever a test teaches them something.")}
  ${SEC("CHECK")}${Q(1, "Write the stage that matches each action.")}
  ${TABLE(["Action", "Stage"], 6, 11, ["Sketch 10 wild wallet ideas in 8 minutes", "Ask your partner how they paid for lunch", "Hand a paper model to your partner", "Write: ‘Riya needs a way to…’", "Build a cardboard version of one idea", "Watch where your partner gets confused"])}`,
  tip: "In the lab you will run the whole loop in 90 minutes.",
  ans: "1 Ideate, 2 Empathise, 3 Test, 4 Define, 5 Prototype, 6 Test." });

page({ sub: "Empathise", title: "Questions that open people up",
  body: `${SEC("BRIEF")}${EX("Open questions start with <b>tell me about</b>, <b>how</b>, <b>why</b> or <b>show me</b>. Closed questions get a yes or no and teach you little.")}
  ${SEC("CHECK")}${Q(1, "Write O for open or C for closed.")}
  ${ORDER([[null, "Do you like your wallet?"], [null, "Tell me about the last time you lost something."], [null, "Show me what’s inside your bag right now."], [null, "Is your wallet black?"], [null, "Why do you carry cash at all?"], [null, "Would you buy a better wallet?"]], 2)}
  ${Q(2, "Turn this closed question into an open one: ‘Do you use your wallet every day?’")}${LINES(2)}`,
  tip: "Ask ‘why?’ again after every answer. The second ‘why’ is where the insight hides.",
  ans: "O: 2, 3, 5. C: 1, 4, 6. Q2 e.g. ‘Walk me through a normal day with your wallet.’" });

page({ sub: "Interview log", title: "Notes from my partner",
  body: `${SEC("BUILD")}${Q(1, `Partner’s first name: ${ANS(50)}`)}
  ${TABLE(["What they said (quote)", "What they did or felt", "Surprise?"], 5, 14)}
  ${Q(2, "One thing that surprised me:")}${LINES(2)}`,
  tip: "Write quotes word for word. Don’t tidy them up.", time: 25,
  ans: "Open answers. Check that quotes are real words, not summaries." });

page({ sub: "Define", title: "Point-of-view statement",
  body: `${SEC("BRIEF")}${EX("<b>[User]</b> needs a way to <b>[need, a verb]</b> because <b>[insight]</b>.<br>Example: <i>Kabir needs a way to carry his metro card and two notes because he hates digging in his bag at the gate.</i>")}
  ${SEC("CHECK")}${Q(1, "Which POV is best? Circle one.")}
  ${OPTS(["Kabir needs a blue leather wallet.", "Kabir needs a way to find his metro card in one second because the queue pushes behind him.", "People need wallets."], 1)}
  ${Q(2, "Write a POV for your partner.")}${LINES(3)}`,
  tip: "A need is a verb, not a product. ‘A blue wallet’ is a solution.",
  ans: "Q1: the second one. The first is a solution, the third has no user or insight." });

page({ sub: "Git", title: "Clone, commit, push",
  body: `${SEC("BRIEF")}${CODE(["git clone https://github.com/rlx-asha/wallet.git", "cd wallet", "# edit index.html, then:", "git add index.html", 'git commit -m "Add wallet sketch and POV"', "git push"], { file: "terminal" })}
  ${SEC("CHECK")}${Q(1, "Join each command to what it does.")}
  ${MATCH([T("git clone"), T("git add"), T("git commit -m"), T("git push"), T("git status")], ["Shows which files changed", "Copies a repo to your laptop", "Sends commits to GitHub", "Stages a file for the next commit", "Saves a snapshot with a message"])}`,
  tip: "You learnt these in Class 8. This year you use them every single lab.",
  ans: "clone → copies repo; add → stages; commit → snapshot; push → sends; status → shows changes." });

page({ sub: "Deploy", title: "Live on day one",
  body: `${SEC("BRIEF")}${EX(`Netlify or GitHub Pages turn a repo into a website. Every <b>push</b> updates the live site in about a minute.`)}
  ${SEC("CHECK")}${Q(1, "Put the deploy steps in order (1–5).")}
  ${ORDER([[null, "Open the live URL on your phone"], [null, "Create a repo on GitHub"], [null, "Connect the repo in Netlify"], [null, "Push index.html"], [null, "Share the link with your partner"]], 1)}
  ${Q(2, `Your site shows the old version after a push. Give two things to check. ${ANS(100)}`)}${LINES(1)}`,
  tip: "Hard-refresh the browser (Ctrl + Shift + R) before you panic.",
  ans: "Create repo 1, push 2, connect Netlify 3, open URL 4, share 5. Q2: did the push succeed (git status / GitHub shows commit), is the deploy finished, cache (hard refresh), right branch." });

page({ sub: "Three Gears", title: "AI policy for Class 9",
  body: `${SEC("BRIEF")}${TABLE(["Gear", "What it means", "When"], 3, 13, ["Gear 1 · No AI", "Gear 2 · AI as tutor", "Gear 3 · AI as pair"]).replace("<td>Gear 1 · No AI</td><td></td><td></td>", "<td>Gear 1 · No AI</td><td>You think and write alone</td><td>Concept checks, code reading</td>").replace("<td>Gear 2 · AI as tutor</td><td></td><td></td>", "<td>Gear 2 · AI as tutor</td><td>AI explains; you write the code</td><td>Default in Class 9</td>").replace("<td>Gear 3 · AI as pair</td><td></td><td></td>", "<td>Gear 3 · AI as pair</td><td>AI may suggest code; you log and test it</td><td>Only when the teacher says</td>")}
  ${SEC("CHECK")}${Q(1, "Which gear? Write 1, 2 or 3.")}
  ${TABLE(["Situation", "Gear"], 4, 11, ["September code-reading test", "Asking AI to explain what flexbox ‘gap’ does", "Festival Hack, teacher allowed AI pairing", "You are stuck on a bug in your to-do app"])}`,
  tip: "The rail on every page shows the gear for that task.",
  ans: "1 Gear 1. 2 Gear 2. 3 Gear 3. 4 Gear 2 (ask AI to explain, then fix it yourself)." });

page({ sub: "Commit log", title: "Read a design history",
  body: `${SEC("BRIEF")}${CODE(["e41a  Test v2 with Kabir, card slot works", "c90f  Move card slot to the front", "7b2d  Test v1 with Kabir, card is hidden", "3a11  Add POV and first sketch", "0f02  Create index.html"], { file: "git log --oneline" })}
  ${SEC("CHECK")}${[["Which commit shows the first test?"], ["What changed after the first test?"], ["How many tests are recorded?"], ["Why is a history like this useful in a portfolio?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(50)}`)).join("")}`,
  tip: "A good commit history tells the story of your design decisions.",
  ans: "1 7b2d. 2 The card slot moved to the front (c90f). 3 Two. 4 It shows you tested, learnt and changed things, not just built once." });

page({ sub: "Retro", title: "Sprint 1 retro",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 4, 14)}
  ${Q(1, `My live URL: ${ANS(110)}`)}${Q(2, `Number of commits: ${ANS(20)}`)}
  ${Q(3, "The best thing my partner said:")}${LINES(2)}`,
  tip: "Retros are short, honest and about the work, not about people.",
  ans: "Open answers." });

/* ======================= SPRINT 2 · MAY ======================= */
unit({ tab: "May", month: "May camp", title: "Evidence Collector", question: "How do I collect real data about people and turn it into a design decision?",
  art: ["interview", "sheet", "frame"], badge: "Evidence Collector",
  badgeHow: "A survey of at least 15 people, a cleaned spreadsheet with one chart, and a Figma wireframe based on what you found.",
  learn: ["write fair survey questions", "clean messy data", "use SUM, AVERAGE and COUNTIF", "choose the right chart", "wireframe in Figma"] });

page({ sub: "Surveys", title: "Fair questions",
  body: `${SEC("BRIEF")}${EX("A <b>leading</b> question pushes people toward an answer. A <b>double-barrelled</b> question asks two things at once. Both make data useless.")}
  ${SEC("CHECK")}${Q(1, "Label each: Fair, Leading or Double.")}
  ${TABLE(["Question", "Label"], 5, 11, ["Don’t you agree the canteen is too slow?", "How many minutes do you wait at the canteen?", "Is the food tasty and cheap?", "How do you get to school?", "Wouldn’t an app make lunch easier?"])}
  ${Q(2, "Rewrite question 3 as two fair questions.")}${LINES(2)}`,
  tip: "Read the question aloud. If it sounds like a sales pitch, it’s leading.",
  ans: "1 Leading, 2 Fair, 3 Double, 4 Fair, 5 Leading. Q2: ‘How would you rate the taste?’ and ‘How would you rate the price?’" });

page({ sub: "Data", title: "Clean the mess",
  body: `${SEC("BRIEF")}${TABLE(["Name", "Class", "Travel", "Minutes"], 6, 10, ["Asha", "9B", "bus", "25"]).replace(/<tr><td><\/td><td><\/td><td><\/td><td><\/td><\/tr>/, "<tr><td>meera</td><td>9 b</td><td>Bus</td><td>twenty</td></tr>").replace(/<tr><td><\/td><td><\/td><td><\/td><td><\/td><\/tr>/, "<tr><td>Kabir</td><td>9B</td><td>walk</td><td>-5</td></tr>").replace(/<tr><td><\/td><td><\/td><td><\/td><td><\/td><\/tr>/, "<tr><td>Asha</td><td>9B</td><td>bus</td><td>25</td></tr>").replace(/<tr><td><\/td><td><\/td><td><\/td><td><\/td><\/tr>/, "<tr><td>Dev</td><td>9A</td><td>cycle</td><td></td></tr>")}
  ${SEC("CHECK")}${Q(1, "Find 5 problems in this data and say how to fix each.")}${LINES(5)}`,
  tip: "Dirty data → wrong chart → wrong design decision.",
  ans: "‘meera’ lowercase name; ‘9 b’ inconsistent class; ‘Bus’ vs ‘bus’ inconsistent case; ‘twenty’ is text not a number (20); ‘-5’ impossible value; Asha duplicated row; Dev’s minutes missing (ask or leave out)." });

page({ sub: "Formulas", title: "Spreadsheet formulas",
  body: `${SEC("BRIEF")}${TABLE(["", "A · Name", "B · Travel", "C · Minutes"], 5, 10, ["1", "2", "3", "4", "5"]).replace("<td>1</td><td></td><td></td><td></td>", "<td>1</td><td>Name</td><td>Travel</td><td>Minutes</td>").replace("<td>2</td><td></td><td></td><td></td>", "<td>2</td><td>Asha</td><td>bus</td><td>25</td>").replace("<td>3</td><td></td><td></td><td></td>", "<td>3</td><td>Meera</td><td>bus</td><td>20</td>").replace("<td>4</td><td></td><td></td><td></td>", "<td>4</td><td>Kabir</td><td>walk</td><td>5</td>").replace("<td>5</td><td></td><td></td><td></td>", "<td>5</td><td>Dev</td><td>cycle</td><td>10</td>")}
  ${SEC("CHECK")}${Q(1, "Write the result of each formula.")}
  ${TABLE(["Formula", "Result"], 4, 11, ["=SUM(C2:C5)", "=AVERAGE(C2:C5)", '=COUNTIF(B2:B5,"bus")', "=MAX(C2:C5)"])}
  ${Q(2, `Write a formula for the shortest trip. ${ANS(50)}`)}`,
  tip: "Always start a formula with =.",
  ans: "SUM 60; AVERAGE 15; COUNTIF 2; MAX 25. Q2 =MIN(C2:C5)." });

page({ sub: "Charts", title: "Pick the right chart",
  body: `${SEC("CHECK")}${Q(1, "Join each question to the best chart.")}
  ${MATCH(["How do students travel to school? (parts of a whole)", "How did canteen wait time change over 5 weeks?", "Which class has the most library visits?", "Does travel time relate to sleep hours?"], ["Line chart", "Scatter plot", "Bar chart", "Pie chart (or stacked bar)"])}
  ${Q(2, "Draw a bar chart: bus 8, walk 4, cycle 2, car 6.")}${BARS([["bus", 0], ["walk", 0], ["cycle", 0], ["car", 0]], 10, true, 50, 2)}`,
  tip: "Bar charts are the safest choice when in doubt.",
  ans: "Parts → pie/stacked bar; over time → line; compare groups → bar; relationship → scatter. Bars: 8, 4, 2, 6." });

page({ sub: "Insight", title: "From numbers to a decision",
  body: `${SEC("BRIEF")}${EX("Survey of 20 students: 14 wait more than 10 minutes at the canteen. 11 of them say the slowest part is paying with change. 3 say finding the menu.")}
  ${SEC("CHECK")}${Q(1, `What percent wait more than 10 minutes? ${ANS(30)}`)}
  ${Q(2, `What is the biggest problem? ${ANS(80)}`)}
  ${Q(3, "Write one design idea that the data supports.")}${LINES(2)}
  ${Q(4, "Write one idea the data does NOT support, and why.")}${LINES(2)}`,
  tip: "Data tells you where to look. Interviews tell you why.",
  ans: "1 70%. 2 Paying with change. 3 e.g. pre-paid tokens / UPI QR at counter. 4 e.g. a menu app: only 3 of 20 had trouble with the menu." });

page({ sub: "Figma", title: "Frames and auto layout",
  body: `${SEC("BRIEF")}${EX("In Figma a <b>frame</b> is a screen. <b>Auto layout</b> stacks things with fixed gaps, like flexbox. A <b>component</b> is a reusable part.")}
  ${SEC("CHECK")}${Q(1, "Join the Figma word to the CSS idea.")}
  ${MATCH(["Frame", "Auto layout", "Gap in auto layout", "Component", "Fill colour"], [T("background"), "A reusable piece of HTML", T("gap"), "A page or screen size", T("display:flex")])}`,
  tip: "Thinking in auto layout now makes CSS easy in July.",
  ans: "Frame → screen size; auto layout → display:flex; gap → gap; component → reusable piece; fill → background." });

page({ sub: "Wireframe", title: "Low-fi first",
  body: `${SEC("BUILD")}${Q(1, "Wireframe the first screen of a canteen-token app. Boxes and labels only, no colour.")}
  <div style="display:flex;gap:8mm;align-items:flex-start">${PHONE("", "Canteen tokens")}<div style="flex:1">${Q(2, "Label: the main action, the price, the back button.")}${Q(3, `Why no colour yet? ${ANS(40)}`)}${LINES(3)}</div></div>`,
  tip: "Grey boxes keep feedback on the layout, not on your colour choices.", time: 25,
  ans: "Any wireframe with a clear main button, price and back. Q3: so people judge the structure first; colour comes later." });

page({ sub: "Ethics", title: "Data with care",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["I must tell people what my survey is for.", "It’s fine to collect classmates’ phone numbers ‘just in case’.", "I should only ask for data I actually need.", "I can share raw answers with names in my public repo.", "Anonymous data means no one can be identified from it."])}
  ${Q(2, "Write the one-line consent note for the top of your survey.")}${LINES(2)}`,
  tip: "Collect the least data that answers your question.",
  ans: "a True, b False, c True, d False, e True. Q2 e.g. ‘This survey is for a Class 9 design project. No names are stored. You can skip any question.’" });

page({ sub: "Retro", title: "Camp retro",
  body: `${SEC("REFLECT")}${Q(1, `People surveyed: ${ANS(20)}  Chart type used: ${ANS(40)}`)}
  ${Q(2, "My one insight in one sentence:")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Your insight should be something you didn’t know before the survey.",
  ans: "Open answers." });

/* ======================= SPRINT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Layout Architect", question: "How do I build a page that works on every screen and for every person?",
  art: ["layout", "phone", "web"], badge: "Layout Architect",
  badgeHow: "A responsive, accessible portfolio page with semantic HTML, a Lighthouse accessibility score of 90+, live on your URL.",
  learn: ["choose semantic tags", "use flexbox and grid", "write media queries", "check colour contrast", "write useful alt text"] });

page({ sub: "Semantic HTML", title: "The right tag for the job",
  body: `${SEC("CHECK")}${Q(1, "Write the best tag for each part of a page.")}
  ${TABLE(["Part", "Tag"], 7, 11, ["The site logo and menu at the top", "The links in the menu", "The one main area of the page", "A blog post that makes sense on its own", "A side box with related links", "Copyright line at the bottom", "A button that opens a menu"])}`,
  tip: "Screen readers use these tags to jump around a page.",
  ans: "header, nav, main, article, aside, footer, button." });

page({ sub: "Semantic HTML", title: "Fix the div soup",
  body: `${SEC("BRIEF")}${CODE(['<div class="top">', '  <div class="menu"><a href="/">Home</a></div>', "</div>", '<div class="content">', '  <div class="big">My Projects</div>', '  <div onclick="go()">Open</div>', "</div>"], { file: "index.html" })}
  ${SEC("CHECK")}${Q(1, "Rewrite it with semantic tags.")}${CODE(["?", "?", "?", "?", "?", "?", "?"], { file: "index.html (fixed)" })}`,
  tip: "A clickable div can’t be reached with the keyboard. A button can.",
  ans: "<header><nav><a href=\"/\">Home</a></nav></header><main><h1>My Projects</h1><button onclick=\"go()\">Open</button></main>" });

page({ sub: "Flexbox", title: "Predict the layout",
  body: `${SEC("BRIEF")}${CODE([".nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; }"], { file: "style.css" })}
  ${SEC("CHECK")}${Q(1, "Draw how three items (Logo, Work, Contact) sit in the nav.")}${DRAW(30)}
  ${Q(2, "Join the property to what it does.")}
  ${MATCH([T("justify-content"), T("align-items"), T("gap"), T("flex-wrap: wrap")], ["Space between items", "Lets items move to a new line", "Lines up items on the cross axis", "Spreads items along the main axis"])}`,
  tip: "Main axis is the direction of the row. Cross axis is the other one.",
  ans: "Logo at left, Contact at right, Work in the middle, all vertically centred. justify → main axis; align-items → cross axis; gap → space; wrap → new line." });

page({ sub: "Grid", title: "Grid for galleries",
  body: `${SEC("BRIEF")}${CODE([".gallery {", "  display: grid;", "  grid-template-columns: repeat(3, 1fr);", "  gap: 12px;", "}"], { file: "style.css" })}
  ${SEC("CHECK")}${Q(1, `How many columns? ${ANS(20)}  What does 1fr mean? ${ANS(60)}`)}
  ${Q(2, "Sketch 7 cards in this grid.")}${DRAW(34)}
  ${Q(3, `Change it to 2 columns: ${ANS(90)}`)}`,
  tip: "Flexbox for one direction, grid for two.",
  ans: "3 columns; 1fr = one equal share of free space. Sketch: rows of 3, 3, 1. Q3 grid-template-columns: repeat(2, 1fr);" });

page({ sub: "Responsive", title: "Media queries",
  body: `${SEC("BRIEF")}${CODE([".gallery { grid-template-columns: 1fr; }", "@media (min-width: 600px) {", "  .gallery { grid-template-columns: repeat(2, 1fr); }", "}", "@media (min-width: 1000px) {", "  .gallery { grid-template-columns: repeat(4, 1fr); }", "}"], { file: "style.css" })}
  ${SEC("CHECK")}${TABLE(["Screen width", "Columns"], 4, 11, ["360 px (phone)", "768 px (tablet)", "1280 px (laptop)", "600 px exactly"])}
  ${Q(1, `This is called mobile-first. Why? ${ANS(80)}`)}`,
  tip: "Most of your users will see your portfolio on a phone first.",
  ans: "360 → 1; 768 → 2; 1280 → 4; 600 → 2. Mobile-first: the base CSS is for phones, and min-width queries add columns for bigger screens." });

page({ sub: "Accessibility", title: "Contrast and alt text",
  body: `${SEC("BRIEF")}${EX("Body text needs a contrast ratio of at least <b>4.5 : 1</b>. Alt text describes what an image <b>shows and means</b>; decorative images get <code>alt=\"\"</code>.")}
  ${SEC("CHECK")}${Q(1, "Pass or fail for body text?")}
  ${TABLE(["Pair", "Ratio", "Pass / fail"], 4, 11, ["Black on white", "Light grey on white", "White on dark blue", "Yellow on white"]).replace("<td>Black on white</td><td></td>", "<td>Black on white</td><td>21 : 1</td>").replace("<td>Light grey on white</td><td></td>", "<td>Light grey on white</td><td>2.3 : 1</td>").replace("<td>White on dark blue</td><td></td>", "<td>White on dark blue</td><td>9.4 : 1</td>").replace("<td>Yellow on white</td><td></td>", "<td>Yellow on white</td><td>1.1 : 1</td>")}
  ${Q(2, "Write alt text for a photo of your wallet prototype being tested by a classmate.")}${LINES(2)}`,
  tip: "Never start alt text with ‘image of’. The screen reader already says ‘image’.",
  ans: "Pass, fail, pass, fail. Q2 e.g. ‘Classmate pulling a metro card from the front slot of my cardboard wallet prototype.’" });

page({ sub: "Lighthouse", title: "Read the report",
  body: `${SEC("BRIEF")}${CODE(["Accessibility  78", "  ✕ Image elements do not have [alt] attributes (3)", "  ✕ Background and foreground colours lack contrast (5)", "  ✕ Buttons do not have an accessible name (1)", "  ✓ Document has a <title>", "  ✓ [lang] attribute is set"], { file: "Lighthouse" })}
  ${SEC("CHECK")}${Q(1, "Plan three fixes, in the order you would do them.")}${TABLE(["Fix", "Where in my code", "Done?"], 3, 13)}
  ${Q(2, `A button shows only an icon. How do you give it a name? ${ANS(80)}`)}`,
  tip: "Fix the issue that affects the most elements first.",
  ans: "Order e.g. contrast (5), alt text (3), button name (1). Q2 add aria-label=\"Open menu\" (or visible text)." });

page({ sub: "Keyboard", title: "Tab through it",
  body: `${SEC("CHECK")}${Q(1, "Unplug your mouse. Tab through your portfolio and fill in the table.")}
  ${TABLE(["Element", "Can I reach it?", "Can I see the focus?", "Fix"], 5, 12, ["Menu links", "Project cards", "Contact button", "Dark-mode toggle", "Footer links"])}
  ${Q(2, `Which CSS rule removes the focus ring and should never be used alone? ${ANS(60)}`)}`,
  tip: "If you can’t use it without a mouse, some of your users can’t use it at all.",
  ans: "Table open. Q2 outline: none (without a replacement :focus-visible style)." });

page({ sub: "Retro", title: "Sprint 3 retro",
  body: `${SEC("REFLECT")}${Q(1, `Lighthouse accessibility before: ${ANS(20)} after: ${ANS(20)}`)}
  ${Q(2, "The fix that made the biggest difference:")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Add the before and after screenshots to your portfolio case study.",
  ans: "Open answers." });

/* ======================= SPRINT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "DOM Tamer", question: "How does JavaScript change a page while someone is using it?",
  art: ["dom", "timer", "web"], badge: "DOM Tamer",
  badgeHow: "A to-do or focus-timer app that adds, removes and saves items with localStorage, live on your URL.",
  learn: ["select and change elements", "handle events", "use arrays of objects", "render a list from data", "save with localStorage"] });

page({ sub: "The DOM", title: "A page is a tree",
  body: `${SEC("BRIEF")}${CODE(["<body>", "  <h1>Tasks</h1>", '  <ul id="list">', "    <li>Revise maths</li>", "    <li>Push portfolio</li>", "  </ul>", "</body>"], { file: "index.html" })}
  ${SEC("CHECK")}${Q(1, "Draw the DOM tree for this HTML.")}${DRAW(42)}
  ${Q(2, `How many children does ${T("ul")} have? ${ANS(20)}`)}`,
  tip: "The browser turns your HTML into this tree. JavaScript edits the tree.",
  ans: "body → h1, ul#list; ul → li, li. Q2 two." });

page({ sub: "Selecting", title: "Find and change",
  body: `${SEC("BRIEF")}${CODE(['const title = document.querySelector("h1");', 'title.textContent = "Today";', 'const items = document.querySelectorAll("li");', "console.log(items.length);"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `What does the heading say now? ${ANS(40)}`)}
  ${Q(2, `What is logged? ${ANS(20)}`)}
  ${Q(3, "Write the selector.")}
  ${TABLE(["I want…", "Selector"], 4, 11, ["the element with id ‘list’", "every element with class ‘done’", "the first button", "every li inside #list"])}`,
  tip: "querySelector gives the first match; querySelectorAll gives all of them.",
  ans: "1 Today. 2 2. 3 #list, .done, button, #list li." });

page({ sub: "Events", title: "Click, type, submit",
  body: `${SEC("BRIEF")}${CODE(['const form = document.querySelector("form");', 'form.addEventListener("submit", (e) => {', "  e.preventDefault();", '  const text = form.task.value;', "  addTask(text);", '  form.task.value = "";', "});"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `What does ${T("e.preventDefault()")} stop? ${ANS(70)}`)}
  ${Q(2, `Why is the input set to ${T('""')} at the end? ${ANS(70)}`)}
  ${Q(3, "Join each event to when it fires.")}
  ${MATCH([T("click"), T("input"), T("submit"), T("keydown")], ["Every time the text in a box changes", "A form is sent", "A key is pressed", "Something is clicked"])}`,
  tip: "Without preventDefault the page reloads and your task vanishes.",
  ans: "1 The page reloading on form submit. 2 To clear the box ready for the next task. click → clicked; input → text changes; submit → form sent; keydown → key pressed." });

page({ sub: "Data", title: "Arrays of objects",
  body: `${SEC("BRIEF")}${CODE(["const tasks = [", '  { id: 1, text: "Revise maths", done: false },', '  { id: 2, text: "Push portfolio", done: true },', '  { id: 3, text: "Call Nani", done: false },', "];"], { file: "app.js" })}
  ${SEC("CHECK")}${TABLE(["Expression", "Value"], 5, 11, ["tasks.length", "tasks[0].text", "tasks[1].done", 'tasks.filter(t => !t.done).length', "tasks.map(t => t.id)"])}`,
  tip: "Your app’s data lives in the array. The page is just a picture of it.",
  ans: "3; \"Revise maths\"; true; 2; [1, 2, 3]." });

page({ sub: "Rendering", title: "Data to screen",
  body: `${SEC("BRIEF")}${CODE(["function render() {", '  list.innerHTML = "";', "  for (const t of tasks) {", '    const li = document.createElement("li");', "    li.textContent = t.text;", '    if (t.done) li.classList.add("done");', "    list.append(li);", "  }", "}"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `Why clear the list first? ${ANS(70)}`)}
  ${Q(2, `With the tasks on the last page, how many li get class ‘done’? ${ANS(20)}`)}
  ${Q(3, `Why use ${T("textContent")} and not ${T("innerHTML")} for task text? ${ANS(70)}`)}${LINES(1)}`,
  tip: "Change the data, then call render(). Never edit the screen by hand.",
  ans: "1 Otherwise old items are drawn again (duplicates). 2 One. 3 innerHTML would run any HTML a user types; textContent is safe." });

page({ sub: "localStorage", title: "Remember after refresh",
  body: `${SEC("BRIEF")}${CODE(['localStorage.setItem("tasks", JSON.stringify(tasks));', 'const saved = JSON.parse(localStorage.getItem("tasks")) || [];'], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `Why do we need ${T("JSON.stringify")}? ${ANS(70)}`)}
  ${Q(2, `What does ${T("|| []")} do the very first time? ${ANS(70)}`)}
  ${Q(3, "True or false?")}${TF(["localStorage is shared between all users of my site.", "Data stays after closing the browser.", "It is a safe place for passwords.", "Each website gets its own localStorage."])}`,
  tip: "localStorage only stores strings.",
  ans: "1 localStorage only stores strings, so the array must become text. 2 Gives an empty list when nothing is saved yet (null). TF: False, True, False, True." });

page({ sub: "Debug", title: "Find the four bugs",
  body: `${SEC("BRIEF")}${CODE(['const list = document.querySelector("list");', "function addTask(text) {", "  tasks.push({ id: Date.now(), text: text, done: false })", "  render;", '  localStorage.setItem("tasks", tasks);', "}"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, "Find and fix each bug.")}${TABLE(["Line", "Bug", "Fix"], 4, 12)}`,
  tip: "Open the browser console. Most bugs announce themselves in red.",
  ans: "Line 1 selector needs # (\"#list\"); line 3 missing semicolon is OK in JS but tidy it; line 4 render must be called: render(); line 5 must JSON.stringify(tasks). (Accept the missing semicolon as a style fix.)" });

page({ sub: "Project", title: "Plan my app",
  body: `${SEC("BUILD")}${Q(1, "Pick one: To-do · Focus timer · Habit tracker · Other: ________")}
  ${Q(2, "Shape of one item in my data:")}${CODE(["{", "  ?", "  ?", "  ?", "}"], { file: "item" })}
  ${Q(3, "User stories (As a…, I want…, so that…):")}${LINES(3)}
  ${Q(4, "Wireframe the main screen.")}${DRAW(34)}`,
  tip: "Start with data. If the data shape is right, the code is easy.", time: 25,
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 4 retro",
  body: `${SEC("REFLECT")}${Q(1, `App URL: ${ANS(110)}`)}
  ${Q(2, "A bug that took me longest, and how I found it:")}${LINES(3)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Write the bug story in your AI log too, even if you didn’t use AI.",
  ans: "Open answers." });

/* ======================= SPRINT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Code Detective", question: "Can I read code I didn’t write and explain exactly what it does?",
  art: ["magnify", "bug", "dom"], badge: "Code Detective",
  badgeHow: "Pass the no-AI concept check and refactor one of your own files with a written before-and-after explanation.",
  learn: ["trace code line by line", "predict output", "explain scope", "spot code smells", "refactor safely"] });

page({ sub: "Tracing", title: "Trace table", gear: "Gear 1 · No AI",
  body: `${SEC("BRIEF")}${CODE(["let total = 0;", "for (let i = 1; i <= 4; i++) {", "  if (i % 2 === 0) total += i;", "}", "console.log(total);"], { file: "trace.js" })}
  ${SEC("CHECK")}${Q(1, "Fill the trace table.")}${TABLE(["i", "i % 2 === 0?", "total after"], 4, 11, ["1", "2", "3", "4"])}
  ${Q(2, `What is logged? ${ANS(20)}`)}`,
  tip: "Tracing on paper is the skill that makes you independent of AI.",
  ans: "1 no 0; 2 yes 2; 3 no 2; 4 yes 6. Logs 6." });

page({ sub: "Predict", title: "What prints?", gear: "Gear 1 · No AI",
  body: `${SEC("CHECK")}${[
    ['console.log("5" + 3);'],
    ['console.log("5" - 3);'],
    ["console.log([1, 2, 3].includes(2));"],
    ["console.log(typeof null);"],
    ["console.log(0 === false, 0 == false);"],
    ['console.log("Hi".length * 2);'],
  ].map(([c], k) => `${Q(k + 1, "")}<div style="display:flex;gap:4mm;align-items:center">${CODE([c])}<div style="width:40mm">${ANS(36)}</div></div>`).join("")}`,
  tip: "Type coercion catches everyone at least once.",
  ans: "1 \"53\". 2 2. 3 true. 4 \"object\". 5 false true. 6 4." });

page({ sub: "Scope", title: "Who can see the variable?", gear: "Gear 1 · No AI",
  body: `${SEC("BRIEF")}${CODE(['let theme = "light";', "function toggle() {", '  let theme = "dark";', "  console.log(theme);", "}", "toggle();", "console.log(theme);"], { file: "scope.js" })}
  ${SEC("CHECK")}${Q(1, `What prints first? ${ANS(30)} Second? ${ANS(30)}`)}
  ${Q(2, `Why didn’t the outer theme change? ${ANS(80)}`)}${LINES(1)}
  ${Q(3, `Change one line so the toggle really changes the outer theme. ${ANS(60)}`)}`,
  tip: "let inside a function makes a brand-new variable.",
  ans: "1 dark, light. 2 The inner let creates a new local variable that hides the outer one. 3 Remove let on line 3: theme = \"dark\";" });

page({ sub: "Explain", title: "Explain it to a Class 7",
  body: `${SEC("BRIEF")}${CODE(["const btn = document.querySelector('#mode');", "btn.addEventListener('click', () => {", "  document.body.classList.toggle('dark');", "  localStorage.setItem('dark', document.body.classList.contains('dark'));", "});"], { file: "mode.js" })}
  ${SEC("CHECK")}${Q(1, "Explain each line in plain words. No jargon.")}${TABLE(["Line", "What it does"], 5, 13, ["1", "2", "3", "4", "5"])}`,
  tip: "If you can’t explain it simply, you don’t understand it yet.", gear: "Gear 1 · No AI",
  ans: "1 Finds the mode button. 2 When it is clicked, run this. 3 Switch the dark class on or off. 4 Remember if dark is on. 5 End of the click code." });

page({ sub: "Code smells", title: "Spot the smells",
  body: `${SEC("BRIEF")}${CODE(["function f(a) {", "  let x = a * 18 / 100;", "  let y = a + x;", "  return y;", "}", "let p1 = f(500);", "let p2 = 200 + 200 * 18 / 100;", "let p3 = 120 + 120 * 18 / 100;"], { file: "prices.js" })}
  ${SEC("CHECK")}${Q(1, "Tick every smell you find.")}
  ${ORDER([[null, "Names that say nothing (f, x, y)"], [null, "A magic number (18)"], [null, "Repeated code"], [null, "Missing semicolons"], [null, "Function not reused"]], 1)}
  ${Q(2, "Refactor it.")}${CODE(["?", "?", "?", "?"], { file: "prices.js (refactored)" })}`,
  tip: "A refactor changes how code looks, never what it does.",
  ans: "Smells: bad names, magic number, repeated code, function not reused. e.g. const GST = 0.18; function withGST(price){ return price + price*GST; } const prices = [500,200,120].map(withGST);" });

page({ sub: "Refactor", title: "Before and after",
  body: `${SEC("BUILD")}${Q(1, "Pick a messy part of your own to-do app. Copy 4–6 lines.")}${CODE(["?", "?", "?", "?", "?"], { file: "before" })}
  ${Q(2, "Your refactored version:")}${CODE(["?", "?", "?", "?", "?"], { file: "after" })}
  ${Q(3, "How did you check it still works?")}${LINES(2)}`,
  tip: "Commit before you refactor, so you can always go back.", time: 25,
  ans: "Open answers. Check the behaviour is unchanged and the reason is stated." });

page({ sub: "Errors", title: "Read the red text",
  body: `${SEC("CHECK")}${Q(1, "What does each error most likely mean?")}
  ${TABLE(["Console error", "Most likely cause"], 4, 13, ["Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')", "Uncaught ReferenceError: tasks is not defined", "Uncaught SyntaxError: Unexpected token '}'", "Failed to load resource: 404 (style.css)"])}`,
  tip: "Read the first line of the error and the file:line number. Ignore the rest at first.",
  ans: "1 querySelector found nothing (wrong selector or script runs before HTML). 2 variable not declared / misspelt / out of scope. 3 a missing or extra bracket. 4 wrong path or file name for style.css." });

page({ sub: "Concept check", title: "Practice check", gear: "Gear 1 · No AI",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["querySelector", "addEventListener", "JSON.stringify", "scope", "refactor"], ["To find the first matching element I use ___.", "To run code when a button is clicked I use ___.", "Before saving an array in localStorage I use ___.", "Where a variable can be seen is its ___.", "Changing code’s structure without changing behaviour is a ___."])}
  ${Q(2, `What is the difference between ${T("==")} and ${T("===")}? ${ANS(80)}`)}${LINES(1)}`,
  tip: "This page is the same style as the real concept check.",
  ans: "querySelector, addEventListener, JSON.stringify, scope, refactor. Q2 === checks value and type; == converts types first." });

page({ sub: "Retro", title: "Sprint 5 retro",
  body: `${SEC("REFLECT")}${Q(1, "The concept I understand much better now:")}${LINES(2)}
  ${Q(2, "A concept I still find hard:")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Tell your teacher the hard concept. That’s what Studio hours are for.",
  ans: "Open answers." });

/* ======================= SPRINT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October", title: "API Alchemist", question: "How can my app use live data from the rest of the internet?",
  art: ["api", "cloud", "web"], badge: "API Alchemist",
  badgeHow: "An AQI or weather app that fetches live data, handles loading and errors, and ships at the Festival Hack.",
  learn: ["explain request and response", "read JSON", "use fetch with async/await", "handle loading and errors", "keep API keys safe"] });

page({ sub: "APIs", title: "Request and response",
  body: `${SEC("BRIEF")}${EX("Your app sends a <b>request</b> to a URL. The server sends back a <b>response</b>: a status code and usually <b>JSON</b> data.")}
  ${SEC("CHECK")}${Q(1, "Join each status code to its meaning.")}
  ${MATCH(["200", "404", "401", "500", "429"], ["Not found", "Too many requests", "OK", "Not allowed (bad or missing key)", "Server broke"])}
  ${Q(2, `A restaurant analogy: you are the ___, the API is the ___, the kitchen is the ___. ${ANS(100)}`)}`,
  tip: "4xx means you did something wrong. 5xx means they did.",
  ans: "200 OK; 404 Not found; 401 Not allowed; 500 Server broke; 429 Too many. Q2 customer, waiter, server/database." });

page({ sub: "JSON", title: "Read the response",
  body: `${SEC("BRIEF")}${CODE(["{", '  "city": "Lucknow",', '  "aqi": 182,', '  "pollutants": { "pm25": 96, "pm10": 140 },', '  "forecast": [ { "day": "Sat", "aqi": 160 }, { "day": "Sun", "aqi": 135 } ]', "}"], { file: "response.json" })}
  ${SEC("CHECK")}${TABLE(["Expression (data = response)", "Value"], 5, 11, ["data.city", "data.aqi", "data.pollutants.pm25", "data.forecast[1].day", "data.forecast.length"])}`,
  tip: "Dots go into objects, [ ] go into arrays.",
  ans: "\"Lucknow\"; 182; 96; \"Sun\"; 2." });

page({ sub: "fetch", title: "async and await",
  body: `${SEC("BRIEF")}${CODE(["async function loadAQI(city) {", "  const res = await fetch(`/api/aqi?city=${city}`);", "  const data = await res.json();", "  show(data.aqi);", "}"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `Why do we need ${T("await")}? ${ANS(80)}`)}
  ${Q(2, `What happens if you forget ${T("await")} on line 2? ${ANS(80)}`)}
  ${Q(3, "Put the events in order (1–4).")}
  ${ORDER([[null, "JSON is turned into a JS object"], [null, "Request leaves the browser"], [null, "AQI appears on the page"], [null, "Server sends a response"]], 2)}`,
  tip: "await means ‘wait here until the answer comes back’.",
  ans: "1 fetch takes time; await waits for the result without freezing the page. 2 res is a Promise, not a response, so res.json is not a function (error). Order: request 1, response 2, JSON 3, appears 4." });

page({ sub: "States", title: "Loading, success, error",
  body: `${SEC("BRIEF")}${EX("Every screen that fetches data has at least three states. Design all three.")}
  ${SEC("BUILD")}<div style="display:flex;gap:5mm;justify-content:space-between">${["Loading", "Success", "Error"].map((s) => `<div style="text-align:center">${PHONE("", "AQI · Lucknow")}<b>${s}</b></div>`).join("")}</div>
  ${Q(1, "Write the error message a real person would understand.")}${LINES(2)}`,
  tip: "‘Error 500’ is for developers. ‘Couldn’t load air quality. Try again’ is for people.", time: 25,
  ans: "Sketches open. Message e.g. ‘We couldn’t get Lucknow’s air quality right now. Check your internet and tap Try again.’" });

page({ sub: "Errors", title: "try and catch",
  body: `${SEC("BRIEF")}${CODE(["async function loadAQI(city) {", "  status.textContent = 'Loading…';", "  try {", "    const res = await fetch(`/api/aqi?city=${city}`);", "    if (!res.ok) throw new Error(res.status);", "    const data = await res.json();", "    show(data.aqi);", "  } catch (err) {", "    status.textContent = 'Couldn’t load. Try again.';", "  }", "}"], { file: "app.js" })}
  ${SEC("CHECK")}${Q(1, `What does ${T("res.ok")} check? ${ANS(70)}`)}
  ${Q(2, `If the city is spelt wrong and the API returns 404, what does the user see? ${ANS(70)}`)}
  ${Q(3, `What is missing? Hint: ‘Loading…’ after success. ${ANS(70)}`)}`,
  tip: "fetch only throws on network failure. A 404 still counts as ‘a response’.",
  ans: "1 Status is 200–299. 2 ‘Couldn’t load. Try again.’ 3 Clear or replace the ‘Loading…’ text after success (status.textContent = '' in show or after it)." });

page({ sub: "Keys", title: "Keep secrets secret",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["It’s fine to commit my API key to a public repo if I delete it later.", "Anyone can read JavaScript that runs in the browser.", "A tiny server function can hold the key and call the API for me.", "Git history keeps deleted secrets.", "A .env file should be listed in .gitignore."])}
  ${Q(2, `You pushed a key by mistake. What two things do you do? ${ANS(100)}`)}${LINES(1)}`,
  tip: "Bots scan GitHub for keys within minutes of a push.",
  ans: "a False, b True, c True, d True, e True. Q2 Revoke/rotate the key at the provider at once; remove it from code (and history) and move it to an env variable." });

page({ sub: "Data viz", title: "Show AQI honestly",
  body: `${SEC("BRIEF")}${TABLE(["AQI", "Category", "Colour"], 5, 10, ["0–50", "51–100", "101–200", "201–300", "301+"]).replace("<td>0–50</td><td></td><td></td>", "<td>0–50</td><td>Good</td><td>Green</td>").replace("<td>51–100</td><td></td><td></td>", "<td>51–100</td><td>Satisfactory</td><td>Light green</td>").replace("<td>101–200</td><td></td><td></td>", "<td>101–200</td><td>Moderate</td><td>Yellow</td>").replace("<td>201–300</td><td></td><td></td>", "<td>201–300</td><td>Poor</td><td>Orange</td>").replace("<td>301+</td><td></td><td></td>", "<td>301+</td><td>Very poor / Severe</td><td>Red</td>")}
  ${SEC("CHECK")}${Q(1, `AQI 182: category? ${ANS(40)}`)}
  ${Q(2, "Write the JavaScript function that returns the category.")}${CODE(["function category(aqi) {", "  ?", "  ?", "  ?", "  ?", "}"], { file: "aqi.js" })}
  ${Q(3, `Why add a word, not only a colour? ${ANS(70)}`)}`,
  tip: "These are India’s CPCB bands (simplified).",
  ans: "1 Moderate. 2 if (aqi<=50) return 'Good'; if (aqi<=100) return 'Satisfactory'; if (aqi<=200) return 'Moderate'; if (aqi<=300) return 'Poor'; return 'Very poor'; 3 Colour-blind users and screen readers need text." });

page({ sub: "Festival Hack", title: "Hack-day plan",
  body: `${SEC("BUILD")}${Q(1, `Team name: ${ANS(50)}  Theme: ${ANS(50)}`)}
  ${Q(2, `API we will use: ${ANS(90)}`)}
  ${TABLE(["Time", "Goal", "Who"], 5, 13, ["0:00–0:30", "0:30–2:00", "2:00–3:30", "3:30–4:30", "4:30–5:00"])}
  ${Q(3, "Our smallest shippable version (MVP):")}${LINES(2)}`,
  tip: "Ship something small that works before adding anything fancy.", gear: "Gear 3 if the teacher allows",
  ans: "Open answers. Good plans ship an MVP by the halfway point." });

page({ sub: "Retro", title: "Sprint 6 retro",
  body: `${SEC("REFLECT")}${Q(1, `App URL: ${ANS(110)}`)}
  ${Q(2, "Which state (loading, success, error) was hardest to design, and why?")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Half the Creator year is done. Look at your Sprint 1 page and see how far you’ve come.",
  ans: "Open answers." });
