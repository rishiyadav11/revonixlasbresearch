# Agent 1: Original Startup Vision (Phase 1 notes)

*Researcher: "Original Startup Vision Researcher" (agent 1). Written 2026-12-04. Source: repository `/home/user/revonixlasbresearch` at commit `cf4ed04` ("first commit") plus the strategy-project commit `6ffa429`. No existing file was changed.*

**How to read this file.** **[Doc]** marks what a document says, with the file path and a section or line where possible. **[Inference]** marks my own reading of the evidence. I have not added any facts from outside the repo.

**Dating caveat.** Every file arrived in one git commit (`cf4ed04`, 2026-12-05 00:14 +0530, author `rishiyadav11`), so git history cannot show when decisions were made. The only dates come from text inside the documents and from PDF `CreationDate` metadata (read with `pdfinfo`, times in UTC).

---

## 1. Origin & problem statement

### 1.1 What the documents say about the company's origin
- **[Doc]** This is the **second** Revonix. The partnership plan is headed "Revonix Labs 2.0 · Founder decision · 25 Oct 2026". It tells the founder: "You closed Revonix once already. They may be holding back to see if this time it lasts" (`revonix-partnership-plan.html`, "Honest read"). It also says: "Running on zero leads to burnout, and burnout closed the first Revonix" ("For you" section).
- **[Doc]** The founder is **Rishi Yadav**, "CEO · full-time operator" (`revonix-partnership-plan.html`, Step 1). He brings "the idea, the curriculum, the brand from version 1, and full-time work" (Step 3). The two partners are **Nishant** (investor, "Finance partner") and **Dheeraj** (legal partner; described in `revonix-legal-checklist.html` as "a practising CA and advocate"). All three are "already partners in Vijay Hospital" (partnership plan, "Honest read"), so the investor is introduced to principals as a "local businessman and hospital owner" (`proposals/nishant-request.html`, "Your time").
- **[Doc]** The business is based in **Haryana**: Narnaul, Mahendragarh, Rewari and nearby districts (`MARKETING_PLAYBOOK.md` §6; `proposals/nishant-request.html`; `leads/`).
- **[Doc]** The curriculum work is labelled "Curriculum 2.0" (`curriculum/00-research/builder-classes-6-8.md` line 3; `curriculum/class-08-shipper/months-01-05.md` line 3). The framework itself is "Version 1, October 2026" (`curriculum/00-framework.md` line 3).
- **[Doc]** The repo contains **nothing from Revonix 1.0**: no dates, no product, no customers, and no reason for closing beyond "burnout". The marketing playbook leaves the founder story blank: "Why I left ___ to build labs in Haryana villages/towns" (`MARKETING_PLAYBOOK.md` §2, Pillar C).

### 1.2 Problems Revonix sets out to solve, as stated
No document has a formal "why we started" or problem statement. The problems below are pulled from several files.

| Problem (as stated) | Source |
|---|---|
| From 2026–27, CBSE requires CT&AI teaching for Classes 3–8, but schools lack trained teachers and timetable hours. That "strengthens a 'turnkey partner' pitch". | `00-research/explorer-classes-3-5.md` §1, §2.1; `program-design-and-market.md` §1.1 ("New policy tailwind") |
| For Classes 3–5, CBSE's CT is unplugged reasoning "with no coding tool or AI tool". The brief says "Schools will cover CT *reasoning*. Revonix should cover CT *creation*." | `explorer-classes-3-5.md` §1 |
| Many Atal Tinkering Labs "have kits but no teachers trained to run them". The playbook's version: "Your Atal Tinkering Lab is idle 90% of the time." | `builder-classes-6-8.md` §2.4; `MARKETING_PLAYBOOK.md` §2 Pillar B |
| CBSE 417 teaches *about* AI and 402 teaches office tools. Neither covers building and shipping software, so Revonix should "own that gap". | `creator-classes-9-10.md` §1; `00-framework.md` §7 "Creator" |
| Parents ask about coding, robotics and AI before admission, and a lab "only brings admissions when parents can see it working". | `proposals/partnership-brand.html`, "Why parents choose schools with a lab" |
| School buyers want an "Admissions boost, NEP compliance, parent 'wow', low effort". | `MARKETING_PLAYBOOK.md` table, top of file |
| The founder runs "every demo myself", which caps how fast Revonix can sell. | `proposals/nishant-request.html`, "Why two teachers now" |

**[Inference]** The core problem has three parts. Schools face new CT/AI and NEP expectations but lack teachers. Their labs (especially ATLs) sit idle. And they want something visible for parents that helps admissions. The research briefs frame this mainly as policy compliance. The sales documents (playbook, Brand proposal) frame it mainly as admissions and parent visibility.

---

## 2. Vision / mission / positioning

**[Doc]** The repo has **no written mission or vision statement**. A search for "mission", "vision", "we believe" and "tagline" found none. These are the closest verbatim lines:

- Brand line, Instagram bio: "`Robotics • AI • Innovation labs inside schools 🚀 | Haryana | Students build real products`" (`MARKETING_PLAYBOOK.md` §1).
- Proposal footer: "**Robotics, AI and innovation labs inside schools · Haryana**" (`proposals/partnership-lab-fee.html` and `partnership-brand.html`, Contact block).
- Outreach pitch: "We run a year-round robotics & innovation program inside schools (NEP 2020 aligned)" (`MARKETING_PLAYBOOK.md` §6, item 2).
- Brand proposal: "Make your school the place parents in your area know for robotics and AI" (`partnership-brand.html`, header).
- Curriculum design rule: "every class is a distinct year with its own identity, it builds on the class before it, and it ends with a portfolio artifact a parent can see" (`00-framework.md` §1).
- Positioning against CBSE: "Sell Revonix as 'the hands-on lab for CBSE CT&AI'". Also: "reinforcing, not competing with, the mandated curriculum" (`explorer-classes-3-5.md` §8 item 1 and §1).
- Delivery-partner framing: "Revonix can position itself as the school's delivery partner for this mandate" (`program-design-and-market.md` §1.1). For ATL schools, it can be sold as an "'ATL activation' partner" (`builder-classes-6-8.md` §2.4).
- Ethics positioning (the "WhiteHat Jr lesson"): "Promise skills and portfolios, not prodigies" (`program-design-and-market.md` §2.2 rule 5). The framework adds: "no earnings claims, real students only with consent, no implied celebrity endorsement, no high-pressure upfront packs" (`00-framework.md` §6), and for the Founder level, "**Never grade on revenue**" (§5).
- Founder level thesis: "Use 'Make something people want' as the course thesis" (`founder-classes-11-12.md` §2).
- Lab-fee value line: "Class 3–9 · one connected programme, a new identity each year" (`partnership-lab-fee.html`, header stats).

**[Inference]** The working positioning has two layers. To schools and parents, Revonix is an **in-school robotics/AI/innovation lab, run by Revonix, that produces visible student projects**. Inside the curriculum, the identity is a **10-year builder pathway**: from Scratch storyteller (Class 3) to real-world founder (Class 12), aligned with CBSE/NEP, privacy-first, and promising portfolios rather than prodigies.

---

## 3. Initial target customers

- **[Doc] Primary buyer:** private schools, CBSE and HBSE. The playbook says to list "200 CBSE/HBSE private schools in Mahendragarh, Rewari, Jhajjar, Gurugram, Bhiwani" (`MARKETING_PLAYBOOK.md` §6.1). The people who decide are "Principals, owners, trustees, coordinators" (playbook top table).
- **[Doc] First geography:** Narnaul/Mahendragarh and Rewari, with one teacher planned for each area (`proposals/nishant-request.html`). The named target schools are Defence Public School, Rao Jai Ram Sr. Sec. School, Euro International, Raj International, Mount Heritage International, Lord Shiva Academy, Vidhya Devi International and RPS International ("Proposed Saturdays").
- **[Doc] Lead database:** `leads/Revonix_School_Leads_all.csv` has 900 rows. By district: Rewari 452, Mahendragarh 415, the rest "nearby". By type: Private school 599, Government 220, Preschool 81. **Every row has Status = "New"**, and the Contact person, Notes and Next follow-up columns are all empty. A matching `.xlsx` covers Narnaul/Mahendragarh/Rewari.
- **[Doc] Parents** pay indirectly through the school's lab fee (`partnership-lab-fee.html`, "How the money works"). They are also a pressure channel: "run a parent-targeted ad: 'Is there a robotics lab in your child's school?' → parents pressure schools" (`MARKETING_PLAYBOOK.md` §6.9).
- **[Doc] Secondary segments:** schools with an ATL or an idle lab ("Free Lab Audit", playbook §6.5). Government, PM SHRI and ATL buyers through GeM (`revonix-legal-checklist.html`, item d4).
- **[Doc] Hiring market (the second funnel):** "B.Tech/BCA/MCA grads, science teachers, engineering students" as mentors (`MARKETING_PLAYBOOK.md` top table, §7).
- **[Doc] Online B2C is mentioned only in the curriculum.** Online batches are capped at ≤8 for Explorer and ≤10 for Builder (`00-framework.md` §3), with notes for online Class 3 batches (`class-03-story-explorers/months-01-05.md`, "Online batches"). No proposal or price exists for online.

**[Inference]** The beachhead is mid-sized private schools in southern Haryana (Mahendragarh–Rewari belt), reached through warm introductions from local partners. The government-school and preschool leads do not fit the lab-fee model or the Class 3–12 range (see §9).

---

## 4. Original offerings (products, services, delivery model)

### 4.1 Core product: an in-school lab programme (B2B), sold two ways
| | **Lab Fee Partnership** (`proposals/partnership-lab-fee.html`) | **Brand & Admissions Partnership** (`proposals/partnership-brand.html`) |
|---|---|---|
| Price | School adds a lab fee of ₹300–400 per student per month for 10 months, keeps 25%, and pays Revonix 75% by the 10th | ₹2,400 per student per year (₹240/month), fixed for 3 years. Paid 40% April, 30% August, 30% December |
| Minimum | 150 students (or pays as if 150) "so a full-time mentor can be placed" | 100 students |
| Term | One session, renewable. A 3-year deal locks the fee and share | 3 sessions (2027–28 to 2029–30) |
| Extras | — | Co-branded "[School] Innovation Lab, powered by Revonix", 12+ reels a year, 3 parent events, Open House demos, collab posts, trustee report, **no other partner school within 5 km** |
| Setup cost to school | "₹0 setup cost; kits and mentor from Revonix" | Same (kits, mentor and maintenance included) |

- **[Doc] Delivery model:** "Trained, police-verified Revonix mentor on campus for every session, with a Revonix lead visiting each month." Revonix supplies and maintains all robotics and electronics kits, which "remain Revonix property". The school provides "A room for the lab", "Access to the computer lab for coding sessions (Class 6 and above)", and "2 timetable periods per week for each participating class" (lab-fee "Who does what"; brand "Revonix provides / The school provides").
- **[Doc] Mentor profile:** "B.Tech, BCA, B.Sc or diploma; engineering students welcome; basic Scratch, Arduino or coding". Paid ₹18,000/month plus ₹3,000 travel, with police verification, a child-safety code and "2-week training by me" before entering a school (`proposals/nishant-request.html`, "Who I will hire").
- **[Doc] Sales funnel:** free demo class, then a free 4-week pilot in Jan–Feb 2027, then a signed agreement by March, then launch in April 2027 (both proposals, "Getting started"; `MARKETING_PLAYBOOK.md` timing).
- **[Doc] Programme content:** "76 hands-on sessions a year, 2 per week". Demo Day in December, Final Showcase in February, certificates, portfolios and term reports (lab-fee proposal). Founder (11–12) is listed as an "Optional add-on".

### 4.2 Supporting products and services in the docs
- **[Doc] Printed books and workbooks:** about 130-page workbooks for every class 3–12 (`book/class-NN/*-workbook.pdf`), teacher guides for Classes 3 and 6, and a Class 3 picture book, *Robo Raju Follows the Steps* (`book/class-03/robo-raju-story.md`). The picture book was "Made with the picture-book-wizard skill" and uses image prompts for "Google's 'banana nano' (Gemini image) generator" (lines 4–5). Its big idea is sequence: "a computer only does what it is told, step by step" (line 7).
- **[Doc] Revonix Studio** (Class 11–12): a supervised, Revonix-contracted student agency doing paid client work. Suggested prices run from ₹8,000–15,000 for a brochure site to ₹2,000–6,000/month for maintenance retainers (`founder-classes-11-12.md` §3.2, §4; `class-11-studio-apprentice/months-01-05.md`, "Revonix Studio operating model").
- **[Doc] Revonix AI Gateway:** an org-held LLM proxy with per-student tokens, quotas and moderation (`creator-classes-9-10.md` §4.2; `00-framework.md` §6, §7 Creator).
- **[Doc] Events and community:** Revonix Expo, Demo Day, a monthly "Young Inventor Challenge" where the "winner gets a kit" (`MARKETING_PLAYBOOK.md` §5.5), and a "Free 2-day STEM Mentor Bootcamp" (§7.4).
- **[Doc] Kit sales** appear among the planned legal objects: e-MoA objects "should cover STEM education, robotics labs, curriculum, training, kit sales, software". There are also "Kit sale terms and warranty" (`revonix-legal-checklist.html`, items b1, g4).

**[Inference]** At launch, the product actually being sold is **the in-school lab programme for Classes 3–9 (possibly 3–10), delivered by Revonix's own mentors with Revonix-owned kits**. Books, Studio, the AI Gateway, kit sales and competitions support or extend it.

---

## 5. Class 3–12 plan

### 5.1 Stages (the "Level Ladder") — `curriculum/00-framework.md` §1, `curriculum/README.md`, `main curriculum .jpg`
| Level | Classes | Learns | Visible output | Year identities |
|---|---|---|---|---|
| Explorer | 3–5 | Computational thinking, Scratch, AI tools through play and storytelling | Animated stories, simple games | 3 *Story Explorers*, 4 *Game Builders*, 5 *Young Inventors* |
| Builder | 6–8 | Web basics with AI help, App Inventor, basic electronics and IoT | Personal website, first app, a working gadget | 6 *Maker*, 7 *Coder*, 8 *Shipper* |
| Creator | 9–10 | Full websites, AI-powered apps via APIs, product design | A real app/tool that solves a school or local problem | 9 *Full-Stack Designer*, 10 *AI Product Builder* |
| Founder | 11–12 | Real client projects via Revonix Studio, startups, pitching, freelancing | Paid projects, a startup pitch, a strong portfolio | 11 *Studio Apprentice → Freelancer*, 12 *Founder Sprint* |

**[Doc] The image `main curriculum .jpg`** is a dark-mode screenshot headed "What to teach (a level ladder)". It shows this same four-row table, almost word for word ("AI-powered apps using APIs"; "freelancing basics"). The text below the table is cut off.
**[Inference]** It looks like a screenshot of an AI-chat answer, and was probably the **seed specification** for everything else. The briefs restate its wording as their scope lines (e.g. `builder-classes-6-8.md` line 4: "web basics with AI help, beginner app building (MIT App Inventor), basic electronics and IoT"; `creator-classes-9-10.md` line 3).

### 5.2 Headline projects per class (`00-framework.md` §7)
- **Class 3:** "My Name" animation, then "My Day", a 2-character conversation, a Diwali card, an animated Panchatantra tale, and an AI poster with a "Robot Helper" story.
- **Class 4:** catch-the-mangoes game, kolam pen-art generator, maze on an Indian city map, quiz, Teachable Machine "recycle sorter", game jam.
- **Class 5:** "Clean India" game, multi-level platformer, rule-based vs ML chatbot, gesture-controlled game, bias fix, community capstone.
- **Class 6:** micro:bit badge, "About Me" page, 3-page site, App Inventor greeting app, Tinkercad circuits, thermometer or plant alarm.
- **Class 7:** JavaScript quiz, App Inventor + TinyDB expense tracker, Arduino Uno (Wokwi first), parking sensor or smart dustbin.
- **Class 8:** GitHub Pages portfolio, CloudDB community app, ESP32 IoT, soldering intro, integrated "Solve one problem at my school/home" capstone.
- **Class 9:** "Build for the Web, Design for People". Portfolio site, AQI API app, Figma prototype, Supabase full-stack team app.
- **Class 10:** "Ship an AI Tool That Matters". LLM gateway calls, AI micro-tools, RAG, evaluation and red-teaming, a live capstone with at least 10 users that "doubles as the CBSE 417 project".
- **Class 11:** Studio onboarding, client craft, first paid project, 30+ customer interviews, BMC, pitch deck v1, Class 11 Demo Day.
- **Class 12:** MVP built in summer intensives, traction, CBSE 066 business plan, Diamond Challenge, Revonix Demo Day in December. A "Founder Lite track for JEE/NEET aspirants".

### 5.3 Philosophy and structure (`00-framework.md` §2–§6)
- **[Doc] Calendar:** 10 months plus a May Module, **76 sessions** for Classes 3–9 and 11. Board classes 10 and 12 run April–January with May–June summer intensives, **68 sessions**, and "no required sessions in February or March" (§2.1–2.2).
- **[Doc] Session lengths:** Explorer 50 min, Builder 70, Creator 85, Founder 90 + 60, all twice a week (§3).
- **[Doc] Pedagogy:** Use→Modify→Create, PRIMM from Class 7, "One project per month", design thinking, a "Remember Ring" spaced review, "Glow & Grow" gallery walks, "Write it, then ask AI", and "Unplugged first" (§4).
- **[Doc] Assessment:** "Continuous and project-based. No percentage marks". A skills radar, monthly badges, and Bronze/Silver/Gold Open Badges 3.0 certificates (§5).
- **[Doc] Localisation:** "Use Indian contexts (festivals, local problems, INR, cities, regional languages)" (§8). Every lesson maps to CBSE CT&AI, NCERT, CSTA and AI4K12.
- **[Doc] Detail level:** the class plans total about 26,300 lines. The early months are full lesson plans; later months use compact tables (`curriculum/README.md`, "Note on detail level"). Plans were written by two "Agent" writers per class: "Agent A" for M1–M5 and "Agent B" for M6–M10 (`00-framework.md` §7 note and §8).

---

## 6. Stance on robotics, AI, coding, electronics, 3D printing

| Topic | What the documents say | Evidence |
|---|---|---|
| **Robotics** | It is the **headline of the brand and proposals**: "Revonix Robotics, AI and Innovation Lab"; "We're hiring robotics mentors"; "Fail → fix: robot fails, student debugs"; demo kit budget of ₹1,20,000 "robotics kits, Arduino, sensors, tools". **But the curriculum has no robotics strand.** In the plans, "robot" means the unplugged "teacher-robot" game, the cardboard Robo Raju, or the AI ethics phrase "Is the robot always right?". The equipment list has no robot chassis, motor driver or robot kit; the nearest item is one SG90 servo in Class 7. | `partnership-lab-fee.html` header; `MARKETING_PLAYBOOK.md` §2, §3; `revonix-partnership-plan.html` Step 2; `curriculum/equipment-list.md` (Class 7); `00-framework.md` §7 Class 3 M1/M8 |
| **AI** | A core strand at every level, with a **strict age-gated access ladder**. Explorer: "No personal chatbot accounts", only no-login tools and teacher demos. Class 6: facilitator-led or a moderated helper. Class 7: helper or Workspace Gemini. Class 8: supervised direct use plus an AI log. Creator: LLM APIs "only via Revonix-held keys behind a server proxy" plus the "Three Gears" policy. Founder: professional tools, with "client data never goes into AI tools". The approach treats AI as both a tool and a subject (bias, deepfakes, evaluation). | `00-framework.md` §6 table, §7 Creator; `builder-classes-6-8.md` §4; `creator-classes-9-10.md` §4.2–4.3 |
| **Coding** | The backbone of the ladder: unplugged → ScratchJr/Scratch → MakeCode/App Inventor → hand-written HTML/CSS → JavaScript (PRIMM) → Arduino C++ → Git/GitHub → Alpine/Svelte (React stretch) + Supabase + Netlify/Vercel → LLM APIs. "Fundamentals before generation." | `00-framework.md` §4, §7; `builder-classes-6-8.md` §4.2; `creator-classes-9-10.md` §4.1 |
| **Electronics / IoT** | Builder-level focus, **simulator first**: Tinkercad and micro:bit (Class 6), Arduino Uno via Wokwi (7), ESP32 IoT with app and dashboard (8), with ESP32 reused in a Class 9 option. Safety: "5V/3.3V only, no mains wiring, no loose Li-ion cells; soldering only from Class 8, supervised". Kits must be "ATL-kit compatible". | `00-framework.md` §6–7; `builder-classes-6-8.md` §2.4, §5; `curriculum/equipment-list.md` |
| **3D printing** | **Not in the curriculum or equipment list at all.** It appears only in (a) marketing ("Unboxing new kits / 3D printer timelapses", `MARKETING_PLAYBOOK.md` §2 Pillar C), (b) the lab safety SOP ("Rules for soldering, batteries, power tools and 3D printers", `revonix-legal-checklist.html` item h8), and (c) research noting that the ATL curriculum includes "3D Design & Printing" (`builder-classes-6-8.md` §2.4). | as cited |

**[Inference]** The curriculum is really a **coding + AI + web/app + light-electronics** programme. "Robotics" and "3D printing" belong to the brand and sales language: what parents and principals expect a "lab" to have, and what the founder apparently demos with physical kits. The curriculum does not deliver either.

---

## 7. Long-term expansion plans

No document has a multi-year roadmap. Pieces of one appear in several places:

- **[Doc] Grow school count in waves:** 3–5 schools signed for April 2027 (`nishant-request.html`, "What you will see"; partnership plan Step 7). Contracts lock in for 3 years (both proposals). "Area exclusivity" within 5 km implies a dense regional network (brand proposal).
- **[Doc] Government and ATL market:** register on GeM, "the route to sell to government schools, PM SHRI schools and Atal Tinkering Lab buyers" (`revonix-legal-checklist.html` d4). DPIIT and Startup Haryana registration, and the 80-IAC tax holiday (d1–d3).
- **[Doc] Product lines named in the legal setup:** trademark classes 41 (education), 9 (kits and software), 16 (printed books), 28 (educational kits) and **42 (software platform)**. Copyright registration for "core curriculum and books" (`revonix-legal-checklist.html` e2–e3).
- **[Doc] Revonix Studio** as a revenue line: client projects, plus "paid maintenance retainers delivered by staff or alumni aged 18+" (`founder-classes-11-12.md` §3.2 item 5).
- **[Doc] Online and summer:** an optional online "Summer Sprint" (`00-framework.md` §2.1), online batches (§3), summer camps and intensives for board classes (§2.2).
- **[Doc] Outside capital:** "Until an outside investor comes in, you never go below 51%" (partnership plan Step 3). Startup India Seed Fund and incubators marked as optional (legal d5).
- **[Doc] Talent pool and content engine:** the mentor bootcamp, a regional "Young Inventor Challenge", an alumni network (Class 12 M10), and Class 12 "optional mentoring of Class 11".
- **[Doc] Software tooling:** `.claude/launch.json` sets up a "curriculum-explorer" app (`npm --prefix curriculum-explorer run dev`, port 3000) and a static "book-static" server for `book/` (port 8765). **The `curriculum-explorer/` directory exists but is empty**, so that app's code is not in the repo.

**[Inference]** The implied long-term shape is: a regional in-school lab network in Haryana, then government/ATL contracts, then a curriculum + books + kits + software platform business, with Studio as a premium senior-years add-on. **Nothing in the repo states plans outside Haryana.**

---

## 8. Timeline of decisions (with evidence for ordering)

| When | Event / decision | Evidence | Status |
|---|---|---|---|
| Before 2026 (undated) | Revonix 1.0 runs, then closes. The founder later cites burnout. | partnership plan, "Honest read" and "For you" | Doc (no date) |
| 1 Apr 2026 | CBSE announces the CT&AI curriculum for Classes 3–8, starting 2026–27. The research treats this as "Revonix's opening". | `explorer-classes-3-5.md` §1 | Doc (external trigger) |
| Undated (probably earliest) | The four-level ladder is drafted (`main curriculum .jpg`). | Its wording reappears as the brief scope lines | **Inference** |
| Oct 2026 | Five research briefs written ("Prepared/Compiled October 2026"). | headers of all `00-research/*.md` | Doc |
| Oct 2026 | Framework v1 "Built from the research briefs". Class plans "Follow `00-framework.md` (v1, Oct 2026)". | `00-framework.md` line 3; class file headers | Doc (ordering stated) |
| Oct 2026, after the class plans | **May Module added**, raising standard-calendar classes from 68 to 76 sessions. | Class files still count 68: `class-08-shipper/months-01-05.md` line 19, `class-09…` line 64, `class-11…` line 133. The framework and README count 76. `month-may.md` files use a different, compact format. The 25 Oct proposals already say "76 hands-on sessions". | **Inference** from evidence |
| 23 Oct 2026 | Build-book sample (05:54 UTC), Robo Raju PDF (08:57), Class 3 Book 1 (09:23), Workbook 1 (14:50). | `pdfinfo` CreationDate | Doc (metadata) |
| 24 Oct 2026 | Workbooks for Classes 3–12 rendered (10:48–11:13 UTC). | `pdfinfo` | Doc (metadata) |
| Before 25 Oct (undated) | Marketing playbook written for the "2026-27 session". | The partnership plan cites "₹300–350/day ads from the marketing playbook" | Inference (referenced by a 25 Oct doc) |
| 25 Oct 2026 | Partnership plan: roles, ₹6 lakh in 3 tranches, 65/25/10 equity with vesting, Pvt Ltd company, a 90-day plan, and the "Focus rule: Do not build more curriculum until schools are paying". | `revonix-partnership-plan.html` | Doc |
| 25 Oct 2026 (15:59–16:01 UTC) | Two pricing models fixed (Lab Fee and Brand). Request to Nishant for ₹42,000/month for 2 teachers, Dec 2026–May 2027, "part of the ₹6 lakh we discussed". | PDF metadata; `nishant-request.html` | Doc |
| Oct 2026 | Legal register drafted (Pvt Ltd, "65 / 25 / 10", IP assignment from Rishi, DPDP, POCSO, GeM). It refers to "The marketing plan uses student reels", so it follows the playbook. | `revonix-legal-checklist.html` header, a1, h4 | Doc + inference |
| Planned: 1 Nov → Apr 2027 | Partner meeting by 1 Nov; Saturday school visits 7 Nov–23 Jan; company filed and tranche 1 by 30 Nov; 10+ demos and 2–3 LOIs by 31 Dec; 3–5 schools by 31 Jan / 28 Feb; launch April 2027. | partnership plan Step 7; `nishant-request.html` | Plans only. **No evidence any of these happened.** |
| 5 Dec 2026 00:14 IST | Everything committed at once ("first commit"). | `git log` | Doc |

---

## 9. Contradictions / tensions between documents

1. **The "robotics lab" brand vs a curriculum with no robotics.** Proposals, playbook and hiring all say "robotics". The curriculum and equipment list contain none (see §6).
2. **3D printing** shows up in marketing and the safety SOP but has no lessons and no equipment.
3. **Scope of the offer.** The lab-fee proposal headline is "Class 3–9", and its "Who does what" lists the "Full Class 3–9 curriculum". Yet the same page shows Creator 9–10 and Founder 11–12 (as an "Optional add-on"). Class 10 is never priced or mentioned in the headline.
4. **Session counts.** The framework, README and proposals say 76. The class plans for 8, 9 and 11 say 68 (see §8).
5. **Is May a teaching month?** The market brief says North India has summer vacation "mid-May to June end" and recommends "May–June off" (`program-design-and-market.md` §1.1, §1.2). The README and framework add a May Module "because May has no holiday" (`curriculum/README.md`, "Calendar at a glance"; `00-framework.md` §2.1).
6. **Class 10 calendar.** The Creator brief puts the final showcase in "Apr–May (post-Feb boards)", with Dec–Mar as "light or optional" (`creator-classes-9-10.md` §6). The framework moves certification to December and front-loads May–June summer intensives (`00-framework.md` §2.2, Class 10 table).
7. **Staffing ratios.** The framework calls for Explorer batches of "≤20 in-school with 2 adults" (§3). The Class 3 kit list assumes 2 facilitators per 20. But the proposals provide one mentor per school, and the equipment list plans for a section of 40 students (`equipment-list.md`, top).
8. **Session length vs school periods.** Lesson plans run 50–90 minutes. The market brief says B2B in-school delivery runs on "a 1-period-per-week timetable slot (35–45 min)" (`program-design-and-market.md` §2.1). The proposals only ask for "2 timetable periods per week". Whether these are double periods is never addressed.
9. **Budget and money.** The partnership plan budgets "1 mentor (part-time to start) ₹15,000" and tranche 1 of ₹2.5 L "when agreement signed and company registered". The Nishant request, dated the same day, asks for 2 teachers at ₹18,000 + ₹3,000 each (₹42,000/month), paid "month by month" from 1 Dec, before any milestone.
10. **The focus rule vs actual activity.** The plan says "Do not build more curriculum until schools are paying" (Step 7). The repo holds about 26,000 lines of lesson plans and ten 130-page workbooks. These were mostly made on 23–24 Oct, just before that advice, but they still show where the founder's effort went: building curriculum, not selling.
11. **Marketing claims vs the curriculum's own ethics rules.** The outreach template claims "At [Partner School], Class 6–9 students built 12 working prototypes this term" (`MARKETING_PLAYBOOK.md` §6.2). Nothing in the repo shows a current partner school or results. The framework requires "real students only with consent" and no overclaiming (§6; `program-design-and-market.md` §2.2).
12. **ATL schools vs the lab fee.** The market brief notes "**Schools cannot charge students for ATL activities**" (`program-design-and-market.md` §2 table, ATL row). The playbook targets ATL and idle-lab schools ("Free Lab Audit") and the main model is a student lab fee.
13. **Leads vs the target segment.** 220 government schools and 81 preschools are in the lead list, but the lab-fee model and the 3–12 curriculum fit neither.
14. **Board alignment.** Every plan maps to CBSE (CT&AI, 417, 402, 066). The playbook targets "CBSE/HBSE" schools, and no HBSE mapping exists.
15. **Online B2C** is planned for in the framework (online batch sizes, a Class 3 online-batch note) but appears in no business document.
16. **Naming.** The Class 10 workbook file is `class-10-ai-builder-workbook` but its title says "Class 10 Creator Workbook"; elsewhere the class is "AI Product Builder".

---

## 10. Open questions the repo doesn't answer

1. What was Revonix 1.0? When did it run, what did it sell, who were its customers, how much revenue did it make, and why exactly did it close beyond "burnout"? What does "the brand from version 1" include?
2. When was Revonix first founded, and what did the founder do before ("Why I left ___")?
3. Does a partner school exist today (playbook "[Partner School]", "Shoot 30 clips at partner school"; legal d1 "Proof of work: partner school photos")?
4. What happened after 25 Oct 2026? Was the partner meeting held? Was the company incorporated? Did any tranche arrive, were teachers hired, were demos or pilots run? (All 900 leads are still "New".)
5. Which pricing model did the founder prefer, and was either tested with a principal?
6. Was "robotics" meant to become a curriculum strand (and 3D printing), or is it only marketing language? What exactly is in the ₹1.2 lakh demo kit?
7. Who teaches what in practice? How many mentors per school? How are 50–90-minute sessions fitted into 35–45-minute periods? How is the 2-adult Explorer rule met?
8. Are Classes 10–12 actually offered to schools, and at what price? Is Revonix Studio legally cleared (the README flags it as "needs review by a lawyer or accountant")?
9. How does the curriculum fit HBSE schools and Hindi-medium students?
10. What is the `curriculum-explorer` app (it is in `.claude/launch.json` but the directory is empty)? Is it a planned software product (cf. trademark class 42)?
11. Is there any plan to expand beyond southern Haryana?
12. What has been validated on cost (kits, mentor salaries vs. ₹240–262 per student per month net to Revonix)? The proposals call themselves "indicative" and the partnership plan says its figures are "estimates".
