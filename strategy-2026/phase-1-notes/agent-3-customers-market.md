# Agent 3: Customers and Market (Phase 1 notes)

*Prepared 2026-12-04 by the Customer and Market Researcher. Sources are files in this repo only. **[Fact]** means the repo says it. **[Judgement]** is my reading. Personal contact details from the leads files are not reproduced. Only counts are given.*

---

## 1. Intended customer segments (as stated)

**[Fact] The school is the paying customer. Teachers or mentors are a second "lead type", but they are people to hire, not buyers.**
- `MARKETING_PLAYBOOK.md` L3–11 sets up "two lead types, two different funnels": **Schools (buyers)**, meaning "Principals, owners, trustees, coordinators", and **Teachers / Mentors (hires)**, meaning B.Tech/BCA/MCA grads, science teachers and engineering students.
- Both proposals are addressed to the school as an institution. "All payments are between the school (institution) and Revonix" (`proposals/partnership-lab-fee.html`, Key terms; `proposals/partnership-brand.html`, Key terms).
- Classes covered: 3–9 is the core, and 11–12 "Founder" is an "optional add-on" (`proposals/partnership-brand.html`, "What your students get"; the lab-fee header says "Class 3–9 one connected programme").

**[Fact] Two commercial models were drafted for schools:**
1. **Lab Fee Partnership** (`proposals/partnership-lab-fee.html`). The school adds a lab fee of ₹300–400 per student per month for 10 months to its declared fee structure. The school keeps 25% and pays Revonix 75%. Minimum 150 students, or a minimum payment equal to 150. Setup cost to the school is ₹0. **In this model parents are the ultimate payers.** The school collects the money.
2. **Brand & Admissions Partnership** (`proposals/partnership-brand.html`). ₹2,400 per student per year (₹240 a month), minimum 100 students, a 3-year term, price fixed, and **area exclusivity within 5 km**. It adds reels, Open House demos and an admission-season kit. This is pitched explicitly as an admissions and marketing tool for the school.

**[Fact] Parents are treated as an influence and pressure channel, not as direct buyers:**
- "Also run a parent-targeted ad: 'Is there a robotics lab in your child's school?' → parents pressure schools" (`MARKETING_PLAYBOOK.md` §6 item 9).
- Pillar A content is aimed at "followers + parents + schools" (`MARKETING_PLAYBOOK.md` §2).
- The brand proposal's thesis is "Parents now ask about coding, robotics and AI before admission" (`partnership-brand.html`, "Why parents choose schools with a lab").

**[Fact] Students are the users.** Every class is designed to end "with a portfolio artifact a parent can see" (`curriculum/00-framework.md` L16).

**[Fact] B2C was researched but not chosen.** `curriculum/00-research/program-design-and-market.md` §2 benchmarks online B2C players (Codingal, JetLearn, WhiteHat Jr) alongside B2B in-school players (STEMROBO, Avishkaar, ATL vendors). Every proposal and playbook item targets B2B in-school delivery.

---

## 2. Decision-maker / buyer / user / influencer map

| Role | As stated in repo | Source | My assessment |
|---|---|---|---|
| **Economic decision-maker** | "Principals, owners, trustees" and "school owners" | Playbook L7, §2 Pillar B ("NEP 2020 explained in 60 sec for school owners"); partnership plan Step 1 ("warm intros a month to school owners, trustees or principals") | **[Judgement]** In Haryana private schools the **owner / chairman / trust** usually signs, and the principal is often an employee. The repo mixes the two. The Nishant request does acknowledge that "Principals and school owners trust a local businessman" (`proposals/nishant-request.html` L131), which shows the founder sensed that trust and relationships drive the decision. |
| **Buyer / signatory** | "School (institution)" | Both proposals, Key terms | A "Trustee report each term" is promised (`partnership-brand.html`, marketing table), which shows awareness that trustees approve spend. |
| **Day-to-day owner / champion** | "A coordinator teacher as the single point of contact" | `partnership-lab-fee.html`, "The school provides" | The curriculum uses "school coordinator" and "ATL in-charge" as operational contacts (e.g. `curriculum/class-08-shipper/months-06-10.md` L831, L837; `class-07-coder/months-06-10.md` L856). Nothing positions them as an influencer in the sale. |
| **Influencers** | Parents (pressure via ads and Demo Days), local creators, other principals (referrals), local notables (Nishant) | Playbook §5.6, §6.6–6.7, §6.9; nishant-request "Your time" section | **[Judgement]** Warm local intros were the founder's strongest channel idea. "A warm intro from a respected local person closes far faster than a cold WhatsApp message" (`revonix-partnership-plan.html`, Step 1 callout). |
| **Users** | Students, Class 3–12 | Curriculum README, framework | The school's own teachers were **not** treated as users. Delivery relies on Revonix mentors on campus ("Trained, police-verified Revonix mentor on campus", brand proposal). |
| **Payers** | Lab Fee: parents via the school's fee. Brand: the school's budget. | Proposals | **[Judgement]** The lab-fee model makes parents pay a new compulsory line item. That adds a political cost for the school which the proposal does not address. |

**What the buyer was believed to want [Fact]:** "Admissions boost, NEP compliance, parent 'wow', low effort" (`MARKETING_PLAYBOOK.md` L9). Also "Your Atal Tinkering Lab is idle 90% of the time" (Pillar B item 1). Program-design §1.1 adds the CBSE CT and AI mandate for Classes 3–8 from 2026-27 as a "policy tailwind" and suggests Revonix position itself as the school's "delivery partner for this mandate".

---

## 3. Geography & school types targeted

**[Fact] Geography: southern Haryana (Ahirwal belt).**
- The playbook outreach list covers "200 CBSE/HBSE private schools in Mahendragarh, Rewari, Jhajjar, Gurugram, Bhiwani" (`MARKETING_PLAYBOOK.md` §6.1). Meta ads use a "Haryana radius 100 km" (§6.9). Hashtags include `#Narnaul` (§5.3).
- The lead file is titled "Narnaul, Mahendragarh, Rewari" (xlsx Summary sheet, row 1).
- The Nishant request splits the territory into two patches: "One covers Narnaul and Mahendragarh, the other covers Rewari" (`nishant-request.html` L84). The Saturday visit plan names Mahendragarh/Kanina, Rewari, Narnaul/Ateli and Rewari/Dharuhera ("Proposed Saturdays" section).
- MoU arbitration is to be "seated in Narnaul or Rewari" (`revonix-legal-checklist.html`, item g1).
- Brand framing: "build labs in Haryana villages/towns" (Playbook §2 Pillar C.2).

**[Fact] School types:**
- **Private CBSE/HBSE schools** are the explicit target (Playbook §6.1). The lead file's priority score gives "+3 CBSE / senior secondary / premium name" (xlsx Summary row 19).
- **Government schools** were scraped (220 rows) but left unprioritised: Priority "-" for every one (CSV analysis, §4 below). The only government route in the repo is "Register as a seller on GeM … the route to sell to government schools, PM SHRI schools and Atal Tinkering Lab buyers" (`revonix-legal-checklist.html`, item d4, not marked a 30-day priority). Program-design §2 notes that "**Schools cannot charge students for ATL activities**", so the Lab Fee model cannot work for ATL or government schools.
- **Preschools** (81 rows) are kept as a separate sheet and also unprioritised. The curriculum starts at Class 3, so they fall outside the product.
- **[Judgement]** No affordability segmentation exists (no fee band, enrolment size or board column). "Low-fee", "budget school" and "affordable" get zero hits in a repo-wide grep. Review count was the only stated proxy for school size (xlsx Summary row 19).

---

## 4. Leads database analysis

Files: `leads/Revonix_School_Leads_all.csv` (900 rows × 19 columns) and `leads/Revonix_School_Leads_Narnaul_Mahendragarh_Rewari.xlsx` (sheets: Summary, Priority A (85), All private schools (599), Preschools (81), Government schools (220), Excluded (46)). The Summary sheet says the source is "Google Maps, scraped 25 Oct 2026. Verify details before calling."

**CSV vs XLSX.** The three type sheets (599 + 81 + 220 = 900) match the CSV row for row on School, Address, Type, Priority and Score. No cell differences were found in any data field. The only difference is that the xlsx "Google Maps" column shows the label "Open map" instead of the URL. "Priority A" is a strict subset of "All private schools". "Excluded" (46) appears only in the xlsx.

**Composition (CSV)**

| Dimension | Breakdown |
|---|---|
| Type | Private school 599 (66.6%), Government 220 (24.4%), Preschool 81 (9.0%) |
| District | Rewari 452, Mahendragarh 415, Gurugram (nearby) 16, Jhajjar/Dadri 9, Rajasthan 3, Unknown 3, Bhiwani 1, Other 1. **96.3% are in the two core districts.** |
| Private by district | Rewari 323, Mahendragarh 253, Gurugram 12, Jhajjar 4, others 7 (matches xlsx Summary) |
| Top areas | Rewari 113, Narnaul 57, Mahendragarh 40, Dharuhera 36, Kosli 20, Bawal 18, Kanina 15. 349 distinct area labels in total. |
| Priority (private only) | A 85, B 145, C 369. Govt and preschool rows are all "-" (301). |
| Score | 0: 287 · 1: 118 · 2: 21 · 3: 176 · 4: 124 · 5: 19 · 6: 60 · 7: 87 · 8: 3 · 9: 2 · 10: 3 |
| Top Google categories | General education school 230, Secondary school 181, CBSE school 68, Primary 49, *blank 44*, Preschool 39, High school 32 |

**Contact completeness**

| Field | All 900 | Private (599) | Govt (220) | Priority A (85) |
|---|---|---|---|---|
| Phone | 404 (44.9%) | 336 (56.1%) | 14 (6.4%) | 85 (100%) |
| Email | 174 (19.3%) | 119 (19.9%) | 33 (15.0%) | 80 (94%) |
| Website | 251 (27.9%) | 179 (29.9%) | 38 (17.3%) | 85 (100%) |
| Google rating | 129 (14.3%) | 64 (10.7%) | 8 | 12 (14%) |

- 440 rows (48.9%) have no phone, email or website.
- About 75% of emails (131 of 174) are Gmail addresses, which suggests personal or owner inboxes rather than institutional ones.
- Ratings, where present, skew high: median 4.8, 77 of 129 above 4.5. Review counts are small: median 7, only 11 rows have 100 or more.
- **Status = "New" on all 900 rows. "Contact person", "Notes" and "Next follow-up" are 0% filled.** The repo has no logged outreach, so it holds no evidence of who was called or what happened.

**Data-quality issues**
1. **The score rewards data completeness rather than buyer fit.** The rule is "+3 CBSE/senior secondary/premium name, +1 to +3 reviews, +2 website, +1 email, +1 phone; A = 7+" (xlsx Summary row 19). 77 of the 85 A-leads score exactly 7, which is the CBSE/name bonus plus full contact data. Only 12 A-leads have any review signal, so "size" barely enters the ranking.
2. **Non-schools inside Priority A:** a petrol pump ("Hindustan Petroleum Corporation Limited", category *Gas station*, score 7) and a doctor's listing (*Pulmonologist*, with a school name appended). The two leads with the highest scores have categories *Coaching center* and *Education center*. Five A-leads are "Academy"/education centres. Two of these (Defence Public School (Rao Academy) and Lord Shiva Academy) are on the Saturday visit list in `nishant-request.html`.
3. **Non-school Google categories across the CSV: 48 rows**, including gas station, bank, ATM, hospital, uniform/battery/hardware stores, guest house, housing society, sports club, driving school, private tutor and coaching centre. 17 school names match coaching or tuition keywords, e.g. "Physics Tuition Centre", "Lucky Cricket Academy" and "Target sports shooting academy".
4. **Exclusion was applied inconsistently.** "Yaduvanshi Shiksha Niketan" sits in the Excluded sheet as "Not a school" and also appears twice in the CSV as Priority B. The Excluded sheet (46 rows: 32 "Not a school", 14 "Unclear") shows a filter was applied, but it missed the cases above.
5. **Duplicates.**
   - 86 rows share an exact school name and 126 share a normalised name (39 groups). Most are generic government names in different villages, which is legitimate.
   - Likely true or branch duplicates: 57 rows share an email, 45 share a website, 27 share an address and 11 share a phone number (5 numbers). Examples: "SARITA PUBLIC SCHOOL BHARANGI" twice; "Aravali International School" as A and B; "Pratham International School" as A and B; "PRS International, Satnali" twice in A.
   - No duplicate Google Maps IDs exist, so the duplicates are distinct map pins.
6. **Location fields are not normalised.** There are "(PIN area)" suffixes (64 rows), "Mahendergarh" vs "Mahendragarh", and free text such as "distt - Mahender Garh" and "Distt. Rewari(Hr.)". 3 rows have no area or PIN.
7. **No board, enrolment, fee band, decision-maker name or role.** The playbook called for checking the "CBSE affiliation site" (§6.1), but the file is a Google Maps scrape only. "CBSE school" is just a Google category on 68 rows.

**[Judgement]** After removing non-schools and duplicates, there are probably about 75 genuine Priority-A private schools. That is fewer than the playbook's "200 schools" target, and nowhere in the repo has anyone qualified them.

---

## 5. Original customer acquisition / sales strategy

**Timing [Fact].** "Oct–Jan is the best window … Pitch 'Start in April 2027, pilot in Jan–Feb'" (Playbook L13). "Schools decide their April programmes between November and February. If we miss this window, we wait a full year" (`nishant-request.html`, "Why two teachers now").

**Funnel [Fact]** (Playbook L10–11, §6; proposals, "Getting started"):
1. Lead list → WhatsApp with a 40-sec video, LinkedIn, or walk-in ("5 schools/day in one area", §6.3), or a warm intro from a partner.
2. **Free 1-hour demo class** ("students love it → principal sees it → proposal within 48 hrs", §6.4), or a **Free Lab Audit** for schools with idle ATL labs (§6.5).
3. **Free 4-week pilot for one class in Jan–Feb 2027**, ending in a mini parent showcase (both proposals).
4. Sign by March. The fee is added to the 2027–28 fee structure. Launch in April 2027.

**Channels [Fact]:**
- WhatsApp Business with a catalog (§9 Week 1).
- LinkedIn: "20 principals/school owners a day" (§6.8).
- Instagram reels with a "Comment LAB" ManyChat auto-DM (§5.8).
- Meta ads at ₹300–500/day (§6.9).
- Stalls at annual days, science fairs, district principal meets and Haryana private-school associations (§6.7).
- A referral reward for partner schools (§6.6, with a legal item g6).
- A Google Business Profile (§1).
- The Young Inventor Challenge (§5.5).
- Partners' warm intros, 2 per partner per month (`revonix-partnership-plan.html`, Step 1).

**Messaging [Fact]:**
- NEP 2020 alignment.
- Idle ATL labs ("Cost of a robotics lab vs cost of an unused one").
- Admissions ("3 things parents ask before admission").
- Founder-led content in Hinglish: "Haryana audience responds better to Hindi/Hinglish voiceover" (§3).
- Hooks such as "Principals, your lab is wasting ₹__ every year" (§3).
- Compliance guardrails from the WhiteHat Jr lesson: no income claims, real students with consent only (program-design §2.2).

**Scripts [Fact]:**
- The WhatsApp opener to principals ("Namaste Sir/Ma'am, I'm Rishi from Revonix Labs… Can we do a free 1-hour demo class at your school this month?", Playbook §6.2). It cites an unnamed "[Partner School]" result of "12 working prototypes".
- A Hinglish script for the partner meeting (`revonix-partnership-plan.html`, Step 5).

**Targets [Fact]:**
- Weekly: 5–10 school enquiries, 2 demos booked, 1–2 schools signed per month (Playbook §8).
- Milestones: 30 Nov, 5 demos; 31 Dec, 10+ demos and 2–3 pilots or LOIs; 28 Feb 2027, 3–5 schools signed (`nishant-request.html`, "What you will see from me"). The partnership plan has the same targets with 31 Jan as the date for "3–5 schools confirmed" (Step 7).

**Delivery-led sales [Fact].** Demos are run by hired local teachers so that the founder can close deals. Two teachers at ₹18k each plus travel, ₹42k/month for 6 months (`nishant-request.html`, "The money").

---

## 6. Who "Nishant" appears to be and what the request is about

**[Fact]**
- Nishant is the intended **finance partner / investor** of "Revonix Labs 2.0". His job is to fund tranches, co-sign the bank account, review spend monthly and provide "2 warm intros a month" (`revonix-partnership-plan.html`, Step 1).
- He is a co-partner with Rishi in **Vijay Hospital** (`revonix-partnership-plan.html` L148, L288). He is described as "a local businessman and hospital owner" (`nishant-request.html` L131).
- He is one of three intended directors, alongside Dheeraj, the legal/CA partner (`revonix-legal-checklist.html`: "3 directors", item b2 "Open the company current account… Separate from Vijay Hospital").
- The plan proposes **25% equity, vesting by tranche** (Step 3), against **₹6 lakh in three tranches** tied to milestones (Step 2, L229). Option B is 15% equity plus a ₹3 lakh interest-free loan.
- **The request** (`proposals/nishant-request.html`, also exported as `proposals/Revonix-Request-to-Nishant.pdf`, dated 25 Oct 2026, from Rishi Yadav) asks for:
  1. ₹42,000/month for 6 months (Dec 2026–May 2027), ₹2,52,000 in total, "part of the ₹6 lakh … not on top of it" (L101), to hire two area teachers.
  2. Two Saturdays a month, Nov–Jan, to sit in principal meetings ("Open the meeting… Answer questions about payments, agreements and trust").
  3. Two school contacts from his own network each month.
- The payback argument is that one 300-student school brings in about ₹7.875 lakh/yr (lab fee) or ₹7.2 lakh/yr (brand), against ₹5.04 lakh/yr for both teachers.

**[Judgement]** For the sale, Nishant was to supply **credibility and local trust capital** as well as cash. That trust capital was the founder's real answer to "how do we get in front of owners". The partnership plan notes "You closed Revonix once already" (L146), so partner confidence was itself a risk. The request is dated 25 Oct 2026 and proposed Saturdays from 7 Nov. Nothing in the repo shows whether it was approved or whether any visit took place.

---

## 7. Gaps & weak spots in the original customer thinking

1. **Owner and principal are treated as one person.** No separate pitch exists for the owner or trust (ROI, admissions, fee politics) versus the principal (timetable, workload, academics).
2. **The lab-fee model assumes parents will accept a new ₹300–400/month compulsory fee** in semi-rural Haryana. Haryana private-school fee regulation and parent pushback are not analysed anywhere (no hits for fee regulation in `revonix-legal-checklist.html`). The proposal recommends "all students of the chosen classes" (lab-fee Key terms), which makes the fee effectively mandatory.
3. **No school size or affordability data.** Minimums are 150 students (lab fee) or 100 (brand), but the lead list has no enrolment column. Its "size signal" is Google reviews, which are present for only 14% of rows.
4. **The lead list is unqualified and the CRM is unused.** 0% of status, contact or notes fields are filled. A petrol pump and a doctor's listing sit in Priority A. Coaching academies are on the partner-visit list.
5. **Government schools, the largest pool by count, have no workable offer.** The ATL no-charge rule and the GeM route are noted but not developed. The 220 govt rows have 6% phone coverage.
6. **Delivery cost is heavy (mentor-led, kit-based), and the founder is the bottleneck.** A mentor on campus is needed for 76 sessions a year (proposals), which limits growth to roughly one mentor per school.
7. **Proof is missing.** The scripts depend on an unnamed "[Partner School]" and on testimonials not yet filmed (Playbook §2 B.4, §9 Week 4).
8. **The repo's own figures don't agree.** The partnership plan budgets one part-time mentor at ₹15k (Step 2). The Nishant request asks for two teachers at ₹42k within the same ₹6 lakh, which leaves less for the stipend, kits and ads. The sales targets also assume 3–5 signings, about 20–35% of the 10+ demos planned, from a cold start.
9. **School teachers are not seen as users or influencers.** No teacher-enablement path exists, apart from two teacher guides (`book/class-03/class-3-teacher-guide.html`, `book/class-06/class-6-teacher-guide.html`).
10. **The geography is narrow.** In practice it is two districts. That makes the 5 km exclusivity promise (brand proposal) a real constraint on how many schools can be sold in a town.

---

## 8. Reusable assets for a new animated-video STEM go-to-market

| Asset | Path | Reuse |
|---|---|---|
| Lead database (900 rows, 599 private) | `leads/*.csv`, `*.xlsx` | Starting territory list. Clean it first: drop the 48 non-school categories, dedupe on email/website/phone, add board, enrolment, fee band and decision-maker columns. |
| Stakeholder and need framing | `MARKETING_PLAYBOOK.md` L3–11 | The "Admissions boost, NEP compliance, parent wow, low effort" framing fits a low-effort video course even better than a lab. |
| Timing insight | Playbook L13; `nishant-request.html` | Oct–Feb decision window for an April start. Pilots in Jan–Feb. |
| WhatsApp, demo and pilot funnel and script | Playbook §6.2–6.4, proposal "Getting started" | Swap the "free demo class" for a free sample video module plus a teacher walkthrough. |
| Content pillars, hooks, Hinglish guidance, posting rhythm, weekly KPI sheet | Playbook §2–5, §8 | Can be reused nearly as-is. Animated clips become the reel material. |
| Policy positioning | `curriculum/00-research/program-design-and-market.md` §1.1 (CBSE CT & AI for Classes 3–8 from 2026-27, ~50/100 hrs) | The strongest "why now" for a video curriculum sold to CBSE schools. |
| Proposal templates (layout, pricing tables, school/Revonix duties, key terms) | `proposals/partnership-*.html` | Re-price for a per-student video licence. Remove the kit and mentor clauses. |
| Compliance and ethics | Program-design §2.2, §6; `revonix-legal-checklist.html` (g1 MoU, h4 consent, h5 DPDP, d4 GeM, d1 DPIIT) | Anti-WhiteHat marketing rules. A DPDP/DPA template is needed for school delivery. GeM is a possible government route for a low-touch product. |
| Curriculum spine (Class 3–12, 10-month calendar, monthly themes, rubrics) | `curriculum/00-framework.md`, `curriculum/class-*` | Gives a scope and sequence for a video series and maps to CBSE strands. |
| Story IP and character bible | `book/class-03/robo-raju-story.md`, `robo-raju.html` (character consistency lock for Anaya, Kabir, Robo Raju, Dadi) | Ready-made characters for animated episodes. The Class 3 curriculum already features "Animated stories" (`partnership-*.html`) and "Panchatantra Premiere" (`00-framework.md` L158). |
| Workbooks and teacher guides | `book/` (15 HTML books and 13 PDFs, Classes 3–12; teacher guides for Classes 3 and 6) | Companion print or worksheet layer for the videos, which helps the school's own teacher run lessons. |
| Partner network ask | `revonix-partnership-plan.html` Step 1; `nishant-request.html` "Your time" | Warm intros from local notables remain the highest-leverage entry channel. |

**[Judgement]** A video course removes the mentor and kit cost that made the old model need 100–150 students per school. That makes smaller budget schools reachable and puts the school's own teacher at the centre as the user. The decision-maker map needs updating for that: owner signs, principal approves, and the computer or science teacher is the daily user and the champion.
