# Class 9: Full-Stack Designer, Part A (Class Overview + Months 1–5)

*"Build for the Web, Design for People."* Revonix Labs, Creator Level. Standard calendar. Version 1, October 2026.
*Part B (Months 6–10 + Year-End section) is in `months-06-10.md`. This file follows `../00-framework.md` §7 and §8.*

---

## CLASS OVERVIEW

### 1. Year identity

Class 9 is the first Creator year. In the Builder years (Classes 6–8) students made things and put them online. In Class 9 they become **web builders who design for real people**. They write semantic HTML, modern CSS and plain JavaScript by hand, they pull live public data from APIs, they design with real users in Figma, and by February they ship a **full-stack team web app** (login + live data) that solves a problem at their school or in their neighbourhood.

The year has two halves that meet in the middle:

- **Months 1–5 (this file): "Build for the Web."** Craft: Git, semantic HTML, CSS layout, JavaScript, the DOM, localStorage, fetch and APIs. Each month ends in a live URL.
- **Months 6–10 (Part B): "Design for People."** Product design, components, backend-as-a-service, team sprints, Demo Day.

**Student "I can" statement for the year:** *"I can design, build and deploy a working web app that real people have tested, and I can explain every line of it."*

### 2. Prior-knowledge assumptions (Builder level complete)

We assume students finished Revonix Class 8 (*Shipper*) or have similar experience. That means they can:

| Area | Assumed from Class 6–8 | Quick check in M1 diagnostic |
|---|---|---|
| HTML/CSS | Write a multi-page site with headings, images, links, basic CSS (colours, fonts, box model), some flexbox | Fix a broken nav bar; name 3 semantic tags |
| JavaScript | Variables, `if`, simple events, `alert`/`console.log`, basic DOM change (Class 7) | Predict the output of an 8-line script |
| Git/GitHub | Has published to GitHub Pages at least once (Class 8 M1); may only know the web upload button | Explain what a commit is |
| Apps & IoT | App Inventor screens/events/TinyDB; Arduino/ESP32 basics | Not tested; used as analogies (TinyDB → localStorage, sensor → API) |
| AI | Supervised direct AI use with an AI log (Class 8); "Write it, then ask AI" habit | Show an old AI log entry |
| Design | "Who is it for? What problem?" | Wallet Project reveals the level |

**New joiners** (students with no Revonix background, often 20–30% of a Class 9 batch) get the **Bridge Pack**: 6 self-paced freeCodeCamp Responsive Web Design steps + 2 Revonix JS warm-up sheets during April–June, plus a buddy from the same batch. Mark them "Bridge" in the tracker. Do not slow the class down for them; use the Support column of every lesson.

### 3. Year goals / exit capabilities (by end of February)

Students will be able to:

1. **Use Git and GitHub professionally:** clone, commit with clear messages, push, branch, open and review pull requests, track work in Issues.
2. **Build accessible, responsive, semantic websites** with hand-written HTML/CSS (flexbox, grid, custom properties, media queries) that score ≥90 on Lighthouse Accessibility.
3. **Write interactive JavaScript:** DOM, events, arrays/objects, functions, localStorage, `fetch` with `async/await`, and error handling. They can explain their code line by line.
4. **Consume public APIs** (weather, air quality, open-government data), read JSON, and present data honestly.
5. **Run a design-thinking cycle:** interviews, persona, How-Might-We, Figma wireframe → clickable prototype, 5-user usability test.
6. **Build components** in Alpine.js or Svelte (React on the advanced track).
7. **Ship a full-stack team app** on Supabase (auth + CRUD), working in a Scrum-lite team, deployed on Netlify/Vercel.
8. **Use AI responsibly at Gears 1–2:** learn *with* an AI tutor that explains and hints but never writes their code, and keep an honest AI log.

### 4. The 10-month arc (copied from Framework §7)

| M | Month | Theme | Project / artifact |
|---|---|---|---|
| M1 | Apr | Kick-off: d.school Wallet Project (design thinking in 1 week), Git/GitHub, deploy on day 1 | Live "hello" page on GitHub Pages |
| M2 | Jul | Modern HTML/CSS: semantic HTML, flexbox/grid, responsive, accessibility | **Personal portfolio site** live |
| M3 | Aug | JavaScript Deep Dive: DOM, events, arrays/objects, functions, localStorage (PRIMM; Gear 1–2) | To-do / study-timer app |
| M4 | Sep | Review & Remix (light): code-reading, no-AI concept checks, "AI as a user" ethics (builds on 417) | Refactor challenge |
| M5 | Oct | APIs & Async: fetch, JSON, public/open-government APIs + **Festival Hack** | AQI/weather data mini-app for your city |
| M6 | Nov | Product Design: interviews, personas, Figma wireframes → prototype, usability testing | User-tested Figma prototype of a school problem |
| M7 | Dec | Components + Term 1 Showcase: Alpine/Svelte (React stretch), turning the prototype into UI | Front-end of the prototype; showcase |
| M8 | Jan | Backend-as-a-Service: Supabase auth, CRUD, database (bridge from 402); team sprint with GitHub Issues (Scrum-lite) | Full-stack team app build |
| M9 | Feb | Ship & Demo Day + Creator-9 Certification | **Full-stack team web app** (login + live data) deployed |
| M10 | Mar | Reflect & Level Up (light): portfolio case study, Class 10 AI preview | Case study |

**Session count:** 5 + 8 + 8 + 6 + 7 + 8 + 7 + 8 + 7 + 4 = **68 sessions × 85 min** (~96 contact hours).

**The thread running through the year:** every month adds one piece to the student's **GitHub profile**. By February the profile holds: `hello` page (M1), `portfolio` (M2), `study-buddy` app (M3), refactor PR (M4), `city-air` API app (M5), Figma prototype link (M6), component front-end (M7–8) and the team app (M9). Every artifact links from the M2 portfolio site, which students keep updating all year.

### 5. Session shape for Creator (85 min)

Framework split for Creator: 15% instruction, 25% guided build, 45% independent/team build, 15% share/reflect. A typical Class 9 session:

| Phase | Minutes |
|---|---|
| Remember Ring (spaced review: 1, 4 and 12 weeks back) | 5 |
| Hook (problem, demo, story) | 5 |
| Teach: Use / PRIMM (Predict → Run → Investigate) | 10–15 |
| Guided build: Modify | 15–20 |
| Independent / team build: Create | 28–35 |
| Share & reflect (Glow & Grow, exit ticket, commit + push) | 10–12 |

**Every session ends with `git push`.** "If it isn't pushed, it didn't happen" is the class motto. The last 3 minutes of every session are reserved for the push.

**Lesson ID convention:** `L3-C9-M#-S#`, where L3 = Creator (Level 1 Explorer, 2 Builder, 3 Creator, 4 Founder).

### 6. The Three Gears AI policy in Class 9

Class 9 uses **Gear 1 and Gear 2 only**. Gear 3 (AI writes code) starts in Class 10. Print this on every project brief and put it on the lab wall:

| Gear | Icon on brief | Rule in Class 9 | Typical use |
|---|---|---|---|
| **Gear 1: Hands only** | ✋ | No AI at all. Laptop AI features off, Revonix Tutor tab closed. | Remember Ring, concept drills, PRIMM "Predict" step, diagnostic, concept checks, exit tickets |
| **Gear 2: Tutor** | 💬 | The **Revonix Tutor** (an LLM behind the Revonix AI Gateway with a tutor system prompt) may *explain*, *give hints*, *ask questions back* and *review* code the student wrote. It must **not write code** for the student, and students must not paste in a prompt asking it to. | Debugging, "why does this error happen?", reviewing a finished function, explaining an MDN page |

**How Gear 2 is enforced:**
- Students use only the **Revonix Tutor** through the gateway (`tutor.revonix…`, student token login, daily quota). The system prompt refuses to output more than one line of code at a time, and only as a fix-hint inside an explanation. Students never hold LLM API keys (Framework §6).
- Students do **not** use GitHub Copilot, Cursor or chatbot apps in Class 9 projects. Turn Copilot off in Codespaces (`Settings → GitHub Copilot → disabled`) and in VS Code.
- Every Tutor conversation goes in the **AI log** (`ai-log.md` in each repo): *date · what I asked · what it said · what I did with it · did I understand it? (Y/N)*.
- **The explain-it test:** a facilitator can point at any line in a student's project and ask "What does this do? What happens if I delete it?" A student who can't answer re-does that part in Gear 1.

**Parental consent:** Revonix Tutor access requires the signed Revonix consent form (DPDP-compliant, verifiable parental consent) collected at enrolment. Students without consent use facilitator-led Tutor demos and the "ask a peer" protocol instead. Nothing is lost academically.

### 7. Stack, tools and kit list (with INR estimates)

| Item | What / URL | Ratio | Cost (INR) | Offline / low-spec fallback |
|---|---|---|---|---|
| Computer | School lab desktop/laptop/Chromebook with a modern browser (Chrome/Edge/Firefox) | 1 per student | School-provided | Students pair 2:1 for one session if a lab is short, never longer |
| Internet | ≥2 Mbps per student for deploys; ~0.5 Mbps is enough for coding | — | School | Offline lessons use local files + a USB "lab pack" |
| Editor | **VS Code** (desktop, free) or **GitHub Codespaces** (browser; free monthly quota on personal accounts) or **StackBlitz** (browser) | 1 per student | ₹0 | VS Code Portable + Git Portable on a USB drive for labs without admin rights |
| Version control | **Git** + **GitHub** (free account, 13+ per GitHub Terms; parental consent; pseudonymous usernames) via a **GitHub Classroom** org per batch | 1 per student | ₹0 | Git works fully offline; push when online |
| Hosting | **GitHub Pages** (M1–M7), **Netlify/Vercel** free tier (M8–M9) | per student / team | ₹0 | Local `index.html` preview; deploy later |
| Docs | **MDN Web Docs**; **DevDocs.io** (can be saved offline) | — | ₹0 | DevDocs offline mode, printed cheat sheets |
| Practice | Flexbox Froggy, Grid Garden, freeCodeCamp (homework/extension) | — | ₹0 | Printed Parsons puzzles |
| Design | **Figma Education** plan (school account route; *verify minimum age and education verification before M6*) or **Penpot** (open source) | 1 per student | ₹0 | Paper prototyping kit |
| Components | **Alpine.js** (CDN) or **Svelte** (StackBlitz); React (advanced track) | — | ₹0 | CDN copy saved in the lab pack |
| Backend | **Supabase** free tier (one Revonix org project per team) | per team | ₹0 | Mock JSON file |
| AI | **Revonix Tutor** via the **Revonix AI Gateway** (server-held keys, per-student quotas, moderation, tutor system prompt) | 1 token per consenting student | ~₹40–70 per student per month to Revonix (*estimate; verify against gateway usage logs*) | Facilitator-led demo; peer help |
| Accessibility testing | Chrome Lighthouse, WAVE extension, NVDA (free Windows screen reader) or Windows Narrator / ChromeVox | — | ₹0 | Keyboard-only test (needs nothing) |
| Images | Squoosh.app (compression), Unsplash/Pexels (licensed photos), own drawings | — | ₹0 | Hand-drawn + phone photo (no faces) |
| Test phones | 2 budget Android phones per lab (₹7,000–9,000 each) for real-device testing | 2 per batch | ₹14,000–18,000 one-time (optional) | Chrome DevTools device mode (360×800) |
| Design-thinking consumables | Sticky notes, A4/A3 sheets, sketch pens, chart paper, tape, foil, cardboard (Wallet Project and M6) | per batch | ~₹1,200–1,800 per batch per year | — |
| Lab pack USB | 32 GB USB with VS Code Portable, Git Portable, starter repos, offline API JSON snapshots, CDN copies, DevDocs dump | 1 per facilitator | ~₹400 | It *is* the fallback |
| Projector + speakers | For demos and Demo Day | 1 per room | School | — |

**Typical Revonix running cost per student-year for tools: about ₹500–900** (AI gateway + consumables share). All student-facing software is free; no student pays for any tool.

### 8. How Class 9 complements CBSE 417 (AI) and 402 (IT)

Many students also take CBSE skill subject **417 (Artificial Intelligence)** or **402 (Information Technology)** in Class 9. Revonix **does not re-teach** board content. It **references it and builds on it**, so the two support each other.

| CBSE content (Class IX) | What school covers | What Revonix Class 9 adds (no overlap) | Where |
|---|---|---|---|
| 417 Unit 1: AI Reflection, Project Cycle & Ethics | AI project cycle (Problem Scoping → Data → Modelling → Evaluation), 4Ws canvas | We use the 4Ws as the opener of our **design-thinking** work (Wallet Project, M6), then go further into prototypes and user testing | M1, M4, M6 |
| 417 Unit 2: Data Literacy | Data types, data visualisation basics | Students **fetch real data** (AQI, weather) as JSON, clean it and chart it in their own app; data honesty (scales, sources) | M5 |
| 417 Unit 4: Introduction to Generative AI | GenAI tools as a *user*: benefits, limits, ethics | "**AI as a user**" ethics module: evaluating AI explanations of code, over-reliance, prompt privacy; using AI as a tutor without letting it think for you | M3 S4, M4 S4 |
| 417 Unit 5: Introduction to Python | Python basics | We use **JavaScript** for the web, and point out the parallels (lists ↔ arrays, dicts ↔ objects, `for` loops) so each language reinforces the other | M3 |
| 417 Part A: Employability skills (ICT, communication, self-management, entrepreneurial, green) | Theory and short activities | Git, deployment, peer code review, Demo Day pitches and green-tech projects (AQI) are **evidence of practice** for these skills | All year |
| 402 Unit: Digital Documentation / Presentation | Word processor, slides | README files written in Markdown; case studies; Demo Day slides | M1, M10 |
| 402 Unit: Electronic Spreadsheet | Rows, columns, formulas | Arrays of objects = "a spreadsheet in code"; JSON from APIs explained as a table | M3, M5 |
| 402 Class X: Database (LibreOffice Base) | Tables, queries, forms | One bridging lesson maps tables → Supabase tables, queries → `select()` | M8 |

**What to tell parents and schools:** Revonix work builds evidence for the 417 portfolio requirement (hackathon entries, projects and competitions can count as portfolio activities; *confirm with the school's 417 teacher*). The Festival Hack (M5) and the team app (M9) are ideal portfolio entries.

### 9. Standards mapping summary

| Framework | How Class 9 maps |
|---|---|
| **CSTA K-12 Level 3A** (grades 9–10; *verify codes against the 2026 revision*) | Algorithms & Programming: 3A-AP-13 to 3A-AP-23 (M2–M5, M8); Data & Analysis: 3A-DA-09, 3A-DA-10, 3A-DA-11 (M3, M5, M8); Networks & Internet: 3A-NI-04 to 3A-NI-06 (M5, M8); Impacts of Computing: 3A-IC-24 to 3A-IC-30 (all months, through digital citizenship); Computing Systems: 3A-CS-03 troubleshooting (M3, M4) |
| **CBSE 417 / 402** | Referenced and extended, never re-taught (see §8 above) |
| **NEP 2020 / NCF-SE 2023** | Experiential, competency-based, project-based learning; local problem solving; vocational exposure; holistic progress card (skills radar) |
| **CBSE CT & AI framework (2026-27)** | Decomposition, abstraction, algorithms, debugging, data, AI ethics strands (per-month detail in each month's standards table) |

### 10. Skill Badges for the year

Eight monthly Skill Badges plus the two term badges. Part B (Months 6–10) uses the names fixed here.

| # | Month | Badge | Earned by |
|---|---|---|---|
| 1 | M1 Apr | **Day-One Deployer** | Live GitHub Pages site with ≥3 meaningful commits + a Wallet Project page |
| 2 | M2 Jul | **Layout Architect** | Responsive, semantic portfolio site with Lighthouse Accessibility ≥90 |
| 3 | M3 Aug | **DOM Tamer** | Working JS app that saves to localStorage, passes the explain-it test |
| 4 | M4 Sep | **Code Detective** | Merged refactor pull request + ≥70% on the no-AI concept check |
| 5 | M5 Oct | **API Alchemist** | Live data app that fetches, handles errors and credits its data source |
| 6 | M6 Nov | **User Whisperer** (the "User-Tested" milestone) | Figma prototype tested with 5 users, with 3 documented changes |
| 7 | M7 Dec | **Component Crafter** | Prototype front-end rebuilt as reusable components |
| 8 | M8 Jan | **Full-Stack Builder** | Team app with working auth + CRUD on Supabase |
| Term | M7 Dec | *Showcase Star* | Presented at Term 1 Showcase |
| Term | M9 Feb | *Capstone Complete* | Deployed full-stack team app + oral "walk me through it" + live modification |

The Creator-9 certificate needs ≥6 of the 8 Skill Badges, ≥75% attendance, *Capstone Complete* and a portfolio (Framework §5). Tiers: Bronze / Silver / Gold.

### 11. Assessment summary

No percentage marks. Report cards show a **skills radar** (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship), each rated Emerging / Developing / Proficient / Advanced.

| Component | Weight | In Class 9 this is… |
|---|---|---|
| Monthly project (rubric: Function, Concept use, Creativity/Design, Process + **Responsible AI use**) | 40% | The live URL + repo each month |
| Exit tickets / Remember Ring quizzes | 15% | Gear 1, paper or Google Form, 2–3 items |
| Reflection and portfolio entry | 15% | README "What I learned / What I'd change" + portfolio site update |
| Collaboration and digital citizenship | 10% | Peer reviews, Glow & Grow quality, micro-lesson tasks |
| Term capstone and showcase | 20% | M7 Showcase, M9 Demo Day |

**Rubric levels used all year:** Beginning / Developing / Proficient / Advanced. The **Responsible AI use** row is the same every month:

| Beginning | Developing | Proficient | Advanced |
|---|---|---|---|
| AI log missing, or AI-written code found in the project | AI log has entries but they are vague; some Tutor help not understood | AI log complete and honest; every Tutor hint was understood and written up in own words; passes the explain-it test | As Proficient, and the student shows judgement: records when the Tutor was *wrong* or unhelpful and how they checked |

**The explain-it test (oral, 2–3 minutes, every project):** the facilitator picks any 3 lines and asks *"What does this do? Why is it here? What breaks if I change X?"* It mirrors the CBSE 417 viva and the Capstone "walk me through it".

### 12. Digital citizenship strand (Creator topics)

| Month | Micro-lesson | Framework topic |
|---|---|---|
| M1 | What's public on GitHub? Pseudonyms, no PII, your consent | Privacy-by-design, DPDP basics |
| M2 | Whose image is it? Licences, credit, Creative Commons, open fonts | Licensing |
| M3 | Gear 2 in practice: learning *with* AI without cheating yourself | Responsible AI |
| M4 | AI as a user: when the explanation is confidently wrong | Responsible AI (builds on 417 Unit 4) |
| M5 | Keys, data and your location: API-key safety and permission prompts | Privacy-by-design, security |
| M6–M10 | See Part B | Interview consent, DPDP and user data, accessibility as a right, open source |

---

## MONTH 1: APRIL. Kick-off: Design Thinking, Git and Deploy on Day One

| | |
|---|---|
| **Month #** | M1 (Kick-off, light) |
| **Calendar month** | April |
| **Theme** | d.school Wallet Project (design thinking in 1 week), Git/GitHub, deploy on day one |
| **Sessions** | 5 × 85 min |
| **Driving question** | *"How do professionals design something for one real person, and put it on the internet for the whole world to see, on the same day?"* |
| **Project / artifact** | Live "hello" page on GitHub Pages, growing into a **Wallet Project case-study page** |

### M1.1 Learning outcomes

Students will be able to:
1. Run a compressed design-thinking cycle (Empathise → Define → Ideate → Prototype → Test) for one real user, the Wallet Project.
2. Create a repository and publish a page to GitHub Pages, and explain the difference between a local file and a live URL.
3. Use the core Git workflow from a terminal: `clone`, `status`, `add`, `commit`, `push`, `log`, with meaningful commit messages.
4. Write a clean single-page HTML/CSS case study of their own design process.
5. Explain what is safe to make public on GitHub and why the class uses pseudonyms (privacy-by-design, DPDP basics).

### M1.2 Standards mapping

| Standard | Code / unit | Where |
|---|---|---|
| CSTA 3A | 3A-AP-22 (collaborative tools, version control), 3A-AP-23 (document design decisions), 3A-IC-27 (tools for collaboration), 3A-IC-29/30 (privacy) | S2, S3, S4, S5 |
| CBSE 417 IX | Unit 1 AI Project Cycle: Problem Scoping / 4Ws as an empathy tool (referenced in S1); Part A ICT skills | S1, S3 |
| CBSE 402 IX | Digital documentation (README as documentation); Part A ICT skills | S4 |
| CBSE CT & AI framework | Decomposition, problem definition, design thinking | S1–S2 |
| NEP 2020 / NCF-SE 2023 | Experiential learning, design and problem solving, collaboration | All |

### M1.3 Materials & tech

- **Before S1 (admin, non-negotiable):** signed Revonix enrolment + DPDP parental-consent form (includes GitHub account consent, Revonix Tutor consent, photo opt-in Y/N). Students without GitHub consent work in a facilitator-owned GitHub Classroom repo under a class pseudonym until the form arrives.
- Wallet Project kit per pair: 4 A4 sheets, sticky notes, sketch pens, foil, cardboard strips, tape, scissors (~₹60 per pair). The free d.school "Wallet Project" facilitator guide (dschool.stanford.edu, open resource); Revonix's printed worksheet "Design a Better Wallet (or Pencil Pouch / Tiffin Bag)".
- GitHub accounts (13+), GitHub Classroom org `revonix-<school>-c9-2026`, starter template repo `c9-hello-template` (index.html, style.css, README.md, ai-log.md).
- VS Code or Codespaces; Git; for labs without admin rights, VS Code Portable + Git Portable on the lab-pack USB.
- Projector, timer, a printed **Git cheat sheet** (one per student).
- Diagnostic sheet (Gear 1, paper or Google Form, no login data beyond pseudonym).
- **Offline fallback:** if internet fails, students `git init` locally and commit; push next session. The case study can be built entirely offline.

### M1.4 Key vocabulary

| Term | Plain meaning | Hindi gloss (optional) |
|---|---|---|
| Design thinking | A way to design starting from people's real needs | लोग-केंद्रित डिज़ाइन |
| Empathise | Understand a user's feelings and needs by listening | सहानुभूति |
| Prototype | A quick, cheap model to test an idea | नमूना |
| Repository (repo) | A project folder that Git tracks | भंडार |
| Commit | A saved snapshot of your project with a message | — |
| Push | Send your commits from your computer to GitHub | — |
| Deploy | Put your site on the internet at a live URL | — |
| Pseudonym | A made-up public name that protects your identity | उपनाम |

### M1.5 Session-by-session plans

---

#### L3-C9-M1-S1 · Welcome, Norms and the Wallet Project (Part 1: Empathise → Ideate)

**Objectives.** Students will be able to:
- describe the Class 9 year, the Three Gears and the "push every session" rule;
- interview a partner to uncover needs, not just preferences;
- turn interview notes into a point-of-view statement and sketch 5 radical ideas.

**Remember Ring (from Builder level, Gear 1, 5 min, on mini whiteboards):**
1. In Class 8 you published a page. What is the difference between opening `index.html` from your computer and opening a GitHub Pages URL?
2. Name two things you should never put on a public website about yourself.
3. In App Inventor or Arduino, what is an "event"? Give one example.

**AI Gear:** Gear 1 (no AI). Design thinking is human-only today.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | Mini whiteboards; reveal answers; note who struggles (feeds into S3 diagnostic groups). |
| 12 | Hook + welcome | Show 3 Class 9 artifacts from last year (with consent) or Revonix sample sites. Show the year arc on one slide: "By February you will ship an app with login and live data." Introduce class norms, the Three Gears poster, the AI log, and the motto *"If it isn't pushed, it didn't happen."* |
| 3 | Teach (Use) | The design-thinking loop on the board: Empathise → Define → Ideate → Prototype → Test. Link: "In 417 you met the AI Project Cycle and the 4Ws canvas. Design thinking is its human-centred twin." |
| 8 | Guided: draw the ideal wallet | Each student sketches "the ideal wallet" (or pencil pouch / tiffin bag if many students don't carry wallets). 3 min. Then the twist: "You designed for yourself. Now design for your partner." |
| 16 | Guided: interview ×2 | Pairs interview each other: 4 min + 4 min, then "dig deeper" 4 min + 4 min. Prompts: *"Walk me through the last time you used it." "What annoys you?" "Tell me about a time you lost something."* Students write quotes, not opinions. |
| 8 | Independent: Define | Each student writes a point-of-view: *"[Partner] needs a way to ___ because ___ (surprising insight)."* Facilitator spot-checks: is it a *need* (verb), not a feature? |
| 15 | Independent: Ideate | Sketch 5 radical ideas in 8 minutes (one per box), then share with the partner (4 min each side is too long; keep 2 + 2) and capture reactions on sticky notes. |
| 10 | Share & reflect | 3 volunteers read their POV aloud. Glow & Grow on one POV. Exit ticket. Collect sketches in a named envelope (needed in S2). |
| 8 | Admin buffer | Consent-form check, GitHub username plan (pseudonym rule: first name + an animal/colour, no surname, no birth year, e.g. `aarav-blue-otter`). Students write their planned username on the exit ticket. |

**Total: 85 min**

**Activity details:**
- Indian-context wallet prompts: UPI vs cash (many teens use a parent's UPI), metro/bus card (Delhi Metro, BEST, Namma Metro), school ID card, tuition fees envelope, coins for the auto. Many students carry an ID-card lanyard rather than a wallet. Let them redesign "the thing that holds my everyday stuff".
- POV example: *"Riya needs a way to keep her metro card and ID card ready in one hand because she's always juggling her tiffin and phone at the turnstile."*

**Differentiation.**
- *Support:* sentence starters for interview questions printed on cards; pair quieter students with a patient partner; allow Hindi/regional language in interviews (notes can be in any language).
- *Stretch:* interview a third person (facilitator or another pair) and compare needs; write a How-Might-We question from the POV.

**Common misconceptions.**
- "Empathy = asking what they want." → Users describe stories; designers find needs. Ask "tell me about…" not "would you like…?"
- "The first idea is the best." → Quantity first; the 5-ideas rule exists to push past the obvious.

**Exit ticket (Gear 1):** (1) Write your partner's POV statement. (2) One thing your partner said that surprised you. (3) Your planned GitHub pseudonym.

**Facilitator notes.**
- Run the timer visibly; design thinking dies if it drags.
- **Do not** collect phone numbers, surnames or photos of faces. Photos of sketches are fine.
- Students whose consent forms are missing still do everything today; only the GitHub account waits.
- Keep the sketches. They become the content of the S4 web page.

---

#### L3-C9-M1-S2 · Wallet Project (Part 2: Prototype → Test) + Deploy on Day One

**Objectives.** Students will be able to:
- build and test a rough physical prototype with their partner and record feedback;
- create a GitHub repository from the class template and publish it with GitHub Pages;
- explain what a live URL is and who can see it.

**Remember Ring (Gear 1):**
1. (Last session) What are the five stages of design thinking, in order?
2. (Builder) What does `<a href="…">` do?
3. (Builder) What does CSS stand for, and what does it control?

**AI Gear:** Gear 1.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | Quick-fire, hands up. |
| 3 | Hook | "In 30 minutes your partner will hold your idea. In 70 minutes the whole internet will be able to see your page." |
| 22 | Guided: Prototype + Test | Pick one idea, build it from paper, foil, card and tape (12 min). Partner tests it ("use it as if you're at the metro gate"): designer only observes and notes (5 min). Capture: *What worked / What to change / Questions / New ideas* grid (5 min). Phone photo of the prototype (no faces). |
| 10 | Teach (Use) | Live demo on projector: GitHub account → accept GitHub Classroom assignment → repo `hello-<pseudonym>` is created from the template → Settings → Pages → Branch: `main` / root → Save → wait → open the URL `https://<username>.github.io/hello-<username>/`. Explain: repo = folder in the cloud, Pages = GitHub's free web server. |
| 25 | Guided build | Students do the same, step by step with the facilitator. Then edit `index.html` **in the GitHub web editor** (press `.` on the repo page to open github.dev): change the heading to "Hello from <pseudonym>", add one line about the wallet prototype, commit with message `Add my first heading`. Refresh the live URL after ~1 minute. |
| 10 | Independent | Add a `<p>` with the POV statement and a `<ul>` of the 3 test notes; commit each change separately. Stretch: change the background colour in `style.css`. |
| 10 | Share & reflect | Each student pastes their URL into the class Padlet / Google Form; 5 random URLs opened on the projector ("It's live!"). Exit ticket. |

**Total: 85 min**

**Starter `index.html` in the template:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello | Revonix Class 9</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, world!</h1>
  <p>This page is live on the internet.</p>
</body>
</html>
```

**Differentiation.**
- *Support:* a printed click-path card with screenshots for the Pages setup; a buddy who finished early helps (the "ask three before me" rule).
- *Stretch:* add a favicon emoji using `<link rel="icon" href="data:image/svg+xml,…">`, or add a second page `about.html` and link to it.

**Common misconceptions.**
- "My site updates the instant I commit." → Pages rebuilds in about 30–90 seconds; check the Actions tab for the green tick.
- "Private repo = private site." → On free accounts, Pages sites are public. That's why we use pseudonyms.
- "Prototype = finished product." → A prototype exists to be tested and thrown away.

**Exit ticket (Gear 1):** (1) Paste your live URL. (2) In one sentence: what happens between "Commit changes" and the page updating? (3) One change your partner suggested for your wallet.

**Facilitator notes.**
- Create the GitHub Classroom assignment and test it from a student-like account **before** the session.
- School networks sometimes block `github.io`. Test on the lab network in advance; if blocked, request a whitelist for `github.com`, `*.github.io`, `*.githubusercontent.com`, `github.dev`.
- GitHub sign-up needs an email. Students use the parent-approved email named on the consent form. Account creation is done by the student with a parent present at home *before* S2 if the school prefers; keep a backlog list.
- "Deploy on day one" means *the first lab day*. Celebrate it loudly.

---

#### L3-C9-M1-S3 · Git Like a Pro: the Terminal Workflow + Diagnostic

**Objectives.** Students will be able to:
- clone their repository and use `status`, `add`, `commit`, `push`, `log` from a terminal;
- write commit messages in the imperative ("Add…", "Fix…");
- complete a no-AI diagnostic that shows their starting level in HTML/CSS/JS.

**Remember Ring (Gear 1):**
1. (Last session) Where do you turn on GitHub Pages?
2. (Last session) Why do we use pseudonyms on GitHub?
3. (Builder, ~12 weeks back) What does `console.log("hi")` do, and where do you see it?

**AI Gear:** Gear 1 (diagnostic must be AI-free).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 20 | Diagnostic (Gear 1) | Paper or Google Form (pseudonym only). 10 items: 4 HTML/CSS, 4 JS predict-the-output, 2 Git/web concepts. Sample items below. |
| 5 | Hook | Show a game-save analogy: "Commit = save point. Push = upload your save to the cloud so it survives if this PC dies." Show a real Git history of a Revonix project (`git log --oneline`). |
| 10 | Teach (PRIMM on the terminal) | **Predict:** "If I edit a file and run `git status`, what will it say?" **Run** it live. **Investigate:** red = changed but not staged; green = staged. Draw the 3 boxes on the board: *Working folder → Staging area → Repository (local) → GitHub (remote).* |
| 15 | Guided build | Everyone opens their repo in Codespaces (green **Code** button → Codespaces) or clones in VS Code. Run the sequence together (below). Make one change, commit, push, check the live site. |
| 20 | Independent | "Three commits challenge": make three separate, small improvements (add a footer, add a link, change a colour), each with its own clear commit message. Then `git log --oneline` and screenshot it. |
| 10 | Share & reflect | Pairs swap screens and read each other's `git log`: Are the messages clear to a stranger? Exit ticket, final push. |

**Total: 85 min**

**Git sequence (on the board and the cheat sheet):**
```bash
# one-time setup (use your pseudonym, and GitHub's no-reply email from Settings → Emails)
git config --global user.name "aarav-blue-otter"
git config --global user.email "12345678+aarav-blue-otter@users.noreply.github.com"

# get your project (skip in Codespaces, it's already cloned)
git clone https://github.com/revonix-school-c9-2026/hello-aarav-blue-otter.git
cd hello-aarav-blue-otter

# the everyday loop
git status                     # what changed?
git add index.html             # stage one file (or: git add .)
git commit -m "Add footer with page credits"
git push                       # send to GitHub → Pages rebuilds
git log --oneline              # see your history
```

**Sample diagnostic items (answers in the facilitator key):**
1. Which tag is the biggest heading: `<h6>` or `<h1>`?
2. Fix: `<a href="about.html">About</a` (what's missing?)
3. What does `display: flex;` on a parent do to its children?
4. Which CSS property adds space *inside* a box's border?
5. Predict: `let x = 5; x = x + 2; console.log(x);`
6. Predict: `let n = "5" + 2; console.log(n);` (→ `"52"`)
7. Predict: `if (10 > 3) { console.log("yes"); } else { console.log("no"); }`
8. What does `document.querySelector("h1")` give you?
9. What is the difference between a commit and a push?
10. A friend's site works on their laptop but not at the live URL. Name one possible cause.

Score bands: 0–4 = **Support group** (Bridge Pack + buddy), 5–7 = **Core**, 8–10 = **Stretch** (gets the extension column every session). Record bands privately; never announce them.

**Differentiation.**
- *Support:* use the VS Code **Source Control** panel (GUI) alongside the terminal so students see the same three boxes; laminated "commit loop" card.
- *Stretch:* `git diff` before staging; write a `.gitignore`; amend a message with `git commit --amend -m "…"` (only before pushing).

**Common misconceptions.**
- "Commit sends it to GitHub." → Commit is local. Push sends it.
- "`git add .` is always fine." → It stages *everything*, including files you didn't mean to share. Always run `git status` first.
- Commit messages like "update", "asdf", "final final" → A message should tell a stranger *what changed*.

**Exit ticket (Gear 1):** Put these in order and say what each does: `push`, `add`, `commit`, `status`.

**Facilitator notes.**
- **Codespaces** avoids all login problems in school labs. On local VS Code, Git Credential Manager opens a browser sign-in on first push; students type their own GitHub password themselves. Never type it for them, never store it.
- Turn off GitHub Copilot in Codespaces settings before class (Gear rule).
- Mark the diagnostic within 48 hours; use bands to seat Support students near the front and to plan the Bridge Pack.

---

#### L3-C9-M1-S4 · From Wallet to Web: Building a Case-Study Page

**Objectives.** Students will be able to:
- structure a one-page case study with headings, paragraphs, lists, images and links;
- compress and add an image with meaningful `alt` text;
- write a `README.md` in Markdown that explains the project.

**Remember Ring (Gear 1):**
1. (Last session) What does `git status` tell you?
2. (Last week) What is a POV statement? Give its 3 parts.
3. (Builder) What is the difference between `class` and `id` in HTML?

**AI Gear:** Gear 1 for building the page; **Gear 2 introduced** in the last 10 minutes as a facilitator-led demo of the Revonix Tutor (students watch; individual access starts in M2 after consent checks).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a real UX case study (e.g. a published student or designer case study on a portfolio site). "Designers don't just make things; they *show how they thought*." |
| 10 | Teach (Use) | Case-study structure: **The person → The problem (POV) → Ideas → Prototype (photo) → What testing taught me → What I'd do next.** Show the starter HTML with semantic sections (preview of M2). |
| 15 | Guided build | Write the page skeleton together; add the prototype photo: compress in Squoosh to <150 KB, put it in `/images`, add `alt`. |
| 30 | Independent build | Fill all 6 sections with their own Wallet content. Commit after each section (aim: 6 commits). Write `README.md` (template below). |
| 10 | Gear 2 demo (facilitator-led) | Facilitator projects the Revonix Tutor. Asks: "My image isn't showing, here's my `<img>` line. Don't fix it, give me a hint." Tutor replies with a question/hint. Then the facilitator asks "Write my case study for me" and the Tutor refuses and explains the Gear 2 rule. Discuss: what's the difference between help and doing? Show how an AI-log entry is written. |
| 10 | Share & reflect | Pair review: partner opens the live URL on a phone (if allowed) or in DevTools device mode. One Glow, one Grow. Exit ticket + push. |

**Total: 85 min**

**Case-study skeleton:**
```html
<body>
  <header>
    <h1>Redesigning Riya's Everyday Carry</h1>
    <p>A one-week design-thinking sprint · Revonix Class 9</p>
  </header>
  <main>
    <section id="person">
      <h2>The person</h2>
      <p>My partner travels by Delhi Metro and carries an ID card, a metro card and a tiffin…</p>
    </section>
    <section id="problem">
      <h2>The problem</h2>
      <blockquote>Riya needs a way to … because …</blockquote>
    </section>
    <section id="prototype">
      <h2>Prototype</h2>
      <img src="images/prototype.jpg" alt="Paper and foil card-holder that clips onto a tiffin bag strap" width="600">
    </section>
    <!-- ideas, testing, next steps -->
  </main>
  <footer>
    <p>Made by aarav-blue-otter · <a href="https://github.com/…">Code on GitHub</a></p>
  </footer>
</body>
```

**README template:**
```markdown
# Wallet Project Case Study
**Live site:** https://aarav-blue-otter.github.io/hello-aarav-blue-otter/
## What this is
A one-page case study of my first design-thinking sprint.
## What I learned
- …
## What I'd change next time
- …
## AI use
See `ai-log.md` (Gear 1 this month: no AI used).
```

**Differentiation.**
- *Support:* a fill-in-the-blanks HTML file with comments marking where each section goes.
- *Stretch:* add a "process timeline" as an ordered list styled with CSS counters; make the photo responsive (`max-width: 100%; height: auto;`).

**Common misconceptions.**
- `alt="image"` or `alt="photo of prototype"` → Alt text describes what matters in the image for someone who can't see it.
- Image path `C:\Users\…\prototype.jpg` works locally but not live → use relative paths (`images/prototype.jpg`) and check upper/lower case (GitHub Pages is case-sensitive: `Prototype.JPG` ≠ `prototype.jpg`).

**Exit ticket (Gear 1):** (1) Paste your live URL with the photo showing. (2) Write the alt text you used and why. (3) In Gear 2, what is the Tutor *not* allowed to do?

**Facilitator notes.**
- No faces in photos (DPDP + Revonix policy); hands holding the prototype are fine.
- Keep the Tutor demo honest: if the Tutor gives a poor answer, use it as a teaching moment ("Is it always right?").
- Check that each student's `ai-log.md` exists, even if it says "No AI used this month".

---

#### L3-C9-M1-S5 · Privacy-by-Design on GitHub + Gallery Walk + Badge

**Objectives.** Students will be able to:
- identify personal data that must not be published and audit their own repo for it;
- give and receive specific Glow & Grow feedback;
- self-assess their M1 project against the rubric and earn *Day-One Deployer*.

**Remember Ring (Gear 1):**
1. (Last session) Why does `Prototype.JPG` break on GitHub Pages when the HTML says `prototype.jpg`?
2. (Last week) Commit vs push: which one is local?
3. (2 weeks back) What is the difference between a need and a feature?

**AI Gear:** Gear 1.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 18 | Digital citizenship micro-lesson | **"What's public on GitHub?"** (full plan in M1.7 below). Ends with a **repo privacy audit** of their own repo. |
| 12 | Final fixes | Fix anything the audit found; finish README; final commits. |
| 25 | Gallery walk | Laptops open on the live URL. Students rotate in 3 rounds of ~7 min; at each stop they leave a sticky note: **Glow** (something specific that works) and **Grow** (one specific, kind suggestion). Facilitator runs explain-it checks on 4–6 students per round. |
| 15 | Self-assessment + portfolio | Students rate themselves on the rubric (M1.6), read their sticky notes, write 2 lines in README "What I'd change after feedback". Commit + push. |
| 10 | Badge + close | Award **Day-One Deployer** to those who meet the criteria (others get a "badge pending" card and a clear checklist). Preview July: "Your next site is *you*: a portfolio." Summer Sprint info (optional). |

**Total: 85 min**

**Differentiation.**
- *Support:* Glow & Grow sentence starters ("I liked how you… because…", "It might be even better if…").
- *Stretch:* add a "Design process" link in their GitHub profile README (`<username>/<username>` repo).

**Common misconceptions.**
- "Deleting a file removes it from GitHub." → It stays in the commit history. Prevention beats deletion; if real PII was pushed, tell the facilitator who handles it.
- "A pseudonym makes anything safe." → School name + class + city + photo can still identify you. Combine details carefully.

**Exit ticket (Gear 1):** List 3 things you checked in your privacy audit and what you found.

**Facilitator notes.**
- If a student pushed real PII (full name, phone, home area, face photo), the facilitator removes it, and if needed recreates the repo from a clean copy. Do this privately; never shame.
- Photograph the gallery (sticky notes and screens only, no faces unless photo opt-in is "Yes").
- Send the parent update (M1.9) the same evening.

### M1.6 Monthly project brief

**Project:** *Hello, Internet: My Wallet Project Case Study*
**Gear:** ✋ Gear 1 (no AI), with a facilitator-led Gear 2 demo.
**Brief:** Publish a one-page case study on GitHub Pages showing how you designed something for your partner in the Wallet Project: the person, their need, your ideas, your prototype, what testing taught you and what you'd do next.
**Must have:** live GitHub Pages URL · ≥6 clear commits · 6 sections · 1 compressed image with real alt text · README.md · ai-log.md · no personal data.
**Stretch:** second page, profile README, custom styling.

**Rubric**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Site not live, or broken image/links | Live, but some broken parts | Live; all links and the image work; readable on a phone | As Proficient, plus a second page or profile README that works |
| **Concept use** (Git + HTML) | Uploaded via the web button only; 1–2 vague commits | Terminal Git used with help; messages unclear | ≥6 commits with clear imperative messages; correct headings, lists, image, relative paths | Uses `git diff`/`.gitignore` or other extras correctly; clean semantic sections |
| **Creativity / Design** | Case study sections missing | Sections present but thin | Tells the partner's story clearly; POV is a real need; prototype photo shows testing | Insightful POV; visual design supports the story |
| **Process** | No evidence of interviews/testing | Some notes | Interview quotes, test notes and "what I'd change" are documented | Shows iteration: what changed after testing and after gallery feedback |
| **Responsible AI use** | See Class Overview §11 (this month: AI log exists and is honest about "no AI") | | | |

### M1.7 Digital citizenship micro-lesson (18 min, in S5): "What's Public on GitHub?"

1. **Hook (3 min):** show a made-up repo belonging to "Priya Sharma, Class 9B, DPS Lucknow, 9876xxxxxx" with a selfie and home colony in the README. Ask: "How many minutes would it take a stranger to find her?"
2. **Teach (5 min):** *Personal data* under India's **DPDP Act 2023**: anything that identifies you. Everyone under 18 is a "child" in the law, so companies need verifiable parental consent, and Revonix asked your parents for it. **Privacy-by-design** = build so that you *don't collect or show* what you don't need. Our rules: pseudonym, GitHub no-reply email, no faces, no school + city + full name together, no phone numbers.
3. **Activity (8 min): Repo privacy audit.** Each student checks: README, HTML text, image file names (`IMG_riya_house.jpg`), image content, commit author email (`git log --format="%an %ae"`), GitHub profile (bio, location, photo). Tick the checklist.
4. **Close (2 min):** "Your GitHub is a public CV forever. Make it something you're proud of *and* safe."

### M1.8 Skill Badge: Day-One Deployer

**Criteria:** (1) live GitHub Pages site; (2) ≥3 meaningful commits made from a terminal or VS Code; (3) Wallet Project case-study page with POV and prototype; (4) passes the repo privacy audit; (5) answers the explain-it question "How did your change get from your editor to the live site?"

### M1.9 Parent update (send after S5)

> Namaste! This month your child started Revonix Class 9: *Full-Stack Designer*. They ran a real design-thinking sprint (interviewing a classmate and redesigning their wallet) and published their first web page on GitHub using professional tools. Ask them to show you their live link and explain what a "commit" is. Their GitHub uses a pseudonym and contains no personal details, as per our privacy policy. Next class (July): building their personal portfolio website. An optional online Summer Sprint runs in May–June.

### M1.10 Facilitator tips & troubleshooting

| Problem | Fix |
|---|---|
| `github.io` or `github.dev` blocked by school firewall | Request whitelisting a week before; fallback: show the facilitator's hotspot demo and let students deploy at home with a parent, or in S3. |
| Student under 13 / no consent | No GitHub account. Work in a facilitator-owned repo under a class pseudonym; transfer later. |
| Pages shows 404 | Wait 2 minutes; check Settings → Pages → branch `main` and folder `/ (root)`; file must be named `index.html` (lowercase) at the repo root. |
| `git push` rejected ("fetch first") | Someone edited on github.com too. Run `git pull`, then push. Teach: "edit in one place". |
| Git asks for a username/password in terminal | GitHub doesn't accept passwords over HTTPS. Use Codespaces, or VS Code's sign-in with GitHub (browser login via Git Credential Manager). |
| Lab PCs wipe on reboot (Deep Freeze) | Use Codespaces or the portable USB; everything important lives on GitHub anyway. |
| Codespaces quota worries | Stop Codespaces at the end of every session (it auto-stops after 30 min idle); remind students to delete old ones. |
| Wallet Project feels "childish" to Class 9 | Say upfront it's the same exercise Stanford runs for adults; let them pick the object (wallet, lanyard, tiffin bag, school bag, phone case). |
| Students finish early | Profile README, second page, help a buddy (count as Collaboration). |


---

## MONTH 2: JULY. Modern HTML/CSS: Your Portfolio Site

| | |
|---|---|
| **Month #** | M2 (Core unit) |
| **Calendar month** | July |
| **Theme** | Semantic HTML, flexbox/grid, responsive design, accessibility |
| **Sessions** | 8 × 85 min |
| **Driving question** | *"How do I build a site that works for everyone (on a ₹8,000 phone, with a screen reader, or on slow 3G) and shows who I am as a maker?"* |
| **Project / artifact** | **Personal portfolio site**, live on GitHub Pages (the hub that links every project this year) |

### M2.1 Learning outcomes

Students will be able to:
1. Structure a multi-section page with semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`) and explain why semantics matter to screen readers and search engines.
2. Lay out components with flexbox (one direction) and pages/galleries with CSS grid (two directions), and choose between them.
3. Build mobile-first responsive pages with media queries, fluid images and CSS custom properties (design tokens).
4. Audit and fix accessibility issues (alt text, contrast, focus, keyboard navigation, `lang`) to reach Lighthouse Accessibility ≥90.
5. Credit and license the assets they use correctly.

### M2.2 Standards mapping

| Standard | Code / unit | Where |
|---|---|---|
| CSTA 3A | 3A-AP-16 (design and iteratively develop computational artifacts), 3A-AP-19 (develop for broad audiences, incorporate feedback), 3A-AP-20 (evaluate licenses), 3A-AP-21 (evaluate and refine for usability), 3A-IC-25 (test and refine for accessibility), 3A-IC-28 (intellectual property) | S1–S8 |
| CBSE 417 IX | Part A ICT skills and communication skills; Unit 1 ethics (inclusion) | S6 |
| CBSE 402 IX | Digital presentation principles (hierarchy, contrast, consistency) applied to web | S2 |
| CBSE CT & AI framework | Abstraction (reusable tokens/classes), pattern recognition (layout patterns), debugging | S2–S5 |
| NEP 2020 / NCF-SE 2023 | Inclusion and accessibility, aesthetic and creative expression, experiential learning | All |

### M2.3 Materials & tech

- VS Code / Codespaces, Git, GitHub Classroom assignment `portfolio-<pseudonym>` from template `c9-portfolio-starter` (empty `index.html`, `style.css`, `images/`, `README.md`, `ai-log.md`, `CREDITS.md`).
- Chrome DevTools (device mode 360×800 = typical budget Android), Lighthouse, WAVE extension, NVDA or Windows Narrator, 2 test Android phones (optional).
- Flexbox Froggy (flexboxfroggy.com), Grid Garden (cssgridgarden.com) for warm-ups/homework.
- Squoosh.app, Unsplash/Pexels, Google Fonts (Devanagari-friendly pairs: *Mukta*, *Hind*, *Noto Sans Devanagari*, *Poppins*).
- WebAIM Contrast Checker (webaim.org/resources/contrastchecker).
- Printed cheat sheets: semantic tags; flexbox vs grid; the accessibility checklist.
- **Revonix Tutor (Gear 2)** opens this month for consenting students.
- **Offline fallback:** all work is local HTML/CSS; Lighthouse runs offline in Chrome; push when the network returns. Froggy/Grid Garden are replaced by printed "draw the layout" cards.

### M2.4 Key vocabulary

| Term | Meaning |
|---|---|
| Semantic HTML | Tags that describe *meaning* (`nav`, `article`), not just looks |
| Landmark | A page region (header, nav, main, footer) a screen reader can jump to |
| Box model | Content + padding + border + margin |
| Flexbox | Layout in one direction (row or column) |
| Grid | Layout in two directions (rows and columns) |
| Media query | CSS that applies only at certain screen sizes |
| Mobile-first | Write CSS for small screens first, then add rules for bigger screens |
| Custom property (CSS variable) | A named value like `--brand: #0b6e4f;` reused across the stylesheet |
| Contrast ratio | How different text and background colours are (WCAG AA: ≥4.5:1 for body text) |
| Licence / attribution | The rules for reusing someone's work / giving them credit |

### M2.5 Session-by-session plans

---

#### L3-C9-M2-S1 · Semantic HTML: Your Site's Skeleton

**Objectives.** Students will be able to:
- identify and use the main semantic landmarks;
- predict how a screen reader announces a semantic vs a "div soup" page;
- write the full semantic skeleton of their portfolio.

**Remember Ring (Gear 1):**
1. (Last session, April) What are the 3 boxes in the Git workflow?
2. (4 weeks+, April) What is a POV statement?
3. (Builder) What does `<meta name="viewport">` do?

**AI Gear:** Gear 1 for PRIMM; Gear 2 allowed in the independent block (debugging only).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | Re-warm after the summer break; 2 min of "show your April live URL to your neighbour". |
| 5 | Hook | Facilitator turns on NVDA/Narrator, closes eyes, and navigates two pages that *look identical*: one built with `div`s, one semantic. The div page reads as a wall of text; the semantic one lets you jump: "navigation landmark, main landmark…". "Which one would you want if you couldn't see?" |
| 12 | Teach (PRIMM) | **Predict:** give the div-soup page on paper; students circle what each `div` *means* and name the right tag. **Run:** open both in the browser and the accessibility tree (DevTools → Elements → Accessibility). **Investigate:** why is there only one `main` and one `h1`? |
| 18 | Guided build (Modify) | Accept the `portfolio` assignment; clone. Build the skeleton together (below). Commit: `Add semantic page skeleton`. |
| 33 | Independent build | Fill in real content: About (no PII), Skills, Projects (one `article` for the April Wallet case study with a link), Contact (links to GitHub only). Heading outline check with the HeadingsMap extension or DevTools. |
| 12 | Share & reflect | Pair swap: partner navigates your page with Tab and the screen reader's landmark key (NVDA: `D`). Exit ticket. Push. |

**Total: 85 min**

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header>
    <p class="logo">aarav-blue-otter</p>
    <nav aria-label="Main">
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main id="main">
    <section id="about">
      <h1>Hi, I'm Aarav. I build things for the web.</h1>
      <p>Class 9 maker from Lucknow who loves cricket stats and design.</p>
    </section>
    <section id="projects">
      <h2>Projects</h2>
      <article class="card">
        <h3>Wallet Project</h3>
        <p>My first design-thinking sprint.</p>
        <a href="https://aarav-blue-otter.github.io/hello-aarav-blue-otter/">View case study</a>
      </article>
    </section>
    <section id="contact"><h2>Find my work</h2> … </section>
  </main>
  <footer><p>© 2026 aarav-blue-otter · Built by hand, no templates</p></footer>
</body>
```

*Privacy note:* "from Lucknow" is a city, which is fine with a pseudonym; school name + city + real name together is not.

**Differentiation.**
- *Support:* skeleton file with `<!-- TODO -->` comments in each landmark.
- *Stretch:* add `<figure>`/`<figcaption>` to project cards; add `lang="hi"` on a Hindi tagline (`<p lang="hi">मैं वेब के लिए चीज़ें बनाता हूँ।</p>`).

**Common misconceptions.**
- "Semantic tags change how it looks." → They change *meaning*; looks come from CSS.
- "Use `h3` because it's the right size." → Pick headings by outline level; resize with CSS.
- "`section` and `div` are the same." → A `section` should have a heading and be a meaningful part of the page.

**Exit ticket (Gear 1):** Match 5 page parts to tags (site title + menu → `header`/`nav`; one project card → `article`; …). Why should a page have exactly one `h1`?

**Facilitator notes.** Install NVDA on one lab PC in advance (or use Windows Narrator: Ctrl+Win+Enter). Check consent list and issue Revonix Tutor tokens today; run a 3-minute Tutor refresher (Gear 2 rules) before independent work.

---

#### L3-C9-M2-S2 · CSS Foundations: Box Model, Tokens and Type

**Objectives.** Students will be able to:
- apply the box model and `box-sizing: border-box`;
- define a design-token palette with CSS custom properties;
- choose fonts and colours that pass WCAG AA contrast.

**Remember Ring (Gear 1):**
1. (Last session) Name 4 landmark elements.
2. (April) What does `git log --oneline` show?
3. (Builder) Write a CSS rule that makes all paragraphs dark grey.

**AI Gear:** Gear 1 for teach/guided; Gear 2 for debugging.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show the same page with 3 different token sets (a "Holi" bright palette, a calm "monsoon" palette, a dark mode) by changing only 5 variables. "Professionals change one line, not 50." |
| 12 | Teach (PRIMM) | **Predict:** a `div` has `width: 200px; padding: 20px; border: 5px`. How wide is it? (250px.) **Run** in DevTools box-model view. Then add `box-sizing: border-box` and re-predict. **Investigate** the computed panel. |
| 20 | Guided build | Write the reset + tokens (below) together. Pick a palette on coolors.co or from a photo of something Indian they love (Madhubani art, a kurta, a sunset at Marine Drive). Test text/background pairs in the WebAIM checker. |
| 31 | Independent build | Style header, nav, sections and footer using **only tokens** (no raw hex values outside `:root`). Choose 1–2 Google Fonts. Commit after each component. |
| 12 | Share & reflect | Two students swap token values with each other and see how their site changes. Exit ticket. Push. |

**Total: 85 min**

```css
*, *::before, *::after { box-sizing: border-box; }
:root {
  --bg: #fffaf2;
  --text: #1f2933;
  --brand: #0b6e4f;      /* contrast on --bg: check ≥ 4.5:1 */
  --accent: #e8a33d;
  --radius: 12px;
  --space: 1rem;
  --font-body: "Mukta", system-ui, sans-serif;
}
body { margin: 0; font-family: var(--font-body); color: var(--text); background: var(--bg); line-height: 1.6; }
a { color: var(--brand); }
.card { padding: var(--space); border-radius: var(--radius); background: white; box-shadow: 0 2px 8px rgb(0 0 0 / 0.08); }
```

**Differentiation.**
- *Support:* 3 pre-made accessible palettes to choose from.
- *Stretch:* fluid type with `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`; `prefers-color-scheme: dark` tokens.

**Common misconceptions.**
- `--brand` used as `brand` or `var(brand)` → must be `var(--brand)`.
- "Light grey text looks elegant." → It usually fails contrast; check the ratio.
- Margin vs padding confusion → padding is inside the border (the card grows), margin is outside (pushes neighbours).

**Exit ticket (Gear 1):** (1) Width of a box with `width:300px; padding:10px; border:2px` with and without `border-box`? (2) Write a custom property for your brand colour and one rule that uses it.

**Facilitator notes.** Google Fonts loads from the internet; for offline labs, keep a system-font fallback in every stack. Remind: fonts and palettes count as "assets" for CREDITS.md (S4 micro-lesson).

---

#### L3-C9-M2-S3 · Flexbox: Nav Bars and Card Rows

**Objectives.** Students will be able to:
- use `display:flex`, `justify-content`, `align-items`, `gap`, `flex-wrap`;
- build a responsive nav bar and a wrapping row of skill "chips";
- explain main axis vs cross axis.

**Remember Ring (Gear 1):**
1. (Last session) What does `box-sizing: border-box` change?
2. (Last week) Why use `<nav>` instead of `<div class="nav">`?
3. (April) What is the difference between commit and push?

**AI Gear:** Gear 1 (Froggy + guided); Gear 2 allowed for debugging.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 10 | Hook / warm-up | Flexbox Froggy levels 1–10 race (Gear 1), pairs. |
| 10 | Teach (PRIMM) | **Predict** drawings: given 3 boxes and `justify-content: space-between; align-items: center`, sketch the result. **Run** in a CodePen-style sandbox. **Investigate:** switch `flex-direction: column`. What happens to `justify-content`? (Axis swaps.) |
| 20 | Guided build | Header: logo left, nav links right, vertically centred. Skills: `ul` of chips that wrap with `gap`. |
| 28 | Independent build | Style the About section as image + text side by side (flex), with chips for 6 skills; footer links in a row. |
| 12 | Share & reflect | "Squish test": drag the window narrow. What breaks? Note it for S5. Exit ticket. Push. |

**Total: 85 min**

```css
header { display: flex; justify-content: space-between; align-items: center; padding: var(--space); }
nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }
.chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.chip { padding: 0.25rem 0.75rem; border-radius: 999px; background: var(--accent); }
```

**Differentiation.**
- *Support:* axis diagram printout; finish Froggy at level 10.
- *Stretch:* `flex: 1 1 200px` cards; `order` for visual reordering (and why it can confuse keyboard users).

**Common misconceptions.**
- Putting `display:flex` on the *children* instead of the parent.
- `align-items` vs `justify-content`: which axis? Tie them to the main axis.
- Using margins to fake gaps instead of `gap`.

**Exit ticket (Gear 1):** Write the CSS to centre a single button horizontally and vertically inside a 200px-tall box with flexbox.

**Facilitator notes.** Froggy needs internet; offline, use the printed "predict the layout" cards. Homework (optional, ≤20 min): finish Froggy.

---

#### L3-C9-M2-S4 · CSS Grid: The Project Gallery + Licensing Micro-lesson

**Objectives.** Students will be able to:
- build a responsive card gallery with `grid-template-columns: repeat(auto-fit, minmax(…))`;
- lay out a page with `grid-template-areas`;
- credit images, fonts and code correctly in `CREDITS.md` and choose a licence for their own repo.

**Remember Ring (Gear 1):**
1. (Last session) Flexbox: is `justify-content` on the main axis or the cross axis?
2. (Last week) Name your 3 most-used tokens.
3. (April) What does `git status` show in red?

**AI Gear:** Gear 1 for Grid Garden + micro-lesson; Gear 2 for debugging.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a page with flexbox cards that leave an ugly lonely card on the last row vs a grid gallery that stays neat. "When you need rows *and* columns, use grid." |
| 10 | Teach (PRIMM) | **Predict:** `grid-template-columns: 1fr 2fr 1fr` on a 800px container: widths? (200/400/200.) **Run**, then **Investigate** `repeat(auto-fit, minmax(220px, 1fr))` by resizing. |
| 18 | Digital citizenship micro-lesson | **"Whose image is it?"** (full plan in M2.8). |
| 15 | Guided build | Projects gallery with grid; add 3 placeholder cards for future projects (M3 app, M5 data app, "coming soon"). |
| 20 | Independent build | Fill `CREDITS.md`; add a licence to the repo (MIT for code via GitHub's "Add file → Create new file → LICENSE → Choose a license template"); stretch: page-level `grid-template-areas`. |
| 12 | Share & reflect | Exit ticket. Push. |

**Total: 85 min**

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}
/* stretch: page layout */
.page {
  display: grid;
  grid-template-areas: "header" "main" "footer";
}
@media (min-width: 900px) {
  .page { grid-template-columns: 220px 1fr; grid-template-areas: "header header" "aside main" "footer footer"; }
}
```

**Differentiation.**
- *Support:* gallery CSS given with blanks for the `minmax` values.
- *Stretch:* make one "featured" card span 2 columns (`grid-column: span 2`); subgrid exploration.

**Common misconceptions.**
- "Grid replaces flexbox." → Use both: grid for the gallery, flex inside each card.
- `auto-fit` vs `auto-fill`: the difference shows only when there are few items. Let them test with 2 cards.
- "It's on Google Images so it's free." → Search results are not a licence.

**Exit ticket (Gear 1):** (1) Write a grid rule for 3 equal columns with a 1rem gap. (2) Give one image source you may use with credit and one you may not use.

**Facilitator notes.** Grid Garden levels 1–12 as optional homework.

---

#### L3-C9-M2-S5 · Responsive and Mobile-First: Built for a Budget Phone

**Objectives.** Students will be able to:
- write mobile-first CSS and add media queries for wider screens;
- make images fluid and keep the page under a performance budget;
- test on DevTools device mode and a real Android phone.

**Remember Ring (Gear 1):**
1. (Last session) What does `minmax(220px, 1fr)` mean in words?
2. (Last week) Which flexbox property makes chips wrap onto the next line?
3. (12 weeks, April) What is the stage of design thinking where you watch someone use your prototype?

**AI Gear:** Gear 1 for teach; Gear 2 for debugging.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Fact for India: most visitors to student sites use an Android phone ~360px wide, often on patchy 4G. Open a heavy site with DevTools throttling "Slow 4G": watch it crawl. |
| 12 | Teach (PRIMM) | **Predict:** with `@media (min-width: 700px) { .about { flex-direction: row; } }`, what does a 400px phone see? **Run** at 360/768/1280. **Investigate** min-width (mobile-first) vs max-width (desktop-first). |
| 20 | Guided build | Convert the site to mobile-first: stack everything at base, add breakpoints at 700px and 1000px; nav becomes a wrapped row on small screens (no JS menu yet; a JS hamburger comes in M3). `img { max-width: 100%; height: auto; }`. |
| 31 | Independent build | **Performance budget:** whole page ≤500 KB. Compress images in Squoosh (WebP, ≤150 KB each), add `loading="lazy"` and `width`/`height` attributes. Run Lighthouse Performance on mobile; record score before/after in README. |
| 12 | Share & reflect | Real-phone test on 2 lab Android phones (rotating) or DevTools; Glow & Grow. Exit ticket. Push. |

**Total: 85 min**

**Differentiation.**
- *Support:* a breakpoint "recipe card" with exactly two media queries to adapt.
- *Stretch:* `srcset` for two image sizes; container queries (`@container`) for cards.

**Common misconceptions.**
- Forgetting the viewport meta tag → the phone shows a tiny zoomed-out desktop page.
- "Responsive = shrink everything." → It means *re-arrange* for the space.
- Fixed widths (`width: 1000px`) → cause horizontal scrolling; prefer `max-width` and `%`/`fr`.

**Exit ticket (Gear 1):** Rewrite this desktop-first rule mobile-first: `.cards { display:grid; grid-template-columns: 1fr 1fr 1fr; } @media (max-width:600px) { .cards { grid-template-columns: 1fr; } }`

**Facilitator notes.** If students use phones for testing, it is the lab phone, not personal phones (school policy). Share the live URL as a QR code via a QR generator on the projector.

---

#### L3-C9-M2-S6 · Accessibility Audit + Mid-point Peer Check

**Objectives.** Students will be able to:
- run Lighthouse and WAVE and fix the top issues;
- make every interactive element reachable and visible by keyboard;
- give structured peer feedback using the rubric.

**Remember Ring (Gear 1):**
1. (Last session) Why mobile-first?
2. (Last week) What is a licence? Name one.
3. (4 weeks, S1) What does a skip link do?

**AI Gear:** Gear 1 for the audit; Gear 2 to *explain* a Lighthouse message the student doesn't understand (log it).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Unplug the mouse. Students try to reach their Contact link using only Tab/Enter. Many can't see where focus is. "1 in 6 people worldwide has a disability (WHO). Accessibility is not optional." |
| 10 | Teach | The POUR checklist (Perceivable, Operable, Understandable, Robust) as 8 concrete checks: alt text · contrast · `lang` · heading order · visible focus · keyboard reach · link text that makes sense alone ("View Wallet case study", not "click here") · skip link. |
| 15 | Guided build | Run Lighthouse (Accessibility) + WAVE together on one student's site (volunteer). Fix 2 issues live. Add focus styles: `:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }` and the skip-link CSS. |
| 20 | Independent build | Each student audits and fixes their own site; target Accessibility ≥90. Record before/after scores in README. |
| 20 | Mid-point peer check | Trios: each person gets 6 minutes. Peer tests on keyboard + DevTools mobile, then gives feedback on the rubric's Function and Design rows on a printed form. Owner writes 2 "Grow" items as GitHub Issues on their own repo (first taste of Issues). |
| 10 | Share & reflect | Exit ticket; push. |

**Total: 85 min**

```css
.skip-link { position: absolute; left: -999px; }
.skip-link:focus { left: 1rem; top: 1rem; background: var(--text); color: var(--bg); padding: 0.5rem 1rem; }
```

**Differentiation.**
- *Support:* fix-it cards with the exact pattern for the 5 most common Lighthouse errors.
- *Stretch:* test with NVDA end to end; add a Hindi/regional-language version of the About section with correct `lang`.

**Common misconceptions.**
- "Lighthouse 100 = fully accessible." → Tools catch maybe a third of issues; human keyboard/screen-reader testing is needed.
- `outline: none` "because it looks ugly" → removes focus for keyboard users; restyle it instead.
- Decorative images need `alt=""` (empty), not a description.

**Exit ticket (Gear 1):** Name 3 accessibility fixes you made today and who each one helps.

**Facilitator notes.** Show how to file an Issue (title + one-line description) and how to close it from a commit message: `git commit -m "Add visible focus styles (closes #2)"`.

---

#### L3-C9-M2-S7 · Build & Polish Sprint

**Objectives.** Students will be able to:
- close their open Issues and finish all must-haves;
- write a clear README with a screenshot and Lighthouse scores;
- check the site against the rubric before showcase.

**Remember Ring (Gear 1):**
1. (Last session) Why isn't Lighthouse 100 the same as "accessible"?
2. (Last week) What does `loading="lazy"` do?
3. (April) What does `alt` text describe?

**AI Gear:** Gear 2 (Tutor for hints and reviews; log every use).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Facilitator shows a 60-second "before/after" of a past student's portfolio. "Polish is what separates a project from a product." |
| 8 | Teach | Polish checklist: consistent spacing via tokens · hover/focus states · favicon · `<title>` and meta description · 404-proof links · README (what, live link, screenshot, Lighthouse scores, credits, AI-log link). |
| 15 | Guided build | Write the README together (template on screen); take a screenshot and add it with `![Screenshot of my portfolio](images/screenshot.webp)`. |
| 40 | Independent build | Close Issues; finish content; stretch features. Facilitator runs 3-minute explain-it checks with ~8 students. Gear 2 review: student may paste *their own* CSS and ask the Tutor "What could make this more consistent?", then decide what to change themselves. |
| 12 | Share & reflect | Self-check against the rubric (printed); list the one thing they'll fix before S8. Push. |

**Total: 85 min**

**Differentiation.**
- *Support:* priority list: must-have items first, ignore stretch.
- *Stretch:* add a dark-mode toggle with `prefers-color-scheme` only (no JS); add Open Graph meta tags for nice link previews on WhatsApp (no face photo in the preview image).

**Common misconceptions.**
- "README is optional." → It is the first thing a reviewer (or a college) reads.
- "More animations = better design." → Respect `prefers-reduced-motion`; less is more.

**Exit ticket (Gear 1):** Paste your live URL and the single biggest improvement you made today.

**Facilitator notes.** Spot-check AI logs today. Any CSS that looks AI-generated (unusual properties the student can't explain) → explain-it test; if the student can't explain it, they rewrite it in Gear 1 (no penalty if done honestly before showcase).

---

#### L3-C9-M2-S8 · Portfolio Gallery Walk, Rubric and Badge

**Objectives.** Students will be able to:
- present their portfolio in 60 seconds;
- give and act on Glow & Grow feedback;
- self-assess and earn *Layout Architect*.

**Remember Ring (Gear 1):**
1. (This month) Flexbox or grid for a photo gallery? Why?
2. (This month) One mobile-first rule you wrote.
3. (12 weeks, April) Three things a repo privacy audit checks.

**AI Gear:** Gear 1.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | "Tonight, your parents can open this on their phone." Set the gallery rules. |
| 10 | Final fixes | Last push; confirm the live URL loads on a lab phone. |
| 35 | Gallery walk | Half the class presents (60-sec pitch: who I am, one design choice, one accessibility fix) while the other half visits with Glow & Grow sticky notes; swap after 17 min. Facilitator completes explain-it checks and rubric observations. |
| 15 | Rubric + portfolio entry | Self-assessment on rubric; add a "What I learned" paragraph to README; update the GitHub profile README with the portfolio link. |
| 15 | Badge + reflection | Award **Layout Architect**. Whole-class reflection: "Which was harder, making it look good or making it work for everyone?" Preview August: "Your site is beautiful but it doesn't *do* anything yet. Next: JavaScript." Push. |

**Total: 85 min**

**Differentiation.** *Support:* pitch script card. *Stretch:* present a design decision trade-off (e.g. why grid over flex).

**Common misconceptions.** "Feedback = criticism." → Grow notes are gifts; turn the best one into an Issue.

**Exit ticket (Gear 1):** One Grow note you'll act on and how.

**Facilitator notes.** Record rubric levels in the tracker today. Students not yet at Lighthouse ≥90 get a 1-week window for the badge.

### M2.6 Monthly project brief

**Project:** *My Portfolio: the hub for everything I build this year*
**Gear:** 💬 Gear 2 allowed for explanations, hints and reviews of your own code; ✋ Gear 1 for all PRIMM, Remember Ring and exit tickets. No AI-written code.
**Brief:** Build and deploy a personal portfolio site, by hand, that introduces you (with a pseudonym, no personal data), lists your skills, and showcases your projects in a grid gallery. It must work on a budget phone, with a keyboard and with a screen reader.
**Must have:** semantic landmarks · one `h1`, logical headings · flexbox (nav/chips) and grid (gallery) · mobile-first with ≥1 media query · tokens in `:root` · Lighthouse Accessibility ≥90 · page ≤500 KB · README with screenshot and scores · CREDITS.md · LICENSE · ai-log.md.
**Stretch:** dark mode via `prefers-color-scheme`, Hindi/regional section with `lang`, Open Graph tags, container queries.

**Rubric**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Not live, or major layout breaks on mobile | Live; some overflow/broken links at 360px | Live; no horizontal scroll at 360px; all links work; Lighthouse A11y ≥90; ≤500 KB | As Proficient, plus Performance ≥90 on mobile and works with a screen reader end to end |
| **Concept use** (semantic HTML, flex, grid, responsive) | Mostly `div`s; fixed widths | Some semantic tags; flex or grid used with errors | Correct landmarks and heading outline; flex and grid each used where appropriate; mobile-first media queries; tokens used throughout | Explains trade-offs (flex vs grid, breakpoints); advanced features (clamp, container queries, `srcset`) used correctly |
| **Creativity / Design** | Default styles | Some styling, inconsistent | Consistent palette and type from tokens; clear visual hierarchy; personal voice | Distinctive, polished identity; thoughtful micro-details (focus states, hover, reduced motion) |
| **Process** | Few commits; no README | Some commits; partial README | Regular clear commits; Issues opened from peer feedback and closed; README with scores; credits complete | Before/after evidence of audits; peer feedback visibly acted on |
| **Responsible AI use** | See Class Overview §11 | | | |

### M2.7 Skill Badge: Layout Architect

**Criteria:** (1) portfolio live; (2) semantic landmarks + one `h1`; (3) uses both flexbox and grid correctly; (4) responsive at 360px and 1280px with no horizontal scroll; (5) Lighthouse Accessibility ≥90; (6) CREDITS.md and LICENSE present; (7) passes the explain-it test on one layout rule.

### M2.8 Digital citizenship micro-lesson (18 min, in S4): "Whose Image Is It?"

1. **Hook (3 min):** a (fictional) Class 9 student used a cricket photo from Google Images on his site and got a copyright takedown email. Was that fair?
2. **Teach (6 min):** Copyright is automatic in India (Copyright Act, 1957): someone made it, they own it. **Licences** say what you may do. Creative Commons: CC0 (anything), CC BY (credit me), CC BY-NC (credit, no money-making), CC BY-ND (no changes). Unsplash/Pexels have their own free licences. Google Fonts: mostly SIL Open Font License. Code: MIT licence = "use it, keep my name on it". Your own code is yours. Choose a licence so others know the rules.
3. **Activity (7 min):** "Licence detective": 6 cards (a Wikimedia Commons photo CC BY-SA, a Pexels photo, a movie still, a Google Font, a GitHub repo with no licence, an AI-generated image from a facilitator demo). Pairs decide: use? credit how? Discuss the AI image: who owns it, and should you label it? (Revonix rule: label any AI-generated image "AI-generated" and never use AI images of real people.)
4. **Close (2 min):** Start `CREDITS.md` now: *asset · creator · source link · licence*.

### M2.9 Parent update

> This month your child hand-built a personal portfolio website (no templates) using professional HTML and CSS. It works on mobile phones and was tested for accessibility, so people who use screen readers or keyboards can use it too. Ask them to open it on your phone and show you the "Projects" section. It will grow every month this year. We also discussed copyright: why we credit photos and fonts we use.

### M2.10 Facilitator tips & troubleshooting

| Problem | Fix |
|---|---|
| CSS changes don't show | Hard refresh (Ctrl+Shift+R); check the `<link>` path; check for a missing `}` (DevTools shows rules crossed out). |
| Live site looks unstyled but local is fine | Case-sensitive file names or `href="/style.css"` (leading slash breaks on project Pages sites). Use `style.css` or `./style.css`. |
| Horizontal scroll on phone | DevTools: find the widest element (`* { outline: 1px solid red }` temporarily); usually a fixed width or a long URL (`overflow-wrap: anywhere`). |
| Lighthouse won't run | Use an Incognito window (extensions interfere); run on the live URL. |
| Student copied a template from the internet | Kindly ask for the explain-it test; offer to rebuild from the starter. The brief says "by hand". |
| Students over-design and run out of time | Timebox design to S2; content and accessibility first. |
| Bridge (new) students fall behind | Provide the completed S1–S3 skeleton so they focus on grid/responsive; pair with a Core student. |


---

## MONTH 3: AUGUST. JavaScript Deep Dive: Apps That Remember

| | |
|---|---|
| **Month #** | M3 (Core unit) |
| **Calendar month** | August |
| **Theme** | DOM, events, arrays/objects, functions, localStorage (PRIMM; Gears 1–2) |
| **Sessions** | 8 × 85 min |
| **Driving question** | *"Can I build a study tool my classmates would actually use every day before exams, one that remembers their work even after they close the browser?"* |
| **Project / artifact** | **Study Buddy**: a to-do (homework tracker) **or** study-timer (Pomodoro) app, live on GitHub Pages, data saved in localStorage |

### M3.1 Learning outcomes

Students will be able to:
1. Select, create and change DOM elements with `querySelector`, `textContent`, `classList` and `createElement`.
2. Respond to user actions with `addEventListener` (click, input, submit, keydown) and use the event object.
3. Model data as arrays of objects and render it to the page with loops and a `render()` function.
4. Write functions with parameters and return values to organise their code.
5. Persist data with `localStorage`, `JSON.stringify` and `JSON.parse`, and explain its limits.

### M3.2 Standards mapping

| Standard | Code / unit | Where |
|---|---|---|
| CSTA 3A | 3A-AP-14 (use lists to simplify solutions), 3A-AP-15 (justify control structures), 3A-AP-16 (event-driven artifacts), 3A-AP-17 (decompose into procedures), 3A-AP-18 (create procedures), 3A-DA-10 (trade-offs in data storage), 3A-CS-03 (troubleshooting) | S1–S7 |
| CBSE 417 IX | Unit 5 Intro to Python (lists ↔ arrays, dicts ↔ objects, loops: explicit cross-language parallels); Unit 4 GenAI ethics (S4 micro-lesson) | S3, S4 |
| CBSE 402 IX | Electronic spreadsheet: array of objects as "rows and columns in code" | S3 |
| CBSE CT & AI framework | Algorithms, decomposition, abstraction (functions), debugging | All |
| NEP 2020 / NCF-SE 2023 | Computational thinking, problem solving for self and community | All |

### M3.3 Materials & tech

- VS Code / Codespaces with the **Live Server** extension (or Codespaces "Open in browser" preview); GitHub Classroom assignment `study-buddy-<pseudonym>` from template `c9-study-buddy-starter`.
- **PRIMM code cards** (printed, one per session): short snippets with "Predict" boxes.
- Chrome DevTools Console + Sources (breakpoints) + Application → Local Storage.
- MDN JS guide; javascript.info (excellent free reference, good for stretch reading).
- Revonix Tutor (Gear 2) for consenting students, with the "hint, don't write" profile.
- **Offline fallback:** everything runs locally from `index.html`; printed PRIMM cards and trace tables.

### M3.4 Key vocabulary

| Term | Meaning |
|---|---|
| DOM | The browser's live tree of the page that JS can read and change |
| Element / node | One item in the DOM tree (e.g. a `<li>`) |
| Event / listener | Something that happens (click) / a function that runs when it does |
| Array | An ordered list: `["Maths", "Science"]` |
| Object | A thing with named properties: `{ subject: "Maths", done: false }` |
| Function / parameter / return | A named, reusable block / its input / its output |
| State | The data that describes what the app looks like right now |
| Render | Turn the state into what's on the screen |
| localStorage | A small key-value store in the browser that survives page reloads |
| JSON | Text format for data: how we turn arrays/objects into strings and back |

### M3.5 Session-by-session plans

All Teach blocks this month use **PRIMM**: **P**redict (Gear 1, on paper) → **R**un → **I**nvestigate (questions on the card) → **M**odify (guided) → **M**ake (independent).

---

#### L3-C9-M3-S1 · Meet the DOM: Make the Page Change

**Objectives.** Students will be able to:
- connect a script with `<script src="app.js" defer>`;
- select elements and change text, styles and classes;
- explain the DOM as a tree the browser builds from HTML.

**Remember Ring (Gear 1):**
1. (Last month) Why does a page need the viewport meta tag?
2. (4 weeks) What is a CSS custom property? Write one.
3. (12 weeks, April) What does `git add` do?

**AI Gear:** Gear 1 for PRIMM; Gear 2 in independent build (hints only).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Open any news site, then the Console, type `document.body.style.transform = "rotate(180deg)"`. The page flips. "You just changed a website with one line. That's the DOM." (Refresh; it's only on *your* screen.) |
| 15 | Teach (PRIMM) | Card 1 below. **Predict** (2 min, paper). **Run** in the starter. **Investigate:** What does `querySelector` return if nothing matches? (`null` → error.) What's the difference between `textContent` and `innerHTML`? Why `classList.toggle` and not changing `style` directly? Draw the DOM tree of the starter on the board. |
| 20 | Guided (Modify) | Add a "Today's focus" banner: a button that cycles the banner through 3 subjects; a "dark mode" button that toggles a class on `body` (connect to M2 tokens!). |
| 28 | Independent (Make) | Add a JS **hamburger menu** to the M2 portfolio: a button with `aria-expanded` that toggles the nav on small screens. Commit to the portfolio repo. |
| 12 | Share & reflect | Two demos; exit ticket; push both repos. |

**Total: 85 min**

**PRIMM Card 1:**
```html
<h1 id="title">Study Buddy</h1>
<p class="tip">Drink water. Revise daily.</p>
<button id="go">Start</button>
<script>
  const title = document.querySelector("#title");
  const tip = document.querySelector(".tip");
  const btn = document.querySelector("#go");
  title.textContent = "Exam Mode ON";
  tip.classList.add("highlight");
  btn.addEventListener("click", () => {
    btn.textContent = "Started!";
  });
</script>
```
*Predict:* What will the heading say when the page loads? What happens when you click the button twice?

**Hamburger (Make):**
```js
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav ul");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
```

**Differentiation.**
- *Support:* the hamburger with blanks (`____.classList.toggle(____)`).
- *Stretch:* close the menu when a link is clicked or Esc is pressed (`keydown`).

**Common misconceptions.**
- Script runs before the HTML exists → `null` errors. Use `defer` or put the script at the end of `body`.
- `"#title"` vs `"title"` vs `".title"`: selectors follow CSS rules.
- "Changing the DOM changes my HTML file." → It changes the *live page* only.

**Exit ticket (Gear 1):** Predict the output: `document.querySelector("p").textContent = "Hi"` on a page with 3 `<p>`s. Which paragraph changes? (The first.)

**Facilitator notes.** This month is where AI temptation peaks. Reinforce: Predict steps and exit tickets are Gear 1, always. Students write their own code; the Tutor only hints.

---

#### L3-C9-M3-S2 · Events and Forms: Listening to the User

**Objectives.** Students will be able to:
- handle `click`, `input` and `submit` events and read `event.target`/input values;
- use `preventDefault()` on a form;
- build a form that adds an item to a list on the page.

**Remember Ring (Gear 1):**
1. (Last session) What does `classList.toggle` return?
2. (4 weeks) Which tag should wrap your site's main menu?
3. (12 weeks) What is a prototype for?

**AI Gear:** Gear 1 PRIMM; Gear 2 in Make.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | A "pocket-money splitter" demo: type an amount, it splits between 3 friends live as you type. "Every keystroke is an event." |
| 15 | Teach (PRIMM) | Card 2. **Predict** what appears after typing "Maths HW" and pressing Enter. **Run**. **Investigate:** remove `preventDefault()`: what happens and why (page reloads, the form "submits")? What is `event`? What is `.trim()` for? |
| 20 | Guided (Modify) | Add validation: ignore empty input; show a character counter that updates on `input`; clear and re-focus the box after adding. |
| 28 | Independent (Make) | Mini-app of their choice using the same pattern: **chai-order tally** (click +/- per type), **tiffin-swap list**, or **live split calculator**. Must use ≥2 event types. |
| 12 | Share & reflect | Gallery of 4 mini-apps; exit ticket; push. |

**Total: 85 min**

**PRIMM Card 2:**
```html
<form id="add-form">
  <label for="task">New task</label>
  <input id="task" autocomplete="off">
  <button>Add</button>
</form>
<ul id="list"></ul>
<script>
  const form = document.querySelector("#add-form");
  const input = document.querySelector("#task");
  const list = document.querySelector("#list");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;
    const li = document.createElement("li");
    li.textContent = text;
    list.append(li);
    input.value = "";
  });
</script>
```

**Differentiation.**
- *Support:* starter with the form and listener already wired; students only write the inside of the function.
- *Stretch:* handle `keydown` for a keyboard shortcut (`/` focuses the input); use event delegation on the `ul`.

**Common misconceptions.**
- `input` (the element) vs `input.value` (the text).
- `addEventListener("click", doThing())` → calls it immediately. Pass the function: `doThing`.
- Using `click` on the button instead of `submit` on the form → Enter key doesn't work, and accessibility suffers.

**Exit ticket (Gear 1):** Why does this break? `btn.addEventListener("click", showTip());`

**Facilitator notes.** Use `textContent`, not `innerHTML`, with user input. Say why briefly now (someone could type HTML/script into the box; XSS) and return to it in M5.

---

#### L3-C9-M3-S3 · Arrays, Objects and the Render Loop

**Objectives.** Students will be able to:
- store app data as an array of objects;
- loop over it with `for…of` and `forEach` to render the list;
- explain "state → render" and why we re-render from data instead of editing the DOM piecemeal.

**Remember Ring (Gear 1):**
1. (Last session) What does `event.preventDefault()` stop?
2. (Last session) `input` vs `input.value`?
3. (4 weeks) What does `repeat(auto-fit, minmax(200px, 1fr))` do?

**AI Gear:** Gear 1 PRIMM; Gear 2 in Make.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a school timetable as a spreadsheet (402 link). "Each row is an object, the whole sheet is an array." In 417 Python you used lists and dictionaries; JS has arrays and objects: same idea, different spelling. Side-by-side on the board. |
| 15 | Teach (PRIMM) | Card 3. **Predict** the rendered list and count. **Run**. **Investigate:** why `list.innerHTML = ""` at the start of `render()`? What does `tasks.filter(t => !t.done).length` compute? Add a task to the array in the Console and call `render()`. |
| 20 | Guided (Modify) | Add a "done" checkbox per item that flips `task.done` and re-renders; style done items with a class. Add a "subject" property and show it as a chip (M2 CSS!). |
| 28 | Independent (Make) | Data-model challenge: design the array of objects for *their* chosen app (to-do or timer). Write 4 sample objects for real Class 9 situations (Hindi revision, Science practical file, Maths Ex 2.3, SST map work). Render them. |
| 12 | Share & reflect | Pairs explain their data model to each other: "Why is this a property?" Exit ticket; push. |

**Total: 85 min**

**PRIMM Card 3:**
```js
let tasks = [
  { id: 1, text: "Maths Ex 2.3 Q1–10", subject: "Maths", done: false },
  { id: 2, text: "Hindi: Dukh ka Adhikar summary", subject: "Hindi", done: true },
  { id: 3, text: "Science practical file", subject: "Science", done: false }
];
const list = document.querySelector("#list");
const count = document.querySelector("#count");

function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    const li = document.createElement("li");
    li.textContent = `${task.subject}: ${task.text}`;
    if (task.done) li.classList.add("done");
    list.append(li);
  }
  count.textContent = tasks.filter(t => !t.done).length + " left";
}
render();
```
*Predict:* What does the counter say? Which items are crossed out?

**Python ↔ JS parallel (board):**
| Python (417) | JavaScript |
|---|---|
| `marks = [78, 85, 91]` | `const marks = [78, 85, 91];` |
| `student = {"name": "Riya", "class": 9}` | `const student = { name: "Riya", class: 9 };` |
| `for m in marks:` | `for (const m of marks) { … }` |
| `len(marks)` | `marks.length` |

**Differentiation.**
- *Support:* the render function given; students only write the data and one new property.
- *Stretch:* sort by subject (`tasks.sort((a, b) => a.subject.localeCompare(b.subject))`); filter buttons (All / Left / Done).

**Common misconceptions.**
- `tasks[1]` is the *second* item (zero-indexing).
- `const tasks = […]` means you can't change it → `const` stops *reassigning*, but you can still push/modify the array.
- Rendering by appending without clearing → duplicates appear each time.

**Exit ticket (Gear 1):** Given `const s = [{n:"A", done:true},{n:"B", done:false}]`, what is `s.filter(x => x.done).length`? What is `s[1].n`?

**Facilitator notes.** "State → render" is *the* big idea of the month and the foundation for components (M7, Alpine/Svelte). Say so: "Frameworks are just this, automated."

---

#### L3-C9-M3-S4 · Functions + Micro-lesson: Gear 2 in Practice

**Objectives.** Students will be able to:
- write functions with parameters and return values, and refactor repeated code into them;
- use the Revonix Tutor in Gear 2 to get a hint, not an answer, and log it honestly;
- explain why learning with AI can help or hurt depending on how you use it.

**Remember Ring (Gear 1):**
1. (Last session) What does "state → render" mean?
2. (Last session) Write the array index of the first item.
3. (4 weeks) What does a skip link do?

**AI Gear:** Gear 1 for teach; **Gear 2 practised deliberately** in the micro-lesson.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Two versions of the same app: one has the same 6 lines copy-pasted 4 times; one uses `addTask(text, subject)`. A bug is in the copy-pasted version: find it in all 4 places. "Functions = fix once, fixed everywhere." |
| 12 | Teach (PRIMM) | Card 4. **Predict** each `console.log`. **Run**. **Investigate:** difference between a function that `return`s and one that only `console.log`s; what is `undefined` here? |
| 18 | Digital citizenship micro-lesson | **"Gear 2 in Practice: Learning *with* AI Without Cheating Yourself"** (full plan in M3.8). |
| 15 | Guided (Modify) | Refactor the study-buddy starter into `addTask()`, `toggleTask(id)`, `deleteTask(id)` and `render()`. |
| 20 | Independent (Make) | Write `formatMinutes(seconds)` returning `"mm:ss"` (needed by timer apps) or `countBySubject(tasks, subject)` (to-do apps). Test with 3 inputs in the Console. If stuck: **one** Tutor hint, logged. |
| 10 | Share & reflect | Exit ticket; AI log check; push. |

**Total: 85 min**

**PRIMM Card 4:**
```js
function minutesLeft(totalMinutes, minutesDone) {
  return totalMinutes - minutesDone;
}
function greet(name) {
  console.log("Namaste, " + name);
}
const left = minutesLeft(25, 10);
console.log(left);
const g = greet("Kabir");
console.log(g);
```
*Predict:* What are the three lines printed? (`15`, `Namaste, Kabir`, `undefined`.)

**Sample solution (facilitator key, not shown to students):**
```js
function formatMinutes(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}
```

**Differentiation.**
- *Support:* function shell with the name and parameters written; student writes the body.
- *Stretch:* default parameters and arrow functions; write `formatMinutes` without `padStart`.

**Common misconceptions.**
- Parameters vs arguments; `return` ends the function; `console.log` is not a return value.
- Calling a function before you've defined it with `const f = () => …` (arrow functions aren't hoisted).

**Exit ticket (Gear 1):** (1) What does `minutesLeft(45, 50)` return? Is that a bug for a timer? (2) Write one good Gear 2 question for a bug you had.

**Facilitator notes.** In the micro-lesson, project a real Tutor conversation. If the gateway is down, use printed transcripts.

---

#### L3-C9-M3-S5 · Apps That Remember: localStorage + Project Kick-off

**Objectives.** Students will be able to:
- save and load app state with `localStorage`, `JSON.stringify` and `JSON.parse`;
- inspect stored data in DevTools;
- choose their Study Buddy project and write a 5-line spec.

**Remember Ring (Gear 1):**
1. (Last session) What is the difference between `return` and `console.log`?
2. (Last week) Write an object for one homework task.
3. (4 weeks) What does Lighthouse check?

**AI Gear:** Gear 1 PRIMM; Gear 2 in build.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Add 3 tasks, refresh: they vanish. "Your app has amnesia. In App Inventor you used TinyDB; in the browser we have localStorage." |
| 12 | Teach (PRIMM) | Card 5. **Predict** what's stored without `JSON.stringify` (`"[object Object]"`). **Run**, open DevTools → Application → Local Storage. **Investigate:** why `?? []`? What if someone opens it on another phone? (Not there: it's per browser, per device.) |
| 15 | Guided (Modify) | Add `save()` after every change and `load()` at start. Test: add, refresh, still there. |
| 8 | Project kick-off | Read the brief (M3.6). Choose **A: Homework Tracker** (to-do) or **B: Study Timer** (Pomodoro with subjects and session log). Write a 5-line spec in README: *Who it's for · The one job it does · Data (array of objects) · 3 features · 1 stretch.* Interview one classmate for 2 minutes (Wallet Project habits!). |
| 28 | Independent build | Start the project in the `study-buddy` repo: data model, render, add, save/load. |
| 12 | Share & reflect | Exit ticket; push. |

**Total: 85 min**

**PRIMM Card 5:**
```js
const KEY = "studybuddy.tasks";
function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}
function load() {
  return JSON.parse(localStorage.getItem(KEY)) ?? [];
}
let tasks = load();
render();
```

**Differentiation.**
- *Support:* Option A with a pre-built UI; students add save/load and one feature.
- *Stretch:* version the storage key (`studybuddy.v2`) and migrate old data; export tasks as a `.json` download.

**Common misconceptions.**
- localStorage stores only strings → objects must be stringified.
- "It's saved in the cloud." → It's only in this browser; clearing site data deletes it. Not for passwords or sensitive data.
- Calling `save()` before changing the array → saves the old state.

**Exit ticket (Gear 1):** Fill in the blanks: `localStorage.setItem("k", ______(data))` and `const data = ______(localStorage.getItem("k"))`.

**Facilitator notes.** Privacy point: localStorage is visible to anyone using that browser. On shared lab PCs, students should use the app with dummy data only.

---

#### L3-C9-M3-S6 · Build Sprint + Timers + Mid-point Peer Check

**Objectives.** Students will be able to:
- use `setInterval`/`clearInterval` (timer) or delete/edit/filter features (to-do);
- use `data-*` attributes and event delegation to handle clicks on list items;
- test a peer's app against their spec and give rubric feedback.

**Remember Ring (Gear 1):**
1. (Last session) Why `JSON.stringify` before `setItem`?
2. (Last week) What's a parameter?
3. (4 weeks) Mobile-first means writing CSS for which screen first?

**AI Gear:** Gear 2 (Tutor hints/reviews; logged).

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | A Pomodoro timer counting down from 00:05 that "dings" with a CSS flash. "Time is just an event that fires every second." |
| 12 | Teach (PRIMM) | Card 6 (timer) and Card 6b (delete via delegation), half the class each, then swap explanations. **Investigate:** what happens if you click Start twice? (Two intervals, double speed → guard with `if (timerId) return;`.) |
| 15 | Guided (Modify) | Each group adds the feature to their project, following the card. |
| 28 | Independent build | Project features. Commit at least every 15 minutes. |
| 20 | Mid-point peer check | Pairs swap URLs. Tester tries the 3 spec features + 2 "break it" tests (empty input, refresh mid-timer, 30 tasks). Writes 2 Issues on the owner's repo. |

**Total: 85 min**

*(This session ends with the peer check; the push happens during independent build and right after Issues are filed. Facilitator calls "final push" at minute 82.)*

**PRIMM Card 6 (timer):**
```js
let secondsLeft = 25 * 60;
let timerId = null;
function tick() {
  secondsLeft--;
  display.textContent = formatMinutes(secondsLeft);
  if (secondsLeft <= 0) {
    clearInterval(timerId);
    timerId = null;
    logSession(currentSubject); // push {subject, minutes:25, date} into sessions[] and save()
  }
}
startBtn.addEventListener("click", () => {
  if (timerId) return;
  timerId = setInterval(tick, 1000);
});
```

**PRIMM Card 6b (delete by delegation):**
```js
// in render(): li.innerHTML is NOT used; build a button
const del = document.createElement("button");
del.textContent = "Delete";
del.dataset.id = task.id;
del.setAttribute("aria-label", `Delete ${task.text}`);
li.append(del);

list.addEventListener("click", (e) => {
  if (e.target.matches("button[data-id]")) {
    const id = Number(e.target.dataset.id);
    tasks = tasks.filter(t => t.id !== id);
    save(); render();
  }
});
```

**Differentiation.**
- *Support:* Card features are copied by *typing*, not paste, and annotated with comments in their own words.
- *Stretch:* timer uses `Date.now()` so it stays accurate if the tab sleeps; weekly study-minutes chart with CSS bars.

**Common misconceptions.**
- `dataset.id` is a string → compare with `Number()`.
- `setInterval(tick(), 1000)` → calls once. Pass `tick`.
- Ids from `tasks.length + 1` collide after deletes → use `Date.now()` or `crypto.randomUUID()`.

**Exit ticket:** The peer-check Issues serve as today's exit evidence (facilitator reviews them).

**Facilitator notes.** Watch the clock: the peer check must start at minute 65. Browser tabs throttle timers in the background; that's why the stretch uses `Date.now()`.

---

#### L3-C9-M3-S7 · Debug, Accessibility and Polish

**Objectives.** Students will be able to:
- debug with Console messages, breakpoints and the "rubber duck" method;
- handle edge cases (empty list message, invalid input, corrupt storage);
- make dynamic updates accessible with `aria-live` and keyboard support.

**Remember Ring (Gear 1):**
1. (Last session) Why does clicking Start twice speed up a naive timer?
2. (Last week) Where in DevTools do you see localStorage?
3. (12 weeks, M1) Commit vs push?

**AI Gear:** Gear 2.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | "Bug of the day": facilitator's app crashes on load. Live debug with a breakpoint on `load()`: someone stored `"hello"` in the key; `JSON.parse` throws. |
| 10 | Teach | The debugging routine (poster): **Read the error → Find the line → Predict → console.log/breakpoint → Fix one thing → Re-test.** Rubber duck: explain your code line by line to a duck (or a partner) *before* asking the Tutor. |
| 15 | Guided | Add `try/catch` around `JSON.parse`; an empty-state message ("No tasks yet, add your first!"); `aria-live="polite"` on the counter/timer status; check Tab order and Enter/Space on all buttons. |
| 40 | Independent build | Close peer-check Issues; finish features; README (spec, screenshot, how to use, what I learned, known bugs); facilitator explain-it checks. |
| 10 | Share & reflect | Self-check against rubric; exit ticket; push. |

**Total: 85 min**

```js
function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch (err) {
    console.warn("Saved data was broken, starting fresh", err);
    return [];
  }
}
```

**Differentiation.**
- *Support:* "top 5 bugs" card with symptom → cause → fix.
- *Stretch:* write 3 tiny tests in the Console (`console.assert(formatMinutes(65) === "01:05")`).

**Common misconceptions.**
- "The error is on the line the Console says." → Often the cause is earlier; trace backwards.
- "If it works for me, it's done." → Try a fresh browser (Incognito) with no saved data.

**Exit ticket (Gear 1):** Describe one bug you fixed today: symptom, cause, fix.

**Facilitator notes.** Spot-check AI logs for vague entries ("asked AI, it helped"). Push for specifics.

---

#### L3-C9-M3-S8 · Showcase, Concept Check and Badge

**Objectives.** Students will be able to:
- demo their app and explain its data model and one function;
- complete a no-AI concept check on DOM, events, arrays and storage;
- self-assess and earn *DOM Tamer*.

**Remember Ring:** folded into the concept check today.

**AI Gear:** Gear 1.

**Flow (85 min)**

| Min | Phase | What happens |
|---|---|---|
| 15 | Concept check (Gear 1) | 8 items on paper: 3 predict-the-output, 2 fix-the-bug, 2 fill-in-the-blank (localStorage, addEventListener), 1 "explain this function". |
| 5 | Final fixes | Last push. |
| 35 | Showcase | Half-and-half gallery walk (like M2). Visitors are "beta users": they must complete one real task (add 3 homework items / run a 1-minute timer) and leave Glow & Grow. Facilitator explain-it checks. |
| 10 | Portfolio entry | Add the app to the portfolio gallery card (screenshot + link + 1 line). |
| 10 | Self-assessment | Rubric; README "What I'd do next". |
| 10 | Badge + close | **DOM Tamer** awarded. Preview September: "light month, exams first; we'll read code like detectives." Push. |

**Total: 85 min**

**Concept-check sample items:**
1. Predict: `const a = [3, 5, 8]; a.push(1); console.log(a.length, a[0]);` → `4 3`
2. Fix: `btn.addEventListener("click", save());`
3. Fill: `const tasks = JSON.______(localStorage.getItem("t")) ?? [];`
4. Explain in words what `tasks.filter(t => t.done === false)` returns.

**Differentiation.** *Support:* concept check read aloud; extra 5 minutes. *Stretch:* bonus item on event delegation.

**Common misconceptions.** "Concept check = exam." → It shows *us* what to revise in September; no marks, only levels.

**Exit ticket:** The concept check.

**Facilitator notes.** Mark the concept check by category; the weakest category becomes the first September Remember Ring theme.

### M3.6 Monthly project brief

**Project:** *Study Buddy: a tool that remembers*
**Gear:** ✋ Gear 1 for PRIMM, concept check, exit tickets · 💬 Gear 2 (Revonix Tutor: hints, explanations, reviews of your code). The Tutor must never write your code. Log every use.
**Brief:** Pick one:
- **A. Homework Tracker:** add, complete, delete and filter homework by subject; count of tasks left; saved in localStorage.
- **B. Study Timer:** Pomodoro timer (e.g. 25/5), choose a subject, log completed sessions, show total minutes per subject; saved in localStorage.

**Must have:** spec in README from a 2-minute user interview · array-of-objects state · `render()` function · ≥3 functions you wrote · ≥2 event types · save/load with `try/catch` · empty state · keyboard accessible · live on GitHub Pages · linked from portfolio · ai-log.md.
**Stretch:** filters/sorting, CSS-bar chart of weekly minutes, export JSON, Hindi/English toggle, `Date.now()`-accurate timer.

**Rubric**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Doesn't load or core feature broken | Core feature works; data lost on refresh or edge cases crash | All 3 spec features work; data persists; handles empty input/state | Robust to odd inputs and corrupt storage; stretch feature works |
| **Concept use** (DOM, events, arrays/objects, functions, storage) | Hard-coded DOM edits; no data model | Data model exists but DOM edited directly in many places | Clear state → render pattern; own functions with params/returns; correct JSON storage; passes explain-it test | Clean decomposition, delegation, no duplication; can explain trade-offs (e.g. localStorage limits) |
| **Creativity / Design** | Unstyled | Basic styling | Consistent with M2 design tokens; easy to use first time; mobile-friendly | Delightful details (progress feedback, accessible animations); designed around the interviewed user |
| **Process** | Few commits; no spec | Spec written but not followed | Spec, regular commits, peer Issues closed, README complete | Evidence of iteration from user/peer testing; known-bugs list honest |
| **Responsible AI use** | See Class Overview §11 | | | |

### M3.7 Skill Badge: DOM Tamer

**Criteria:** (1) Study Buddy live and linked from portfolio; (2) uses state → render with an array of objects; (3) saves and loads with localStorage; (4) ≥2 event types; (5) passes the explain-it test on any function; (6) AI log complete.

### M3.8 Digital citizenship micro-lesson (18 min, in S4): "Gear 2 in Practice: Learning With AI Without Cheating Yourself"

1. **Hook (3 min):** "Riya asked an AI to write her whole to-do app. It worked. Then her teacher asked her to add one feature live, in front of the class." What happened? Why?
2. **Teach (5 min):** The Gym analogy: if a machine lifts the weights for you, you don't get stronger. Research on novice programmers suggests AI help can raise completion while hiding gaps in understanding. Gear 2 = a coach, not a substitute. In 417 Unit 4 you learned GenAI's benefits and limits as a *user*; here you're a *learner* with it.
3. **Activity (8 min): Good ask / bad ask sort.** Pairs sort 8 prompt cards into "Gear 2 OK" and "Not OK":
   - OK: "My `render()` shows duplicates. Don't give code. What should I check?" · "Explain what `JSON.parse` does in simple words." · "Here's my function; is there a bug? Point to the line, don't rewrite it." · "Explain this error message: *Cannot read properties of null*."
   - Not OK: "Write a to-do app with localStorage." · "Fix my code" + whole file + "give full code" · "Write my README" · "Answer this exit ticket."
   Then each student tries one OK prompt on the Revonix Tutor with their own bug and writes the AI-log entry: *date · what I asked · what it said · what I did · did I understand it? Y/N*.
4. **Close (2 min):** Prompt privacy: never paste personal data (yours or others') into any AI. The Tutor gateway strips obvious PII, but you are the first filter.

### M3.9 Parent update

> This month your child learned JavaScript, the language that makes websites interactive, and built *Study Buddy*: a homework tracker or study timer that saves their work in the browser. Ask them to show it to you and explain what happens when they click "Add". We also practised using AI the right way: as a tutor that gives hints, never as something that does the work for them. You might ask: "When did the AI help you this month, and what did you still have to figure out yourself?"

### M3.10 Facilitator tips & troubleshooting

| Problem | Fix |
|---|---|
| "Nothing happens" when clicking | Console open? Check for a red error; `null` from querySelector (typo/selector); script loaded with `defer`? |
| `Uncaught SyntaxError` | Usually a missing `)` or `}`; VS Code bracket highlighting; format document (Shift+Alt+F). |
| Data doesn't persist on live site | Different origin from local (localhost vs github.io have separate storage); that's expected. |
| Lab PCs clear browser data at logoff | Expected; demo the persistence within a session; real use is at home. |
| Students paste AI code from home | Explain-it test; if not understood, rebuild that part in Gear 1 with support. Treat first instance as learning, not punishment; repeated instances go to the parent conversation. |
| Timer drifts or stops in background tab | Teach the `Date.now()` stretch; it's a real-world lesson. |
| Codespaces preview won't open | Use the "Ports" tab → open port 5500 in browser, or just push and test on Pages. |
| Wide spread of ability | Support: Option A with pre-built UI. Stretch: both A and B combined, or the chart stretch. |


---

## Month 4 — September: Review & Remix (Light): Code-Reading, Refactoring, AI as a User

**Sessions:** 6 × 85 min (lighter month; mostly Gear 1)
**Driving question:** *"If you can read other people's code (and AI's code) critically, how much better can you make it?"*

- **Outcomes.** Students will be able to: (1) **read and trace** unfamiliar JS/HTML/CSS and predict output without running it; (2) **refactor** a messy program (names, duplication, functions) without changing behaviour, and merge it through a pull request; (3) **evaluate** AI explanations as a *user*, spotting confident-but-wrong answers.
- **Standards.** CSTA 3A-AP-14/15 *(verify codes)* (modularise, review code), 3A-AP-22 (document), 3A-AP-23 (test and refine). CBSE AI-417 Unit 4 (GenAI benefits and limits) and Unit 1 Ethics; IT-402 digital documentation. Radar: CT, Coding, AI.
- **Materials.** Starter repo `revonix-c9-refactor` (GitHub Classroom) with 3 messy mini-programs (grade calculator, quiz, bus-fare tool); printed Code Reading Cards; GitHub PR template; paper Concept Check (20 items, Gear 1); 6 "AI said this" cards with planted errors. No new software.
- **Vocabulary.** refactor · code smell · duplication (DRY) · naming · pure function · side effect · pull request · code review · diff · regression · trace table · hallucination · confidence vs correctness.
- **Digital citizenship micro-lesson (S5, 15 min): "AI as a User: When the Explanation Is Confidently Wrong."** Pairs get 6 AI explanations of JS ideas; 2 contain errors (e.g. "`const` arrays can never change", "`==` and `===` are the same"). Students verify each against MDN or a 3-line test, then rank "how I could tell". Close: confidence is not evidence; verify, then log it in `ai-log.md`.
- **Skill Badge: Code Detective.** Merged refactor PR + at least 70% on the no-AI concept check.
- **Parent update.** "This month we slowed down and learned to read code the way a detective reads a scene. Your child improved a messy program without breaking it and practised checking whether an AI's explanation is actually right. Ask: *'Show me a line you renamed and why.'*"
- **Troubleshooting.**
  - Refactors change behaviour: require a before/after test table (3 inputs) in the PR description.
  - Students fear touching "working" code: start with renaming only; show the diff is small and reversible (`git revert`).
  - Merge conflicts in the shared repo: each student works on their own branch/folder; facilitator resolves one conflict live as a demo.

### Session plans

| Lesson ID | Objective | Flow (85 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **L3-C9-M4-S1** | Trace code by hand and predict output | 5 Remember Ring (G1: M2 flexbox, M3 events, localStorage keys) · 10 Hook: "Spot 5 bugs in 20 lines" on projector · 15 Teach: trace tables, reading top-down, finding the entry point · 30 Practice: 6 Code Reading Cards, pairs fill trace tables, then run to check (G1) · 15 Share: which prediction surprised you · 10 Reflect and log (G1) | *Support:* cards with the first trace row filled. *Stretch:* write a 6-line puzzle for another pair. | Predict the output of an 8-line loop over an array of objects. |
| **L3-C9-M4-S2** | Name code smells: bad names, duplication, giant functions | 5 Remember Ring · 10 Hook: two versions of one function, vote on which is easier to fix · 15 Teach: 5 smells (`x1`, copy-paste, 40-line function, magic numbers, dead code) with before/after; sketch `calcFare(km, isStudent)` · 30 Code review: pairs annotate the messy grade calculator, one smell per issue (paper, G1) · 15 Rank the top 3 fixes · 10 Exit (G1) | *Support:* smell checklist. *Stretch:* find a smell in own M3 app. | Name 2 smells in a 6-line snippet and say how to fix each. |
| **L3-C9-M4-S3** | Refactor safely: test table first, small commits | 5 Remember Ring · 10 Teach: write the before/after table first; one commit per change · 10 Demo: extract `getDiscount()` from the bus-fare tool, rerun the table (G1) · 40 Build: refactor own copy of mini-program #1 (rename, extract, de-duplicate), commit after each step · 10 Tutor window (G2): "Which smell is in lines 12-20? Don't rewrite it." Log it · 10 Share a diff | *Support:* renaming plus 1 extraction only. *Stretch:* replace a long `if/else` chain with an object lookup. | One refactor you made, and the test that proves behaviour is unchanged. |
| **L3-C9-M4-S4** | Open a pull request and review a peer's | 5 Remember Ring · 10 Teach: branch, PR, review, merge; kind and specific comments (Glow & Grow for code) · 15 Open PR from own branch with template (what, why, test table) · 30 Peer review: each student reviews 1 PR with 2 inline comments and approve or request-changes · 15 Respond, fix, merge · 10 Reflect (G1) | *Support:* comment sentence starters. *Stretch:* review a second PR and spot a regression. | Write one helpful review comment about a classmate's unclear variable name. |
| **L3-C9-M4-S5** | Judge AI explanations as a user | 5 Remember Ring · 15 Micro-lesson: AI as a User (above) · 15 Teach: how LLMs predict text, why they hallucinate, how to verify (docs, run it, ask for sources); link to 417 Unit 4 · 30 Activity (G2): pick an unfamiliar snippet from mini-program #2, ask the Tutor to explain it, check each claim, log right/wrong · 10 Share · 10 Prepare for the concept check | *Support:* teacher-chosen snippet. *Stretch:* write a prompt that makes the Tutor more cautious and test it. | One claim an AI could get wrong about your code, and how you would check it. |
| **L3-C9-M4-S6** | Present the refactor; pass the concept check | 5 Remember Ring · 25 No-AI Concept Check (G1, paper, 20 items: tracing, smells, git, DOM, arrays) · 10 Self-check of answers · 30 Refactor showcase: 2-minute before/after walkthrough plus explain-it test on 3 lines · 10 Badge decisions and Glow & Grow · 5 Preview M5: APIs | *Support:* oral version of the check. *Stretch:* explain a trade-off in one refactor. | One habit from this month you will keep when coding at home. |

### Monthly project brief: "Refactor Challenge"

Take one of the three messy programs (or your own M3 app). In one week, make it readable and safe to change **without changing what it does**. Deliver: a PR with at least 5 small commits, the before/after test table, a short `REFACTOR.md` (smells found, changes made, what you left alone) and your `ai-log.md`. Gear 2 for explanations only; no AI-written code.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (behaviour preserved) | Behaviour broken; no test table | Mostly works; table incomplete | All table rows pass; no regressions | Adds edge-case rows; finds and documents a bug in the original |
| **Concept use** (smells, functions, naming) | Cosmetic changes only | Some renames/extractions; duplication remains | Clear names; duplication removed; each function does one thing | Elegant decomposition; justifies each change and what was left alone |
| **Process** (commits, PR, review) | One giant commit; no PR | PR opened; vague description | Small commits; PR with test table; helpful peer review | Review improved a peer's PR; follow-up issues filed |
| **Responsible AI use** | AI-written code found or log missing | Log vague; wrong AI claim unnoticed | Log complete; claims verified; passes explain-it test | Records where the Tutor was wrong and how it was verified |


---

## Month 5 — October: APIs & Async, plus Festival Hack

**Sessions:** 7 × 85 min (Festival Hack in S6-S7, timed to Diwali/Navratri week where possible)
**Driving question:** *"How does my page get live information from the world, and what do I owe the people who share it?"*

- **Outcomes.** Students will be able to: (1) **explain** requests, responses, status codes, JSON and why `fetch` is asynchronous; (2) **build** a page that fetches an open API with `async/await`, renders loading, success and error states, and credits its source; (3) **protect** keys, location and users' data (public keys vs secrets, permission prompts).
- **Standards.** CSTA 3A-NI-04 *(verify codes)* (network security), 3A-AP-13/18 (programs using APIs and procedures), 3A-DA-11 (data), 3A-IC-24/28 (equity, IP). CBSE AI-417 Unit 1 (ethics) and data topics; IT-402 Unit on web and data. Radar: Coding, CT, Entrepreneurship.
- **Materials.** Starter `revonix-c9-api-starter`; open APIs needing no secret: Open-Meteo (weather), Open-Meteo Air Quality (AQI), Nager.Date (holidays), a local JSON file as offline fallback; DevTools Network tab; a "Hack Kit" of themes, judging card and QR sheet; pre-saved JSON responses for each API so the lab works offline. Any API needing a key goes through the Revonix proxy (no keys in student code).
- **Vocabulary.** API · endpoint · request · response · HTTP method · status code (200, 404, 429, 500) · JSON · query parameter · `fetch` · Promise · `async/await` · `try/catch` · rate limit · CORS · API key · attribution · geolocation · permission prompt.
- **Digital citizenship micro-lesson (S4, 15 min): "Keys, Data and Your Location."** Show a leaked key commit in a sandbox repo and how bots find it in seconds. Sort 8 cases into "safe to publish" (public API URL, city name) vs "never publish" (secret key, home address, live GPS). Practise reading a permission prompt before clicking Allow. Close: use the nearest-city dropdown rather than exact location; never commit a key; rotate if leaked.
- **Skill Badge: API Alchemist.** Live data app that fetches, handles errors (offline, bad city, 429), and credits its data source.
- **Parent update.** "This month your child learned how websites get live data from the internet and built an app showing the weather and air quality of our city. We also talked about keeping passwords, keys and location private. Ask: *'What does your app show when the internet drops?'* Our Festival Hack is a friendly 2-session build challenge on a festival theme."
- **Troubleshooting.**
  - `undefined` in the page: log the response and read the shape; the data is usually nested (`data.hourly.temperature_2m`).
  - CORS error: the API does not allow browsers; choose another API or use the facilitator proxy. Not a student bug.
  - Lab firewall blocks the API: switch to the pre-saved JSON files; the code is identical except for the URL.

### Session plans

| Lesson ID | Objective | Flow (85 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **L3-C9-M5-S1** | Read an API: requests, responses, JSON, status codes | 5 Remember Ring (G1: PR flow, array of objects, `JSON.parse`) · 10 Hook: open an Open-Meteo URL in the browser; students guess what each field means · 15 Teach: client/server, URL anatomy, query params, JSON, status codes · 30 Guided: DevTools Network tab, change `latitude`/`longitude` in the URL, read the JSON; fill a "field decoder" sheet (G1) · 15 Pair quiz: match status codes to situations · 10 Reflect | *Support:* decoder sheet pre-labelled. *Stretch:* find the endpoint that returns the last 7 days. | What does a 404 mean, and who made the mistake? |
| **L3-C9-M5-S2** | Fetch data and render it with async/await | 5 Remember Ring · 10 PRIMM Predict on 8 lines of `fetch` code (G1) · 15 Teach: Promise as "a ticket for later", `await`, why the page does not freeze · 35 Build: `getWeather(lat, lon)` that fetches and prints temperature in the page; render with the M3 `render()` pattern · 10 Tutor window (G2): "Why is my value `Promise {pending}`? Hint only." Log it · 10 Share | *Support:* skeleton with TODO comments. *Stretch:* show feels-like and wind. | Why is `await` needed before `fetch(...)`? |
| **L3-C9-M5-S3** | Handle loading, error and empty states | 5 Remember Ring · 10 Hook: unplug Wi-Fi and watch a broken app · 15 Teach: `try/catch`, `response.ok`, loading text, friendly error copy, retry button · 40 Build: add loading spinner, error message, "city not found" and a Retry button; test with DevTools "Offline" · 10 Peer break-it test: classmate tries to crash it · 5 Log | *Support:* error-state template. *Stretch:* cache last good result in localStorage. | List 3 things that can go wrong with a fetch and your message for each. |
| **L3-C9-M5-S4** | Pick a city, protect keys and location, credit sources | 5 Remember Ring · 15 Micro-lesson: Keys, Data and Your Location · 10 Teach: data-source credit line, licence of the API, rate limits · 35 Build: city dropdown (Delhi, Mumbai, Chennai, Kolkata, your town) with fixed lat/long; AQI category text with colour *and* label (accessibility); credit footer · 10 Peer review via Issue · 10 Plan AQI/weather project | *Support:* two cities. *Stretch:* geolocation with a clear permission message and fallback. | What would you never put in a public repo, and why? |
| **L3-C9-M5-S5** | Mini-app: air quality and weather for your city (build) | 5 Remember Ring · 10 Teach: wireframe the page, units, AQI bands (Good to Severe), plain-language advice · 55 Build sprint: cards for temperature, AQI, a 3-day forecast list rendered from an array · 10 Mid-point peer check (checklist) · 5 Log | *Support:* use pre-saved JSON. *Stretch:* chart the next 24 hours with CSS bars. | One fix from your peer check and how you will do it. |
| **L3-C9-M5-S6** | Festival Hack, Part 1: team up and build | 5 Warm-up (G1) · 10 Hook: reveal festival themes (e.g. "Safer Diwali air", "Garba night forecast", "Local mela finder"); form teams of 2-3 · 10 Plan: user, API, one core feature, a Hack Card · 50 Build (G2 Tutor allowed for hints, logged) · 10 Stand-up: each team states "done / next / blocked" | *Support:* provided theme starters with a working API. *Stretch:* combine two APIs. | What is your team's one core feature for tomorrow? |
| **L3-C9-M5-S7** | Festival Hack, Part 2: ship, share and badge | 5 Warm-up · 35 Build and deploy to GitHub Pages; credit sources; README with "What users can do" · 20 Demo fair: 90-second demos, judges' card (usefulness, polish, safe data use, teamwork) · 10 Explain-it test per team (3 lines each) · 15 Badges, Glow & Grow, month reflection | *Support:* demo from the local build if deploy fails. *Stretch:* invite the school's eco club or staff to try it. | One thing your app teaches a user and one thing it taught you. |

### Monthly project brief: "My City Dashboard" (AQI/weather) + Festival Hack

Build a live page for your city: current weather and air quality, a list of upcoming hours or days, a loading state, an error state, a credit footer and a note on what the data means. Festival Hack teams extend it (or build a themed API app) over two sessions. Deliver: deployed URL, repo with README, `ai-log.md`, and a short "data source and limits" note. Gear 2 only; no keys in code.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Fetch fails or nothing renders | Data shows on the happy path only | Fetches, renders, handles loading, errors and an invalid city | Retry, caching or second API; works offline with a graceful message |
| **Concept use** (async, JSON, fetch) | Hard-coded values copied from the response | `fetch` used but `await`/`try-catch` misused | Correct async functions; JSON navigated cleanly; state to `render()` | Reusable `getJSON` helper; explains the event loop at a simple level |
| **Creativity / Design** | Raw values dumped | Basic cards; colours without labels | Clear hierarchy; AQI colour plus text; mobile-friendly | Designed for a real user (e.g. a parent deciding on a morning walk); delightful touches |
| **Process** (and data ethics) | No credits; key or location exposed | Credit present but incomplete | Source credited; no secrets in repo; peer Issue closed | Documents API limits, licence and privacy decisions |

**Hand-off to Month 6.** Students can now build front-ends that read live data, handle failure, and respect keys and privacy. November changes the question from *"how do I build it?"* to *"what should I build, and for whom?"*: they leave the keyboard to interview real users and design in Figma, and the October fetch skills return in January with Supabase.
