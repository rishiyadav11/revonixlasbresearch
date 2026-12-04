# Document 1 — Revonix Labs: Complete Startup Research Audit

**Phase 1 deliverable · Prepared 2026-12-04 · Branch `claude/sweet-carson-utqaa3`**
**Method:** Seven specialist research agents audited the repository in parallel. Their full notes, with line-level citations, are in [`phase-1-notes/`](phase-1-notes/). This document consolidates them and resolves disagreements between them. Every finding below cites a source file. No existing research was changed.

**Evidence labels used throughout**
- **[Doc]**: stated in a repository file (path given).
- **[Derived]**: arithmetic on repository figures (working shown or referenced).
- **[Inference]**: a reasonable reading of the evidence. It is not stated anywhere.
- **[Judgement]**: the strategy team's assessment.
- **[Verify]**: needs external research in Phase 2 or later.

| Agent | Scope | Notes file |
|---|---|---|
| 1 | Original startup vision | [agent-1-original-vision.md](phase-1-notes/agent-1-original-vision.md) |
| 2 | Pricing & financials | [agent-2-pricing-financials.md](phase-1-notes/agent-2-pricing-financials.md) |
| 3 | Customers, market & leads data | [agent-3-customers-market.md](phase-1-notes/agent-3-customers-market.md) |
| 4a | Curriculum & books, Classes 3–7 | [agent-4a-curriculum-3-7.md](phase-1-notes/agent-4a-curriculum-3-7.md) |
| 4b | Curriculum & books, Classes 8–12 | [agent-4b-curriculum-8-12.md](phase-1-notes/agent-4b-curriculum-8-12.md) |
| 5 | Brand & website | [agent-5-brand-website.md](phase-1-notes/agent-5-brand-website.md) |
| 6 | Critical business audit | [agent-6-critical-audit.md](phase-1-notes/agent-6-critical-audit.md) |

> **Limitation:** The live website https://revonixlabs.in/ **could not be reviewed**. This session's network policy blocks the domain (proxy 403 on 2026-12-04). The brand findings therefore come only from repository materials. The site is reviewed in Phase 2 or Phase 7 once access is allowed, or if you paste the page text.

---

## Executive summary

1. **This is Revonix 2.0.** A first Revonix closed, and the founder attributes this to burnout (`revonix-partnership-plan.html`, "Honest read" and "For you"). The repo holds nothing about version 1. The 2.0 plan was written in October 2026 by Rishi Yadav (full-time CEO) with two partners from Vijay Hospital: Nishant (finance) and Dheeraj (CA and advocate, legal). Proposed equity is 65 / 25 / 10.
2. **What was being sold:** an in-school "Robotics, AI and Innovation Lab" run by Revonix. Police-verified Revonix mentors would teach on campus with Revonix-owned kits for 2 periods a week, 76 sessions a year, Classes 3–9. There were two price models: a **parent-paid lab fee of ₹300–400/month, with the school keeping 25%**, or a **fixed ₹2,400 per student per year** with marketing extras and 5 km exclusivity (`proposals/`).
3. **The curriculum is large and high quality, but mostly coding.** It contains 744 session plans (~26,300 lines), ten ~130-page print-ready workbooks, two teacher guides and a picture book, all produced in October 2026. Roughly 70–80% of contact time is coding and computational thinking. There is **no robotics strand and no 3D printing**, even though "robotics" headlines every sales document.
4. **The sales plan was sound in shape but has not been executed.** The funnel was free demo, then free 4-week Jan–Feb pilot, then signed contract, then April launch. But all **900 leads are still "New"**, with zero contacts, notes or follow-ups logged (`leads/Revonix_School_Leads_all.csv`). About half have no phone, email or website, and some "Priority A" rows are not schools at all.
5. **The financials do not reconcile.** The ₹6 lakh funding ask covers a ₹60k/month burn. The same-day request to Nishant raises the burn to ₹87k/month, which totals **₹6.72 lakh with no buffer**. That figure excludes the **₹1.3–1.6 lakh of kit per school** that the proposals promise for free. A school at the 150-student minimum **loses money or breaks even** in year 1 [Derived].
6. **The delivery model depends on mentors, and that cost decides everything.** The per-school mentor (₹2.52 lakh/yr) is the single largest cost. It also caps growth at the rate the founder can hire and train. The planned 50–90-minute sessions do not fit 35–45-minute school periods.
7. **The video pivot fits the repository's strongest assets.** These are a clean, data-driven workbook and teacher-guide generator, Indian-context lesson content, a mascot (Robo Raju) with a ready character-consistency spec and Gemini image prompts, a sober safety and marketing ethics code, and the CBSE CT&AI policy angle. It also removes the biggest cost (the mentor). But it brings new risks: free substitutes, accuracy, rights, loss of the "hands-on" differentiator, and lower price points. Phase 2 must test these.

---

## 1. Complete repository inventory

Total: 275 tracked files, ~173 MB, in a single git commit (`cf4ed04`, 2026-12-05 00:14 IST). Git history therefore **cannot date decisions**. Dates come from document text and PDF metadata ([agent-1 §8](phase-1-notes/agent-1-original-vision.md)).

| Area | Files | What it is | Status / quality |
|---|---|---|---|
| **Root** | `revonix-partnership-plan.html` | "Revonix Labs 2.0 · Founder decision · 25 Oct 2026": roles, equity, ₹6 L funding in tranches, 90-day plan, focus rule | Key strategy doc |
| | `MARKETING_PLAYBOOK.md` | Instagram, LinkedIn, WhatsApp, ads and walk-in playbook for the 2026–27 selling season; scripts; KPIs | Several blanks ("₹__") and one unverifiable claim |
| | `revonix-legal-checklist.html` | 54-item legal and compliance register (Pvt Ltd, GST, DPDP, POCSO, trademarks, GeM) | 47 of 54 items assigned to the part-time legal partner |
| | `main curriculum .jpg` | Screenshot of the four-level "What to teach" ladder | Probably the seed spec [Inference] |
| **curriculum/** (2.9 MB) | `README.md`, `00-framework.md` (Version 1, Oct 2026), `equipment-list.md` | Framework: calendar, session lengths, pedagogy, assessment, AI-age rules, per-class themes | Coherent, detailed |
| | `00-research/` × 5 | Explorer (3–5), Builder (6–8), Creator (9–10), Founder (11–12) briefs, plus program-design & market brief | Competitor prices marked "indicative" |
| | `class-03…class-12/` × 10 folders, 28 files | Year plans (`months-01-05.md`, `months-06-10.md`, `month-may.md`), 70–150 KB each | 744 session plans. Mix of full and compact formats |
| | `build-book-sample-class4-august.pdf` | 7-page per-lesson "Build Book" prototype | Close to a per-lesson worksheet pack |
| **book/** (168 MB) | `class-03…class-12/` | One ~130-page workbook (HTML + PDF) per class; 11 units each; answer keys | Print-ready; ISBN blank |
| | `class-03/` extras | Teacher guide (76 sessions), *Robo Raju Follows the Steps* picture book (md + html + pdf), *Book 1: Hello Computer* textbook, Workbook 1 | Most complete class |
| | `class-06/` extras | Teacher guide (76 sessions) | Only other teacher guide |
| | `*/photos/` + `credits.json` | ~12 Wikimedia photos per class | Mixed CC BY-SA licences, a commercial risk |
| | `shared/` | `wb-engine.js`, `tg-engine.js`, `book-parts.js`, level themes (maker, creator, founder), line-art libraries, logo | **A reusable content-to-print generator** |
| **proposals/** | `partnership-lab-fee.html/.pdf`, `partnership-brand.html/.pdf`, `nishant-request.html` + `Revonix-Request-to-Nishant.pdf` | The two school offers and the investor request | PDFs match the HTML exactly ([agent-2 §1](phase-1-notes/agent-2-pricing-financials.md)) |
| **leads/** | `Revonix_School_Leads_all.csv` (900 rows), `…Narnaul_Mahendragarh_Rewari.xlsx` (same data + Summary + Excluded sheet of 46) | Scraped Google Maps school list | No outreach logged |
| **.claude/** | `launch.json` | Configs for a `curriculum-explorer` Next/npm app and a static `book/` server | The `curriculum-explorer` app **is not in the repository** |

---

## 2. Summary of the original startup vision

**Origin.** The founder is restarting Revonix after closing a first version ("You closed Revonix once already… burnout closed the first Revonix", `revonix-partnership-plan.html`). He brings "the idea, the curriculum, the brand from version 1, and full-time work" (Step 3). Nothing describes what version 1 sold or to whom ([agent-1 §1.1](phase-1-notes/agent-1-original-vision.md)).

**Problems the founder set out to solve** (pieced together; no formal problem statement exists):
- CBSE announced Computational Thinking & AI for Classes 3–8 from 2026–27 (dated 1 Apr 2026 in `curriculum/00-research/explorer-classes-3-5.md` §1). Schools lack trained teachers and timetable hours [Doc; Verify the CBSE details in Phase 2].
- Atal Tinkering Labs "have kits but no teachers trained to run them" (`builder-classes-6-8.md` §2.4).
- CBSE 417 and 402 teach *about* AI and office tools, not *building* (`creator-classes-9-10.md` §1).
- Private schools want "Admissions boost, NEP compliance, parent 'wow', low effort" (`MARKETING_PLAYBOOK.md`, top table).

**Vision / mission.** No vision or mission statement exists anywhere. The closest lines are:
- "Robotics • AI • Innovation labs inside schools | Haryana | Students build real products" (`MARKETING_PLAYBOOK.md` §1).
- "the hands-on lab for CBSE CT&AI" (`explorer-classes-3-5.md` §8).
- "Promise skills and portfolios, not prodigies", described as the "WhiteHat Jr lesson" (`program-design-and-market.md` §2.2).
- Curriculum design rule: "every class is a distinct year with its own identity… ends with a portfolio artifact a parent can see" (`00-framework.md` §1).

**Initial target customer.** Private CBSE/HBSE schools in the Mahendragarh–Narnaul–Rewari belt of southern Haryana. Named buyers are "Principals, owners, trustees, coordinators" (`MARKETING_PLAYBOOK.md`). Eight specific schools were named for warm-intro Saturday visits (`proposals/nishant-request.html`).

**Original offering.** An in-school lab run by Revonix (mentor plus kits plus 76 sessions), sold under two price models, with printed workbooks, Demo Days, certificates and portfolios. Extensions were the Class 11–12 "Revonix Studio" (a supervised student agency doing paid client work), a "Revonix AI Gateway" (an LLM proxy), competitions, kit sales and GeM-based government sales ([agent-1 §4](phase-1-notes/agent-1-original-vision.md)).

**Class 3–12 plan: the Level Ladder** (`curriculum/00-framework.md` §1):

| Level | Classes | Identity per year | Core content |
|---|---|---|---|
| Explorer | 3–5 | Story Explorers · Game Builders · Young Inventors | Unplugged CT, Scratch, AI literacy (Teachable Machine, ML for Kids) |
| Builder | 6–8 | Maker · Coder · Shipper | HTML/CSS, App Inventor, micro:bit/Arduino/ESP32 (simulator-first), Git |
| Creator | 9–10 | Full-Stack Designer · AI Product Builder | Full-stack web (Supabase), APIs, LLM apps, RAG, red-teaming |
| Founder | 11–12 | Studio Apprentice → Freelancer · Founder Sprint | Paid client work, startup building, CBSE 066 business plan |

**Stance on each subject** ([agent-1 §6](phase-1-notes/agent-1-original-vision.md)):

| Subject | In sales/brand | In curriculum |
|---|---|---|
| Robotics | Headline ("Robotics, AI and Innovation Lab") | **Essentially absent.** One SG90 servo in Class 7; "robot" otherwise means unplugged games or the cardboard Robo Raju |
| AI | Yes | Strong, with a strict age-gated access ladder ("Three Gears" policy); AI treated as both tool and subject (bias, deepfakes, evaluation) |
| Coding | Implied | The backbone, from unplugged to Scratch, App Inventor, HTML, JS, Arduino C++, full-stack and LLM APIs |
| Electronics / IoT | "Kits" | Simulator-first micro:bit (C6), Arduino (C7), ESP32 IoT (C8); 5 V only |
| 3D printing | Marketing ("3D printer timelapses") and safety SOP | **Absent** |

**Long-term expansion** (implied, never written as a roadmap): a dense regional lab network with 5 km exclusivity, then government/PM SHRI/ATL via GeM, then trademarks across education, kits, books and a software platform (classes 41/9/16/28/42 in `revonix-legal-checklist.html` e2). Studio retainers and online batches were also mentioned. **No plans exist beyond Haryana.**

---

## 3. Timeline of previous business decisions

| When | Decision / event | Evidence | Certainty |
|---|---|---|---|
| Before 2026 | Revonix 1.0 runs, then closes (burnout) | `revonix-partnership-plan.html` | Doc, undated |
| 1 Apr 2026 | CBSE CT&AI announcement, treated as "Revonix's opening" | `explorer-classes-3-5.md` §1 | Doc (external) |
| Undated, earliest | Four-level ladder drafted (`main curriculum .jpg`) | Wording reused in brief scope lines | Inference |
| Oct 2026 | Five research briefs written | Headers of `00-research/*.md` | Doc |
| Oct 2026 | Framework v1, then class plans written by "Agent A" (M1–M5) and "Agent B" (M6–M10) writers | `00-framework.md` line 3, §7–8 | Doc |
| Oct 2026, after class plans | May Module added: 68 → 76 sessions (class files still say 68) | `class-08-shipper/months-01-05.md` L19 vs README | Inference |
| 23–24 Oct 2026 | Build-book sample, Robo Raju, Book 1, then all ten workbooks rendered | PDF `CreationDate` | Doc (metadata) |
| Before 25 Oct | Marketing playbook (cited by the partnership plan) | Cross-reference | Inference |
| 25 Oct 2026 | Partnership plan: 65/25/10 equity with vesting, ₹6 L in 3 tranches, Pvt Ltd, 90-day plan, **"Do not build more curriculum until schools are paying"** | `revonix-partnership-plan.html` | Doc |
| 25 Oct 2026 | Both pricing models fixed; request to Nishant for ₹42k/month (two teachers, Dec 2026–May 2027) | PDF metadata; `nishant-request.html` | Doc |
| Oct 2026 | Legal register drafted | `revonix-legal-checklist.html` | Doc |
| Planned 1 Nov 2026 → Apr 2027 | Partner meeting → Saturday visits → company filed and tranche 1 by 30 Nov → 10+ demos and 2–3 LOIs by 31 Dec → 3–5 schools signed by 31 Jan / 28 Feb → April 2027 launch | Partnership plan Step 7; `nishant-request.html` | **Plans only. No evidence any step happened.** |
| 5 Dec 2026 | Whole repo committed at once | `git log` | Doc |

**Pattern [Judgement]:** in about two weeks of October 2026, effort went overwhelmingly into *content production*: 744 lesson plans and ~1,300 workbook pages. The founder's own plan, written immediately afterwards, warned against exactly this ("Do not build more curriculum until schools are paying"). The new strategy must not repeat this pattern with video. **Sell before producing at scale.**

---

## 4. Original pricing and financial strategy

### 4.1 Prices offered (all [Doc]; full table in [agent-2 §1](phase-1-notes/agent-2-pricing-financials.md))

| | **Model A: Lab Fee (revenue share)** | **Model B: Brand & Admissions** |
|---|---|---|
| Source | `proposals/partnership-lab-fee.html` | `proposals/partnership-brand.html` |
| Price | School adds ₹300–400/student/month × 10 months to parent fees. **School keeps 25%, Revonix 75%** | **₹2,400/student/year** (₹240/month), fixed 3 years, paid 40/30/30 |
| Minimum | 150 students (or pays as if 150) | 100 students |
| Extras | — | 12+ reels/yr, 3 parent events, co-branding, **5 km exclusivity** |
| School setup cost | ₹0 (kits and mentor from Revonix) | ₹0 |
| GST | Not stated | "GST extra" |
| Funnel | Free demo → free 4-week pilot (Jan–Feb 2027) | Same |

**Founder's market benchmarks** (all marked "indicative" in `program-design-and-market.md` L40–54): B2B in-school ₹1,500–6,000/student/year; Avishkaar ₹9,999 for 20 sessions plus kit; Codeyoung ~₹19,999 per 48 classes. These will be **re-verified in Phase 2**, not reused as fact.

### 4.2 Cost structure ([Doc]: `revonix-partnership-plan.html` L208–236, `nishant-request.html` L73–106)
- **Monthly burn, partnership plan:** founder stipend ₹20k, part-time mentor ₹15k, travel ₹8k, ads and content ₹10k, print and demo ₹4k, phone and software ₹3k = **₹60,000**.
- **One-time:** registration/GST/trademark ₹20k, **demo kit set ₹1.2 L**, brochure/website ₹10k = **₹1.5 L**.
- **Funding ask:** ₹6 L from Nishant in tranches of ₹2.5 / 2.0 / 1.5 L.
- **Nishant request (same day):** two teachers at ₹18k + ₹3k travel = **₹42k/month for 6 months (₹2.52 L)**, "part of the ₹6 lakh".
- **Kit per school** [Derived from curriculum cost tables]: ≈ ₹0.93–1.16 L (agent 2). Agent 6 estimates ₹1.3–1.6 L; the range depends on class mix.

### 4.3 Unit economics [Derived; working in agent-2 §4 and agent-6 §2]

| Enrolled (Model A @ ₹350) | Revonix revenue | Less mentor ₹2.52 L, kits, consumables | Year-1 contribution |
|---|---|---|---|
| 150 | ₹3.94 L | — | **−₹64k to +₹19k** |
| 300 | ₹7.88 L | — | **₹2.4 – 3.8 L (30–49%)** |
| 500 | ₹13.1 L | (one mentor assumed) | ₹6.4 – 8.7 L |

- If GST must come out of the ₹350, revenue at 300 students drops to ₹6.67 L.
- Company break-even ≈ **2–3 schools of 300 students**. At the 150 minimum, no number of schools breaks even in year 1.
- The repo has **no P&L, no multi-year projection, no workbook price and no print cost**.

### 4.4 Verdict on the original pricing [Judgement]

| Retain | Change | Drop |
|---|---|---|
| Per-student annual anchor (easy for schools to budget); instalments aligned to fee collection (Apr/Aug/Dec); ₹0 setup; free demo → pilot funnel; transparency terms | GST stated explicitly; much lower minimum; price escalator in place of a 3-year freeze; workbooks priced as a line item | Parent-paid fee with a 25% revenue share (compliance [Verify Haryana fee rules / CBSE bye-laws], collection risk, parent pushback); full-time mentor per school; free kits; 5 km exclusivity |

---

## 5. Original customer acquisition strategy

**Segments and roles** ([agent-3 §1–2](phase-1-notes/agent-3-customers-market.md)):
- **Buyer:** the school. The documents never separate the **owner/trustee who signs and pays** from the **principal who approves**.
- **Payer (Model A):** parents, indirectly. They are also used as a pressure channel ("Is there a robotics lab in your child's school?" ads, `MARKETING_PLAYBOOK.md` §6.9).
- **The school's own teachers are not treated as users at all.** Revonix mentors deliver everything.
- **Second funnel:** mentor hiring ("B.Tech/BCA/MCA grads, science teachers").

**Funnel and timing** [Doc]: Oct–Jan is the selling window because "Schools decide their April programmes between November and February" (`nishant-request.html`). The sequence: leads → WhatsApp (40-sec video), LinkedIn (20 principals/day), walk-ins (5 schools/day) or warm partner intros → **free 1-hour demo class** or a "Free Lab Audit" for idle ATL labs → proposal within 48 hours → **free 4-week pilot** → signed by March → April launch.

**Channels:** WhatsApp Business, Instagram reels (4 a week, 40% "real lab footage"), Meta ads at ₹300–500/day within 100 km, LinkedIn, stalls at school events and principal associations, referral rewards, Google Business Profile, Young Inventor Challenge.

**Messaging:** NEP 2020 alignment, idle ATLs, admissions, founder-led Hinglish content, ethics guardrails (no income claims, consented real students only).

**Targets:** 5 demos by 30 Nov; 10+ demos and 2–3 LOIs by 31 Dec; 3–5 schools by 31 Jan / 28 Feb 2027.

**Leads database** [Doc / Derived, agent-3 §4]:

| Metric | Value |
|---|---|
| Rows | 900: 599 private, 220 government, 81 preschool; 96% in Rewari (452) + Mahendragarh (415) |
| Has phone / email / website | 44.9% / 19.3% / 27.9% |
| No contact channel at all | **48.9%** |
| Status = "New" | **100%**. Contact person, notes and follow-up are 0% filled |
| Data quality | 48 rows with non-school Google categories, including a petrol pump and a doctor rated Priority A; coaching centres (two on Nishant's visit list, one the top lead); duplicates by email (57), website (45), address (27) |
| Missing fields needed for pricing | Enrolment, board, fee band, lab/ATL presence. **Every price assumes 150–300 students per school, but no row records enrolment** |

**Assessment [Judgement]:** the funnel shape (demo → pilot → April contract, sold Nov–Feb) matches how Indian private schools buy and is worth keeping. The weaknesses are no logged execution, no owner-vs-principal distinction, an unqualified lead list, a heavy content-marketing workload for a one-person team, and a WhatsApp template citing a partner school "12 working prototypes" result the repo does not support (an ASCI advertising-standards risk).

**Timing note for the new plan:** today is 4 Dec 2026. The founder's own research says the 2027–28 buying window closes in February. **Only about 10–12 weeks of this season's window remain.** This will drive the Phase 3 and Phase 7 recommendations.

---

## 6. Previous course and product roadmap

### 6.1 What exists per class ([agent-4a](phase-1-notes/agent-4a-curriculum-3-7.md), [agent-4b](phase-1-notes/agent-4b-curriculum-8-12.md))

| Class | Name | Session length × count | Key tools | Headline projects | Plans | Workbook | Teacher guide |
|---|---|---|---|---|---|---|---|
| 3 | Story Explorers | 50 min × 76 | Unplugged, ScratchJr/Scratch, AI for Oceans | "My Name" animation, Panchatantra tale, Robot Helper story | Full + compact | 132 pp | **Yes** |
| 4 | Game Builders | 50 × 76 | Scratch, Teachable Machine | Catch-the-mangoes, kolam generator, recycle sorter | Mostly full | 130 pp + Build Book sample | No |
| 5 | Young Inventors | 50 × 76 | Scratch, ML for Kids | Clean India game, rule vs ML chatbot, bias fix | Mostly full | 130 pp | No |
| 6 | Maker | 70 × 76 | HTML/CSS, App Inventor, micro:bit, Tinkercad | Website, greeting app, plant alarm | Full M1–M8 | 130 pp | **Yes** |
| 7 | Coder | 70 × 76 | JavaScript, App Inventor + TinyDB, Arduino (Wokwi) | Expense tracker, parking sensor | Mixed | 130 pp | No |
| 8 | Shipper | 70 × 76 | GitHub Pages, CloudDB, ESP32, soldering | IoT community app capstone | Full | 130 pp | No |
| 9 | Full-Stack Designer | 85 × 76 | Figma, Supabase, APIs | AQI app, team full-stack app | Full | 131 pp | No |
| 10 | AI Product Builder | 85 × 68 (board) | LLM APIs via Revonix Gateway, RAG, evals | Live AI tool, doubles as CBSE 417 project | Full | 130 pp | No |
| 11 | Studio Apprentice | 90 + 60 × 76 | Professional tools; paid client work | First paid project, pitch deck | Full | 130 pp | No |
| 12 | Founder Sprint | 90 + 60 × 68 (board) | Startup tooling | MVP, 066 business plan, Demo Day | Full | 130 pp | No |

### 6.2 Quality and fit [Judgement, consolidated from agents 4a, 4b, 6]
- **Strengths:**
  - Pedagogy: Use→Modify→Create, PRIMM, spaced "Remember Ring", unplugged-first.
  - Assessment: no marks; rubrics and badges.
  - Strong Indian localisation.
  - Every lesson mapped to CBSE CT&AI, NCERT, CSTA and AI4K12. Mappings are flagged "verify" in `curriculum/README.md`.
  - Current, responsible AI teaching: the "Three Gears" policy, red-teaming, deepfake checks.
- **Weaknesses:**
  - **Narrow:** coding takes 70–80% of the time. Science and maths appear only as NCERT links. From Class 9 there are zero physics, chemistry or biology links, no robotics, no 3D printing, and hardware only in Class 8.
  - **Designed for elite conditions:** good labs and skilled facilitators. A ₹18k mentor is expected to teach everything from Scratch to RAG and Supabase.
  - **Doesn't fit the timetable:** 50–90-minute sessions vs 35–45-minute periods. Only ~47–57% of the designed time fits (agent 6 §4).
  - **Unbuilt infrastructure:** Classes 9–12 need the AI Gateway, Tutor and Lab Console; Class 8 needs a Firebase relay. None of these exist.
  - **Classes 11–12 cannot be licensed:** they depend on Revonix running a supervised paid-client studio with minors.
  - **Board alignment is uneven:** 417 and 402 are mapped in depth; 843 and 083 are barely touched; there is no Python track.

---

## 7. Existing assets that can be reused

| # | Asset | Location | Reuse in the new strategy | Caveat |
|---|---|---|---|---|
| 1 | **Robo Raju cast** (Raju, Anaya, Kabir, Dadi): character bible with a locked visual spec, Gemini image prompts, Hindi lines, SVG character kit | `book/class-03/robo-raju-story.md`, `assets/characters.js` | Recurring video mascot across classes 3–8; character-consistency starting point for Gemini/Veo | Antenna colour inconsistent in code; watercolour style ≠ 3D logo style; check commercial terms of AI image output |
| 2 | **Workbook and teacher-guide generator** (content as JS data → print-ready PDF with answer keys) | `book/shared/wb-engine.js`, `tg-engine.js`, `book-parts.js` | AI pipeline can emit `unit()`/`page()`/`session()` objects per lesson → worksheets and teacher guides automatically | Uses headless Chrome; needs a small refactor to per-lesson packs |
| 3 | **Ten 130-page workbooks** (~1,000 activity pages with answer keys) | `book/class-NN/` | Worksheet bank seeding the new courses | Replace CC BY-SA Wikimedia photos; ISBN blank |
| 4 | **Build Book per-lesson format** (concept → unplugged → practice → plan → bug hunt → reflect) | `curriculum/build-book-sample-class4-august.pdf` | Template for the per-lesson "video + worksheet + activity" pack | 7 pages only |
| 5 | **744 lesson plans** with objectives, timed flows, misconceptions, exit tickets | `curriculum/class-*/` | Raw material for scripts; ~30 strong animated-lesson candidates identified (agent-4a §5.3, agent-4b §7.2) | Re-cut to 35–45-min periods; tool tutorials suit screen recording, not cartoons |
| 6 | **Teacher guides** (76 sessions each) | `book/class-03/`, `book/class-06/` | Model for teacher-facing guides, essential if school teachers deliver | Only 2 of 10 classes |
| 7 | **Framework rules:** AI-age ladder, safety SOP, DPDP/consent, "no prodigies" marketing ethics | `curriculum/00-framework.md` §6; `program-design-and-market.md` §2.2 | Child-safety and AI-content policy; trust signal for principals | — |
| 8 | **Policy research** (CBSE CT&AI 3–8, NEP, ATL, 417/402/066 mapping) | `curriculum/00-research/` | "Why now" for the pitch | Re-verify against primary sources in Phase 2 |
| 9 | **Lead list** (900 rows) | `leads/` | Starting prospect list after cleaning and enrichment (UDISE+ enrolment, board, fee band) | Half lack contacts; non-schools |
| 10 | **Proposal formats, funnel, WhatsApp/partner scripts, KPI sheet** | `proposals/`, `MARKETING_PLAYBOOK.md` | Structure for the new sales kit | Remove the unverifiable claim |
| 11 | **Brand basics:** name, lime #8EF012/#8BEA13 + ink #111 palette, Nunito, level names, Hinglish voice | `book/shared/revonix-logo.png`, `*.css` | Brand continuity | Logo is a 2000-px raster (no vector) with a chatbot-head mark; ~7 display fonts and three competing accent colours (lime, teal #0F6E8C, orange #E2572B) |
| 12 | **Legal checklist** | `revonix-legal-checklist.html` | Base compliance register | Add content licensing, AI-content disclosure, school data agreements |
| 13 | **Governance:** roles, vesting, tranche-linked funding, Monday update | `revonix-partnership-plan.html` | Keep. Re-base the numbers on the new model | — |

---

## 8. Outdated ideas (in light of the new direction and the audit)

| Idea | Why it is outdated | Verdict |
|---|---|---|
| Full-time Revonix mentor in every school | Largest cost; caps growth; hard to hire for Scratch-to-RAG skills; the video model shifts delivery to the school's own teachers | **Replace** with teacher-delivered content plus Revonix training and support (premium tier may keep visiting trainers) |
| Parent-paid lab fee with a 25% school share | Compliance uncertain; collection risk; parents resist new compulsory fees; ATL schools cannot charge students | **Drop** as default; school-paid licence instead |
| Free kits owned by Revonix (₹1–1.6 L per school) | Capital-intensive; not in the budget | **Make optional**, sold or rented separately |
| "Robotics lab" as the headline | The curriculum has no robotics; the new product is animated courses | **Re-position** (Phase 12/Document 2) |
| 76 sessions × 50–90 min, one programme for all of Classes 3–9 | Doesn't fit 35–45-min periods; too much to produce or sell at once | **Re-cut** into shorter, modular, period-sized lessons; launch a narrow grade band first |
| Class 11 Revonix Studio (paid client work by minors) | Legal, insurance and supervision load; cannot be licensed | **Kill for now** |
| Class 10/12 summer intensives | Board-year pressure; outside school contracts | **Kill for 2027–28** |
| Revonix AI Gateway, Tutor, Lab Console; `curriculum-explorer` app | Unbudgeted software for unsold classes | **Defer**; build only the internal content pipeline (Phase 5/6) |
| 5 km exclusivity and 3-year price freeze | Blocks density in small towns; removes pricing flexibility | **Drop / replace** with an escalator |
| 4 reels a week + Meta ads as main acquisition | Too heavy for a tiny team; schools buy through relationships | **Reduce**; direct outreach first |
| "Real lab footage" as the core marketing proof | The product becomes video courses plus classroom outcomes | **Replace** with demo lessons and pilot results |
| Monthly Young Inventor Challenge, regional competitions | Time and kit drain before revenue | **Defer** |

---

## 9. Unanswered questions and missing information

**Questions only the founder can answer** (they change the Phase 3 recommendations):
1. **Execution since 25 Oct 2026:** Was the company incorporated? Did Nishant agree to ₹6 L, to ₹2.52 L, or to neither? Were teachers hired? How many schools were contacted or demoed? (The leads file shows none.)
2. **Revonix 1.0:** what did it sell, to whom, for how long, and with what revenue? Is there any school relationship, testimonial or footage from it that can be cited truthfully?
3. **Partner school:** does one exist today? (The playbook references "[Partner School]".)
4. **Budget for the pivot:** how much cash and how many hours per week are available for the next 6 months? Is Nishant's funding still on the table for a video-led model?
5. **Team:** does anyone besides the founder have scripting, animation/video-editing, teaching or sales capability?
6. **Website:** what is currently on revonixlabs.in? (Blocked from this session; please allow the domain or paste the text.)
7. **Language:** should videos be Hindi, English or Hinglish? Are HBSE (Hindi-medium) schools in scope?
8. **Who owns devices?** Do target schools have projectors or smart boards in classrooms, or only a computer lab? This is critical for a video product.

**Information missing from the repo** (to be filled by research in Phases 2–3):
- School enrolment, fee bands and board mix for the target districts (UDISE+ data) [Verify].
- Current, verified competitor pricing (repo figures are "indicative") [Verify].
- Haryana fee-regulation and CBSE affiliation rules on third-party fees [Verify].
- The exact current CBSE CT&AI requirements, hours and classes, and whether NCERT/CBSE already provide free videos [Verify].
- Licensing terms for AI-generated video and images used commercially [Verify].
- A P&L, cash-flow plan, workbook print cost and GST treatment.

---

## 10. What Phase 1 implies for the next phases (hypotheses, not yet recommendations)

These are **hypotheses to test** in Phase 2 (market research) and Phase 3 (business model). They are not decisions.

| # | Hypothesis | Grounded in | Must be tested by |
|---|---|---|---|
| H1 | A school-paid annual licence in which school teachers deliver Revonix lessons beats a model that needs Revonix mentors | Mentor cost dominates unit economics (§4.3); mentor hiring was a bottleneck (`nishant-request.html`) | Competitor models; principal interviews; teacher capacity |
| H2 | Classes 3–8 with a CT&AI / "understand-science-through-animation" theme is the best first band | CBSE CT&AI 3–8 tailwind; strongest assets (Robo Raju, Class 3–7 workbooks, 2 teacher guides) | Verify CBSE requirements; competitor density; school demand |
| H3 | Animated video alone is commoditised (free DIKSHA, NCERT, YouTube). **Video + worksheet + activity + teacher guide + reporting** is the defensible product | Agent 6 §10; agent 4a §3 | Competitor and substitute research |
| H4 | Video lessons must fit a 35–40-minute period: e.g. a 4–6-minute animated core, then a teacher-led activity and worksheet | Timetable mismatch (§6.2) | School timetable research; pilot |
| H5 | Sell before producing at scale: 1 grade band × 1–2 courses × ~6–8 lessons for demos and paid pilots this season | 10–12 weeks left in the buying window; founder's own focus rule | Phase 7 pilot design; willingness-to-pay test |
| H6 | Hands-on kits remain an upsell, not the core | Kit capex; ATL schools already own kits | ATL activity research; kit pricing |
| H7 | Positioning shifts from "robotics lab" to understanding-first, curriculum-aligned animated STEM learning for schools | Robotics claim unsupported by content; new product | Phase 2 and Phase 12 |

---

### Disagreements between agents (not hidden)
- **Kit cost per school:** agent 2 derives ₹0.93–1.16 L from curriculum cost tables; agent 6 estimates ₹1.3–1.6 L. The gap is class mix and shared lab equipment. **Use ₹1–1.6 L as the range.** The pivot makes this mostly moot.
- **Reusability of Classes 9–10:** agent 4b rates them high for video. Agent 6 urges deferring Classes 8–9 hardware and full-stack work because schools lack mentors and session time. **Reconciled:** the *concept* units are reusable as video; the *build* units are deferred.
- **Brand logo:** agent 5 says the chatbot-robot mark reads as a "robotics/chatbot brand" and may not suit the new direction. Logo decisions are deferred to Phase 12; no redesign for aesthetics alone.

---
*Next: Phase 2, independent market research and competitor analysis (Indian school market, NEP/NCF/CBSE requirements, competitors, pricing benchmarks). Progress log: [PROGRESS.md](PROGRESS.md).*
