/* Class 8 workbook (Shipper, Builder level), Units 1–6 (April to October). Follows curriculum/class-08-shipper. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`;
const FIX = `<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`;

Object.assign(LA, {
  esp32: `<rect x="22" y="10" width="56" height="80" rx="3"/><rect x="32" y="18" width="36" height="26" rx="2"/><path d="M36 26 h8 v10 h8 v-10 h8"/>${Array.from({ length: 8 }, (_, k) => `<path d="M22 ${52 + k * 5} H14 M78 ${52 + k * 5} H86"/>`).join("")}<rect x="42" y="82" width="16" height="8"/>`,
  cloud: `<path d="M26 74 Q8 74 10 58 Q12 44 28 46 Q30 24 52 24 Q70 24 74 42 Q92 42 92 58 Q92 74 74 74 Z"/><path d="M40 60 L50 50 L60 60 M50 50 V70"/>`,
  branch: `<circle cx="28" cy="20" r="8"/><circle cx="28" cy="80" r="8"/><circle cx="72" cy="36" r="8"/><path d="M28 28 V72 M72 44 Q72 62 30 66"/>`,
  repo: `<path d="M24 10 H76 Q80 10 80 14 V80 H30 Q24 80 24 86 Q24 92 30 92 H80"/><path d="M24 10 V86"/><path d="M38 26 H64 M38 38 H58"/>`,
  dashboard: `<rect x="8" y="14" width="84" height="68" rx="4"/><path d="M8 28 H92"/><path d="M18 70 A16 16 0 0 1 50 70"/><path d="M34 70 L44 58"/><rect x="58" y="40" width="8" height="30"/><rect x="72" y="50" width="8" height="20"/>`,
  solder: `<path d="M14 86 L58 42"/><path d="M58 42 L74 26 L80 32 L64 48 Z"/><path d="M80 32 L92 20"/><path d="M20 62 Q30 52 40 62" stroke-dasharray="3 3"/>`,
});

/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "First Push", question: "How do real developers save every version of their code and put it live?",
  art: ["repo", "branch", "web"], badge: "First Push",
  badgeHow: "Publish a live GitHub Pages page with at least 5 meaningful commits, a README and a started AI log.",
  learn: ["explain version control", "use Git words correctly", "add, commit and push", "write good commit messages", "publish a page with GitHub Pages"] });

page({ sub: "Version control", title: "Why save versions?",
  body: `${SEC("BRIEF")}${EX("<b>Git</b> saves a snapshot of your project every time you <b>commit</b>. <b>GitHub</b> keeps those snapshots online.")}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["With Git you can go back to an older version of your code.", "Git only works for one person at a time.", "A commit is a saved snapshot with a message.", "If my laptop breaks, code pushed to GitHub is still safe.", "Git saves my code automatically every second."])}
  ${ROW(`${ic("repo", 24)}${ic("branch", 24)}${ic("cloud", 24)}`, "justify-content:center;gap:12mm")}`,
  tip: "Think of commits as save points in a game.",
  ans: "a True, b False, c True, d True, e False (you choose when to commit)." });

page({ sub: "Git words", title: "Speak Git",
  body: `${SEC("CHECK")}${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Repository (repo)", "Commit", "Push", "Clone", "README"], ["Send your commits up to GitHub", "A project folder that Git tracks", "Copy a repo from GitHub to your computer", "The front page that explains a repo", "Save a snapshot with a message"])}`,
  tip: "These words are used by programmers all over the world.",
  ans: "repo → tracked project folder; commit → snapshot with message; push → send to GitHub; clone → copy to your computer; README → explains the repo." });

page({ sub: "Workflow", title: "Add, commit, push",
  body: `${SEC("BRIEF")}${CODE(["git add index.html", 'git commit -m "Add About Me heading"', "git push"], { file: "terminal" })}
  ${SEC("CHECK")}${Q(1, "Number the steps from 1 to 4.")}
  ${ORDER([[null, T("git commit -m \"…\"")], [null, "Edit your file and save it"], [null, T("git push")], [null, T("git add")]], 2)}
  ${Q(2, `Which step puts the change online? ${ANS(30)}`)}${Q(3, `What does ${T("-m")} add to a commit? ${ANS(40)}`)}`,
  tip: "In class we may use GitHub’s web editor, which does these steps with buttons.",
  ans: "Edit and save (1), git add (2), git commit (3), git push (4). Q2 git push. Q3 the message." });

page({ sub: "Commits", title: "Good commit messages",
  body: `${SEC("BRIEF")}${EX("A good message says <b>what</b> changed, in a few clear words, starting with a verb: “Add…”, “Fix…”, “Update…”.")}
  ${SEC("CHECK")}${Q(1, "Tick the good messages. Cross the bad ones.")}
  ${ORDER([[null, "Add nav bar to all pages"], [null, "stuff"], [null, "Fix broken link to hobbies page"], [null, "asdfgh"], [null, "Update colours for better contrast"], [null, "changes"]], 2)}
  ${Q(2, "Write a good message for adding a photo gallery.")}${CODE(["?"])}`,
  tip: "Future you will thank present you for clear messages.",
  ans: "Good: 1, 3, 5. Bad: 2, 4, 6. Q2: e.g. Add photo gallery to hobbies page" });

page({ sub: "History", title: "Read the history",
  body: `${SEC("BRIEF")}${CODE(["a91f  Add contact link (no email shown)", "7c02  Fix spelling in About section", "5e3d  Add images folder and avatar", "2b77  Add style.css with colours", "1d40  Create index.html"], { file: "git log --oneline" })}
  ${SEC("CHECK")}${[["Which commit was made first?"], ["Which commit added the avatar?"], ["How many commits are there?"], ["Which commit would you go back to if the colours broke?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}`,
  tip: "The newest commit is at the top.",
  ans: "1 1d40 Create index.html. 2 5e3d. 3 5. 4 the commit before 2b77, i.e. 1d40 (or inspect 2b77)." });

page({ sub: "GitHub Pages", title: "Go live",
  body: `${SEC("BRIEF")}${EX(`A GitHub Pages address looks like: ${T("https://USERNAME.github.io/REPO/")}`)}
  ${SEC("CHECK")}${TABLE(["Username", "Repo", "Live address"], 3, 12, ["asha-rlx", "rlx-kabir", "rlx-meera07"]).replace("<td>asha-rlx</td><td></td>", "<td>asha-rlx</td><td>kites</td>").replace("<td>rlx-kabir</td><td></td>", "<td>rlx-kabir</td><td>portfolio</td>").replace("<td>rlx-meera07</td><td></td>", "<td>rlx-meera07</td><td>my-world</td>")}
  ${Q(1, `Which file does GitHub Pages show first? ${ANS(40)}`)}
  ${Q(2, `Should your username include your surname? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Usernames like rlx-meera07 keep children’s identities private.",
  ans: "https://asha-rlx.github.io/kites/ · https://rlx-kabir.github.io/portfolio/ · https://rlx-meera07.github.io/my-world/. Q1 index.html. Q2 No." });

page({ sub: "AI rules", title: "Supervised AI, Class 8 rules",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["In Class 8 I may use AI tools directly, with my parents’ consent and a teacher present.", "I still write it myself first, then ask.", "I mark every line of AI-assisted code with a comment.", "I can paste AI code into my repo without testing it.", "I log every AI use: prompt, answer, and how I checked it."])}
  ${Q(2, "Write the comment you would put above an AI-assisted line.")}${CODE(["?"])}`,
  tip: "Honest AI use is part of every Class 8 project mark.",
  ans: "a True, b True, c True, d False, e True. Q2: e.g. // AI-assisted: asked for help with the media query, tested on phone and laptop" });

page({ sub: "Project", title: "Plan my first live page",
  body: `${SEC("BUILD")}${Q(1, `Repo name: ${ANS(50)}`)}${Q(2, `Live address: ${ANS(100)}`)}
  ${Q(3, "Plan 5 meaningful commits.")}${CODE(["?", "?", "?", "?", "?"], { file: "my commit plan" })}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Review", title: "Git words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["commit", "push", "repository", "README", "GitHub Pages"], ["A project folder tracked by Git is a ___.", "A saved snapshot with a message is a ___.", "Sending commits to GitHub is a ___.", "The file that explains a repo is the ___.", "Putting a site live from a repo uses ___."])}
  ${Q(2, "Draw your commit history as a timeline.")}${DRAW(44)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a repository, b commit, c push, d README, e GitHub Pages." });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "Git & Design Basics", question: "How do teams write clear docs, work on branches and plan designs?",
  art: ["branch", "book", "palette"], badge: "Branch Boss",
  badgeHow: "Write a 4-section README with screenshots and alt text, and merge 2 branches through pull requests.",
  learn: ["write Markdown", "write a useful README", "work on branches", "use pull requests and handle conflicts", "wireframe in Figma"] });

page({ sub: "Markdown", title: "Markdown symbols",
  body: `${SEC("CHECK")}${Q(1, "Join each Markdown to what it makes.")}
  ${MATCH([T("# My Project"), T("**important**"), T("- item"), T("[Scratch](https://scratch.mit.edu)"), T("![A kite](kite.png)")], ["A bullet point", "An image with alt text", "A big heading", "A link", "Bold text"])}`,
  tip: "Markdown is a quick way to format text that GitHub understands.",
  ans: "# → heading; ** → bold; - → bullet; [ ]( ) → link; ![ ]( ) → image." });

page({ sub: "Markdown", title: "Predict the README",
  body: `${CODE(["# Kite Tracker", "Counts kites at the **Uttarayan** festival.", "## How to use", "- Click *Add kite*", "- Read the total"], { file: "README.md" })}
  ${SEC("CHECK")}${Q(1, "Draw how GitHub will show it.")}${BROWSER("", "github.com/rlx-asha/kite-tracker", 66)}`,
  tip: "# is the biggest heading, ## a little smaller.",
  ans: "Big heading “Kite Tracker”; a sentence with Uttarayan in bold; smaller heading “How to use”; two bullet points (Add kite in italics)." });

page({ sub: "README", title: "Write my README",
  body: `${SEC("BUILD")}${EX("A good README has 4 sections: <b>what it is</b>, <b>how to use it</b>, <b>how it was built</b>, and <b>credits</b>.")}
  ${CODE(["# ___", "", "## What it is", "?", "## How to use it", "?", "## How I built it", "?", "## Credits", "?"], { file: "README.md" })}`,
  tip: "First names only in the credits.",
  ans: "Any README with all four sections." });

page({ sub: "Branches", title: "Work on a branch",
  body: `${SEC("BRIEF")}${EX("A <b>branch</b> is a separate line of work. You try a new feature on a branch, then <b>merge</b> it into <b>main</b> when it works.")}
  ${ROW(ic("branch", 40), "justify-content:center")}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Branches let me try ideas without breaking the main site.", "Two people can work on different branches at the same time.", "Merging deletes all the work on main.", "The live site usually comes from the main branch."])}`,
  tip: "A branch is like a draft copy of an essay.",
  ans: "a True, b True, c False, d True." });

page({ sub: "Pull requests", title: "Pull request steps",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "Open a pull request (PR) to main"], [null, "Make a branch called add-gallery"], [null, "A teammate reviews and approves"], [null, "Commit your changes on the branch"], [null, "Merge the PR into main"]], 1)}
  ${Q(2, `Why ask a teammate to review? ${ANS(90)}`)}`,
  tip: "Real companies never merge without a review.",
  ans: "Make a branch (1), commit on it (2), open a PR (3), teammate reviews (4), merge (5). Q2: a second pair of eyes catches bugs." });

page({ sub: "Conflicts", title: "Merge conflicts",
  body: `${SEC("BRIEF")}${EX("A <b>merge conflict</b> happens when two branches change the <b>same line</b> in different ways. Git asks a human to choose.")}
  ${SEC("CHECK")}${Q(1, "Will there be a conflict? Write Yes or No.")}
  ${TABLE(["Branch A changes…", "Branch B changes…", "Conflict?"], 4, 13, ["line 3 of index.html", "line 8 of index.html", "the h1 text on line 2", "style.css"]).replace("<td>line 3 of index.html</td><td></td>", "<td>line 3 of index.html</td><td>line 3 of index.html, differently</td>").replace("<td>line 8 of index.html</td><td></td>", "<td>line 8 of index.html</td><td>line 20 of index.html</td>").replace("<td>the h1 text on line 2</td><td></td>", "<td>the h1 text on line 2</td><td>the h1 text on line 2</td>").replace("<td>style.css</td><td></td>", "<td>style.css</td><td>README.md</td>")}`,
  tip: "Conflicts are normal. Talk to your teammate and choose together.",
  ans: "Yes, No, Yes, No." });

page({ sub: "Wireframes", title: "Wireframe the portfolio",
  body: `${SEC("BUILD")}${EX("A <b>wireframe</b> uses boxes and labels to plan a layout before any colour or code.")}
  ${ROW(`<div class="lbl">${PHONE("", "phone 360px")}</div><div class="lbl" style="flex:1">${BROWSER("", "laptop 1280px", 70)}</div>`, "gap:6mm;align-items:flex-start;flex-wrap:nowrap")}
  ${Q(1, "Label: header, nav, about, projects, contact (no email or phone!).")}`,
  tip: "Phone first: if it works small, it is easier to make it work big.",
  ans: "Any wireframes for both sizes." });

page({ sub: "Figma", title: "Figma words",
  body: `${SEC("CHECK")}${Q(1, "Join each Figma word to its meaning.")}
  ${MATCH(["Frame", "Component", "Prototype link", "Comment"], ["A reusable piece, like a button used many times", "A note a teammate leaves on the design", "Makes a button take you to another frame when clicked", "A screen or artboard, like a phone screen"])}
  ${Q(2, `Why make a clickable prototype before coding? ${ANS(90)}`)}`,
  tip: "In class we use the school’s education account or Penpot.",
  ans: "frame → screen; component → reusable piece; prototype link → click to go to another frame; comment → teammate note. Q2: test the design with users cheaply before spending time coding." });

page({ sub: "Review", title: "Docs and design words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["Markdown", "branch", "pull request", "conflict", "wireframe"], ["Simple text formatting with # and ** is ___.", "A separate line of work is a ___.", "Asking to merge your branch is a ___.", "When two branches change the same line, it is a ___.", "A box-and-label layout plan is a ___."])}
  ${Q(2, "Write one line of Markdown that makes a link to your live site.")}${CODE(["?"])}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a Markdown, b branch, c pull request, d conflict, e wireframe. Q2: [My site](https://username.github.io/repo/)" });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Responsive Portfolio", question: "How do I make one site that looks great on a phone and a laptop, for everyone?",
  art: ["phone", "laptop", "shield"], badge: "Responsive Ranger",
  badgeHow: "Put portfolio v1 live, working at 360 px and 1280 px, with Lighthouse Accessibility 90 or more and one annotated JS feature.",
  learn: ["design for phones and laptops", "lay out with flexbox", "lay out with grid", "use media queries", "make sites accessible"] });

page({ sub: "Responsive", title: "One site, every screen",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Most people in India browse on phones.", "A responsive site changes its layout to fit the screen.", "Text should be tiny on phones to fit more in.", "A site can have 3 columns on a laptop and 1 on a phone.", "We should test at both 360 px and 1280 px wide."])}
  ${ROW(`${ic("phone", 24)}${ic("laptop", 30)}`, "justify-content:center;gap:14mm")}`,
  tip: "Open a news site on a phone and a laptop and compare.",
  ans: "a True, b True, c False, d True, e True." });

page({ sub: "Flexbox", title: "Line things up with flex",
  body: `${SEC("BRIEF")}${CODE([".nav {", "  display: flex;", "  justify-content: space-between;", "  gap: 16px;", "}"])}
  ${SEC("CHECK")}${Q(1, "Join each value to what it does to the items in a row.")}
  ${MATCH([T("flex-start"), T("center"), T("space-between"), T("flex-end")], ["All pushed to the right", "Bunched in the middle", "All pushed to the left", "First at the left, last at the right, equal gaps between"])}
  ${Q(2, `What does ${T("gap: 16px")} do? ${ANS(70)}`)}`,
  tip: "Flexbox lines items up in one direction: a row or a column.",
  ans: "flex-start → left; center → middle; space-between → spread to the edges; flex-end → right. Q2 puts 16px of space between items." });

page({ sub: "Grid", title: "Cards in a grid",
  body: `${SEC("BRIEF")}${EX(`${T("fr")} means one fraction of the free space.`)}
  ${SEC("CHECK")}${TABLE(["grid-template-columns", "How many columns?", "Are they equal?"], 4, 12, [T("1fr 1fr 1fr"), T("repeat(4, 1fr)"), T("2fr 1fr"), T("1fr")])}
  ${Q(1, `In ${T("2fr 1fr")}, how much wider is the first column? ${ANS(40)}`)}`,
  tip: "Grid is great for photo galleries and project cards.",
  ans: "3 equal; 4 equal; 2 not equal; 1 (only one). Q1: twice as wide." });

page({ sub: "Media queries", title: "Change at small sizes",
  body: `${SEC("BRIEF")}${CODE([".projects {", "  display: grid;", "  grid-template-columns: repeat(3, 1fr);", "}", "@media (max-width: 600px) {", "  .projects { grid-template-columns: 1fr; }", "}"])}
  ${SEC("CHECK")}${TABLE(["Screen width", "Columns of project cards"], 4, 10, ["1280 px (laptop)", "800 px (tablet)", "600 px", "360 px (phone)"])}
  ${Q(1, `What does ${T("max-width: 600px")} mean? ${ANS(80)}`)}`,
  tip: "Drag the browser window narrower to watch a media query switch.",
  ans: "1280: 3; 800: 3; 600: 1; 360: 1. Q1: apply these rules only when the screen is 600px wide or less." });

page({ sub: "Accessibility", title: "A site for everyone",
  body: `${SEC("CHECK")}${Q(1, "Tick the things that make a site accessible.")}
  ${ORDER([[null, "Every image has helpful alt text"], [null, "Light grey text on a white background"], [null, "Headings go in order: h1, then h2, then h3"], [null, "Buttons that only say “Click here”"], [null, "Form inputs have labels"], [null, "Everything works with the keyboard alone"]], 2)}
  ${Q(2, `Who is helped by an accessible site? ${ANS(100)}`)}`,
  tip: "Accessibility helps people who use screen readers, keyboards, or have low vision, and everyone else too.",
  ans: "Accessible: 1, 3, 5, 6. Not: 2, 4. Q2: everyone, especially people with disabilities, older people and people on slow phones." });

page({ sub: "Contrast", title: "Can you read it?",
  body: `${SEC("BRIEF")}${EX("Text needs strong <b>contrast</b> with its background to be easy to read.")}
  ${ROW([["#111", "#fff", "Black on white"], ["#bbb", "#fff", "Light grey on white"], ["#fff", "#1b5e20", "White on dark green"], ["#ffeb3b", "#fff", "Yellow on white"], ["#fff", "#111", "White on black"], ["#2e7d32", "#43a047", "Green on green"]].map(([c, b, t]) => `<div style="width:26mm;height:18mm;border:1.5px solid #111;border-radius:1.5mm;background:${b};color:${c};display:grid;place-items:center;font-weight:800;font-size:9pt;text-align:center">${t}</div>`).join(""), "gap:2mm;justify-content:center")}
  ${SEC("CHECK")}${Q(1, `Which three are easy to read? ${ANS(100)}`)}
  ${Q(2, `Which tool scores accessibility in Chrome? ${OPTS(["Lighthouse", "Markdown", "Git"], 3)}`)}`,
  tip: "Squint at each box: can you still read it?",
  ans: "1: black on white, white on dark green, white on black. 2: Lighthouse." });

page({ sub: "JavaScript", title: "Dark mode button",
  body: `${SEC("BRIEF")}${CODE(['const btn = document.getElementById("theme");', 'btn.addEventListener("click", function () {', '  document.body.classList.toggle("dark");', "});"], { file: "theme.js" })}${CODE(["body.dark { background: #111; color: #fff; }"], { file: "style.css" })}
  ${SEC("CHECK")}${[["Click once. The page becomes"], ["Click again. The page becomes"], ["What does toggle do?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(60)}`)).join("")}
  ${Q(4, "Write a comment explaining line 3 (your annotation).")}${CODE(["?"])}`,
  tip: "toggle switches a class on if it is off, and off if it is on.",
  ans: "1 dark (black background, white text). 2 light again. 3 adds the class if missing, removes it if present. 4 e.g. // switch the dark class on and off each click" });

page({ sub: "Lighthouse", title: "Fix the score",
  body: `${SEC("BRIEF")}${EX("Lighthouse gave Asha’s site <b>Accessibility: 72</b>. It listed these problems.")}
  ${TABLE(["Problem", "How to fix it"], 4, 16, ["Image elements do not have alt attributes", "Background and text colours do not have enough contrast", "Heading elements are not in order (h1 → h4)", "Form input has no label"])}`,
  tip: "Each fix usually takes only one line of code.",
  ans: "Add alt text; darken the text or lighten the background; use h2 after h1; add a <label for=…>." });

page({ sub: "Project", title: "Plan portfolio v1",
  body: `${SEC("BUILD")}${ROW(`<div class="lbl">${PHONE("", "360 px")}</div><div class="lbl" style="flex:1">${BROWSER("", "1280 px", 64)}</div>`, "gap:6mm;align-items:flex-start;flex-wrap:nowrap")}
  ${Q(1, `My JS feature: ${ANS(80)}`)}${Q(2, `Target Lighthouse Accessibility score: ${ANS(16)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Cloud Apps", question: "How can many phones share the same data, and how do we test with real users?",
  art: ["cloud", "phone", "team"], badge: "Cloud Connector",
  badgeHow: "Build a community app that shares data through CloudDB, test it with 5 users, and make one change from what you found.",
  learn: ["compare local and cloud data", "use CloudDB blocks", "design a community app", "keep shared data safe", "test with 5 real users"] });

page({ sub: "Cloud", title: "Phone or cloud?",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["TinyDB saves data only on one phone.", "CloudDB lets many phones see the same data.", "Cloud data needs an internet connection.", "Anything in a shared cloud database is private.", "A lost-and-found app needs shared data."])}
  ${ROW(`${ic("phone", 22)}<b class="big">↔</b>${ic("cloud", 30)}<b class="big">↔</b>${ic("phone", 22)}`, "justify-content:center;gap:6mm")}`,
  tip: "The cloud is just computers somewhere else that store data.",
  ans: "a True, b True, c True, d False, e True." });

page({ sub: "Shared data", title: "Who sees what?",
  body: `${SEC("BRIEF")}${EX("Asha and Ravi use the same lost-and-found app.")}
  ${SEC("CHECK")}${[["Asha adds “Blue water bottle, Room 8B” using TinyDB. Can Ravi see it on his phone?"], ["Asha adds it using CloudDB. Can Ravi see it?"], ["Ravi’s phone has no internet. Can he see new CloudDB items?"]].map(([q], k) => `${Q(k + 1, q)}${OPTS(["Yes", "No"], 2)}`).join("")}
  ${Q(4, `What event tells Ravi’s app that new data arrived? ${OPTS([B("CloudDB1.DataChanged"), B("Button1.Click"), B("Screen1.Initialize")], 1)}`)}`,
  tip: "Shared data is what makes community apps useful.",
  ans: "1 No. 2 Yes. 3 No. 4 CloudDB1.DataChanged." });

page({ sub: "CloudDB", title: "Append, don’t overwrite",
  body: `${SEC("BRIEF")}${EX("CloudDB has a list stored under the tag <b>items</b>: [“bottle”, “pencil box”].")}
  ${STACK(["h:when AddButton.Click do", "call CloudDB1.AppendValueToList tag “items” itemToAdd NewItem.Text"])}${STACK(["h:when SaveButton.Click do", "call CloudDB1.StoreValue tag “items” valueToStore NewItem.Text"])}
  ${SEC("CHECK")}${Q(1, `Typing “cap” and pressing <b>Add</b> gives ${ANS(80)}`)}
  ${Q(2, `Typing “cap” and pressing <b>Save</b> gives ${ANS(80)}`)}
  ${Q(3, `Which button should the app use? ${ANS(30)}`)}`,
  tip: "Overwriting by mistake is a common cloud bug.",
  ans: "1 [bottle, pencil box, cap]. 2 just “cap” (the list is replaced). 3 Add." });

page({ sub: "Design", title: "My community app",
  body: `${SEC("BUILD")}${Q(1, `My app: ${OPTS(["lost and found", "tiffin swap", "my own idea"], 3)}`)}
  ${ROW(`${PHONE("", "Screen1")}<div style="flex:1">${TABLE(["Feature", "Shared in the cloud?"], 4, 13)}</div>`, "gap:6mm;align-items:flex-start;flex-wrap:nowrap")}`,
  tip: "Any design is fine. Bring this page to the lab.",
  ans: "Any design." });

page({ sub: "Safety", title: "Safe shared data",
  body: `${SEC("CHECK")}${Q(1, "Tick what is OK to put in a school-wide shared app. Cross what is not.")}
  ${ORDER([[null, "“Blue bottle found in Room 8B”"], [null, "My phone number"], [null, "“Collect it from the office”"], [null, "A photo of my friend’s face"], [null, "My home address"], [null, "First name of the finder"]], 2)}
  ${Q(2, `Who should be able to delete posts? ${ANS(90)}`)}`,
  tip: "Shared apps need rules, like a notice board.",
  ans: "OK: found item text, collect from the office, finder’s first name. Not: phone number, friend’s photo, address. Q2: the person who posted and a teacher/moderator." });

page({ sub: "User testing", title: "Plan the user test",
  body: `${SEC("BUILD")}${EX("Watch 5 real users try your app. Give them tasks. <b>Do not help.</b> Write what happens.")}
  ${TABLE(["Task for the user", "What success looks like"], 4, 16, ["Post a found item", "Find an item someone posted", "", ""])}
  ${Q(1, `What will you NOT do while they test? ${ANS(80)}`)}`,
  tip: "Staying quiet while someone struggles is hard, but it is how you learn.",
  ans: "Any tasks. Q1: help, explain, or tell them what to tap." });

page({ sub: "Findings", title: "What did testing show?",
  body: `${SEC("BRIEF")}${TABLE(["Task", "Users who succeeded (out of 5)", "Success %"], 3, 12, ["Post a found item", "Find an item", "Delete my own post"]).replace("<td>Post a found item</td><td></td>", "<td>Post a found item</td><td>5</td>").replace("<td>Find an item</td><td></td>", "<td>Find an item</td><td>4</td>").replace("<td>Delete my own post</td><td></td>", "<td>Delete my own post</td><td>1</td>")}
  ${SEC("CHECK")}${Q(1, `Which task needs fixing most? ${ANS(50)}`)}
  ${Q(2, `One change that might help: ${ANS(100)}`)}`,
  tip: "Success % = successes ÷ 5 × 100.",
  ans: "100%, 80%, 20%. Q1: delete my own post. Q2: e.g. a clear Delete button next to each of my posts." });

page({ sub: "Debugging", title: "Cloud bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "New items never show on other phones. One block uses tag “Items”, the other “items”.")}${FIX}
  ${Q(2, "Every new post wipes out all the old ones.")}${FIX}
  ${Q(3, "The list only updates when the app is restarted.")}${FIX}`,
  tip: "Most cloud bugs are tags, overwriting, or missing events.",
  ans: "1: use exactly the same tag. 2: use AppendValueToList, not StoreValue. 3: refresh the list in the CloudDB1.DataChanged event." });

page({ sub: "Review", title: "Cloud words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["CloudDB", "append", "user test", "DataChanged", "moderator"], ["A database many phones share is ___.", "To add to the end of a list is to ___.", "Watching real people try your app is a ___.", "The event that fires when cloud data changes is ___.", "A person who can remove bad posts is a ___."])}
  ${Q(2, "Draw your app’s main screen after your user-test change.")}${ROW(PHONE("", "v2"), "justify-content:center")}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a CloudDB, b append, c user test, d DataChanged, e moderator." });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Truth, Prompts & Code Review", question: "How do I get good answers from AI, spot fakes, and review code kindly?",
  art: ["chatbot", "question", "repo"], badge: "Code Critic",
  badgeHow: "Give 3 useful code reviews as GitHub Issues and close 2 Issues on your own repo with linked commits.",
  learn: ["write better prompts", "compare AI answers and spot hallucinations", "check images and news for fakes", "write helpful code reviews", "use GitHub Issues"] });

page({ sub: "Prompts", title: "Make the prompt better",
  body: `${SEC("BRIEF")}${EX("Weak prompt: <b>“make website”</b>")}
  ${SEC("CHECK")}${Q(1, "Rewrite it with a role, a task, constraints and an example.")}${LINES(4)}
  ${Q(2, "Which prompt will get the most useful answer?")}${OPTS(["“css help”", "“You are a web teacher. Explain why my media query at 600px does not change the grid. Here is my CSS: … Keep it under 80 words.”", "“do my homework”"], 1)}`,
  tip: "Specific prompts get specific answers.",
  ans: "Q1: any prompt with role, task, constraints and example. Q2: the second." });

page({ sub: "Compare", title: "Two AI answers",
  body: `${SEC("BRIEF")}${EX(`Question: “What does ${T("justify-content: center")} do?”<br><b>Answer A:</b> “It centres flex items along the main axis (left–right in a row).”<br><b>Answer B:</b> “It makes all text on the page bold and centred, and works without display: flex.”`)}
  ${SEC("CHECK")}${Q(1, `Which answer is correct? ${OPTS(["A", "B"], 2)}`)}
  ${Q(2, `How could you check, without asking another AI? ${ANS(100)}`)}`,
  tip: "Test it yourself: that is the best check.",
  ans: "1 A. 2 try it in a small test page, or read the MDN documentation." });

page({ sub: "Hallucinations", title: "When AI makes things up",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["AI can invent facts, links or code functions that do not exist.", "If AI gives a link, it always works.", "A confident tone means the answer is correct.", "Testing code and checking sources catches many AI mistakes.", "I should log AI mistakes I find."])}`,
  tip: "A made-up AI answer is called a hallucination.",
  ans: "a True, b False, c False, d True, e True." });

page({ sub: "Fakes", title: "Check before you share",
  body: `${SEC("BRIEF")}${EX("A video says a famous cricketer is giving away free phones. It looks real.")}
  ${SEC("CHECK")}${Q(1, "Number the checking steps from 1 to 4.")}
  ${ORDER([[null, "Look for the same story on trusted news sites"], [null, "Stop. Don’t share yet."], [null, "Trace the claim back to where it first came from"], [null, "Check who posted it and whether they are trustworthy"]], 1)}
  ${Q(2, `Two signs a video might be a deepfake: ${ANS(100)}`)}`,
  tip: "Never make deepfakes of real people.",
  ans: "Stop (1), check who posted (2), look for trusted coverage (3), trace the claim (4). Q2: odd lip-sync, strange hands or eyes, unnatural voice, too-good-to-be-true offer." });

page({ sub: "Code review", title: "Helpful reviews",
  body: `${SEC("CHECK")}${Q(1, "Tick the helpful review comments. Cross the unhelpful ones.")}
  ${ORDER([[null, "“Line 12: the alt text is empty. Maybe describe the kite?”"], [null, "“This is bad.”"], [null, "“Nice use of grid! On 360px the cards overflow, can you add a media query?”"], [null, "“I would never write it like this.”"], [null, "“The link on line 30 goes to hobbies.htm, should it be .html?”"], [null, "“Fix everything.”"]], 1)}`,
  tip: "Good reviews are kind, specific and suggest a fix.",
  ans: "Helpful: 1, 3, 5. Unhelpful: 2, 4, 6." });

page({ sub: "Issues", title: "Write a GitHub Issue",
  body: `${SEC("BUILD")}${EX("An Issue reports one bug or idea. Good Issues have a title, steps to reproduce, what you expected, and what happened.")}
  ${CODE(["Title: ___", "", "Steps to reproduce:", "1. ?", "2. ?", "Expected:", "?", "What happened:", "?"], { file: "New issue" })}`,
  tip: "Write the Issue so that a stranger could find the bug.",
  ans: "Any complete Issue." });

page({ sub: "Linked commits", title: "Close it with a commit",
  body: `${SEC("BRIEF")}${CODE(['git commit -m "Fix broken hobbies link. Fixes #3"'])}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["“Fixes #3” links the commit to Issue number 3.", "When this commit reaches main, Issue #3 closes automatically.", "Issue numbers start at #100.", "Linking commits shows exactly how a bug was fixed."])}`,
  tip: "This is how teams keep track of hundreds of bugs.",
  ans: "a True, b True, c False, d True." });

page({ sub: "Review", title: "Review quiz",
  body: `${[["A saved snapshot in Git is a…", ["commit", "branch", "clone"]], [`${T("repeat(3, 1fr)")} makes…`, ["3 equal columns", "3 rows", "1 column"]], ["Shared phone data uses…", ["CloudDB", "TinyDB"]], ["An AI making up facts is a…", ["hallucination", "commit"]], ["A good review is…", ["kind and specific", "short and rude"]], ["“Fixes #3” in a commit…", ["closes Issue 3", "deletes the repo"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 commit. 2 3 equal columns. 3 CloudDB. 4 hallucination. 5 kind and specific. 6 closes Issue 3." });

page({ sub: "Review", title: "Critic words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["prompt", "hallucination", "deepfake", "code review", "Issue"], ["What we type to an AI is a ___.", "A made-up AI answer is a ___.", "A fake video made by AI is a ___.", "Kind, specific feedback on code is a ___.", "A bug report on GitHub is an ___."])}
  ${Q(2, "Write one helpful review comment on a friend’s code.")}${LINES(2)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a prompt, b hallucination, c deepfake, d code review, e Issue." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "IoT with ESP32", question: "How can my gadget join Wi-Fi and show its readings on any phone?",
  art: ["esp32", "dashboard", "cloud"], badge: "IoT Igniter",
  badgeHow: "Build an ESP32 gadget that reads a sensor and serves a working web dashboard or control page.",
  learn: ["compare ESP32 and Arduino Uno", "connect an ESP32 to Wi-Fi", "serve a web dashboard", "control outputs from a web page", "keep IoT gadgets safe"] });

page({ sub: "ESP32", title: "Meet the ESP32",
  body: `${SEC("BRIEF")}${ROW(`${ic("esp32", 40)}${ic("arduino", 50)}`, "justify-content:center;gap:16mm")}
  ${SEC("CHECK")}${Q(1, "Write U for Arduino Uno, E for ESP32, or B for both.")}
  ${TABLE(["Feature", "U, E or B?"], 5, 10.5, ["Has built-in Wi-Fi", "Can be programmed in C++", "Reads sensors", "Can host a small web page", "Uses setup() and loop()"])}`,
  tip: "In class we simulate the ESP32 in Wokwi first.",
  ans: "E, B, B, E, B." });

page({ sub: "Dashboard", title: "How the dashboard works",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "The phone opens the ESP32’s address in a browser"], [null, "The ESP32 joins the Wi-Fi network"], [null, "The page shows the latest sensor reading"], [null, "The ESP32 starts a small web server"], [null, "The ESP32 prints its IP address in the Serial Monitor"]], 1)}
  ${ROW(`${ic("esp32", 24)}<b class="big">→</b>${ic("dashboard", 30)}<b class="big">→</b>${ic("phone", 22)}`, "justify-content:center;gap:6mm")}`,
  tip: "The IP address is like a house number on the Wi-Fi network.",
  ans: "Joins Wi-Fi (1), prints IP (2), starts web server (3), phone opens the address (4), page shows the reading (5)." });

page({ sub: "Wi-Fi", title: "Connect to Wi-Fi",
  body: `${SEC("BRIEF")}${CODE(['#include "secrets.h"     // WIFI_NAME and WIFI_PASS live here', "void setup() {", "  Serial.begin(115200);", "  WiFi.begin(WIFI_NAME, WIFI_PASS);", "  while (WiFi.status() != WL_CONNECTED) {", "    delay(500);", '    Serial.print(".");', "  }", "  Serial.println(WiFi.localIP());", "}"], { file: "dashboard.ino" })}
  ${SEC("CHECK")}${[["What does the while loop wait for?"], ["What is printed while it waits?"], ["What is printed when it connects?"], ["Why keep the Wi-Fi password in secrets.h?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(80)}`)).join("")}`,
  tip: "secrets.h is never pushed to GitHub.",
  ans: "1 until the ESP32 is connected to Wi-Fi. 2 dots. 3 its IP address. 4 so the password is not shared when the code is pushed to GitHub." });

page({ sub: "Sensors", title: "Air quality dashboard",
  body: `${SEC("BRIEF")}${CODE(["if (aqi <= 50) status = \"Good\";", "else if (aqi <= 100) status = \"Moderate\";", "else status = \"Poor - wear a mask\";"])}
  ${SEC("CHECK")}${TABLE(["AQI reading", "Dashboard shows"], 5, 10, ["35", "50", "51", "100", "180"])}
  ${Q(1, `How often should the page refresh to stay up to date? ${ANS(60)}`)}`,
  tip: "Check your city’s real AQI online and compare.",
  ans: "35 Good; 50 Good; 51 Moderate; 100 Moderate; 180 Poor - wear a mask. Q1: e.g. every 5 to 10 seconds." });

page({ sub: "Control", title: "Lights from your phone",
  body: `${SEC("BRIEF")}${CODE(['server.on("/on", []() {', "  digitalWrite(LIGHTS, HIGH);", '  server.send(200, "text/plain", "Lights ON");', "});", 'server.on("/off", []() {', "  digitalWrite(LIGHTS, LOW);", '  server.send(200, "text/plain", "Lights OFF");', "});"])}
  ${SEC("CHECK")}${Q(1, `The ESP32’s address is 192.168.1.42. Which address turns the lights on? ${ANS(60)}`)}
  ${Q(2, `What does the phone show after opening it? ${ANS(40)}`)}
  ${Q(3, `What does ${T("192.168.1.42/off")} do? ${ANS(60)}`)}`,
  tip: "Each path like /on is called a route.",
  ans: "1 http://192.168.1.42/on. 2 Lights ON. 3 turns the lights off and shows Lights OFF." });

page({ sub: "Festival Hack", title: "Plan my smart festival lights",
  body: `${SEC("BUILD")}${TABLE(["Route or reading", "What the lights do"], 4, 14, ["/on", "/off", "/sparkle", "When it gets dark"])}
  ${Q(1, "Sketch your control page.")}${ROW(PHONE("", "192.168.1.__"), "justify-content:center")}`,
  tip: "Any festival your family celebrates is welcome.",
  ans: "Any plan." });

page({ sub: "Safety", title: "Safe internet gadgets",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Wi-Fi passwords should never be pushed to a public GitHub repo.", "Anyone on the same Wi-Fi might be able to open my gadget’s page.", "It is fine to control mains lights or fans with our ESP32.", "IoT gadgets should only collect the data they need.", "A camera gadget can be put anywhere without asking people."])}`,
  tip: "In class we only switch LEDs and low-voltage parts.",
  ans: "a True, b True, c False, d True, e False." });

page({ sub: "Debugging", title: "IoT bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The Serial Monitor prints dots forever.")}${FIX}
  ${Q(2, "A classmate can see your home Wi-Fi password on GitHub.")}${FIX}
  ${Q(3, "The dashboard worked yesterday but the address doesn’t open today.")}${FIX}`,
  tip: "Bug 3 happens to real engineers too.",
  ans: "1: wrong Wi-Fi name/password or out of range; check secrets.h. 2: move it to secrets.h, add that file to .gitignore, and change the password. 3: the router gave the ESP32 a new IP address; check the Serial Monitor for the new one." });

page({ sub: "Review", title: "IoT words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["ESP32", "IP address", "route", "dashboard", "secrets.h"], ["A board with built-in Wi-Fi is the ___.", "A device’s number on the network is its ___.", "A path like /on is a ___.", "A page that shows live readings is a ___.", "We keep passwords out of GitHub in ___."])}
  ${Q(2, "Draw your gadget, the Wi-Fi and the phone, with arrows.")}${DRAW(46)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a ESP32, b IP address, c route, d dashboard, e secrets.h." });
