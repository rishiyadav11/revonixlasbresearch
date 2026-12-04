# Agent 4b: Curriculum Audit, Classes 8–12

*Product and Curriculum Researcher (Classes 8–12) · Phase 1 notes · 2026-12-04*
*What this covers: `curriculum/00-framework.md`, `curriculum/README.md`, `curriculum/00-research/{builder-classes-6-8,creator-classes-9-10,founder-classes-11-12}.md`, the five class folders for Classes 8–12, and the workbooks in `book/class-08` to `book/class-12` (plus `book/shared/*`). I read the research briefs, the framework and every class overview in full. I read at least one full month per class in depth: Class 8 M4 and M5, Class 9 overview and M8, Class 10 overview and M1, Class 11 overview and M2-S6, Class 12 overview and M2-S5. For everything else I relied on the headings. Where a claim depends on a heading I did not read in full, I say so.*

---

## 1. Executive summary

1. **Classes 8–12 are a single software-and-startup track, not a broad STEM programme.** The ladder runs from web publishing and IoT (Class 8), to full-stack web plus product design (Class 9), to LLM-powered apps (Class 10), to supervised paid client work (Class 11), to running a startup (Class 12) (`00-framework.md` §1, §7).
2. **The lesson plans are deep and professional.** Every session has a lesson ID, a timed flow, Remember Ring questions, differentiation, misconceptions and an exit ticket. Each month adds a project brief, a rubric, a badge, a parent update and troubleshooting notes (`00-framework.md` §8). Most class files are 160–250 KB of markdown.
3. **Hardware almost disappears after Class 8.** The ESP32/IoT strand shows up 75 times in the Class 8 files, twice in Class 9 (an optional reuse) and zero times in Classes 10–12 (my grep counts). There is **no physics, chemistry or biology linkage in Classes 8–12** (zero hits), **no robotics** and **no 3D printing**.
4. **Board-exam awareness is designed in for Classes 10 and 12:** front-loaded calendars, a Founder Lite track for JEE/NEET students, and capstones that double as CBSE 417 and 066 project work. **Class 11 has no JEE/NEET accommodation**, even though it asks for 6–8 hours a week and real client deadlines.
5. **For a licensed, animated-video-plus-worksheet product, Classes 8–10 can be reused in large part. Classes 11–12 mostly cannot.** Classes 11–12 depend on Revonix Studio paid clients, adult Studio Leads, mentors and a proprietary AI Gateway. That is a services business, not content.
6. **The workbooks are finished, print-ready products:** 10–11 units, about 100 exercise pages with answer keys, about 130-page PDFs. There are **no teacher-guide HTMLs for Classes 8–12**. In the repo they exist only for Classes 3 and 6.

---

## 2. Class-by-class profile

### 2.1 Summary table

| | Class 8 *Shipper* | Class 9 *Full-Stack Designer* | Class 10 *AI Product Builder* | Class 11 *Studio Apprentice → Paid Freelancer* | Class 12 *Founder Sprint* |
|---|---|---|---|---|---|
| Level | Builder (6–8) | Creator (9–10) | Creator | Founder (11–12) | Founder |
| Theme / motto | "If it isn't live, it isn't shipped": publish, connect, integrate | "Build for the Web, Design for People" | "Ship an AI Tool That Matters" | "Under-promise, over-deliver, write it down" | "Make something people want, and prove it with evidence" |
| Calendar | Standard (Apr, May Module, Jul–Mar) | Standard | **Board** (Apr–Dec, Jan async; nothing Feb–Mar) | Standard | **Board** |
| Sessions | 68 numbered + 8 May = 76 | 68 + 8 May = 76 | 68 (M10 = 4 async) | 68 + 8 May = 76 | 68 (M10 async) |
| Session length | 70 min, 2/week | 85 min, 2/week | 85 min, 2/week (summer: 4/week for 2 weeks) | 90-min Studio + 60-min Client/Mentor check-in | 90-min Studio + 60-min Mentor check-in |
| Core tools | Git/GitHub Pages, HTML/CSS/JS, MIT App Inventor + CloudDB/Firebase, ESP32 (Arduino C++), Wokwi, Figma/Penpot, supervised ChatGPT/Gemini | VS Code/Codespaces, semantic HTML/CSS, JS (DOM, fetch), public APIs, Figma, Alpine/Svelte (React stretch), Supabase, Netlify/Vercel, Revonix Tutor (Gear 2) | Netlify serverless functions, **Revonix AI Gateway** (LLM text, JSON, vision), Supabase RAG, Figma, Gear 3 AI pair-programming | GitHub PR workflow, Figma, Vercel/Netlify, Notion/Trello, Lighthouse/axe, approved AI tools | Supabase, Vercel/Netlify, PostHog/Umami analytics, Sheets/Looker, Canva, Tally/Forms |
| Hardware | ESP32 kit about ₹1,500–1,800 per kit (1:2); soldering stations in M7–M8 | None (optional reuse of the Class 8 ESP32) | Phone camera only | None ("No hardware kits") | Low-end Android test phone per team |
| Signature output | Public portfolio with 3 artifacts: site + cloud app + ESP32 gadget, integrated capstone | Deployed full-stack team web app (login + live data) | Live AI capstone used by ≥10 real users; doubles as the CBSE 417 project | 2 delivered client projects, case study, deck v1, Blue Ocean pitch video | MVP with real users, metrics, deck v2, Demo Day pitch, portfolio v2 |
| Assessment | Skills radar, no marks; 40/15/15/10/20 weights; 5-criterion rubric incl. Responsible AI | Same + "explain-it" oral test | Same + 5-min viva, 417 packaging | Founder weights: client delivery 35, professional 15, startup evidence 25, pitch 15, portfolio 10; never graded on revenue | Same Founder weights; "users are the client" |
| Workbook | `book/class-08`: 11 units, 99 exercise pages, 12 reading pages, 130-page PDF | `book/class-09`: 11 units, 99 pages, 130/131-page PDF | `book/class-10`: 10 units, 100 pages, 131-page PDF | `book/class-11`: 11 units, 99 pages, 131-page PDF | `book/class-12`: 10 units, 100–101 pages, 130-page PDF |

Sources: class overviews in each `months-01-05.md` (Class 8 "CLASS OVERVIEW §1, §4, §7"; Class 9 "§4, §5, §7"; Class 10 "Tools & kit list", "The 10-month arc"; Class 11 "Session cadence", "Tools & kit list"; Class 12 "Session cadence", "Tools & kit list"). Page counts come from `grep -c "page("` / `"ans:"` on `book/class-NN/units/*.js` and `pdfinfo`.

### 2.2 Month-by-month unit titles (plans vs workbook)

| Month | Class 8 | Class 9 | Class 10 | Class 11 | Class 12 |
|---|---|---|---|---|---|
| Apr | Hello, Internet → WB "First Push" (Git, Pages) | Wallet Project + deploy day 1 → "Day-One Deployer" | LLM fundamentals, gateway → "Gateway Unlocked" | Studio Onboarding → "Studio Onboarding" | Sprint kick-off, Idea Lock → "Idea Lock" |
| May | May Module: README & Wireframe Camp → "Git & Design Basics" | Design & Data Camp → "Evidence Collector" | Summer Intensive A: JSON micro-tools → "JSON Wrangler" | Studio Tech Bootcamp → "Template Smith" | Intensive A: build MVP → "MVP Shipped" |
| Jun | — | — | Intensive B: vision + chains → "Vision Builder" | — | Intensive B: launch, metrics → "Launch Pilot" |
| Jul | Portfolio Site v1 → "Responsive Portfolio" | Modern HTML/CSS → "Layout Architect" | Capstone Discovery (SDG, interviews) → "Problem Finder" | Client Craft (scoping, pricing) → "Client Craft" | Traction/iteration → "Iteration Engine" |
| Aug | Cloud Apps (App Inventor + CloudDB) → "Cloud Apps" | JS Deep Dive → "DOM Tamer" | Core feature + RAG → "Grounded Builder" | First Paid Project: discovery → "Discovery Pro" | GTM, Startup India, 066 Business Plan → "GTM Scientist" |
| Sep | Review & Remix (prompts, deepfakes, code review) → "Truth, Prompts & Code Review" | Review & Remix → "Code Detective" | Evaluation/red-team → "Red Teamer" | Build sprints + contracts/IP → "Sprint Keeper" | 066 Market Survey, deck v2 → "Market Mapper" |
| Oct | IoT with ESP32 + Festival Hack → "IoT with ESP32" | APIs & Async + Festival Hack → "API Alchemist" | Build sprint, privacy, a11y → "Beta Shipper" | Build, QA, client demo → "QA Guardian" | Pitch season → "Pitch Ready" |
| Nov | Connect Everything → "Connect Everything" | Product Design (Figma, usability) → "User Whisperer" | Ship to ≥10 users → "Real-User Ready" | Delivery & handover → "Shipped & Handed Over" | Portfolio v2, college apps → "Portfolio Pro" |
| Dec | Blueprint, Solder, Showcase → "Blueprint & Solder" | Components + Showcase → "Component Crafter" | Demo Day + 417 packaging → "Demo Day" | Customer discovery (30 interviews) → "User Whisperer" | Revonix Demo Day, Diamond Challenge → "Demo Day" |
| Jan | Integrated capstone → "Ship It" | Supabase team sprint → "Full-Stack Builder" | Async maintainer mode → "Maintainer Mode" | BMC + smoke test → "Smoke Tester" | Async handover → "Handover & Alumni" |
| Feb | Final Demo Day → "Demo Day" | Ship & Demo Day → "Ship It" | — | Deck v1, Blue Ocean, Demo Day → "Demo Day" | — |
| Mar | Portfolio polish → "Level Up to Creator" | Case study → "Case Study" | — | Portfolio v1 + Class 12 teams → "Portfolio & Team" | — |

Sources: `00-framework.md` §7; month headings (`^# MONTH`, `^## Month`) in each class file; `unit({ title: … })` calls in `book/class-NN/units/units-{a,b}.js`. Workbook units line up 1:1 with plan months, including May/June.

### 2.3 Format of a session (what the plans actually contain)

- **Full-form months** (e.g. Class 8 M2 "Portfolio Site v1", Class 10 M1, Class 11 M2, Class 12 M1–M2) have one section per session. Each section carries objectives, 3 Remember Ring questions tagged by look-back interval, a minute-by-minute flow table that adds up to the session length, worked code, differentiation, misconceptions, an exit ticket and facilitator notes. Example: `class-10-ai-product-builder/months-01-05.md` → "LCR-C10-M01-S01 · Welcome, Builders" opens with an unplugged "Next Word" game, then a tokenizer comparison of English, Hindi and JS, then "Break the predictor" pairs work.
- **Compact months** (light months and some later months: Class 8 M4–M5 and M8–M10, Class 9 M8–M10, Class 12 M3–M5 and M8–M10) use one table row per session: objective, timed flow, support/stretch and exit ticket (`curriculum/README.md`, "Note on detail level"). Even these are specific. Class 8 M5-S5, for instance, plants four named faults: wrong pin, missing `server.handleClient()`, a 5 GHz SSID and a blocking `delay`.
- **Indian context is everywhere:** Diwali/rangoli Festival Hacks, a "₹8,000 phone" design constraint, kirana/tiffin/canteen projects, Hinglish system prompts, INR pricing exercises (Class 11 M2-S6 "Ghar Ka Swaad" priced at ₹14,500 + GST).
- **Safety and legal scaffolding is unusually thorough:** DPDP consent packs, age gates (GitHub/ChatGPT 13+, Claude.ai 18+), Wi-Fi secrets in `.gitignore`, soldering ratio of 1 adult to 4 students, the minor-contract rule (Indian Contract Act s.11), honoraria paid into minor bank accounts (Class 11 "Revonix Studio operating model", rules 1–13).

---

## 3. Depth and quality assessment

| Dimension | Rating | Evidence |
|---|---|---|
| Pedagogical structure | **Strong** | Use→Modify→Create, PRIMM, spaced Remember Ring, Glow & Grow, exit tickets in every session (`00-framework.md` §4) |
| Technical currency (2026) | **Strong** | Supabase RLS, serverless functions, structured JSON output, vision input, simple RAG, golden-set evals, red-teaming (Class 10 M2–M6) |
| AI pedagogy | **Strong, distinctive** | "Three Gears" (no AI / tutor / pair programmer with an explain-this-line oral check), mandatory AI logs, line-level `// AI#n` annotation (Class 8 §5; Class 9 §6; Class 10 "Three Gears") |
| Assessment design | **Strong, AI-resilient** | Live modification plus a 5-minute viva on every capstone; no marks; skills radar |
| Internal consistency | **Good, minor slips** | Class 9 badge 6 is "User Whisperer" in the overview §10 but "User-Tested" in Part B §6.8. "User Whisperer" is reused as Class 11's M7 badge. The Class 8 workbook's u1 photo caption describes a robotics championship on a Git page (`book/class-08/units/read.js`, unit 1) |
| Facilitator readiness | **Plans are strong, delivery depends on unbuilt infrastructure** | Class 9–12 rely on the **Revonix AI Gateway / Tutor / Lab Console** (`gateway.revonix.in`, `lab.revonix.in/console`). The Class 10 overview says to "confirm field names against the live gateway docs" and marks it *(Revonix-hosted)*. Nothing in these files shows it is already built. Class 8 M6+ needs a Revonix-administered Firebase project per school |
| Teacher support material | **Gap** | No teacher guide for Classes 8–12 in `book/` (only `class-3-teacher-guide.html`, `class-6-teacher-guide.html`) |
| Verification flags | **Honest** | Many *(verify)* notes: CSTA 2017 vs 2026 codes, Figma age route, gateway cost estimates, 417 portfolio counting "confirm with the school's 417 teacher" |

**Verdict:** this is high-quality, practitioner-level material, closer to CS50, Odin or Code.org CSP than to typical Indian coding-class content. The ceiling is high, maybe too high (see §4).

---

## 4. Realism for CBSE/state-board students in Classes 9–12 (honest view)

**Where the design is realistic:**
- Class 10 and 12 calendars avoid Feb–Mar entirely. They push heavy work into May–June intensives, cap homework at 20 minutes, and allow 2 missed sessions in exam weeks with no penalty (Class 10 "Board-exam-aware design"; Class 12 "Session cadence", workload cap ≤6 h/week in term).
- Overlap with board work is deliberate. The Class 10 capstone is packaged as the **CBSE 417 SDG project**, with ≥5 portfolio activities and viva practice (Class 10 "How the capstone doubles as the CBSE 417 project"). Class 12 produces the **CBSE 066 Business Plan and Market Survey** from startup work (Class 12 standards table, M5, M6). Class 10's micro-tools (summariser, quiz generator) are pitched as tools for board revision.
- Founder Lite (≤3 h/week, check-ins only, done by August) for JEE/NEET students (Class 12 "Founder Lite track").

**Where it is not realistic, or is a risk:**
1. **The time load is high for a board-year audience.** Class 10 asks for 68 × 85-minute sessions, roughly 96 hours, with 16 of them in summer. Class 11–12 ask for 6–8 h/week including async work. Most Indian families in Classes 9–12 put tuition and coaching first. Expect heavy attrition outside elite private schools.
2. **Class 11 has no exam-track carve-out.** Class 11 is when JEE/NEET coaching usually starts, and the Class 11 files never mention JEE, NEET or coaching (grep: 0 hits, apart from a "coaching centre" client example). The only protection is an exam blackout and an hours cap (operating model rules 3–4).
3. **The 417 and 066 link only helps students who take those subjects.** CBSE 417 is an optional skill subject, and 066 is an elective most science-stream students do not take. The Class 10 plan itself says, "Your school AI teacher decides what counts for your 417 marks, not Revonix." The value disappears for state-board students. State boards are mentioned only as a configurable calendar (`creator-classes-9-10.md` §9).
4. **The prerequisites stack up.** Class 10 assumes Class 9's Supabase and fetch skills, and Class 11 assumes Class 10's gateway skills. Lateral entrants get "Bridge Packs", but the research brief expects 20–30% new joiners in Class 9 (Class 9 overview §2). In a school-licensing model, almost every Class 9–12 student would be a lateral entrant in year one.
5. **The infrastructure assumes a well-resourced lab:** 1 laptop per student, ≥2 Mbps per student, GitHub accounts (13+), Netlify/Supabase org setups, a separate 2.4 GHz IoT router, and facilitators who can debug RLS policies and serverless functions. That is not the profile of a typical CBSE or state-board school lab.
6. **Classes 11–12 depend on Revonix running a supervised agency.** That means paid or pro-bono clients, adult Studio Leads at a ratio of ≤15 students per mentor, contracts, GST and honoraria. The plan itself admits clients may run short ("If there aren't enough paid clients … pro-bono or 'Studio internal' clients"). A school cannot license this.

**Bottom line:** Class 8 is realistic for good private schools with ATL labs. Class 9 is realistic as an elective or after-school club. Class 10 is realistic only as a summer-heavy premium programme for motivated students. Class 11–12 are realistic only for a small, self-selected, mostly urban cohort aiming at liberal-arts, design or overseas admissions (the Founder brief says JEE/CUET admissions "largely ignore portfolios", `founder-classes-11-12.md` §6).

---

## 5. How focused it is: coding/product/entrepreneurship vs broad STEM

| Strand | Class 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|
| Coding (web/JS/C++) | High | Very high | Very high | High | Medium |
| AI (building with LLMs) | Low (AI literacy, prompts) | Low (tutor use) | **Very high** | Low | Low |
| Product/UX design | Medium | High | High | High | High |
| Entrepreneurship/business | Low | Low | Low–Med (SDG, users) | **Very high** | **Very high** |
| Electronics/IoT | **High** (ESP32, sensors, soldering) | Optional | None | None | None |
| Robotics | None | None | None | None | None |
| 3D printing/CAD fabrication | None | None | None | None | None |
| Physics/Chemistry/Biology linkage | None | None | None | None | None |
| Maths linkage | None explicit | Incidental (spreadsheet, data) | Incidental (token cost arithmetic; "maths stays in JS") | Business arithmetic (066) | Business arithmetic, unit cost, break-even (066) |

Evidence: grep counts over each class folder for `physics|chemistry|biology` (0 in all), `3D print` (0), `robot` (1 in Class 10, inside an eval test case), `Arduino|ESP32` (75 / 2 / 0 / 0 / 0). The Class 8 standards map to CBSE skill modules (Coding, AI, Data Science) and the ATL Physical Computing module, but not to NCERT Science (Class 8 overview §6). The Explorer level does map to NCERT Maths and Science chapters (`00-framework.md` §7, Explorer preamble). That practice stops at Class 8.

**Conclusion:** from Class 9 on this is a **computing + product + entrepreneurship** curriculum. It is not STEM in the sense a school principal or a state STEM mission would use the word.

---

## 6. Alignment with CBSE subject codes

| Code | Mentioned? | Where / how |
|---|---|---|
| **417 AI (Class 9–10)** | Yes, extensively (31 hits in Class 9, 76 in Class 10) | Class 9 overview §8 maps 417 Units 1, 2, 4, 5 to Revonix months "without re-teaching". Class 10 maps Units 1, 2, 3, 5, 6 and packages the capstone as the 417 project (`creator-classes-9-10.md` §2.1) |
| **402 IT (Class 9–10)** | Yes | 402 database → Supabase bridge lesson (Class 9 M8; Class 10 M5-S3) |
| **843 AI (Class 11–12)** | **Barely: one passing mention** | Class 12 standards table: "AI 843 (responsible AI, evaluation) without re-teaching". **No 843 mapping in Class 11, and no unit-level alignment** |
| **083 CS (Class 11–12)** | One passing mention | Class 12 standards: "Reinforces CS 083 (Python/SQL…)" |
| **802 IT / 803 Web Application (Class 11–12)** | Passing | Class 11 standards summary; Class 12 (802) |
| **066 Entrepreneurship (Class 11–12)** | Yes, strong | Class 11 (14 hits), Class 12 (37 hits): Business Plan (M5), Market Survey (M6) |
| CBSE CT & AI framework (Classes 6–8, 2026-27) | Yes (Class 8) | Class 8 overview §6, mapped to strands "when the school requests a mapping sheet" |

**Gap:** a Class 11–12 product licensed to CBSE schools should map to **843 (AI)** and **083 (CS, Python)**. Those are the subjects schools actually timetable. The current Founder plans use JS rather than Python, and Python is nearly absent from Classes 8–12 (5 hits in Class 9, all as "Python ↔ JS parallels").

---

## 7. Reusability for the new strategy (AI-generated animated cartoon video + worksheets + activities, licensed to schools)

### 7.1 Reuse matrix

| Asset | Reuse potential | Why |
|---|---|---|
| Class 8 plans + workbook | **High** | Concept-rich, visual topics (Git, responsive design, deepfakes, IoT, data flow). Hardware parts can run simulator-first in Wokwi, as the plan already does |
| Class 9 plans + workbook | **High** | Web, design thinking and API concepts explain well on video. Live coding parts become guided labs |
| Class 10 plans + workbook | **Medium–High** | The LLM concept units (tokens, temperature, system prompts, hallucination, RAG, bias/red-teaming) are excellent video material and map to 417. The build parts depend on the gateway and Netlify |
| Class 11 plans + workbook | **Low–Medium** | Concept units (estimation, pricing ethics, contracts/IP, DPDP, code review, QA) can become videos. The core (real client delivery) cannot |
| Class 12 plans + workbook | **Medium** for content, **low** for format | Lean startup, MVP, metrics, GTM ethics, pitching and Startup India literacy make good animated lessons and fit 066. The live startup sprint needs mentors |
| Workbooks (`book/class-NN`) | **High as worksheet seed** | Each page is a self-contained exercise: true/false, matching, tables, code gaps, `ans:` answer keys, a learning question per unit. The data lives in JS (`unit({…})`, `page({…})`), so it can be machine-converted into worksheet banks. PDFs are already print-ready (130–131 pp) |
| Shared engine (`book/shared/wb-engine.js`, `book-parts.js`, `maker.js`, `founder.js`) | **High** | A reusable HTML → PDF workbook generator with CODE, BROWSER, PHONE, CIRCUIT, CHAT mockup helpers. Note: all five 8–12 books delete the per-level `head`/`opener` for "One Revonix look", and `creator.js` (`setupCreator`) is not called by the Class 9 or 10 books |
| Indian scenarios, story hooks, misconceptions lists | **High** | Ready-made scripts for animated lessons ("The ₹80,000 weekend" leaked-key story in Class 10 M1-S4; "Which consent screen would your nani understand?" in Class 12 M2-S5) |
| Rubrics, badges, parent updates | **Medium** | Useful for a school LMS layer; the badge naming needs to be deduplicated |
| Revonix Studio legal model | **Not reusable** for licensing | It is a services operation |

### 7.2 Units that would make strong animated video lessons

| # | Class / unit (source) | Why it animates well |
|---|---|---|
| 1 | C8 M1 "First Push" (version control as game save points; `book/class-08/units/units-a.js` unit 1) | Strong visual metaphor; workbook tip already says "commits as save points in a game" |
| 2 | C8 May "Branches, merge conflicts" (unplugged sticky-note branches, `class-08-shipper/month-may.md` S3) | The timeline/branch visual is ideal for animation |
| 3 | C8 M4 "Seen it, shared it?" deepfakes and the 4-step check (`months-01-05.md` M4 S4) | High school demand; cross-class digital citizenship |
| 4 | C8 M5 "How a tiny board joins Wi-Fi" + C8 M6 "One number, three screens" data flow (`months-06-10.md` integration pattern) | Shows the sensor → cloud → app → site journey as a character's adventure |
| 5 | C9 M2 "Responsive and accessible design" (flexbox vs grid; 60M visually impaired Indians fact in `read.js`) | Layout reflow animates naturally; strong empathy hook |
| 6 | C9 M5 "APIs & Async" (fetch as ordering from a restaurant; AQI for your city) | Classic API analogy; Indian AQI context |
| 7 | C9 M6 "Product Design" (interviews, personas, usability test) | Story-driven, non-coding, works for any stream |
| 8 | C9 M8 "Row Level Security: a row is only visible to its owner" (M8-S5) | Strong privacy story |
| 9 | C10 M1-S1 "Next Word game: what an LLM really does" + S3 temperature | Best-in-class AI-literacy lesson; maps to 417 Unit 2 |
| 10 | C10 M1-S4 "Keys, secrets and the gateway" ("₹80,000 weekend") | Ready-made narrative |
| 11 | C10 M5 RAG "Answer from the real document" + M6 "Red Teamer" (hallucination, false-premise attacks, "Whose voice is missing?") | Maps to 417 "Evaluating Models"; strong for 843 too |
| 12 | C11 M2-S5/S6 "Estimation" + "Pricing in INR and the ethics of pricing" | Business arithmetic with an ethics twist; 066-relevant |
| 13 | C11 M4 "Contracts and IP literacy" (minor contracts void, copyright assignment) | Unique Indian legal literacy content |
| 14 | C12 M1 "Make something people want / Idea Lock", M3 "activation and retention", M5 "GTM + Startup India at 18" | Lean-startup concepts fit animated explainers and 066 |
| 15 | C12 M2-S5 "Privacy by design: notice, consent, least data" (DPDP for products) | Short, scenario-based, broadly relevant |

---

## 8. Gaps

1. **Science and maths linkage stops at Class 8.** No NCERT Physics, Chemistry, Biology or Maths chapter mapping in Classes 8–12. The natural hooks are unused: ESP32 sensors ↔ Class 8–10 Science (temperature, humidity, the electricity chapters); MQ-135 air quality ↔ chemistry and pollution; Class 10 vision "plant disease helper" ↔ biology. All of these appear only as product ideas (`creator-classes-9-10.md` §7, projects 9 and 14).
2. **Electronics/IoT is confined to Class 8.** Classes 9–12 have no physical computing. The Class 9 IoT dashboard is "optional" (`equipment-list.md`, Class 9). There is no AIoT progression from Class 8 into Class 10 AI.
3. **No robotics, motors-as-robots, drones or 3D printing/CAD anywhere in 8–12.** That is notable given ATL labs (which have 3D printers and robotics kits) are named as a sales channel (`builder-classes-6-8.md` §2.4).
4. **CBSE 843 and 083 alignment is missing** for Classes 11–12 (one passing mention each, §6). **There is no Python track**, and Python is what 417, 843 and 083 all use.
5. **No state-board or ICSE mapping**, only a note to keep the light-mode calendar configurable.
6. **No teacher guides for Classes 8–12** in `book/`. Facilitator skill needs are high (RLS, serverless, gateway, soldering), and the research flags "Teacher capacity" as a risk (`creator-classes-9-10.md` §9).
7. **Dependence on Revonix-run infrastructure:** AI Gateway/Tutor/Lab Console (Classes 9–12), the Revonix Firebase relay (Class 8 M6–M9), Netlify/Supabase org accounts, GitHub Classroom. A licensing model needs either a hosted platform or no-account fallbacks. The plans include mock mode (`RVX_MOCK=1`) and offline USB lab packs, which is a start.
8. **No accommodation for the Class 11 exam track** (§4).
9. **Minor quality issues:** badge-name duplication and mismatch, a mismatched photo caption (§3). Photo files also appear to be reused across books (several `u*.jpg` files have identical byte sizes, e.g. 311,492 bytes in Class 8 `u2.jpg` and Class 11 `u4.jpg`). I have not visually verified this.

---

## 9. Hardware dependence

| Class | Required hardware | Approx. cost (from plans) | Simulator fallback |
|---|---|---|---|
| 8 | ESP32 DevKit, DHT11, MQ-135, NeoPixel, OLED, relay, soil sensor, breadboards; shared router, multimeters, 3 soldering stations, power banks; Android test phones | Kit ≈ ₹1,500–1,800 (1:2) → ₹750–900 per student; shared lab ≈ ₹17,000–21,000 per batch (Class 8 overview §4.2) | **Yes**: Wokwi ESP32 + Wi-Fi; App Inventor emulator |
| 9 | Laptop per student; optional 2 budget Android phones per lab (₹14–18k) | Tools ≈ ₹500–900 per student per year (AI gateway + consumables) | Codespaces/StackBlitz, USB lab pack |
| 10 | Laptop; phone camera per pair | ≈ ₹400–800 per student per year recurring; LLM ≈ ₹150–400 per student per year; Netlify org ≈ ₹1,600–2,200 per month per centre | Mock mode |
| 11 | Laptop (8 GB), headset; 1 shared test phone | ₹500–1,000 consumables; "No hardware kits" | Browser IDE |
| 12 | Laptop; low-end Android per team | ₹1,500–4,000 per team per year | Paper templates, local dev server |

**Implication:** only Class 8 is hardware-dependent, and even there the plan teaches every concept in Wokwi before hardware ("Wokwi first, then hardware", M5). For a video-plus-worksheet licensing product, Classes 9–12 need no kits. Class 8 can ship as a simulator-first product with an optional ATL-kit add-on.

---

## 10. Recommendations for Phase 4 (curriculum architecture)

1. **Reuse Classes 8–10 as the core of the 8–12 video library**: concept units → animated lessons, workbook pages → worksheets, build labs → optional "lab tracks" for well-equipped schools.
2. **Rebuild Classes 11–12 as content, not services:** keep the concept spine (client craft, contracts/IP, DPDP, lean startup, metrics, pitching, Startup India) mapped to **066**. Add an **843/083-aligned AI + Python strand** so schools can timetable it. Offer Studio and Founder Sprint separately as a premium Revonix programme.
3. **Add an explicit Science/Maths bridge in Classes 8–10** (sensor experiments ↔ NCERT Science; data and statistics ↔ Maths; vision/AI ↔ Biology), plus an optional AIoT/robotics/3D-printing track aimed at ATL schools.
4. **Design for board pressure:** 20–30-minute video modules, self-contained worksheets, no required Feb–Mar work for Classes 10 and 12. Treat Class 11 as "Lite by default".
5. **Write teacher guides for Classes 8–12** before licensing. The existing `tg-engine.js` / `teacher-guide.css` (used for Classes 3 and 6) can generate them.
