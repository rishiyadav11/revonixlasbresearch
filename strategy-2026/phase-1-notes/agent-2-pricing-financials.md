# Phase 1 · Agent 2 — Pricing and Financial Reconstruction

Researcher: Pricing and Financial Researcher · Date: 2026-12-04 · Repo state: commit `6ffa429` (whole repo arrived in one commit `cf4ed04`, so there is no git history of earlier price versions).

**Method.** Read every key file and grepped the whole repo (curriculum/*.md, book/**/*.js and *.html, PDFs through `pdftotext`, leads CSV) for ₹, Rs, INR, lakh, crore, price, fee, cost, margin, revenue, salary, per student, budget, kit. **PDF check:** all three PDFs in `proposals/` match their HTML sources. Every figure, table and term is the same (word counts: lab-fee 746 vs 756, brand 793 vs 796, Nishant 749 vs 754; the small gaps are markup only). Labels used below: **[STATED]** means the figure is in the repo. **[DERIVED]** means I calculated it, and the arithmetic is shown. **[JUDGEMENT]** means it is my opinion.

---

## 1. Inventory of price and cost figures

### 1a. Prices offered to schools and parents
| Figure | What it is | File:line |
|---|---|---|
| ₹300–400 per student per month, for 10 months | Suggested lab fee the school charges parents (Lab Fee model) | proposals/partnership-lab-fee.html:100 |
| 25% school / 75% Revonix | Revenue split of lab fee collected | partnership-lab-fee.html:73,102,103 |
| ₹0 | School setup cost (kits and mentor from Revonix) | partnership-lab-fee.html:74 |
| ₹350 × 150/300/500 students → ₹5,25,000 / ₹10,50,000 / ₹17,50,000 collected; school share ₹1,31,250 / ₹2,62,500 / ₹4,37,500 | Worked example | partnership-lab-fee.html:109–111 |
| Minimum 150 students, or a minimum payment equal to 150 students | Floor "so a full-time mentor can be placed" | partnership-lab-fee.html:147 |
| Pay 75% by the 10th of each month; 60 days' notice to exit; 3-year agreement locks share and fee | Terms | partnership-lab-fee.html:146,149,152 |
| ₹2,400 per student per year (₹240 a month equivalent) | Brand & Admissions model price, fixed for 3 years | proposals/partnership-brand.html:77,131,160 |
| ₹3,60,000 / ₹7,20,000 / ₹12,00,000 | Annual fee at 150/300/500 students | partnership-brand.html:126–128 |
| Instalments 40% April, 30% August, 30% December; minimum 100 students; GST extra | Terms | partnership-brand.html:131 |
| 5 km exclusivity, 3 sessions (2027–28 to 2029–30), 90 days' notice after year 1 | Terms | partnership-brand.html:74,160,161,163 |
| Free demo class; 4-week pilot at no charge (Jan–Feb 2027) | Free acquisition offers | partnership-lab-fee.html:162–163; partnership-brand.html:174 |
| Loss or deliberate damage of kits "charged at cost" | Kit liability | partnership-lab-fee.html:150; partnership-brand.html:162 |
| Revonix Studio bands: brochure ₹8,000–15,000; 5–10 pages + CMS ₹20,000–40,000; booking/e-commerce ₹30,000–60,000; FAQ bot/tool ₹15,000–50,000; maintenance ₹2,000–6,000/month | Class 11–12 client-project prices (Revonix bills the client) | curriculum/class-11-studio-apprentice/months-01-05.md:740; curriculum/00-research/founder-classes-11-12.md:73–77 |
| Different bands: brochure ₹15,000–30,000, small web app ₹30,000–60,000, FAQ bot ₹20,000–40,000 | Studio bands in the student workbook (these conflict with the line above) | book/class-11/units/units-a.js:185 |
| Revonix fee 50% / team share 50% (illustrative, ₹24,000 project) | Studio revenue split | book/class-11/units/units-b.js:62 |
| 40–60% to student team "after Revonix's fee" | Research recommendation | curriculum/00-research/founder-classes-11-12.md:58 |
| 50% advance, 50% on launch; ₹14,500 + GST worked example | Studio payment terms | curriculum/class-11-studio-apprentice/months-01-05.md:753–755 |

### 1b. Staff and operating costs
| Figure | What it is | File:line |
|---|---|---|
| ₹18,000/month per teacher × 2; travel allowance ₹3,000 each; total ₹42,000/month, ₹2,52,000 over 6 months (Dec 2026–May 2027) | Pre-launch teacher/mentor cost asked of Nishant | proposals/nishant-request.html:73,75,95–98 |
| "Part of the ₹6 lakh we discussed, not on top of it" | Funding envelope | nishant-request.html:101 |
| Revonix receives ~₹7,87,500/yr at 300 students (Lab Fee); both teachers cost ₹5,04,000/yr; Brand pays ₹7,20,000 | Payback claim | nishant-request.html:106 |
| Founder stipend ₹20,000; 1 part-time mentor ₹15,000; travel ₹8,000; Meta ads + content ₹10,000; print and demo consumables ₹4,000; phone/software ₹3,000; **monthly burn ₹60,000** | Startup monthly budget ("estimates") | revonix-partnership-plan.html:208–214 |
| Registration/GST/trademark ₹20,000; demo kit set ₹1,20,000; brochure/website ₹10,000; **one-time ₹1,50,000** | Startup one-time costs | revonix-partnership-plan.html:222–225 |
| 6-month runway ≈ ₹5.1 lakh; ask ₹6 lakh; tranches ₹2.5 L / ₹2.0 L / ₹1.5 L | Funding plan | revonix-partnership-plan.html:229,234–236 |
| Spend over ₹50,000 outside budget needs all three founders; Option B ₹3 lakh interest-free loan + 15% equity | Governance | revonix-partnership-plan.html:265,269 |
| Equity 65 / 25 / 10 | Rishi / Nishant / Dheeraj | revonix-partnership-plan.html:249–252 |
| Meta ads ₹300–500/day; start at ₹300/day; local creators ₹2–5k | Marketing spend | MARKETING_PLAYBOOK.md:110,139,94 |
| Mentor salary "₹__/month", referral reward "₹__", mentor referral bonus "₹__" | Left blank | MARKETING_PLAYBOOK.md:52,54,107,117 |
| DSC ₹4,500–7,500; incorporation ₹0 + stamp duty; trademark ₹4,500/class; copyright ₹500/work; audit ₹10,000–25,000/yr | Government/compliance costs | revonix-legal-checklist.html:141–146 |
| GST "usually 18%" on training for private schools; kits are goods | Tax | revonix-legal-checklist.html:177 |
| Netlify ₹1,600–2,200/month per centre; Supabase Pro ₹2,100/month if needed | Hosting (Class 10) | curriculum/class-10-ai-product-builder/months-01-05.md:88–89 |
| AI Gateway ~₹40–70 per student per month (Class 9) vs ₹150–400 per student per year (Class 10); ₹200–500 per team per month (Class 12) | LLM running cost (inconsistent estimates) | class-09.../months-01-05.md:116; class-10.../months-01-05.md:90; class-12.../months-01-05.md:98 |

### 1c. Hardware, kits and consumables (all marked "indicative/verify" in source)
| Figure | What it is | File:line |
|---|---|---|
| micro:bit V2.2 ~₹1,999; Uno-compatible ₹350–900; ESP32 ₹200–450; sensors ₹60–150 | Retail unit prices | curriculum/00-research/builder-classes-6-8.md:113–121 |
| Class 6 kit ~₹2,400; Class 7 ₹1,500–1,800; Class 8 ₹1,000–1,400 | Suggested kit bundles | builder-classes-6-8.md:125–127 |
| Class 6: ~₹1,400–1,600 per student (1:2); low-cost simulator path ~₹250–300 | Hardware per student | class-06-maker/months-01-05.md:75,77 |
| Class 6: ~₹25,000 for 10 kits (batch of 24) | Batch kit | class-06-maker/months-06-10.md:80 |
| Class 6 tablets 12 × ₹8,000 = ₹96,000 (school-owned or emulator) | Devices | class-06-maker/months-01-05.md:66 |
| Class 7 kit ₹1,350–2,140 (₹450–715 per student at 1:3); shared extras ≈ ₹2,500 | Kit | class-07-coder/months-06-10.md:57–58 |
| Class 7: ₹700–1,000 per student per year beyond school assets | Per-student cost | class-07-coder/months-01-05.md:66 |
| Class 8 kit ₹1,500–1,800 (₹750–900 per student at 1:2); router ₹1,200–1,800; spares ₹1,800; multimeters ₹1,600; soldering ₹9,000–12,000; power banks ₹3,000 | Kit + shared lab | class-08-shipper/months-01-05.md:88,92–99 |
| Class 8: ₹1,000–1,400 per student per year (consumables + kit share) | Per-student cost | class-08-shipper/months-01-05.md:101 |
| Class 3 consumables ≈ ₹16,000–18,000 per batch per year (≈ ₹800–900 per child) | Includes mice and headphones | class-03-story-explorers/months-01-05.md:57 |
| Class 4 ≈ ₹4,500 per batch per year; unplugged kit ₹1,800 per batch | Consumables | class-04-game-builders/months-01-05.md:70,63 |
| Class 5 ₹450–600 per student per year; one-time ₹12,000–20,000 per 20-seat lab | Consumables + centre kit | class-05-young-inventors/months-01-05.md:76 |
| Class 9 ₹500–900 per student-year (AI + consumables); Class 10 ₹400–800 per year; Class 11 ₹500–1,000; Class 12 ₹1,500–4,000 per team | Running costs | class-09:124; class-10:96; class-11:106; class-12:110 |
| Printing items: design notebook ~₹40–80, Studio Handbook ₹150/student, certificates ~₹30/child | Small print costs | class-03:51; class-05:69; class-06:73; class-11:103; class-04 months-06-10:1404 |

### 1d. Market benchmarks recorded by the founder (all "indicative")
B2B in-school ₹1,500–6,000 per student per year (program-design-and-market.md:54); Avishkaar ₹9,999 for 20 sessions + kit (:47); Codeyoung ~₹19,999 per 48 classes (:41); B2C ₹400–1,500 per class (:53); ATL ₹20 lakh over 5 years, "schools cannot charge students for ATL activities" (:48); Codingal teacher pay ₹200–500 per class (:40).

**Not found anywhere:** a price for the printed workbooks or books (all show `ISBN: ____`, book/shared/book-parts.js:38; workbooks are 130–132 pages each per `pdfinfo`), the cost of printing a workbook, a price for the Founder (Class 11–12) add-on, a price for the May module or Summer Sprint, a multi-year P&L, and a subscription or SaaS price.

---

## 2. Reconstructed original pricing models

**Model A — Lab Fee Partnership (revenue share)** [STATED, partnership-lab-fee.html]
- The school adds a ₹300–400/month lab fee to its declared fee structure. It collects the fee with tuition for 10 months, keeps 25%, and pays Revonix 75% monthly.
- Revonix supplies everything: a full-time mentor on campus, a monthly lead visit, kits and repairs, curriculum, events and certificates. The school's setup cost is ₹0.
- Scope is **Class 3–9** (:76,122), 2 periods/week per class, 76 sessions a year. All students in the chosen classes are recommended to join (:148).
- Floor of 150 students. Without the floor, a mentor cannot be justified at one school.
- The parent pays ₹3,000–4,000 a year [DERIVED: 300×10, 400×10].

**Model B — Brand & Admissions Partnership (fixed fee)** [STATED, partnership-brand.html]
- The school pays Revonix ₹2,400 per student per year directly, fixed for 3 years, in 3 instalments (40/30/30). Minimum 100 students.
- Same programme as Model A, plus a marketing package: co-branded lab signage, 12+ reels, 3 parent events, Young Inventor Challenge, trustee reports, and 5 km exclusivity.
- Founder (11–12) is listed as an "optional add-on" (:111) with no price.

**Model C — Revonix Studio (Class 11–12 client work)** [STATED, curriculum + workbook]
- Revonix sells websites and bots to local businesses, built by supervised students. It is priced in fixed bands, with GST added by Revonix, and the student team gets an honorarium.
- This is a secondary revenue line, not a school price. The band figures conflict between documents (see 1a).

**Free funnel** [STATED]: free demo class, then a free 4-week pilot, then a signed agreement by March for an April start (partnership-lab-fee.html:162–165).

[DERIVED] Comparing the models per student (at ₹350 in Model A): Revonix gets ₹2,625 under A (350×10×0.75) and ₹2,400 under B. That makes **B 8.6% less revenue (225/2,625) while delivering more** (marketing, events, exclusivity). B's advantage is cash timing: at 300 students, ₹2,88,000 arrives in April.

---

## 3. Reconstructed cost structure

**Staff (largest cost).** A mentor costs ₹18,000/month plus ₹3,000 travel (nishant-request.html:95–97) [STATED]. The earlier plan budgeted ₹15,000 for a part-time mentor (partnership-plan:209). [DERIVED] A full-time mentor costs ₹2,52,000 a year over 12 months (21,000×12). Per enrolled student that is ₹1,680 at 150 students, ₹840 at 300 and ₹504 at 500. Hiring profile: B.Tech/BCA/B.Sc/diploma, 2-week training, police verification (nishant-request.html:114–123). The cost of the monthly "Revonix lead" visit is not budgeted anywhere.

**Kits (capex per school, owned by Revonix).** [DERIVED from curriculum figures, assuming one batch-of-24 kit set per class level as equipment-list.md:151 says. PCs, tablets and projector come from the school.]
- Class 6 ≈ ₹25,000 (class-06 months-06-10:80).
- Class 7 ≈ 8 kits × ₹1,350–2,140 + ₹2,500 shared = ₹13,300–19,620.
- Class 8 ≈ 12 kits × ₹1,500–1,800 + shared ₹16,600–20,200 = ₹34,600–41,800.
- Explorer one-time items ≈ ₹20,000–30,000 (Class 5 centre kit ₹12–20k, Class 4 unplugged ₹1.8k, Class 3 mice and headphones ~₹7k).
- **Total ≈ ₹0.93–1.16 lakh per school.** Over 3 years that is ≈ ₹31,000–39,000 a year.
- The startup demo kit is a separate cost: ₹1,20,000 (partnership-plan:223).

**Consumables and printing.** The curriculum gives ₹450–900 per student a year for Explorer and ₹700–1,400 for Builder, both including kit share. [JUDGEMENT] Pure consumables (batteries, journals, printing, certificates, badges) look like about ₹200–600 per student, or ₹0.6–1.8 lakh for a 300-student school. No figure exists for printing the 130-page workbooks.

**Company overhead.** [STATED] ₹60,000/month burn (stipend 20k, mentor 15k, travel 8k, ads 10k, print 4k, misc 3k). [DERIVED] Without the mentor this is ₹45,000/month, or ₹5.4 lakh a year of overhead. With the two teachers in place of the one mentor it becomes ₹87,000/month (60,000 − 15,000 + 42,000).

**Compliance.** ₹20,000 one-time (partnership-plan:222). Legal checklist items add up to about ₹9,500–13,000 of fees in year 1 plus a ₹10–25k audit [DERIVED: DSC 4,500–7,500 + 1 trademark 4,500 + copyright 500 = 9,500–12,500]. GST at 18% is likely (legal-checklist:177).

---

## 4. Revenue projections and unit economics

**Stated projections.** The repo has **no multi-year revenue projection or P&L**. The only stated items are:
- the per-school examples above;
- the payback claim "One signed school covers both teachers" (nishant-request.html:106);
- targets of 3–5 schools signed by 28 Feb 2027 (nishant-request.html:172; partnership-plan Step 7).

**[DERIVED] Year-1 contribution per school, Lab Fee at ₹350.** Contribution is revenue minus the mentor, kits (full year-1 capex) and consumables. It is before lead visits, events, demos and GST effects.

| Enrolled | Revonix revenue | Mentor | Kits (yr-1) | Consumables | Contribution | Margin |
|---|---|---|---|---|---|---|
| 150 | 3,93,750 | 2,52,000 | 93k–116k | 30k–90k | **−64,250 to +18,750** | −16% to +5% |
| 300 | 7,87,500 | 2,52,000 | 93k–116k | 60k–180k | **2,39,500 to 3,82,500** | 30%–49% |
| 500 | 13,12,500 | 2,52,000 (if 1 mentor suffices) | 93k–116k | 100k–300k | **6,44,500 to 8,67,500** | 49%–66% |

Arithmetic for the 300-student row: 7,87,500 − 2,52,000 − 1,16,000 − 1,80,000 = 2,39,500 (low case), and 7,87,500 − 2,52,000 − 93,000 − 60,000 = 3,82,500 (high case). The Brand model at 300 students gives ₹7,20,000, so contribution is ₹67,500 lower (7,87,500 − 7,20,000) before counting the cost of reels and events.

**Five issues the original model does not address:**
1. **GST ambiguity.** If the ₹350 fee includes GST, Revonix nets 7,87,500 ÷ 1.18 = ₹6,67,373. Contribution then falls by ₹1,20,127.
2. **Minimum-size schools lose money in year 1.** A school at the 150-student floor roughly breaks even or loses money, which undermines the "minimum 150" guarantee.
3. **The payback claim is only true at the gross level.** ₹7,87,500 > ₹5,04,000, but that leaves ₹2,83,500 for kits, consumables and all overhead. The second teacher also has no school to work in until a second school signs.
4. **Funding gap.** [DERIVED] Six months at ₹87,000 is ₹5.22 lakh, plus ₹1.5 lakh one-time, which is ₹6.72 lakh. That is **≈ ₹0.72 lakh more than the ₹6 lakh envelope**, unless other budget lines are cut.
5. **Batch size vs staffing.** Batch caps are ≤20 (Explorer, with 2 adults) and ≤24 (Builder) (program-design:77; 00-framework.md:64). The equipment list assumes 40-student sections (equipment-list.md:3). Running 40-student sections at those caps needs split batches or a second adult, which could double mentor hours. The proposals price for one mentor only.

**[DERIVED] Company break-even.** Overhead is ₹5.4 lakh a year. Each 300-student school contributes ₹2.4–3.8 lakh, so break-even needs **about 2–3 schools of 300 students** (5.4/3.8 = 1.4; 5.4/2.4 = 2.25). At the 150-student floor no number of schools reaches break-even in year 1. If 3–5 schools sign at 300 students, gross revenue would be ₹23.6–39.4 lakh (3 × 7.875 and 5 × 7.875). This is not projected anywhere in the repo.

---

## 5. Realistic vs. unrealistic for Haryana tier-2/3 budget private schools [JUDGEMENT]

Context [STATED]: the lead list has 900 rows. 452 are in Rewari and 415 in Mahendragarh; 599 are private, 220 government and 81 preschools (leads/Revonix_School_Leads_all.csv, my count).

**Realistic**
- **Zero capex for the school, with kits and staff from the vendor.** Budget schools will not fund a ₹1 lakh+ lab. This is the right shape.
- **Admission-season framing** (Demo Day, Feb showcase, reels before admissions). Budget schools compete locally on visible differentiators.
- **Free demo and pilot, then sign for April.** This matches the stated Oct–Jan buying window (MARKETING_PLAYBOOK.md:13).
- **A per-student price of ₹2,400–3,500 a year.** This is inside the founder's own benchmark of ₹1,500–6,000 for private schools (program-design:54). It may fit mid-fee CBSE schools in Rewari or Narnaul.
- **Low-cost hardware choices** (Uno clones, ESP32, simulator-first) and the simulator fallback at ~₹250–300 per student (class-06:77).

**Expensive or unrealistic**
- **₹300–400/month added to fees, for every student in the class.** In a budget school whose tuition is likely in the low thousands per month (I have not verified this; the repo has no school fee data), that is a large percentage increase. Bundling it compulsorily invites parent push-back. Fee-structure changes in Haryana private schools are also regulated, and "added to the school's declared fee structure" (partnership-lab-fee.html:100) needs legal checking.
- **A full-time engineer-mentor per school at ₹18k.** The salary is plausible locally, but quality, retention and travel across rural Mahendragarh are fragile. The model only works above about 250–300 students, and most budget schools in Classes 3–9 may not reach that.
- **The Brand model's marketing promises** (12+ reels, press notes, 3 events, trustee reports) are founder-time-heavy and unpriced. Each extra school multiplies them.
- **Classes 9–12 tooling** (AI gateway, Netlify, laptops with 8 GB RAM, ₹35–50k reference laptops at class-11:92) is beyond typical budget-school labs.
- **Government schools** (220 leads) cannot charge students for ATL activities (program-design:48), so Model A cannot be sold to them at all.
- **The 25% share paid to the school**, described as "for the room, timetable slots and fee collection", may be read as a commission. The proposal pre-empts this with "No cash, no individual commissions", but it is still a reputational risk.

---

## 6. Retain vs. change (for a licensed AI-animated video-course model) [JUDGEMENT]

**Retain**
- **Per-student annual pricing anchor, with a fixed 3-year price and a school-level minimum.** Schools already understand it, and the brand proposal's ₹2,400 anchor is a useful upper reference.
- **Instalments (40/30/30)** rather than monthly remittance from the school. This means less collection risk and earlier cash.
- **₹0 school setup and a free demo/pilot funnel** with a March signing deadline.
- **Transparency terms** (institution-to-institution invoices, no cash, IP stays with Revonix, exit notice) and the parent-consent clauses.
- **Showcase and admissions value** (Demo Day, certificates, portfolio) as the selling point to owners.
- **The simulator-first, low-hardware path** (Wokwi, Tinkercad, MakeCode). It fits a video model with optional kits.
- **The detailed curriculum cost tables.** They can become an optional "kit add-on" price list.

**Change**
- **Remove the per-school full-time mentor.** It is the main cost (₹2.52 lakh per school per year) and the reason for the 150-student floor. Video courses delivered by the school's own computer teacher, plus teacher training and remote support, change unit economics from about 30–49% contribution to licence-like margins.
- **Re-price lower and per school or per class**, with a much lower minimum, so 100–200-student budget schools are viable. The new price needs fresh validation; do not carry over ₹2,400–4,000 without mystery-shopping.
- **Prefer school-paid licences over revenue-share lab fees** added to parent fees. If a parent-facing fee is kept, make it small and optional, with a smaller school share.
- **Make kits an optional add-on with a separate price** rather than a bundled Revonix-owned asset.
- **Monetise the printed workbooks explicitly** (MRP, print cost, per-student book fee). They exist, but they are unpriced and their print cost is unknown.
- **Shrink the Brand marketing package to deliverables that scale** (templated reels, AI-generated school-specific promos).
- **Resolve GST treatment before quoting.** Check whether education-service exemptions apply to digital content licensed to schools versus training services (legal-checklist:177).
- **Rebuild the startup budget.** Video production tooling, AI subscriptions and editing replace mentor salaries. The ₹6 lakh envelope and tranches can stay as a structure.

---

## 7. Missing financial information
1. Actual tuition fee levels of the target schools (no fee data in the leads file or anywhere else), which is needed to test affordability.
2. Workbook and book print cost per copy, print run, MRP, ISBN status, and who pays (books are 130–132 pages).
3. Whether the ₹300–400 lab fee and the ₹2,400 fee include GST; the GST rate and SAC code actually applicable.
4. Section sizes and enrolment per school in Classes 3–9. This drives the mentor count, given the batch caps of 20–24.
5. Cost of the monthly "Revonix lead" visits, events (Demo Day, Showcase, Open Houses), certificates, reels and press.
6. Cost of the free demos and 4-week pilots (mentor time, consumables, travel) and the expected conversion rate (CAC).
7. Bulk kit prices, the actual demo-kit inventory, and kit loss and breakage rates (only "about 20% lost" for small parts, equipment-list.md:153).
8. Payment default and collection risk under Model A (school remits monthly), with no late-fee or escrow terms.
9. Prices for the Founder (11–12) add-on, the May module and the Summer Sprint. Studio band conflicts are unresolved (₹8–15k vs ₹15–30k brochure).
10. A consistent AI Gateway cost (₹40–70/month vs ₹150–400/year per student).
11. Mentor salary in the playbook (left as "₹__"), mentor retention, and replacement cost.
12. Whether Nishant approved the ₹2.52 lakh and the ₹6 lakh, and the actual cash position today. There is no record of a decision after 25 Oct 2026.
13. Any multi-year revenue, P&L or cash-flow projection. None exists in the repo.
14. For the new strategy: AI video production cost per minute or course, tool subscriptions, and licensing price benchmarks. None of these are in the repo.
