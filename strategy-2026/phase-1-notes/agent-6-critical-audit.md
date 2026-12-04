# Agent 6: Critical Business Audit of the Existing Revonix Plan

*Phase 1 note. Prepared 2026-12-04. Read-only audit of the repository as of that date. Scope: the partnership plan, the two school proposals, the Nishant request, the marketing playbook, the legal checklist, the curriculum, the equipment list and the leads file.*

**Conventions**
- **[E]** = evidence: what the repo says, with file and line or section.
- **[J]** = my judgement or inference.
- **[V]** = needs outside checking (web or legal research) in a later phase. I have not asserted these as fact.
- Rupee arithmetic uses only figures from the repo unless a line is marked as my assumption.

---

## 0. Repository facts that frame everything

- [E] The original work is one git commit ("first commit", cf4ed04). There is no history of drafts, pilots, school feedback or changes. A second commit only adds `strategy-2026/`.
- [E] `.claude/launch.json` defines a `curriculum-explorer` npm app on port 3000. The `curriculum-explorer/` directory exists but is **empty**. No package.json, no code.
- [E] The curriculum was written to a spec for automated writers. `curriculum/00-framework.md` line 144 says "Two writers work on each class (M1–M5 and M6–M10)", and lines 315–316 assign files to "Agent A" and "Agent B". [J] The lesson plans were almost certainly AI-generated, and nothing in the repo shows they have been tried in a classroom.
- [E] Leads file `leads/Revonix_School_Leads_all.csv` has 900 rows. **Status = "New" for all 900.** Contact person, Notes and Next follow-up are blank in every row. [J] Either the CSV is stale or no outreach has been logged. The partnership plan's 30 Nov milestone ("50 schools contacted, 5 demo classes done", `revonix-partnership-plan.html` line 338) cannot be confirmed from the repo. [V] Ask the founder what has actually happened since 25 Oct.

---

## 1. Weak assumptions

**1.1 Schools will add a ₹300–400/month "lab fee" for whole classes.**
[E] `proposals/partnership-lab-fee.html` lines 100–102: the school adds the fee to its declared fee structure and keeps 25%. Line 147 sets a minimum of 150 students. The "Who joins" term recommends making it compulsory for whole classes.
[J] In tier-3 towns (Narnaul, Mahendragarh, Rewari) this is a visible fee rise that parents notice. A compulsory add-on fee is where parents push back hardest.
[V] Check Haryana's rules on private-school fee declaration and fee increases (Haryana School Education Rules, the Form VI declaration, the Fee and Fund Regulatory Committee). Check whether CBSE affiliation bye-laws allow a compulsory vendor fee from which the school keeps a 25% share. That share is in effect an institutional commission. The proposal's own line "No cash, no individual commissions" does not cover it.
[V] Find typical monthly tuition in these towns. ₹350 could be anything from a modest to a large share of tuition.

**1.2 300 enrolled students per school.**
[E] Every payback claim uses 300 students (`proposals/nishant-request.html` line 106; lab-fee table; brand table).
[E] The leads file has **no enrolment, fee level, board or grade-range column**. Score and Priority come only from Google Maps fields.
[J] 300 paying students across Classes 3–9 needs about 40+ per grade with near-100% uptake. That rules out many of the 599 "Private school" leads. Nobody has measured the real number. [V] UDISE+ enrolment data could check it.

**1.3 Decision timing.**
[E] The plan and playbook say schools set April programmes between October and January (`MARKETING_PLAYBOOK.md` line 13; plan, Step 7).
[J] That is plausible, but the plan treats it as fact. Today is 4 Dec. Late December is winter break in North India (`curriculum/00-research/program-design-and-market.md` line 20), so about 3 effective weeks remain before the 31 Dec "10+ demos, 2–3 pilots/LOIs" milestone.

**1.4 Teacher capacity.**
[E] Mentor profile: B.Tech/BCA/B.Sc/diploma, "basic Scratch, Arduino or coding", ₹18,000/month, 2-week training (`nishant-request.html` lines ~115–123).
[E] The same mentor is expected to teach Scratch (Class 3) up to ESP32 IoT, Git/GitHub Pages and soldering (Class 8). Class 9–10 adds Supabase auth and CRUD, LLM APIs and simple RAG (`00-framework.md` §7, Class 9 M8 and Class 10 M5).
[J] A ₹18k hire in Narnaul after two weeks of training will manage Explorer and probably Class 6–7. Class 8–10 content needs a much stronger and costlier person. Expect high attrition: anyone who can teach Supabase and RAG can earn more in Gurugram.

**1.5 Partners deliver warm introductions.**
[E] "2 school introductions each per month" is "the one ask that matters most" (plan, Step 1).
[J] This is reasonable, but none of the milestones depend on it, and there is no fallback if it doesn't happen.

---

## 2. Unrealistic financial expectations (arithmetic)

**2.1 The budget contradicts itself.**
[E] The partnership plan budgets 1 part-time mentor at ₹15,000 and a monthly burn of ₹60,000 (`revonix-partnership-plan.html` lines 209, 214). That gives ₹5.1L for 6 months plus one-time costs, so the ask is ₹6L (line 229).
[E] The Nishant request asks for 2 teachers at ₹42,000/month and says "This is part of the ₹6 lakh … not on top of it."
- Swap ₹15k for ₹42k: burn = 60,000 − 15,000 + 42,000 = **₹87,000/month**.
- 6 months: 87,000 × 6 = ₹5,22,000. Add one-time ₹1,50,000 = **₹6,72,000, which is more than the ₹6L ask**. There is also no buffer.

**2.2 School kit capex is missing from the plan.**
[E] The one-time ₹1.2L is for a *demo* kit set (line 223). The lab-fee proposal promises "₹0 setup cost; kits … from Revonix" (line 74) and "All robotics and electronics kits, repairs and replacements".
[E] `curriculum/equipment-list.md` line 151 says each school needs 8 group kits per class level. Each Class 6–8 group has 2 boards (lines 56, 68, 84) and an Android phone or tablet (lines 61, 77, 89).
Rough per-school kit cost, using repo prices (`00-research/builder-classes-6-8.md` §5.1; `class-07-coder/months-01-05.md` lines 54–60):
- Class 6: 16 micro:bit V2 × ~₹2,000 ≈ ₹32,000
- Class 7: 16 Arduino kits × ₹1,500–1,800 ≈ ₹24,000–29,000
- Class 8: 16 ESP32 kits × ₹1,000–1,400 ≈ ₹16,000–22,000, plus soldering stations (not priced)
- Android test devices: 8 × ₹7,000–10,000 ≈ ₹56,000–80,000 (only if Revonix supplies them; the Class 7 file says they are school-owned, which contradicts the proposal)
- **≈ ₹1.3–1.6L per school** before webcams, soldering kit, the facilitator kit (projector, Wi-Fi AP, extinguisher, line 9) and consumables.

For the target of 3–5 schools that is **₹4–8L of capex needed by March 2027**, before any lab-fee cash arrives. Lab-fee payments come "by the 10th of each month" after collection, so the first cash is around May 2027. **The ₹6L ask covers none of this.**

**2.3 Per-school contribution.**
[E] The payback claim: "One signed school covers both teachers … ₹7,87,500 a year" (`nishant-request.html` line 106). Check: 300 × ₹350 × 10 × 75% = ₹7,87,500. The arithmetic is correct.
[J] The claim is still misleading on four counts:
1. **GST treatment is unclear.** The lab-fee proposal says "GST applies on Revonix's invoice". If the ₹350 parents pay must also cover 18% GST, Revonix nets 7,87,500 / 1.18 ≈ **₹6,67,000**. [V] Check whether 18% applies (the legal checklist item c1 says "likely taxable (usually 18%)").
2. **Mentors are tied to schools.** A 300-student school uses roughly one full-time mentor (the proposal sets the 150 minimum "so a full-time mentor can be placed at your school"). So one school does not "cover both teachers". It absorbs one of them, and the other is needed at school #2.
3. **Collection risk sits with Revonix.** The school pays 75% of the fee *collected* (line 149).
4. **Kits, workbooks, events and lead visits are not costed.**

Rough per-school P&L. Mentor ₹21k × 12 = ₹2.52L (from the Nishant request). Kits amortised over 3 years plus 20% consumables ≈ ₹0.6L (my estimate). Workbooks, events and lead visits are excluded.

| Students | Revonix share (GST on top) | If GST comes out of the ₹350 | Less mentor + kits (₹3.12L) |
|---|---|---|---|
| 300 | ₹7.88L | ₹6.67L | ₹3.55L–₹4.76L |
| 150 (contract floor) | ₹3.94L | ₹3.34L | **₹0.22L–₹0.82L** |

Fixed overhead outside the mentor is about ₹45k/month: stipend 20k, travel 8k, ads 10k, print 4k, misc 3k (plan lines ~207–213). That is **₹5.4L/year**. Break-even is therefore about 2 schools at 300 students, or 7+ schools at the 150 floor. [J] The model works only if schools are large and enrol whole classes. At the contract floor each school barely covers its own mentor.

**2.4 Brand partnership pricing.**
[E] ₹2,400 per student per year, "price fixed for 3 years", GST extra, 3-year term (`partnership-brand.html` lines 74–75, 131).
[J] There is no inflation escalator while mentor wages rise, and the price has to pay for 12+ reels, a principal video, 3 events, monthly posts, monthly parent updates and termly trustee reports on top of delivery. Per student it earns less than the lab-fee model (₹2,400 vs ₹2,625) but costs more to deliver.

**2.5 Legal costs are understated.**
[E] The plan allows ₹20,000 for registration, GST and trademark (line 222). The checklist's own government fees are DSC ₹4,500–7,500, five trademark classes × ₹4,500 = ₹22,500, plus stamp duty (checklist cost table; item e2). Statutory audit at ₹10,000–25,000/year is not in the monthly burn at all.

---

## 3. Unnecessary expenses and capital intensity

- [E] Meta ads at ₹10,000/month (plan) or ₹300–500/day (`MARKETING_PLAYBOOK.md` line 110) aimed at "school owner interests" within a 100 km radius. [J] The real buyer pool is a few hundred owners and principals, and they already appear by name in the leads file. Paid social is a poor way to reach a list you already hold. Visits and warm intros do that better. Cut the ads to a small test or drop them.
- [E] A monthly "Young Inventor Challenge" with a kit as the prize (playbook line 93), plus a regional inter-school challenge (brand proposal). [J] This costs time and kits for a team of 1–3.
- [E] A ₹1.2L demo kit set. [J] Explorer demos need only Scratch and unplugged cards (`equipment-list.md` lines 15–47). One Arduino/ESP32 demo box would do. Most of the ₹1.2L can wait until a school signs.
- [E] Promising Revonix-owned Android phones per group, a Wi-Fi AP, fire extinguishers and interactive panels (equipment-list line 9). [J] This hardware should be the school's responsibility. Put it in the proposal as a school duty.
- [E] The "Revonix AI Gateway" (`class-10-ai-product-builder/months-01-05.md` lines 49–55: moderation, PII stripping, quotas, logging). [J] This is an unbudgeted software product with ongoing LLM API costs, built for a class level (10) that is outside the core offer.

---

## 4. Operational challenges

**4.1 The timetable does not fit the lesson plans. This is the biggest operational defect.**
[E] The proposals ask for "2 timetable periods per week" (`partnership-lab-fee.html` line 134). Revonix's own research says in-school periods are **35–45 min** (`program-design-and-market.md` lines 46, 54), and that the main B2B competitor (STEMROBO) gets **1 period/week**.
[E] The lesson plans are written for 50-min (Explorer), 70-min (Builder), 85-min (Creator) and 90+60-min (Founder) sessions, twice a week (`00-framework.md` lines 63–66).
- Builder: 2 × 40 = 80 min/week against a designed 140 min, so about **57%** of the design.
- Creator: 80 against 170, about **47%**.
[J] Either the schools give double periods twice a week (unlikely for a non-board activity), or every Builder and Creator plan must be cut roughly in half. The claim of "76 sessions" with "one finished project every month" is not deliverable as written.

**4.2 Batch caps vs real section sizes.**
[E] Explorer: ≤20 students with 2 adults. Builder: ≤24 (framework line 63–64).
[J] Private-school sections in these towns are often 30–45 students [V]. Splitting sections doubles mentor hours. Not splitting breaks the plan's own safety and quality rules. The "2 adults" rule quietly assumes the school supplies a teacher every period.

**4.3 Hiring and travel.**
[E] Mentors get a ₹3,000/month travel allowance (`nishant-request.html` line 97). The founder travels on ₹8,000/month for "5 school visits a day" (plan line 210).
[J] The leads cover two districts plus Gurugram, Jhajjar and Rajasthan fringes. Daily visits, kit carrying and a "monthly visit from a Revonix lead" to every school will cost more than this. Police verification adds lead time, and so does a 2-week training that the founder must deliver himself while also selling.

**4.4 Founder time.**
[E] The playbook expects 4 reels, 2 carousels and daily stories each week, 20 LinkedIn connections a day, 20 useful comments a day, 5 school visits a day, demos, a bootcamp, Monday updates and teacher training (playbook §4, §5, §6).
[J] That is more than one person's working week. The plan itself names founder burnout as the reason Revonix v1 closed (plan line 364). The playbook works against the plan.

**4.5 Printing.**
[E] 13 workbook and teacher-guide PDFs exist (`book/`, 168 MB, 118 photos). No proposal or budget line covers printing a workbook for each student. The only print line is ₹4,000/month for "brochures, components" (plan line 212). [V] Get print quotes per workbook and decide who pays: the parent, the school or Revonix.

**4.6 Brand-partnership service load.**
[J] Each brand school needs about 12 videos a year, 3 events, monthly posts and reports, and parent-consent management for every clip (checklist h4). With 3 brand schools that alone is a part-time content job.

---

## 5. Poorly defined customer segments

- [E] The leads file has 599 private, 220 government and 81 preschool rows. Priority A = 85, B = 145, C = 369, and "-" = 301 (every government and preschool row).
- [E] Google categories show **18 clearly non-school rows**: 4 uniform stores, HPCL petrol pump, a pulmonologist, HDFC Bank, a PNB ATM, a driving school, a flying school, TCI Express, a shooting academy, Brahma Kumaris, a battery store, an ESIC dispensary, two furniture/electronics shops, and a coaching centre. **HPCL (score 7) and the pulmonologist (score 7) are rated Priority A.** About 75 rows share a duplicate name (some are genuinely different schools with common names). 44 rows have no category. Phone numbers: 404/900 (45%); email 174; website 251.
- [E] The top-scored lead and first stop on Nishant's 7 Nov visit list, "Defence Public School (Rao Academy)", is categorised as a **Coaching center** (`nishant-request.html` line 154).
- [J] The scoring rewards Google Maps visibility, not fit. The real target is undefined: CBSE or HBSE, English or Hindi medium, minimum enrolment, fee band, whether the school has a computer lab, and whether it has an ATL. Government schools are scored "-" even though the legal checklist plans a GeM route (d4) to reach them. The playbook targets "200 CBSE/HBSE schools in Mahendragarh, Rewari, Jhajjar, Gurugram, Bhiwani" (line 101), but the list is 97% Rewari/Mahendragarh. Pick one segment: mid-to-large CBSE private schools with a working computer lab in Rewari and Narnaul.
- [J] The curriculum is English-only and mapped to CBSE. HBSE and Hindi-medium schools, likely a large share of the 820 non-preschool leads [V], are effectively out of scope without a translation effort.

---

## 6. Products that will be hard to sell

- **Class 11 "Studio Apprentice → Paid Freelancer".** [E] Students do paid client projects through Revonix as contracting party. Minors' contracts are void, students get revenue shares, and a Studio Lead supervises (`00-research/founder-classes-11-12.md` lines 17, 46–59). [J] This needs a client pipeline, an adult engineering lead, professional indemnity cover, payouts to minors and Child Labour Act analysis [V]. It sits in the JEE/NEET coaching window, when parents in Haryana mostly prioritise entrance prep. Revonix's own brief concedes JEE/CUET admissions "largely ignore portfolios" (line 108). The legal checklist contains **no Studio items at all**.
- **Class 12 Founder Sprint and Class 10.** [E] Board-year calendars depend on May–June "Summer Intensives" run online or as day camps (`class-10.../months-01-05.md` line 121). June is vacation (framework line 28). [J] These sessions sit outside the school timetable and so outside the school contract. Attendance is optional by design.
- **The scope mismatch.** [E] The lab-fee proposal sells "Class 3–9" (line 76). Classes 11–12 are an "Optional add-on", and Class 10 is not mentioned. Classes 10–12 still take **~106k words (28%)** of the class-plan corpus plus three workbooks.
- **Over-ambitious middle-school content.** [J] RAG, serverless functions and Supabase auth in Class 10, and Git branches and ESP32-to-app-to-website integration in Class 8, read well on paper. In 40-minute periods with a ₹18k mentor and shared lab PCs they will not land. Expect parents to judge Revonix on whether the Demo Day project works.

---

## 7. Scope problems

[E] The class folders contain 744 session plans: 8 classes × 76 sessions plus 2 board classes × 68. That is ~381k words, plus ~25k words of framework and research, 13 PDF workbooks and a story book.
[E] The plan's own Focus rule: "Do not build more curriculum until schools are paying" (plan line 342).
[J] Delivery capacity is 2 mentors, so 1–3 schools, mostly Classes 3–8. Perhaps 6 class levels × 76 = ~450 plans would actually be used in year 1, cut to fit 40-minute periods. Most of the corpus will be rewritten before it is taught once. The real asset is the scope-and-sequence (framework §7), the pedagogy and the safety rules, not the volume. There are no answer keys, starter files or slides in the repo for a mentor to use. The empty `curriculum-explorer` app is a further sign of effort going into presentation rather than selling.

---

## 8. Legal and compliance risks (from the checklist)

- [E] 54 checklist items: **47 owned by Dheeraj (87%)**, 6 by Rishi, 1 by Nishant. 20 are flagged "First 30 days". The plan gives Dheeraj "about 4 hours a month" after the first 30 days. [J] This is not realistic. Expect to pay an outside CA or company secretary for the recurring calendar (items j1–j7).
- [E] Dheeraj is a practising CA and advocate, and the checklist warns he may only be a non-executive director (item a5). [J] His "5% for school deals he brings" (plan Step 3) could look like a success fee to a professional regulator [V].
- [E] e1, IP assignment: "Without this, the company does not legally own its main asset." [J] This is urgent, especially because the content appears AI-generated. [V] Check copyright ownership and registrability of AI-assisted text, and the licence and origin of the 118 workbook photos in `book/`.
- **Missing from the checklist:**
  - School-side fee-regulation exposure (see 1.1) [V].
  - GST treatment of a fee parents pay through the school [V].
  - A Data Processing Agreement with each school. The framework requires one (line 125), but the checklist's g1 MoU template does not list it.
  - Terms of the LLM providers behind the AI Gateway.
  - All of the Class 11 Studio legal structure.
  - Insurance beyond "a quote" (h8).
- [E] DPDP: verifiable parental consent; most obligations from 2027 (h5; `program-design-and-market.md` lines 128–134). [J] The brand proposal promises 12+ student reels per school and the playbook is built on student-face content. That makes consent operations a real and continuing workload, not a one-off form.
- [E] **A marketing claim that may be false**: the WhatsApp template says "At [Partner School], Class 6–9 students built 12 working prototypes this term" (playbook line 103). [J] If no current partner school exists after v1 closed, sending this breaks the framework's own WhiteHat rule (line 138) and carries ASCI risk. Don't use it until it is true.
- [E] GitHub accounts in Class 8 (equipment-list line 85). GitHub is 13+ (builder brief line 80), and some Class 8 students are 12 [V].

---

## 9. Opportunities the plan may have missed

1. **The CBSE Computational Thinking & AI mandate for Classes 3–8 from 2026-27** (`program-design-and-market.md` line 24). [J] Selling "we deliver or support your mandated CT&AI hours" is a stronger pitch than an optional lab fee. It may unlock school-paid budgets instead of parent fees. [V] Check the circular, the hours, and whether NCERT/CBSE already supply free textbooks or videos, which would be a threat.
2. **Train the school's own teachers and license the content** instead of placing a mentor. [J] This is asset-light, not limited by geography, and removes travel and child-safety exposure.
3. **Workbooks as a product.** Schools already buy books per student. A ₹X workbook plus a teacher guide plus quarterly support visits may clear fee rules more easily than a lab fee [V].
4. **Idle Atal Tinkering Labs.** The playbook mentions them only in passing (lines 38, 105). [V] Find which ATLs exist in the two districts and whether the ATL grant can pay for mentoring or maintenance. Note that schools cannot charge students for ATL activities (program-design line 48).
5. **Government and PM SHRI schools through GeM and Samagra Shiksha.** 220 government leads are currently unscored [V].
6. **May–June summer camps (B2C) in Narnaul and Rewari.** The May Modules already exist and would give the cash and content Revonix currently lacks.
7. **Enrich the leads with UDISE+** (enrolment, board, medium, computer-lab availability) to replace Maps-based scoring [V].

---

## 10. Preliminary implications for a pivot to AI-generated animated video courses licensed to schools

**Risks that carry over**
- Who pays and under what rules (fee regulation, CBSE bye-laws). [V]
- Timetable slot and the need for an in-class facilitator. Videos still need a teacher, a projector or smart panel, and audio. Equipment-list line 9 already assumes these. [V] Check smart-board penetration through UDISE+.
- The Oct–Jan sales window, a founder-led sales bottleneck, the poor lead list, partner dynamics, and an undercapitalised budget.
- The unvalidated content base. The 744 plans are designed for hands-on 50–90-minute sessions and are not video scripts. Their accuracy has not been tested in a classroom.

**Risks that shrink**: mentor hiring and attrition, travel, kit capex, and in-person child-safety exposure.

**New risks**
- **Commoditisation.** Free DIKSHA/NCERT content, YouTube (Hindi coding channels), Code.org and Scratch tutorials, and any free CBSE CT&AI material. [V] Map what exists free, by class and in Hindi.
- **Losing the differentiator.** Every Revonix pitch is about *hands-on making* and visible Demo Day projects (proposal "What your students get"; playbook pillar A). Video drops that, so the reason a parent or school pays must be rebuilt from scratch.
- **AI video quality and consistency**: character consistency across episodes, Hindi or Hinglish voice and lip-sync, on-screen code that is actually correct, pacing for 8-year-olds. [V] Run real production tests of the target tools, including cost per finished minute.
- **Accuracy and liability.** AI-generated explanations of code, electronics safety or AI ethics can be confidently wrong. A human expert review step is required, and that costs money.
- **Rights.** Commercial-use terms of the video and voice models, ownership and registrability of AI output, and likeness and music issues. [V] Also check India's rules on labelling synthetic media, which reportedly were being amended. Do not assume their status.
- **Piracy.** Licensed video files are easy to copy between schools. That pushes towards a hosted player with school logins, which brings DPDP back if student data is collected.
- **Incumbents.** Smart-class and digital-content vendors already sell to schools, sometimes bundled with hardware [V]. India's smart-class history is worth studying for lessons on low teacher adoption.
- **Price.** A per-school licence may fetch a fraction of a ₹2,400-per-student programme [V]. Unit economics must be rebuilt, not ported over.
- **Screen-time pushback** for Classes 3–5 from parents and from NEP/NCF's emphasis on activity.

[J] The safest version of the pivot is a hybrid. Short AI-produced explainer videos *inside* a teacher-led kit and workbook programme, sold as CT&AI mandate support. Not a video-only library competing with free content.

---

## 11. Keep / Fix / Kill

| Element | Verdict | Reason |
|---|---|---|
| Partnership roles, vesting, tranche-linked funding, Monday update (plan Steps 1–6) | **Keep** | Sound governance. Just reconcile the numbers. |
| "Don't build more curriculum until schools pay" rule | **Keep, enforce** | It has been violated by scope already. |
| Safety, DPDP, AI-age and WhiteHat marketing rules (framework §6; research §2.2, §6) | **Keep** | A real differentiator with principals. |
| Explorer (3–5) and Class 6–7 curriculum | **Keep, but fix** | Cut to 40-min periods. Add starter files and slides. Pilot before selling the whole year. |
| ₹6L budget | **Fix** | It is ₹6.72L before school kits. Add ₹4–8L kit capex or move hardware to the school. Add the audit fee. |
| Lab-fee proposal | **Fix** | Settle GST inclusive vs exclusive, check fee-rule legality [V], put collection risk on the school, make the session count fit 40-min periods, define who owns devices. |
| Brand proposal | **Fix** | Drop the 3-year price lock (add an escalator), shrink the 5 km exclusivity (it could close off all of Narnaul to one school), cut deliverables to what one person can produce. |
| Leads file and scoring | **Fix** | Remove 18 non-schools and duplicates. Add enrolment, board, lab and ATL fields. Score by fit. |
| Marketing playbook cadence and Meta ads | **Fix** | Reduce to one reel a week plus direct visits. Ads only as a small test. Remove the unverifiable partner-school claim. |
| Legal checklist ownership | **Fix** | Hire a paid CS/CA for recurring filings. Add school DPA, Studio, AI-vendor and photo-licence items. |
| Class 8 ESP32, soldering and Git; Class 9 full-stack | **Fix or defer** | Needs stronger mentors and longer sessions than schools give. |
| Class 10 summer intensives, Class 12 Founder Sprint | **Kill for 2027–28** | Outside the school contract and the board-year window. Nobody is paying for them. |
| Class 11 Revonix Studio (paid client work by minors) | **Kill for now** | Legal, insurance and supervision load far exceeds what a 2–3 person team can carry. |
| Revonix AI Gateway | **Kill for now** | Unbudgeted software and API costs for an unsold class. |
| Monthly Young Inventor Challenge and regional competition | **Kill or defer** | Time and kit drain before revenue. |
| `curriculum-explorer` app | **Kill** | Empty directory, zero sales value. |
| Two teachers from 1 Dec | **Fix** | Hire one now. Hire the second only after a signed LOI. |

---

## 12. Open questions for the founder (to resolve before Phase 3)

1. Since 25 Oct, how many schools have been contacted, how many demos run and how many LOIs signed? (The CSV shows none.)
2. Is there a live partner school from v1 whose results can be cited truthfully?
3. Has Nishant agreed to ₹6L or ₹2.52L? Is the company incorporated?
4. Who is meant to own lab devices, phones and projectors: Revonix or the school?
5. What do target schools charge in monthly tuition, and how many students per grade do they have?
