/* Class 9 workbook, Sprints 7–11 (November to March). */

Object.assign(LA, {
  persona: `<circle cx="50" cy="32" r="16"/><path d="M20 90 Q20 56 50 56 Q80 56 80 90"/><rect x="62" y="10" width="30" height="20" rx="3"/><path d="M68 18 H86 M68 24 H80"/>`,
  blocks: `<rect x="10" y="54" width="36" height="36" rx="3"/><rect x="54" y="54" width="36" height="36" rx="3"/><rect x="32" y="10" width="36" height="36" rx="3"/><path d="M20 72 H36 M64 72 H80 M42 28 H58"/>`,
  database: `<ellipse cx="50" cy="20" rx="34" ry="10"/><path d="M16 20 V80 Q16 90 50 90 Q84 90 84 80 V20 M16 50 Q16 60 50 60 Q84 60 84 50"/>`,
  lock: `<rect x="20" y="44" width="60" height="46" rx="6"/><path d="M32 44 V30 Q32 12 50 12 Q68 12 68 30 V44"/><circle cx="50" cy="64" r="6"/><path d="M50 70 V78"/>`,
  board: `<rect x="6" y="12" width="88" height="76" rx="3"/><path d="M36 12 V88 M66 12 V88"/><rect x="12" y="22" width="18" height="12"/><rect x="12" y="40" width="18" height="12"/><rect x="42" y="22" width="18" height="12"/><rect x="72" y="22" width="18" height="12"/>`,
  rocket: `<path d="M50 8 Q72 28 68 66 H32 Q28 28 50 8 Z"/><circle cx="50" cy="38" r="8"/><path d="M32 54 L18 72 L32 70 M68 54 L82 72 L68 70 M42 66 L50 90 L58 66"/>`,
  mic: `<rect x="38" y="8" width="24" height="46" rx="12"/><path d="M26 42 Q26 68 50 68 Q74 68 74 42 M50 68 V88 M36 90 H64"/>`,
  mirror: `<ellipse cx="50" cy="40" rx="28" ry="32"/><path d="M50 72 V92 M34 92 H66 M36 26 L48 18 M36 40 L60 22"/>`,
});

/* ======================= SPRINT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "User Whisperer", question: "How do I find out if my design actually works for people who aren’t me?",
  art: ["persona", "frame", "interview"], badge: "User-Tested",
  badgeHow: "A clickable Figma prototype tested with 5 real users, with a findings table and one redesign.",
  learn: ["build a persona from evidence", "map a user journey", "prototype in Figma", "run a think-aloud test", "rank findings by severity"] });

page({ sub: "Personas", title: "Persona from evidence",
  body: `${SEC("BRIEF")}${EX("A persona is a made-up person built from <b>real</b> research. Every line should point back to something a user said or did.")}
  ${SEC("BUILD")}<div style="display:grid;grid-template-columns:34mm 1fr;gap:5mm">${DRAW(40, "photo / sketch")}<div>${["Name, age", "Goal", "Frustration", "Tech they use", "A real quote"].map((t) => `<div class="row">${t}: <div class="line" style="flex:1"></div></div>`).join("")}</div></div>
  ${Q(1, `Which interview or survey answer is the frustration based on? ${ANS(80)}`)}`,
  tip: "‘Loves technology’ is not evidence. ‘Uses UPI for every purchase’ is.", time: 25,
  ans: "Open. Check each field ties back to research." });

page({ sub: "Journey", title: "Journey map",
  body: `${SEC("BUILD")}${Q(1, "Map your persona’s journey for the problem your app solves.")}
  ${TABLE(["Stage", "Doing", "Thinking", "Feeling (☺ ☹)", "Opportunity"], 5, 15, ["Notice", "Search", "Try", "Use", "Return"])}`,
  tip: "The lowest feeling on the map is where your design should help most.",
  ans: "Open answers." });

page({ sub: "Prototype", title: "Flows, not just screens",
  body: `${SEC("BRIEF")}${EX("In Figma <b>Prototype</b> mode, drag a link from a button to the next frame. Choose the trigger (on tap) and the animation (smart animate).")}
  ${SEC("BUILD")}${Q(1, "Sketch your 4-screen flow and draw the arrows.")}
  <div style="display:flex;gap:4mm;justify-content:space-between">${["1", "2", "3", "4"].map((s) => PHONE("", `Screen ${s}`)).join("")}</div>`,
  tip: "Test the flow yourself on your phone before testing with users.", time: 25,
  ans: "Any connected 4-screen flow." });

page({ sub: "Testing", title: "Think-aloud script",
  body: `${SEC("CHECK")}${Q(1, "Tick what a good tester says.")}
  ${ORDER([[null, "Please say what you’re thinking as you go."], [null, "No, tap the green button!"], [null, "We are testing the app, not you."], [null, "Did you like it? It’s good, right?"], [null, "What did you expect would happen?"], [null, "I made this all by myself."]], 1)}
  ${Q(2, "Write the task you will give users. Make it a goal, not instructions.")}${LINES(2)}`,
  tip: "Bad task: ‘Tap Menu, then Buy’. Good task: ‘Buy a samosa token for tomorrow’.",
  ans: "Good: 1, 3, 5. Q2 e.g. ‘You want a veg roll at break. Get a token for it.’" });

page({ sub: "Findings", title: "Five users",
  body: `${SEC("BUILD")}${TABLE(["User", "Finished task?", "Time", "Where stuck", "Quote"], 5, 14, ["1", "2", "3", "4", "5"])}
  ${Q(1, `Success rate: ___ / 5 = ${ANS(20)} %`)}`,
  tip: "Five users find about 85% of the big problems.", time: 25,
  ans: "Open answers." });

page({ sub: "Severity", title: "Rank the problems",
  body: `${SEC("BRIEF")}${EX("<b>3 Critical</b>: can’t finish the task. <b>2 Major</b>: finishes but struggles. <b>1 Minor</b>: annoying or cosmetic.")}
  ${SEC("CHECK")}${TABLE(["Finding", "Users", "Severity 1–3"], 4, 11, ["Nobody saw the ‘Pay’ button below the fold", "2 users found the font too small", "1 user disliked the green", "3 users tapped the logo expecting ‘home’"])}
  ${Q(1, `Which do you fix first, and why? ${ANS(90)}`)}`,
  tip: "Fix by severity × number of users.",
  ans: "1 Critical (3); 2 Major or Minor (2); 3 Minor (1); 4 Major (2). Fix the Pay button first: nobody could finish." });

page({ sub: "Redesign", title: "Before → after",
  body: `${SEC("BUILD")}<div style="display:flex;gap:8mm;justify-content:center">${PHONE("", "Before")}<span style="align-self:center;font-size:20pt">→</span>${PHONE("", "After")}</div>
  ${Q(1, "Which finding does this fix?")}${LINES(1)}${Q(2, "How will you check the fix worked?")}${LINES(2)}`,
  tip: "This pair of screens is the strongest slide in any case study.",
  ans: "Open answers." });

page({ sub: "Heuristics", title: "Ten-second audit",
  body: `${SEC("CHECK")}${Q(1, "Join each rule (Nielsen’s heuristics) to an example.")}
  ${MATCH(["Visibility of status", "Match the real world", "Undo and exit", "Consistency", "Error prevention"], ["Grey out ‘Pay’ until a token is chosen", "A spinner while the order sends", "Same blue for every link", "‘Cancel order’ for 2 minutes", "Using ‘₹’ and ‘samosa’, not ‘item_47’"])}`,
  tip: "Run these five checks before every user test.",
  ans: "Status → spinner; real world → ₹ and samosa; undo → cancel order; consistency → same blue; prevention → grey out Pay." });

page({ sub: "Retro", title: "Sprint 7 retro",
  body: `${SEC("REFLECT")}${Q(1, "What a user did that I never expected:")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Being surprised by users is a sign you tested properly.",
  ans: "Open answers." });

/* ======================= SPRINT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December", title: "Component Crafter", question: "How do professionals build big interfaces out of small reusable parts?",
  art: ["blocks", "layout", "web"], badge: "Component Crafter",
  badgeHow: "Rebuild one screen with at least 3 reusable components (Alpine or Svelte) and show it at the December showcase.",
  learn: ["break a UI into components", "pass data with props", "keep state in one place", "render lists and conditions", "present to an audience"] });

page({ sub: "Components", title: "Box the interface",
  body: `${SEC("BRIEF")}${BROWSER(`<div style="padding:3mm;font-size:8pt"><b>QuickBite</b> · Menu · Orders<hr>${["Samosa ₹15", "Veg roll ₹40", "Lassi ₹30"].map((t) => `<div style="border:1px solid #999;padding:1.5mm;margin:1.5mm 0">${t} <span style="float:right">[ + Add ]</span></div>`).join("")}<div style="text-align:right">Cart: 2 items · ₹55 [ Pay ]</div></div>`, "quickbite.app")}
  ${SEC("CHECK")}${Q(1, "Draw boxes around each component and name them.")}${Q(2, `Which component is used three times? ${ANS(50)}`)}${Q(3, "List the components you found:")}${LINES(2)}`,
  tip: "If you copy and paste HTML, it probably wants to be a component.",
  ans: "e.g. Navbar, MenuItem (×3), AddButton, CartBar. Q2 MenuItem." });

page({ sub: "Props", title: "Same shape, different data",
  body: `${SEC("BRIEF")}${CODE(["<!-- MenuItem.svelte -->", "<script>", "  export let name;", "  export let price;", "</script>", "<div class=\"item\">{name} ₹{price} <button>Add</button></div>", "", "<!-- App.svelte -->", '<MenuItem name="Samosa" price={15} />'], { file: "svelte" })}
  ${SEC("CHECK")}${Q(1, `What are the props? ${ANS(50)}`)}
  ${Q(2, "Write the line that shows a Lassi for ₹30.")}${CODE(["?"])}
  ${Q(3, `Why is ${T("price={15}")} in braces but ${T('name="Samosa"')} in quotes? ${ANS(80)}`)}`,
  tip: "Props flow down, from parent to child.",
  ans: "1 name and price. 2 <MenuItem name=\"Lassi\" price={30} /> 3 Braces pass a JavaScript value (a number); quotes pass a plain string." });

page({ sub: "Lists", title: "Loop over data",
  body: `${SEC("BRIEF")}${CODE(["<script>", "  let menu = [", '    { id: 1, name: "Samosa", price: 15 },', '    { id: 2, name: "Veg roll", price: 40 },', "  ];", "</script>", "{#each menu as item (item.id)}", "  <MenuItem name={item.name} price={item.price} />", "{/each}"], { file: "App.svelte" })}
  ${SEC("CHECK")}${Q(1, `How many MenuItems appear? ${ANS(20)}`)}
  ${Q(2, `Add a third item. Which line(s) change? ${ANS(70)}`)}
  ${Q(3, `What is ${T("(item.id)")} for? ${ANS(70)}`)}`,
  tip: "Same idea as your render() function in August, but the framework does it.",
  ans: "1 2. 2 Only the menu array: add { id: 3, … }. 3 A key so the framework tracks each item correctly when the list changes." });

page({ sub: "State", title: "One source of truth",
  body: `${SEC("BRIEF")}${CODE(['<div x-data="{ count: 0 }">', '  <button @click="count++">Add</button>', '  <span x-text="count"></span> in cart', '  <p x-show="count > 3">Free lassi unlocked!</p>', "</div>"], { file: "alpine" })}
  ${SEC("CHECK")}${TABLE(["Clicks", "Number shown", "Free lassi shown?"], 4, 11, ["0", "2", "4", "5"])}
  ${Q(1, `Where does the state live? ${ANS(60)}`)}`,
  tip: "When state changes, the framework updates every place that uses it.",
  ans: "0 → 0, no; 2 → 2, no; 4 → 4, yes; 5 → 5, yes. Q1 in x-data on the outer div (count)." });

page({ sub: "Compare", title: "Vanilla JS vs a framework",
  body: `${SEC("CHECK")}${Q(1, "Write V (vanilla JS), F (framework) or B (both).")}
  ${TABLE(["Statement", "V / F / B"], 6, 11, ["I call render() myself after every change.", "The screen updates when state changes.", "It runs in the browser.", "I can split the UI into reusable files.", "Needs a build step (Svelte).", "Uses the DOM underneath."])}
  ${Q(2, `When would vanilla JS be the better choice? ${ANS(90)}`)}`,
  tip: "Frameworks are tools, not magic. Underneath it is the same DOM.",
  ans: "1 V, 2 F, 3 B, 4 F (B with effort), 5 F, 6 B. Q2 small pages with little interaction; no build step needed." });

page({ sub: "Build", title: "My component plan",
  body: `${SEC("BUILD")}${TABLE(["Component", "Props", "Used where", "Times used"], 5, 13)}
  ${Q(1, "Draw the component tree (App at the top).")}${DRAW(48)}`,
  tip: "Aim for 3 to 6 components. More is not better.", time: 25,
  ans: "Open answers." });

page({ sub: "Showcase", title: "Two-minute demo script",
  body: `${SEC("BUILD")}${TABLE(["Time", "I say", "I show"], 5, 14, ["0:00 Hook", "0:20 Problem", "0:45 Demo", "1:30 What I learnt", "1:50 Thank you"])}
  ${Q(1, `One question the audience might ask, and my answer: ${ANS(40)}`)}${LINES(2)}`,
  tip: "Start with the user’s problem, not with ‘So, I used Svelte…’.",
  ans: "Open answers." });

page({ sub: "Feedback", title: "Showcase feedback",
  body: `${SEC("REFLECT")}${TABLE(["Visitor", "What they liked", "What confused them"], 5, 14)}
  ${Q(1, "One change I will make because of this feedback:")}${LINES(2)}`,
  tip: "Write feedback down immediately. You will forget it by lunch.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 8 retro",
  body: `${SEC("REFLECT")}${Q(1, `Components built: ${ANS(20)} Framework: ${ANS(40)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Next sprint your app gets a real database and real users.",
  ans: "Open answers." });

/* ======================= SPRINT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Full-Stack Builder", question: "How does an app remember data for many users, safely?",
  art: ["database", "lock", "board"], badge: "Full-Stack Builder",
  badgeHow: "A team app with Supabase sign-in and full CRUD, planned on GitHub Issues with at least two sprints.",
  learn: ["design a table", "do CRUD with Supabase", "add sign-in", "protect data with row rules", "work in Scrum-lite with Issues"] });

page({ sub: "Databases", title: "Design the table",
  body: `${SEC("BRIEF")}${EX("A table has <b>columns</b> (fields with a type) and <b>rows</b> (records). Every row needs a unique <b>id</b>.")}
  ${SEC("BUILD")}${Q(1, "Design a ‘tasks’ table for a team homework tracker.")}
  ${TABLE(["Column", "Type", "Example", "Why needed"], 6, 11, ["id", "", "", "", "", ""]).replace("<td>id</td><td></td><td></td><td></td>", "<td>id</td><td>int8</td><td>17</td><td>unique row</td>")}`,
  tip: "Types: int8, text, boolean, timestamp, uuid.",
  ans: "e.g. id int8; title text; subject text; due timestamp; done boolean; user_id uuid (owner)." });

page({ sub: "CRUD", title: "Create, Read, Update, Delete",
  body: `${SEC("BRIEF")}${CODE(['await supabase.from("tasks").insert({ title: "Essay" });', 'const { data } = await supabase.from("tasks").select("*");', 'await supabase.from("tasks").update({ done: true }).eq("id", 17);', 'await supabase.from("tasks").delete().eq("id", 17);'], { file: "db.js" })}
  ${SEC("CHECK")}${TABLE(["Line", "C, R, U or D", "In plain words"], 4, 12, ["1", "2", "3", "4"])}
  ${Q(1, `What happens if you forget ${T('.eq("id", 17)')} on the delete? ${ANS(70)}`)}`,
  tip: "Always filter updates and deletes. Always.",
  ans: "1 C add a task; 2 R get all tasks; 3 U mark task 17 done; 4 D delete task 17. Q1 It tries to delete every row (Supabase blocks unfiltered deletes, but never rely on it)." });

page({ sub: "Auth", title: "Who is signed in?",
  body: `${SEC("BRIEF")}${CODE(['await supabase.auth.signInWithOtp({ email: "rlx-asha@school.in" });', "const { data: { user } } = await supabase.auth.getUser();", "console.log(user.id);"], { file: "auth.js" })}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["A magic link means the user doesn’t need a password.", "user.id is the same every time Asha signs in.", "I should store passwords in my own tasks table.", "Authentication is ‘who are you?’, authorisation is ‘what may you do?’"])}
  ${Q(2, `Why save user.id on every task? ${ANS(80)}`)}`,
  tip: "Use school-given test accounts in class, never personal email.",
  ans: "True, True, False, True. Q2 So each task belongs to a user and you can show/protect only their tasks." });

page({ sub: "Security", title: "Row Level Security",
  body: `${SEC("BRIEF")}${CODE(["create policy \"own tasks\" on tasks", "  for select using ( auth.uid() = user_id );"], { file: "policy.sql" })}
  ${SEC("CHECK")}${Q(1, `In plain words, what does this policy allow? ${ANS(80)}`)}${LINES(1)}
  ${Q(2, `Asha (id A) asks for all tasks. Rows: A, B, A, C. How many does she get? ${ANS(20)}`)}
  ${Q(3, `Why isn’t hiding tasks in JavaScript enough? ${ANS(80)}`)}${LINES(1)}`,
  tip: "The browser is never trusted. Rules live in the database.",
  ans: "1 A user can only read rows where user_id is their own id. 2 Two. 3 Anyone can open DevTools and call the API directly; only the database rule stops them." });

page({ sub: "Scrum-lite", title: "Backlog to board",
  body: `${SEC("BRIEF")}${EX("Each feature becomes a GitHub <b>Issue</b>. The board has columns <b>To do · Doing · Done</b>. A sprint is one week.")}
  ${SEC("BUILD")}${Q(1, "Write 6 issues for your team app and estimate each (S, M, L).")}${TABLE(["#", "Issue title", "Size", "Owner"], 6, 11, ["1", "2", "3", "4", "5", "6"])}`,
  tip: "An issue title starts with a verb: ‘Add sign-in page’.", time: 25,
  ans: "Open answers." });

page({ sub: "Teamwork", title: "Branches and pull requests",
  body: `${SEC("CHECK")}${Q(1, "Put the team workflow in order (1–6).")}
  ${ORDER([[null, "Teammate reviews and approves"], [null, "Create a branch: feature/sign-in"], [null, "Merge into main"], [null, "Open a pull request"], [null, "Commit your changes"], [null, "Pick an issue from To do"]], 2)}
  ${Q(2, `Write a PR description that closes issue 4. ${ANS(30)}`)}${CODE(["?", "?"], { file: "pull request" })}`,
  tip: "Writing ‘Closes #4’ in a PR closes the issue automatically on merge.",
  ans: "Pick issue 1, branch 2, commit 3, PR 4, review 5, merge 6. Q2 e.g. ‘Adds magic-link sign-in page. Closes #4.’" });

page({ sub: "Stand-up", title: "Daily stand-up log",
  body: `${SEC("BUILD")}${TABLE(["Day", "Yesterday I…", "Today I will…", "Blocked by…"], 5, 13, ["Mon", "Tue", "Wed", "Thu", "Fri"])}`,
  tip: "Stand-up is 2 minutes per person. Problems get solved after, not during.",
  ans: "Open answers." });

page({ sub: "Debug", title: "Why is the list empty?",
  body: `${SEC("BRIEF")}${CODE(["async function load() {", '  const { data, error } = supabase.from("task").select("*");', "  render(data);", "}"], { file: "db.js" })}
  ${SEC("CHECK")}${Q(1, "Find three problems and fix them.")}${TABLE(["Problem", "Fix"], 3, 13)}`,
  tip: "Always check the error object Supabase returns.",
  ans: "Missing await; table name is ‘tasks’ not ‘task’; error is ignored (if (error) show a message). Also: RLS may hide rows if not signed in." });

page({ sub: "Retro", title: "Sprint 9 retro",
  body: `${SEC("REFLECT")}${Q(1, `Issues closed: ${ANS(20)} PRs merged: ${ANS(20)}`)}
  ${Q(2, "How did our team handle a disagreement?")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "A good team retro talks about the process, not about blaming people.",
  ans: "Open answers." });

/* ======================= SPRINT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February", title: "Ship It", question: "Is my product ready for real people, and can I prove it on Demo Day?",
  art: ["rocket", "mic", "web"], badge: "Capstone Complete",
  badgeHow: "Ship your capstone with a launch checklist, a README, and a 3-minute Demo Day pitch.",
  learn: ["run a launch checklist", "test on real devices", "write a README", "pitch a product", "answer questions calmly"] });

page({ sub: "Scope", title: "Must, should, could",
  body: `${SEC("BRIEF")}${EX("<b>MoSCoW</b>: <b>Must</b> have to launch, <b>Should</b> have soon, <b>Could</b> have if time, <b>Won’t</b> have this time.")}
  ${SEC("BUILD")}${TABLE(["Must", "Should", "Could", "Won’t"], 4, 14)}
  ${Q(1, `Days left until Demo Day: ${ANS(20)}  Do the Musts fit? ${OPTS(["Yes", "No, cut more"], 2)}`)}`,
  tip: "Shipping 3 features that work beats 8 that half-work.",
  ans: "Open answers." });

page({ sub: "Launch", title: "Launch checklist",
  body: `${SEC("CHECK")}${Q(1, "Tick each item for your capstone.")}
  ${ORDER([[null, "Works on a phone and a laptop"], [null, "Lighthouse accessibility 90+"], [null, "Loading and error states designed"], [null, "No API keys in the repo"], [null, "Sign-out works"], [null, "Page title and favicon set"], [null, "README with screenshots"], [null, "Tested by 3 people this week"], [null, "AI log complete"], [null, "Custom 404 page"]], 2)}
  ${Q(2, `Item I’m most worried about: ${ANS(70)}`)}`,
  tip: "Real teams use checklists because memory fails under pressure.",
  ans: "Open answers." });

page({ sub: "Devices", title: "Device test matrix",
  body: `${SEC("BUILD")}${TABLE(["Device / browser", "Sign in", "Add item", "Looks right", "Notes"], 5, 13, ["Android · Chrome", "iPhone · Safari", "Laptop · Chrome", "Laptop · Firefox", "Slow 3G (DevTools)"])}`,
  tip: "Use DevTools → Network → Slow 3G to feel what rural users feel.",
  ans: "Open answers." });

page({ sub: "README", title: "Write the README",
  body: `${SEC("BUILD")}${CODE(["# Project name", "?", "## The problem", "?", "## Live demo", "?", "## How it works (stack)", "?", "## What I’d do next", "?", "## AI use", "?"], { file: "README.md" })}`,
  tip: "A recruiter or teacher spends about 30 seconds on a README. Make the first line count.", time: 25,
  ans: "Open answers." });

page({ sub: "Pitch", title: "Three-minute pitch",
  body: `${SEC("BUILD")}${TABLE(["Part", "Time", "What I say"], 6, 14, ["Hook (a person or a number)", "Problem + evidence", "Live demo", "How it’s built", "What users said", "Ask / next step"]).replace(/<td>Hook \(a person or a number\)<\/td><td><\/td>/, "<td>Hook (a person or a number)</td><td>0:15</td>").replace(/<td>Problem \+ evidence<\/td><td><\/td>/, "<td>Problem + evidence</td><td>0:30</td>").replace(/<td>Live demo<\/td><td><\/td>/, "<td>Live demo</td><td>1:00</td>").replace(/<td>How it’s built<\/td><td><\/td>/, "<td>How it’s built</td><td>0:30</td>").replace(/<td>What users said<\/td><td><\/td>/, "<td>What users said</td><td>0:30</td>").replace(/<td>Ask \/ next step<\/td><td><\/td>/, "<td>Ask / next step</td><td>0:15</td>")}`,
  tip: "Record yourself once. You will cut half your filler words.",
  ans: "Open answers." });

page({ sub: "Q&A", title: "Hard questions",
  body: `${SEC("BUILD")}${Q(1, "Write your answer to each judge question.")}
  ${TABLE(["Question", "My answer"], 5, 15, ["How do you know people need this?", "What happens if 1,000 people use it?", "What part did AI help with?", "What was your biggest mistake?", "What would you build next?"])}`,
  tip: "‘I don’t know yet, but here’s how I’d find out’ is a great answer.",
  ans: "Open answers." });

page({ sub: "Demo backup", title: "When the Wi-Fi dies",
  body: `${SEC("CHECK")}${Q(1, "Tick your backup plan.")}
  ${ORDER([[null, "Screen recording of the demo saved offline"], [null, "Screenshots in the slides"], [null, "Phone hotspot ready"], [null, "Test account already signed in"], [null, "Demo data loaded (not empty)"], [null, "Browser tabs closed except the demo"]], 2)}
  ${Q(2, `Something breaks during your demo. What do you say? ${ANS(40)}`)}${LINES(2)}`,
  tip: "Every professional demo has a plan B.",
  ans: "Open. Q2 e.g. ‘Live demos! Let me show you the recording while it reloads.’" });

page({ sub: "Demo Day", title: "Demo Day notes",
  body: `${SEC("REFLECT")}${TABLE(["Judge / visitor", "What they asked", "What they suggested"], 5, 14)}
  ${Q(1, "The moment I felt proudest:")}${LINES(2)}`,
  tip: "Thank every visitor. Ask for one piece of advice.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 10 retro",
  body: `${SEC("REFLECT")}${Q(1, `Final live URL: ${ANS(110)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next year"], 3, 14)}`,
  tip: "You shipped a real product. Very few 14-year-olds can say that.",
  ans: "Open answers." });

/* ======================= SPRINT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Case Study", question: "How do I tell the story of my year so others understand what I can do?",
  art: ["mirror", "frame", "rocket"], badge: "Creator Year One",
  badgeHow: "A portfolio case study of your capstone and a reflection that sets your goals for Class 10.",
  learn: ["structure a case study", "show process, not just output", "reflect honestly", "set goals", "preview AI building in Class 10"] });

page({ sub: "Case study", title: "The story structure",
  body: `${SEC("CHECK")}${Q(1, "Put a case study in order (1–6).")}
  ${ORDER([[null, "Outcome and numbers"], [null, "The problem and the user"], [null, "Research: what I found"], [null, "What I’d do differently"], [null, "Design and build decisions"], [null, "Testing and changes"]], 2)}
  ${Q(2, `Why show failed versions too? ${ANS(80)}`)}`,
  tip: "People hire process, not just pretty screenshots.",
  ans: "Problem 1, research 2, design/build 3, testing 4, outcome 5, differently 6. Q2 It proves you test and improve; it shows your thinking." });

page({ sub: "Evidence", title: "Pick your best evidence",
  body: `${SEC("BUILD")}${TABLE(["Evidence", "From sprint", "What it proves"], 6, 13, ["A user quote", "A chart", "A before/after screen", "A commit or PR", "A Lighthouse score", "A demo-day photo"])}`,
  tip: "Every claim in a case study needs a piece of evidence beside it.",
  ans: "Open answers." });

page({ sub: "Writing", title: "Headline and summary",
  body: `${SEC("CHECK")}${Q(1, "Which headline is strongest? Circle one.")}
  ${OPTS(["My Capstone Project", "QuickBite: cut canteen queues from 12 to 4 minutes for 300 students", "An app I made using Svelte and Supabase"], 1)}
  ${Q(2, "Write your headline: who it helped, and what changed.")}${LINES(2)}
  ${Q(3, "Write a 3-sentence summary.")}${LINES(4)}`,
  tip: "Lead with the outcome for the user, not with the technology.",
  ans: "Q1 the second. Others open." });

page({ sub: "Skills", title: "My year in skills",
  body: `${SEC("REFLECT")}${Q(1, "Rate yourself now (1–5). Shade the boxes.")}
  ${TABLE(["Skill", "1", "2", "3", "4", "5"], 8, 9, ["User research", "Data and charts", "Figma prototyping", "HTML and CSS", "JavaScript", "APIs", "Databases", "Teamwork and Git"])}`,
  tip: "Compare with your teacher’s view in the final conference.",
  ans: "Open answers." });

page({ sub: "AI reflection", title: "How I used AI this year",
  body: `${SEC("REFLECT")}${Q(1, `Approximate AI log entries this year: ${ANS(20)}`)}
  ${Q(2, "A time AI really helped me learn:")}${LINES(2)}
  ${Q(3, "A time AI was wrong, and how I caught it:")}${LINES(2)}
  ${Q(4, "One rule I’ll keep for myself in Class 10:")}${LINES(1)}`,
  tip: "Class 10 is the AI Builder year. Your Gear 2 habits now make you safe then.",
  ans: "Open answers." });

page({ sub: "Class 10 preview", title: "Peek at AI building",
  body: `${SEC("BRIEF")}${EX("In Class 10 you will call an AI model from your own app, write prompts as code, and test AI output like any other feature.")}
  ${SEC("CHECK")}${Q(1, "Join each Class 10 idea to what you already know.")}
  ${MATCH(["Calling an AI API", "System prompt", "Checking AI output", "Rate limits and cost"], ["Error states and status 429", "fetch with async/await", "Unit tests and user testing", "A config the user doesn’t see"])}
  ${Q(2, `One AI feature I would add to my capstone: ${ANS(40)}`)}${LINES(1)}`,
  tip: "Everything you learnt this year is the foundation for AI products.",
  ans: "AI API → fetch; system prompt → hidden config; checking output → testing; limits → 429 and error states." });

page({ sub: "Goals", title: "Goals for Class 10",
  body: `${SEC("BUILD")}${TABLE(["Goal", "Why it matters to me", "First step", "By when"], 3, 16)}
  ${Q(1, "A person I want to build something for next year:")}${LINES(2)}`,
  tip: "Good goals are specific, and the first step is tiny.",
  ans: "Open answers." });

page({ sub: "Thanks", title: "Thank-you notes",
  body: `${SEC("REFLECT")}${Q(1, "Write short thank-you notes to people who helped you this year.")}
  ${TABLE(["To", "Thank you for…"], 4, 16, ["A teammate", "A user tester", "A teacher", "Family"])}`,
  tip: "Real studios end every big project with thanks.",
  ans: "Open answers." });

page({ sub: "Year retro", title: "Creator year one",
  body: `${SEC("REFLECT")}${Q(1, "Milestones earned (tick):")}
  ${ORDER([[null, "Day-One Deployer"], [null, "Evidence Collector"], [null, "Layout Architect"], [null, "DOM Tamer"], [null, "Code Detective"], [null, "API Alchemist"], [null, "User-Tested"], [null, "Component Crafter"], [null, "Full-Stack Builder"], [null, "Capstone Complete"]], 2)}
  ${Q(2, "In one sentence, who am I as a creator now?")}${LINES(2)}`,
  tip: "Keep this journal. You’ll want to read it when you graduate.",
  ans: "Open answers." });
