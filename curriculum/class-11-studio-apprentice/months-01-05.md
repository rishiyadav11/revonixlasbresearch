# Class 11: Studio Apprentice → Paid Freelancer (Founder Level), Part A

*Revonix Labs curriculum. Part A covers the Class Overview and Months 1–5 (April, July, August, September, October). Part B (`months-06-10.md`) covers Months 6–10 and the Year-End section. Follows `00-framework.md` v1 (standard calendar, Founder cadence, Founder assessment weights). Version 1, October 2026.*

> **Not legal advice.** The Revonix Studio operating model below summarises the research brief (`00-research/founder-classes-11-12.md` §3). An Indian lawyer and a CA must review the Student Participation Agreement, the client MSA/SOW templates and the honorarium process before the first paid client project of each year.

---

## Class Overview

### Year identity

**"Studio Apprentice → Paid Freelancer."** Class 11 is the year students stop building *for practice* and start building *for someone else who is relying on them*. They join **Revonix Studio**, a supervised, Revonix-contracted student agency, and move through three stages:

| Stage | Months | Role | What it feels like |
|---|---|---|---|
| **Apprentice** | M1–M2 (Apr, Jul) | Learn the agency's workflow, shadow a live Studio project, practise client craft on mock briefs | "I know how a professional team works." |
| **Team member on a paid project** | M3–M6 (Aug–Nov) | Designer / developer / QA / PM in a team of 3–4 under an adult Studio Lead | "A real business is using what we built." |
| **Student PM + early founder** | M7–M10 (Dec–Mar) | Lead project #2, talk to 30+ users, test a startup idea, pitch it | "I can find a problem worth solving and run the work." |

Year motto (put it on the Studio wall): **"Under-promise, over-deliver, write it down."**

### Prior-knowledge assumptions (Creator level complete)

Students arriving in Class 11 are assumed to have completed Creator (Classes 9–10) or passed the Revonix Founder entry check (a 2-hour take-home: build and deploy a 3-page responsive site from a brief, plus a 10-minute walkthrough). They can:

- Write semantic HTML, responsive CSS (flexbox/grid) and JavaScript (DOM, events, fetch, JSON, async/await).
- Use one component framework at a basic level (Alpine or Svelte; some will know React).
- Use Git and GitHub alone: commit, push, clone, basic branches; deploy to GitHub Pages, Netlify or Vercel.
- Use Supabase for auth and CRUD at a basic level.
- Call an LLM through the Revonix AI Gateway; understand API-key safety and the **Three Gears** AI policy.
- Run a basic user interview and a usability test; make a Figma wireframe.
- Explain DPDP basics from a builder's point of view (consent, minimal data).

**Gaps we expect and fix in M1:** working in a shared repo (branches, pull requests, merge conflicts), giving and receiving code review, writing for a non-technical reader, and estimating time. Students new to Revonix get a 2-week "bridge pack" (async, ≤4 hrs/week) before M1-S3.

### Year goals / exit capabilities

By the end of Class 11 a student can:

1. **Work inside a professional team:** use a PR-based Git workflow, review code kindly and specifically, follow a Definition of Done and keep a project board current.
2. **Run client craft under supervision:** lead parts of a discovery call, write a scope with features in/out, estimate with a padded work breakdown, price in INR within Studio bands, and write a clear proposal and weekly status updates.
3. **Deliver a real project:** take a paid client project (brochure site, small web app or FAQ bot) from discovery to handover with an adult Studio Lead, and earn a client sign-off (**Revonix Studio Verified**).
4. **Behave like a trustworthy professional:** keep client information confidential, explain the basics of contracts, IP assignment and DPDP, and market their work honestly.
5. **Start thinking like a founder:** run 30+ problem interviews, build a Business Model Canvas and a landing-page smoke test, and pitch a validated idea at Class 11 Demo Day (M7–M9, Part B).
6. **Show it:** publish portfolio site v1 with at least one client case study, a GitHub profile and a pitch video.

### The Revonix Studio operating model (read before Month 1)

Revonix Studio is how Class 11 students do real client work **legally, safely and educationally**. Facilitators must be able to explain every line of this to a parent.

| # | Rule | What it means in practice |
|---|---|---|
| 1 | **Revonix signs every client contract** | A minor's contract is void in India (Indian Contract Act s.11; *Mohori Bibee v. Dharmodas Ghose*, 1903). Revonix signs the Master Services Agreement (MSA) and Statement of Work (SOW) with the client, sends the GST invoice, collects payment, carries warranty and liability, and handles any dispute. **Students never sign anything with a client, never invoice, never quote a price on their own, and never accept money from a client.** |
| 2 | **Three-way Student Participation Agreement** | Signed by the **parent/guardian** and **Revonix**, and acknowledged by the **student**. Covers: voluntary and educational nature of the work (an apprenticeship-style learning project, not employment), hour caps, exam blackout, confidentiality, code of conduct, safeguarding, IP assignment, portfolio rights, honorarium share, and DPDP consent. No student joins a client-facing activity until it is signed and filed. |
| 3 | **Hours cap: 6–8 hrs/week in total** | This includes the 2.5 hrs of sessions. Async project work is therefore ≤4–5 hrs/week. No Studio work after **9 pm**, none during school hours, and none in place of school. Students log hours daily in the team hours log; the Studio Lead checks it weekly and stops anyone who goes over. |
| 4 | **No work during exams** | Every student enters their school exam dates (unit tests, half-yearlies, finals) in the Studio calendar in M1. During an exam window the student's capacity is **zero**: no client tasks, no messages expected. Project timelines are built around this (see M4). |
| 5 | **Never alone with a client** | Every client contact happens in a **Revonix shared channel** (Studio email alias or a WhatsApp/Slack group that includes the Studio Lead) or on a **Revonix-hosted video call with the Studio Lead present**. No personal phone numbers, no DMs, no one-to-one calls, no unsupervised site visits. If a client contacts a student directly, the student replies only: *"Thanks! I've added our Studio Lead so we can help you properly"* and tells the Lead. |
| 6 | **Adult Studio Lead owns sign-off** | Each project has an adult Studio Lead (Revonix staff or vetted 18+ alumnus) who owns client communication sign-off, code review before merge to `main`, security review, deployment, and anything involving credentials, domains, payments or hosting accounts. |
| 7 | **IP assignment + portfolio rights** | The student (through the guardian) assigns copyright in project work to Revonix **in writing** (Copyright Act 1957 s.18–19: state rights, duration and territory). Revonix assigns it to the client on full payment. The student keeps **portfolio-display rights** (screenshots, a case study, a link, with client consent recorded in the SOW) and **credit** as a contributor. Client confidential material is never shown. |
| 8 | **Honorarium to the student's own minor account** | After the client pays in full, Revonix pays the student team share as a **project honorarium** by bank transfer into each student's **own minor savings account** (RBI allows minors 10+ to operate one), with a payout statement. Students need a PAN (minors can hold one). Earnings from a minor's own skill are generally treated as the minor's income (confirm with a CA). Revonix publishes its split each year (the research benchmark is 40–60% to the student team after Revonix's supervision, hosting and risk fee); the team share is divided by the hours-and-contribution rule agreed in the team charter. **No cash. No amount is ever promised. Honoraria vary by project and some projects (pro-bono or internal) pay nothing.** |
| 9 | **DPDP Act 2023 + Rules 2025** | Every student is a "child" under DPDP, so Revonix collects **verifiable parental consent** for enrolment data, photos, public portfolio and case-study publication, and competition entries, separately and opt-in. Public work uses first name + initial or a pseudonym unless the parent opts in to full name. For client projects, Revonix acts as processor: students use **test data only**, never get access to production databases with real customers' personal data, and build consent notices and minimal-data forms into client sites. |
| 10 | **Scope limits** | Revonix Studio does not take: payment handling or fintech, health data, children's data, adult/gambling/political-campaign clients, or anything needing 24×7 support. Payment links (e.g., Razorpay) are configured by Revonix staff, not students. Maintenance retainers go to staff or 18+ alumni. |
| 11 | **AI and client data** | Students use Revonix-approved AI coding tools with parental consent (consumer Claude.ai is 18+, so Claude access is via the Revonix AI Gateway/API or another approved tool). **Client data, client documents and client credentials never go into any AI tool.** Every student keeps an AI log. |
| 12 | **Freelance platforms are "post-18 readiness"** | Upwork requires 18+; Fiverr requires 18+ or a parent-owned account for 13–17. We teach how these platforms work but students do **not** create accounts or misstate their age. |
| 13 | **Never graded on revenue; no earnings claims** | Assessment rewards delivery quality, professionalism and learning. Revonix marketing never states or implies what students earn. |

**If there aren't enough paid clients:** every team still gets a real client. Studio Leads line up **pro-bono or "Studio internal" clients** (a local NGO, a school club, a resident welfare association, a Revonix internal tool) that run the identical process, contracts and sign-off. The learning, assessment and badges are the same; only the honorarium differs. Facilitators say this on Day 1 so no student feels "second class".

### Session cadence and team structure

- **Two sessions per week:** a **90-minute Studio session** (build, learn, crit) and a **60-minute Client/Mentor Check-in** (standups, client calls, reviews, status updates). Sessions alternate: S1 Studio, S2 Check-in, S3 Studio, and so on.
- **Time split (Founder):** about 10% instruction, 15% guided practice, 60% team work, 15% crit/standup/reflection.
- **Batch:** ≤15 students per mentor, working in teams of 3–4. One laptop per student.
- **Studio roles** (rotate across projects; every student holds at least three roles in the year):

| Role | Owns | Held by |
|---|---|---|
| **Studio Lead** | Client relationship, contract, sign-off, merge to `main`, deploys, credentials, safeguarding | Adult only |
| **Project Manager (PM)** | Board, sprint plan, status updates, hours log, meeting notes | Student |
| **Designer** | IA, wireframes, Figma, style tile, accessibility of design | Student |
| **Developer(s)** | Building features, PRs, technical notes | Students |
| **QA Lead** | QA checklist, bug reports, Lighthouse, device testing, UAT script | Student |
| **Client Liaison** (call role) | Asks discovery questions, drafts client messages for the Lead to approve | Student, always with Lead |

- **Lesson ID format:** `LF-C11-M[month]-S[session]` (F = Founder).

### Tools & kit list (with INR estimates)

| Item | Use | Cost (INR) | Notes / offline fallback |
|---|---|---|---|
| Laptop (student's own or school's), 8 GB RAM | Everything | Student/school owned (reference ₹35,000–50,000) | Browser IDE (GitHub Codespaces / StackBlitz) on low-spec machines |
| Headset with mic | Client and mentor calls | ₹400–800 | Phone earphones are fine |
| GitHub (Revonix org, student accounts) | Repos, PRs, Issues, Projects | Free (GitHub Education where eligible) | Local Git + USB bundle if internet fails |
| VS Code + Live Server, or Codespaces | Editor | Free | |
| Figma (Education plan) | Wireframes, design | Free | Paper wireframe kit (A4 printouts, ₹50/team) |
| Vercel / Netlify (Revonix team account) | Preview and production deploys | Free tier; client hosting paid by client via Revonix | Studio Lead holds production access |
| Notion or Trello + Google Workspace (Revonix-managed) | Board, docs, hours log | Free / included | Printed Kanban on chart paper |
| Revonix AI Gateway / approved AI coding tool | "Write it, then ask AI" | Included in fee | Gear policy; never with client data |
| Lighthouse (Chrome DevTools), WAVE, axe DevTools | QA | Free | |
| Budget Android test phone (shared, 1 per batch) | Real-device QA | ₹7,000–9,000 (one-off) | Chrome DevTools device mode |
| Client domain + hosting | Client projects | ₹800–1,200/yr domain; hosting ₹0–3,000/yr, **paid by the client via Revonix** | |
| Printed Studio Handbook + templates | Proposal, estimate, status update, QA checklist | ₹150/student | All templates are also in this document |
| Competition fees | SBI Youth Ideathon / ATL Marathon (generally free); Conrad (~US$499 at Innovation stage, Revonix decides) | Varies | Verify each cycle on official sites |

**Typical per-student consumables for the year:** ₹500–1,000 (printing, headset if needed). No hardware kits.

### Standards mapping summary

| Framework | Where it shows up in M1–M5 |
|---|---|
| **CBSE Entrepreneurship (066), Class 11** | *Entrepreneurship: concept and functions* (M1 Studio as an enterprise); *the entrepreneur and the entrepreneurial journey* (M2 freelancer journey); *understanding the market* (M2 client needs, M3 discovery); *business arithmetic* (M2 costing and pricing, M4–M5 estimate vs actual); *resource mobilisation* (M3 team, tools, client inputs); *innovation and problem solving* (M5 competition entry). Students taking 066 may reuse artefacts as project evidence with their teacher's agreement. |
| **CBSE skill subjects** | Web Application (803) and Information Technology (802), Class 11: web design, publishing, project work. Revonix goes beyond these (team Git workflow, client delivery) without re-teaching office tools. |
| **NEP 2020 / NCF-SE 2023** | Vocational exposure with real-world practitioners, internships/apprenticeship-style learning, multidisciplinary projects, 21st-century skills (communication, collaboration, ethics). |
| **CSTA (Level 3A/3B)** | 3A-AP-22 (team roles, collaborative tools), 3A-AP-23 (document design decisions), 3B-AP-17 (software life-cycle process for broad audiences), 3B-AP-20 (version control and collaborative tools in a group project), 3B-AP-21 (test cases), 3B-AP-22 (modify existing programs), 3A-IC-28 / 3B-IC-28 (IP and laws affecting software), 3A-IC-29 / 3A-IC-30 (privacy). |
| **Law / ethics literacy** | Indian Contract Act s.11, Copyright Act 1957 s.17–19, DPDP Act 2023 + Rules 2025, Child & Adolescent Labour Act (hours, non-hazardous, educational framing), GST basics (Revonix's responsibility). |

### The 10-month arc (from Framework §7)

| M | Month | Theme | Output |
|---|---|---|---|
| M1 | Apr | Studio Onboarding: agency roles, Git workflow, code review, three-way agreement and consent, DPDP basics | Studio certification task |
| M2 | Jul | Client Craft: discovery calls, scoping, estimation, pricing, proposals; **shadow** a live Studio project | Mock proposal + estimate |
| M3 | Aug | First Paid Project (team of 3–4 under a Studio Lead): discovery and design | Signed scope (Revonix-contracted), wireframes |
| M4 | Sep | Build Sprints (light, exams): contracts and IP literacy, async sprint | Sprint demo |
| M5 | Oct | Build, QA and client demo; competition entry (SBI Youth Ideathon / ATL Marathon / Conrad) | Client demo; competition entry |
| M6 | Nov | Delivery & Handover: launch, testimonial, case study #1 | Shipped project, case study |
| M7 | Dec | Customer Discovery: Lean / YC "talk to users", 30+ problem interviews; start project #2 as student PM | Interview log; project #2 scope |
| M8 | Jan | Business Model Canvas, landing-page smoke test; build project #2 | BMC, landing page, waitlist |
| M9 | Feb | Pitch Deck v1, Blue Ocean video; deliver project #2; **Class 11 Demo Day** | Deck v1, pitch video, 2 delivered projects |
| M10 | Mar | Portfolio site v1, team formation for Class 12 (light, exams) | Portfolio v1, Class 12 team + idea |

Session count: M1 5, M2 8, M3 8, M4 6, M5 7, M6 8, M7 7, M8 8, M9 7, M10 4 = **68 sessions** (about 34 Studio sessions and 34 Check-ins).

### Badge list for the year

| # | Month | Skill Badge | Earned by |
|---|---|---|---|
| 1 | M1 Apr | **Studio Certified** | Passing the Studio certification task (issue → branch → PR → review → merge → preview deploy) + agreement & safeguarding quiz |
| 2 | M2 Jul | **Client Ready** | A mock proposal + estimate rated Proficient, and a role-played discovery call |
| 3 | M3 Aug | **Discovery Pro** | Contributing to a real discovery call, a Lead-approved scope and client-reviewed wireframes |
| 4 | M4 Sep | **Sprint Keeper** | Delivering committed sprint work within the hours cap and exam plan, plus the contracts & IP quiz |
| 5 | M5 Oct | **QA Guardian** | A QA report + bug fixes that pass the client demo, and a submitted competition entry |
| 6 | M6 Nov | **Shipped & Handed Over** *(suggested; Part B confirms)* | Launch + handover pack + case study #1 |
| 7 | M7 Dec | **User Whisperer** *(suggested)* | 30+ logged problem interviews |
| 8 | M8 Jan | **Smoke Tester** *(suggested)* | BMC + landing-page smoke test with a waitlist |

**Term badges:** *Showcase Star* (December) and *Capstone Complete* (February; Class 11 Demo Day). **Founder distinction:** *Revonix Studio Verified*, for a client-signed delivered project. **Competition badge:** *Competition Entrant* (any submitted entry; never for winning alone).

### Assessment summary

No percentage marks. Report cards show the skills radar (CT, Coding, Design, AI, Communication, Entrepreneurship, plus Making where relevant) at **Emerging / Developing / Proficient / Advanced**.

| Founder component (Framework §5) | Weight | Class 11 evidence (M1–M5 contributes) |
|---|---|---|
| **Client delivery** | 35% | Studio Lead code-review rubric (readability, security, accessibility, Lighthouse), client feedback form (1–5 + NPS question), on-time delivery against the agreed scope (M3–M6, project #2) |
| **Professional skills** | 15% | Estimation accuracy (estimated vs actual hours), proposal quality, status updates, peer review, hours-log discipline, code-review quality |
| **Startup evidence** | 25% | Mostly M7–M9 (interviews, BMC, smoke test); M5 competition concept counts as early evidence |
| **Pitch** | 15% | M2 proposal pitch, M5 client demo and competition video, M9 Demo Day |
| **Portfolio** | 10% | Monthly portfolio entries, case study #1, GitHub hygiene, portfolio site v1 |

Monthly projects use a **4-criterion rubric** (Function, Concept use, Craft/Design, Process) plus a **Responsible AI use** check. Exit tickets and Remember Ring answers are tracked for professional skills. **Revenue, honorarium amounts and client budgets are never graded, ranked or displayed.**

Capstones (Class 11 Demo Day, M9) include a 5-minute oral "walk me through it" and a live modification.

---

## Month 1: April — Studio Onboarding

| | |
|---|---|
| **Month #** | M1 (Kick-off, light) |
| **Calendar month** | April |
| **Theme** | Studio Onboarding: agency roles, Git workflow, code review, three-way agreement and consent, DPDP basics |
| **Sessions** | 5 (S1 Studio 90, S2 Check-in 60, S3 Studio 90, S4 Check-in 60, S5 Studio 90) |
| **Driving question** | *"What would make a local business owner trust a team of 16-year-olds with their website?"* |

### Month 1 learning outcomes

Students will be able to:
1. Describe how Revonix Studio works (who signs, who pays, who talks to the client, hour caps, exam blackout) and explain the three-way agreement in their own words to a parent.
2. Use a PR-based Git workflow in a shared repository: issue → branch → commit → pull request → review → merge → preview deploy.
3. Give a code review that is kind, specific and actionable, and respond to review on their own PR.
4. Apply DPDP basics and Studio confidentiality and safeguarding rules to realistic scenarios.
5. Pass the Studio certification task.

### Standards mapping

- **CBSE 066 (Class 11):** *Entrepreneurship: concept and functions* (an agency as an enterprise; roles and functions); *the entrepreneurial journey* (what freelancers and agencies actually do).
- **CBSE 803 Web Application:** web publishing, project work.
- **NEP 2020 / NCF-SE 2023:** vocational exposure, collaboration, ethics.
- **CSTA:** 3B-AP-20 (version control in a group project), 3A-AP-22 (team roles and collaborative tools), 3A-IC-29 (privacy), 3B-IC-28 (laws affecting software).

### Materials & tech

- Laptops (1 per student), projector, Wi-Fi.
- Revonix GitHub organisation with a `studio-sandbox` repo (protected `main`, PR template, CODEOWNERS = facilitator) and a `certification-lakeview` repo (sample client site: *Lakeview Cycle Works, Mysuru*, a 4-page static site with 6 seeded issues).
- Notion/Trello Studio workspace, team hours log (Google Sheet template).
- Printed: Student Participation Agreement (plain-language version + legal version), role cards, safeguarding scenario cards, code-review checklist.
- Vercel/Netlify team account with preview deploys on PRs.
- **Offline fallback:** Git works locally; practise branching/merging locally and push when online. Paper "PR" review on printouts of diffs.

### Key vocabulary

Agency · Studio Lead · Statement of Work (SOW) · Master Services Agreement (MSA) · three-way agreement · safeguarding · branch · pull request (PR) · code review · merge conflict · protected branch · preview deploy · Definition of Done · confidentiality · data principal / data fiduciary / processor (DPDP) · verifiable parental consent.

---

### LF-C11-M1-S1 · Studio session (90 min) · "Welcome to Revonix Studio"

**Objectives:** Students will be able to (1) explain how an agency turns a client's problem into delivered work, (2) match Studio roles to responsibilities, (3) set up their Studio workspace and log their exam calendar.

**Remember Ring (pulls from Creator year):**
1. What are the three commands you use most to save and share work with Git? *(add, commit, push)*
2. Why must an API key never sit in front-end code? *(anyone can read it in the browser and run up costs or abuse it)*
3. Name one question from a user interview that is *not* a leading question.

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring on sticky notes; quick reveal. |
| 5–12 | Hook | Facilitator shows a real (consented) past Revonix Studio case study, or the sample "Lakeview Cycle Works" before/after if this is the first cohort. Ask: *"The owner, Mr. Gowda, has never met you. What would make him trust you?"* Collect answers on the board (on time, honest, clear prices, a responsible adult involved, good past work). |
| 12–22 | Teach | "How an agency works" in one diagram: client problem → discovery → scope → estimate/price → proposal → contract (Revonix) → design → build → QA → demo → handover → invoice → testimonial. Then the Studio model one-pager: Revonix signs, Studio Lead is always present, 6–8 hr/week cap, no work during exams, honorarium only after client pays, never graded on revenue. |
| 22–37 | Guided activity: **Agency in a Box** | Teams of 4 get a role-card set (Studio Lead, PM, Designer, Developer, QA Lead, Client Liaison) and 18 task cards ("Reply to client's WhatsApp asking for a discount", "Merge to main", "Write the weekly status update", "Buy the domain", "Run Lighthouse"...). Teams place each task under a role. Debrief: every card involving money, contracts, credentials or a client decision goes to the **Studio Lead**. |
| 37–77 | Team build: **Studio setup** | (a) Accept GitHub org invite, set profile (first name + initial, avatar not a face photo unless the parent opted in). (b) Join Notion workspace, copy the personal hours log. (c) Enter school exam dates for the year in the Studio calendar (unit tests, half-yearlies, finals). (d) Write a 5-line "Studio intro card" in Markdown (skills, one thing I want to learn, roles I'd like to try) and commit it **directly to a personal branch** in `studio-sandbox` (PR comes in S3). (e) Read the plain-language Participation Agreement and highlight 3 things to ask a parent about. |
| 77–90 | Share & reflect | Teams share their Agency-in-a-Box answers for 3 contested cards. Exit ticket. Hand out agreement packets to take home. |

**Differentiation:** *Support:* pair students new to Revonix with a Creator alumnus; give a filled-in example intro card. *Stretch:* add a GitHub profile README with a skills section and pinned repos from Class 10.

**Common misconceptions:** "We'll get paid for everything we build." (No: honoraria only on paid projects after the client pays, amounts vary, some projects are pro-bono.) "The client is my boss." (The client is Revonix's client; the Studio Lead is your supervisor.) "More hours = better work." (The cap is a rule, not a target.)

**Exit ticket:** (1) Who signs the contract with the client? (2) Name two things only the Studio Lead can do. (3) What is your weekly hours cap, and what happens to your Studio capacity during exams?

**Facilitator notes:** Set up the GitHub org, repos and invites **before** the session (invites can take time to arrive). Collect the exam dates; you will need them in M4. Key line to say: *"Revonix Studio is a school for professional work, not a job. Your school always comes first."* Do not discuss any honorarium figures. Agreement packets must come back signed before S5's certification task is recorded (a student can still learn; they just can't be listed on a client project).

---

### LF-C11-M1-S2 · Client/Mentor Check-in (60 min) · "The Agreement, Safeguarding and DPDP"

*Run as an open session: parents/guardians are invited to join online for the first 25 minutes.*

**Objectives:** Students will be able to (1) explain each section of the three-way Student Participation Agreement in plain language, (2) respond correctly to safeguarding scenarios, (3) apply DPDP basics to student and client data.

**Remember Ring:**
1. (1 week back) Who is the only person who can merge to `main` on a client project?
2. (Creator) What does "minimal data" mean when designing a form?
3. (Creator) What is the difference between a public and a private GitHub repo?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring (verbal, cold-call friendly). |
| 5–10 | Hook | Read aloud: *"A café owner messages a student on Instagram at 10:40 pm: 'Can you quickly change the menu prices tonight? I'll pay you ₹500 on GPay.'"* Ask: what are all the problems here? |
| 10–30 | Teach + parent Q&A | Facilitator walks through the agreement section by section using the plain-language version (table below). Parents ask questions. Explain DPDP consent choices (separate opt-ins for photos, public portfolio, case studies, competitions). |
| 30–45 | Guided practice: **Safeguarding scenario cards** | In teams, students sort 8 scenario cards into **"Do", "Don't", "Tell the Lead"**, writing the exact reply they'd send. Scenarios include: client asks for your number; client sends Aadhaar copies of customers "for testing"; teammate pastes client's password into an AI tool; client offers cash directly; client asks you to work during your exam week; client invites you alone to the shop to take photos. |
| 45–55 | **Digital citizenship micro-lesson (15 min): Confidentiality & DPDP basics** | See below. |
| 55–60 | Exit ticket | |

**Plain-language agreement summary (hand-out):**

| Section | In one line |
|---|---|
| Nature of participation | It's voluntary and educational. You can step back any time, with notice to your team. |
| Hours and exams | 6–8 hrs/week total, nothing after 9 pm, nothing during school hours or your exam windows. |
| Contracts and money | Revonix contracts with and invoices the client. You never sign, quote or collect money. |
| Supervision and safeguarding | A Studio Lead is in every client conversation. No DMs, no one-to-one calls, no solo visits. |
| Confidentiality | What you learn about a client stays in the Studio, during and after the project. |
| IP | Your project work is assigned to Revonix (then to the client on payment). You keep credit and portfolio-display rights. |
| Honorarium | If a project is paid, the team share is paid into your own bank account after the client pays. Not guaranteed, varies, never graded. |
| Data and consent | Your parent chooses separately: photos, public portfolio, case studies, competitions. Minimal data only. |
| Conduct | Respect, honesty, no plagiarism, AI use logged, client data never in AI tools. |
| Exit | Either side can end participation; work done so far is credited. |

**Digital citizenship micro-lesson: "Confidentiality and DPDP for Studio members" (15 min)**
- *5 min:* DPDP in three roles: **data principal** (the person the data is about), **data fiduciary** (decides why/how data is used; usually the client for their customers, Revonix for students), **processor** (Revonix Studio when building for a client). Children (under 18) need verifiable parental consent, which is why your parent ticked separate boxes.
- *5 min:* The **Studio confidentiality rule of three**: don't *share* it (outside the Studio channel), don't *store* it (on personal devices/drives), don't *feed* it (to AI tools).
- *5 min:* Quick check: is it OK to post a screenshot of the client's half-built site on your Instagram story? (No, not without Studio Lead approval and client consent in the SOW; and never before launch.)

**Differentiation:** *Support:* scenario cards with two reply options to choose from. *Stretch:* rewrite one agreement clause so a Class 6 student would understand it.

**Common misconceptions:** "Consent is one big tick box." (DPDP expects specific, separate, informed consent.) "If the client sends me data, I'm allowed to use it." (Only test data in the Studio; real personal data goes to the Studio Lead.)

**Exit ticket:** Write your exact reply to: *"Hi, I'm the owner of the bakery. Can you send me your number so we can talk directly?"*

**Facilitator notes:** Have the legal version available; never paraphrase legal clauses as promises. If a parent asks "How much will my child earn?", answer: *"We can't promise any amount. Some projects are pro-bono. When a project is paid, the team share and how it is divided are written in the agreement and the team charter."* Record which parents attended; follow up with the rest by phone.

---

### LF-C11-M1-S3 · Studio session (90 min) · "The Studio Git Workflow"

**Objectives:** Students will be able to (1) create a branch from an issue, (2) open a PR using the Studio PR template, (3) resolve a simple merge conflict.

**Remember Ring:**
1. (1 week back) Name the three DPDP roles. Which one is Revonix when building a client's site?
2. (1 week back) What do you reply if a client asks for your personal number?
3. (Creator) What does `git pull` do that `git fetch` doesn't?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Live disaster demo: two volunteers edit the same line of `index.html` on `main` and push. Chaos. *"How do 4 people work on one client site without breaking it?"* |
| 10–20 | Teach (PRIMM) | **Predict**: show a branch diagram; what happens when both branches touch line 12? **Run**: facilitator demo of the Studio workflow (below). **Investigate**: look at a real PR on GitHub, including checks and preview deploy link. |
| 20–35 | Guided build | Everyone follows along: pick an issue in `studio-sandbox` ("Add your intro card to the team page"), create branch `feat/12-intro-card-asha`, commit with a conventional message, push, open PR with template. |
| 35–75 | Team build: **Conflict Gym** | Three escalating drills in pairs: (1) two people edit different files → clean merge; (2) same file, different lines → clean merge; (3) same line → conflict; resolve in VS Code, keep both changes sensibly, push, re-request review. Then each team builds the shared "Revonix Studio 2026-27 Team Page" (one component per student via PRs). |
| 75–90 | Share & reflect | One pair screen-shares how they resolved a conflict. Exit ticket. |

**The Studio Git workflow (poster):**
```
1. Pick an Issue on the board (assigned to you)        → #23 "Add contact section"
2. git switch main && git pull                          → start fresh
3. git switch -c feat/23-contact-section                → branch name = type/issue-short-desc
4. Small commits:  feat: add contact section markup
                   fix: correct phone link format
5. git push -u origin feat/23-contact-section
6. Open a PR → fill the template → link "Closes #23" → request review
7. Check the preview deploy link works on mobile
8. Respond to review → push fixes → re-request review
9. Studio Lead (or facilitator in sandbox) merges → branch deleted
```

**Studio PR template (`.github/pull_request_template.md`):**
```markdown
## What does this PR do?
Closes #__ . One or two sentences in plain English.

## How to check it
1. Open the preview link: ____
2. Go to ____ and look for ____
3. Test on mobile width (375px)

## Screenshots (before / after)

## Checklist
- [ ] I tested it myself on desktop and mobile width
- [ ] No secrets, keys, passwords or client personal data in the code
- [ ] Images are compressed and have alt text
- [ ] I wrote the code first; AI help (if any) is logged in my AI log
- [ ] Ready for review
```

**Differentiation:** *Support:* a printed command card; do drill 3 with the facilitator. *Stretch:* use `git rebase` on a feature branch and explain when the Studio prefers merge vs rebase (Studio default: squash-merge).

**Common misconceptions:** "Branches are copies of the folder." (They're pointers to commits.) "A conflict means I broke something." (It means Git needs a human decision.) "Bigger PRs are more impressive." (Small PRs get reviewed faster and break less.)

**Exit ticket:** Put these in order: open PR, create branch, pull main, request review, push, commit.

**Facilitator notes:** Turn on branch protection for `main` (1 approving review, status checks). Pre-create 20 small issues so no one waits. Watch for students working on `main` locally; the protection rule will reject the push, which is a good teaching moment. Students without home internet: share a Codespaces link for async.

---

### LF-C11-M1-S4 · Client/Mentor Check-in (60 min) · "Code Review That Helps"

**Objectives:** Students will be able to (1) review a PR using the Studio code-review checklist, (2) write comments that are kind, specific and actionable, (3) respond to review without defensiveness.

**Remember Ring:**
1. (1 week back) What should a branch name look like for issue #31 "fix footer links"?
2. (1 week back) What makes a merge conflict happen?
3. (Creator) Name two Lighthouse categories.

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show two real-style review comments on the same code: *"this is bad"* vs *"The phone link on line 18 is `tel:98450 12345` with a space; on Android it won't dial. Could we use `tel:+919845012345`?"* Which would you rather get? |
| 10–15 | Teach | Review formula: **Observe → Impact → Suggest** (O-I-S). Labels: `must:` (blocks merge), `should:` (strongly suggested), `nit:` (tiny, optional), `praise:` (say what's good). |
| 15–25 | Guided practice | Whole class reviews one seeded PR together on the projector (it has 5 planted issues: hard-coded API key, missing alt text, broken mobile layout, unclear commit message, and a nice accessible button worth praising). |
| 25–50 | Team practice + **mentor check-in** | Each student reviews two teammates' S3 PRs using the checklist and leaves ≥3 comments (≥1 praise). Authors respond and push fixes. Meanwhile the mentor checks in with each team for 5 minutes: agreement returned? exam dates entered? hours log started? any worries? |
| 50–60 | Share & reflect | Each student reads out their best comment. Exit ticket. Brief the certification task (S5). |

**Studio code-review checklist:**

| Area | Check |
|---|---|
| Does it work? | Preview link opens; feature does what the issue asked; mobile width OK |
| Safety | No keys/passwords/tokens; no real personal data; forms collect only what's needed |
| Accessibility | Alt text, labels on inputs, colour contrast, keyboard focus visible |
| Readability | Clear names, no dead code, comments where intent isn't obvious |
| Performance | Images compressed (<200 KB), no unused libraries |
| Scope | Does only what the issue says (no surprise extras) |
| Kindness | At least one `praise:`; comments about code, never the person |

**Differentiation:** *Support:* sentence starters for O-I-S comments. *Stretch:* review a PR in a language/framework you know less well and ask clarifying questions instead of guessing.

**Common misconceptions:** "Code review is about catching people out." (It's how the team protects the client.) "If the Lead approved it, it's perfect." (Reviewers share responsibility; the author still owns quality.) "nit comments must all be fixed." (Optional; author decides.)

**Exit ticket:** Rewrite this comment using O-I-S: *"Your CSS is messy."*

**Facilitator notes:** Model receiving feedback: say *"Thanks, good catch"* out loud when students review your seeded PR. Watch for harsh comments in Hindi/English slang; address privately. Note any student who hasn't returned the agreement and call home today.

---

### LF-C11-M1-S5 · Studio session (90 min) · "Studio Certification Task + Gallery Walk"

**Objectives:** Students will be able to (1) complete the full workflow on a sample client repo independently, (2) pass the agreement & safeguarding quiz, (3) give Glow & Grow feedback in a gallery walk.

**Remember Ring:**
1. (1 week back) What does `must:` mean in a review comment?
2. (2 weeks back) Who owns client communication sign-off?
3. (4 weeks back / Creator) What is a preview deploy and why is it useful to a reviewer?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Read the "client email" from Lakeview Cycle Works (Mysuru): *"Hi team, our website says we're open Sundays (we're not), the WhatsApp button doesn't work on phones, and we'd love a page showing our rental rates."* |
| 10–15 | Teach | Task rules and the rubric (below). 50 minutes, individual work, AI allowed only as Gear 2 (explain/hint, no code), logged. |
| 15–20 | Guided | Everyone forks nothing; they branch in `certification-lakeview`, pick their assigned issue set (A or B, so neighbours differ). |
| 20–70 | Independent build: **Certification task** | Each student: fix 2 bugs + build 1 small feature (e.g., rental-rates table with ₹ prices, responsive) via issue → branch → PR → self-test → request review from a peer; review one peer PR; respond to review. Also completes the 10-question agreement & safeguarding quiz (paper, 8/10 to pass). |
| 70–85 | Share: **Gallery walk** | Preview links on laptops; peers rotate and leave Glow & Grow sticky notes (one Glow, one Grow). |
| 85–90 | Reflect | Exit ticket; badges announced next session after facilitator review. Portfolio entry assigned (async). |

**Differentiation:** *Support:* Issue set A has clearer step hints; a checklist taped to the laptop. *Stretch:* add an accessible "Open now / Closed" badge computed from IST time in JavaScript, with a test of the Sunday case.

**Common misconceptions:** "Finishing the feature is the task." (The workflow is the task: a perfect feature committed to `main` fails.) "The quiz is just admin." (It's the safeguarding gate for client work.)

**Exit ticket:** One sentence: what will you do differently the first time you work on a real client repo?

**Facilitator notes:** Review PRs after the session using the rubric; issue **Studio Certified** within 3 days. Students who don't pass get one retake in July S1 (async before it). Keep the quiz papers in the student file. Portfolio entry (async, ≤30 min): "My Studio workflow" screenshot of a merged PR + 100 words on what review taught them.

---

### Month 1 project brief: Studio Certification Task

**Brief:** Lakeview Cycle Works (fictional), a cycle sales-and-rental shop in Mysuru, needs three fixes on its existing site. Working alone but inside the Studio workflow, deliver them through PRs that a reviewer can check from a preview link, and show you understand the Studio rules.

**Deliverables:** merged PR(s) on `certification-lakeview` with template filled, ≥1 review given, review responded to, preview deploy working, agreement & safeguarding quiz ≥8/10, portfolio entry.

**Rubric:**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (the fix works) | Fixes don't work or break other pages | 1–2 of 3 items work; mobile issues | All 3 items work on desktop and mobile | All items work, plus edge cases handled (e.g., Sunday logic, `tel:` format) |
| **Concept use** (Git workflow) | Commits to `main` or no PR | PR opened but template empty or branch naming wrong | Correct issue → branch → PR → review → merge flow; template complete | Small, well-named commits; clean conflict handling; links issues properly |
| **Craft / communication** | Unclear PR, no screenshots | PR understandable with effort | Clear PR description and before/after screenshots | PR a client-facing Lead could forward as-is; review comments model O-I-S |
| **Process & professionalism** | No review given; quiz <8 | Review given but vague; quiz passed on retake | ≥1 O-I-S review with praise; responded to review; quiz ≥8/10 | Reviews spot real issues; responds graciously; helps peers |
| **Responsible AI** (check) | AI use not logged | Logged but vague | Logged, Gear 2 respected | Logged with reflection on what AI got wrong |

### Digital citizenship micro-lesson

**"Confidentiality and DPDP for Studio members"**, run in S2 (15 min). See S2.

### Skill Badge: **Studio Certified**

**Criteria:** Proficient or above on Concept use and Process; agreement & safeguarding quiz ≥8/10; signed Participation Agreement on file. Required before joining any client-facing activity.

### Parent update (send after S5)

> This month your child joined Revonix Studio, our supervised student agency. They learned how a professional team works together using Git, pull requests and code review, and completed a Studio certification task on a sample client site. They also learned our safety rules: Revonix signs all client contracts, an adult Studio Lead is in every client conversation, Studio work is capped at 6–8 hours a week, and there is no Studio work during school exams. If you have not yet returned the signed Participation Agreement and consent choices, please do so before July.

### Facilitator tips & troubleshooting (Month 1)

| Problem | Fix |
|---|---|
| GitHub invites not arriving / student under 13 policy confusion | All Class 11 students are 13+; use school email if personal email is blocked; resend invites from org settings. |
| Parent hasn't signed the agreement | Student can attend and learn on sandbox repos; cannot be listed on a client project or appear in public work. Call home; offer a 15-min online walkthrough. |
| Student says "I already know Git" | Make them the Conflict Gym coach; their stretch is to set up a GitHub Action that runs an HTML validator on PRs. |
| A team member dominates | Rotate the keyboard every 10 minutes in team builds; in reviews, the quietest person comments first. |
| Laptops too slow for local dev | Use GitHub Codespaces or StackBlitz; static sites run fine in browser IDEs. |
| Exam dates unknown (school hasn't published) | Enter tentative windows from last year; update by July S1. |
| Student wants to freelance privately on the side | Explain why Studio rules exist (contracts, safeguarding, age rules on platforms). Revonix can't supervise private work; inform the parent if it involves strangers. |

---

## Month 2: July — Client Craft

| | |
|---|---|
| **Month #** | M2 (Core unit) |
| **Calendar month** | July |
| **Theme** | Client Craft: discovery calls, scoping, estimation, pricing, proposals; **shadow** a live Studio project |
| **Sessions** | 8 (Studio S1, S3, S5, S7 at 90 min; Check-ins S2, S4, S6, S8 at 60 min) |
| **Driving question** | *"How do we turn a messy conversation with a client into a promise we can actually keep?"* |

### Month 2 learning outcomes

Students will be able to:
1. Run a structured discovery call (role-played) that uncovers the client's goal, audience, content, constraints and success measure.
2. Turn discovery notes into a written scope with features **in** and **out**, user stories and acceptance criteria.
3. Estimate a project using a work breakdown, three-point estimates and a 1.5× pad, and explain the estimate.
4. Price a project in INR using Studio price bands and a simple cost build-up, and explain fixed vs hourly vs value pricing.
5. Write and present a professional proposal, and handle a client's push-back without overpromising.

### Standards mapping

- **CBSE 066 (Class 11):** *Understanding the market* (customer needs, finding out what a client values); *business arithmetic* (cost build-up, contingency, pricing a service); *the entrepreneurial journey* (freelancer and agency journeys).
- **CBSE 803:** project planning for web applications.
- **NEP / NCF-SE 2023:** communication, negotiation, real-world vocational exposure through shadowing.
- **CSTA:** 3B-AP-17 (software life-cycle process: requirements), 3A-AP-23 (document design decisions), 3A-AP-22 (team roles).

### Materials & tech

- Mock client brief pack: **"Ghar Ka Swaad", a home-tiffin service in Indore** (owner: Mrs. Rekha Jain, persona card; 3 pages of messy WhatsApp-style notes; a photo of a handwritten menu; a competitor list). Plus 4 backup persona cards: a cycle repair shop in Kochi, an adult Kathak academy in Pune, a hardware store in Ludhiana, a homestay in Coorg.
- Templates (inline below): discovery call script, discovery notes sheet, scope doc, estimation worksheet, pricing sheet, proposal template.
- **Shadowing:** read-only access to one live Studio project per team (repo, board, redacted client channel) under the confidentiality rules, with the Studio Lead's agreement and an SOW clause allowing supervised student observers.
- Google Sheets (estimation, pricing), Google Docs/Notion (proposal), timer, a phone on speaker for "client call" realism.
- **Offline fallback:** printed templates; role-plays need no device.

### Key vocabulary

Discovery call · brief · scope · scope creep · MoSCoW (Must/Should/Could/Won't) · user story · acceptance criteria · work breakdown structure (WBS) · three-point estimate · contingency / padding · fixed price · hourly rate · value-based pricing · milestone · advance (50%) · change request · proposal · GST (Revonix's job) · shadowing.

---

### LF-C11-M2-S1 · Studio session (90 min) · "Anatomy of a Client Project"

**Objectives:** Students will be able to (1) map the stages of a freelance project, (2) separate the client's *problem* from the *solution the client asks for*, (3) prepare discovery questions from a messy brief.

**Remember Ring:**
1. (12 weeks back, M1) What are the steps between "pick an issue" and "merge"?
2. (12 weeks back) Who invoices the client on a Studio project?
3. (Creator) What's the difference between a user need and a feature?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. Anyone who missed Studio Certified does the retake async this week. |
| 5–12 | Hook | Play a 90-second audio of "Mrs. Jain" (recorded by the facilitator): *"I need a website like Swiggy, with an app, and Instagram, by Diwali, and it should be cheap."* Ask: *What does she actually need?* |
| 12–21 | Teach | The project life-cycle: discovery → brief/scope → estimate → proposal & quote → 50% advance (Revonix) → milestones (wireframe, design, build, UAT) → handover → balance invoice (Revonix) → testimonial → case study. **Problem vs requested solution:** "an app like Swiggy" is a solution; "regular customers can see this week's menu and order on WhatsApp" might be the problem. |
| 21–35 | Guided activity: **Brief autopsy** | Teams read the Ghar Ka Swaad notes and highlight in 3 colours: *goals* (green), *wishes/solutions* (yellow), *unknowns* (red). Share one of each. |
| 35–80 | Team build: **Question bank + shadowing setup** | (a) Teams write 15 discovery questions under: Business & goal, Audience, Content, Features, Constraints (budget, deadline, who maintains), Success. (b) Shadowing setup: each team watches its live project's 10-minute intro video from the Studio Lead, signs the shadowing log and reads the project board (read-only). |
| 80–90 | Share & reflect | Two teams read their best three questions; the class votes for the question that would reveal the most. Exit ticket. |

**Differentiation:** *Support:* question stems ("Tell me about a typical day when…", "What happens today when a customer wants to…"). *Stretch:* add questions that test whether a website is even the right solution (maybe a Google Business Profile plus a WhatsApp Business catalogue is enough).

**Common misconceptions:** "Good freelancers say yes to everything." (Good freelancers find the real need and say no clearly.) "The client knows exactly what they want." (They know their business; we help shape the solution.) "Shadowing means I can tell my friends about the client." (Confidentiality applies in full.)

**Exit ticket:** One line each: what does Mrs. Jain *ask* for, and what might she actually *need*?

**Facilitator notes:** Check that each live project's SOW allows supervised observers before giving access, and redact client customers' data from channels. If there aren't enough live projects, two teams can shadow one project, or use a consented recording of a past project.

---

### LF-C11-M2-S2 · Client/Mentor Check-in (60 min) · "Discovery Call Role-Play"

**Objectives:** Students will be able to (1) run a discovery call using the Studio script, (2) use open questions, follow-ups and "5 Whys", (3) capture notes on the discovery notes sheet.

**Remember Ring:**
1. (1 week back) Which stage comes right after "proposal & quote"?
2. (1 week back) Give an example of a requested solution vs an underlying problem.
3. (12 weeks back, M1) What's the O-I-S formula for code review?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–9 | Hook | The facilitator runs a deliberately bad 2-minute call with a volunteer (interrupts, uses tech jargon, promises a deadline). The class lists what went wrong. |
| 9–15 | Teach | Walk through the script below. Listening rules: talk 30%, listen 70%; repeat back what you heard; no prices or promises on a call ("Our Studio Lead will send a written proposal"). |
| 15–25 | Guided practice | Fishbowl: one team runs the first 8 minutes of a call with the facilitator playing Mrs. Jain; the others note good moves. |
| 25–50 | Team practice: **Triad rotations** | Groups of 3: *Client* (persona card with hidden facts), *Liaison* (asks questions), *Note-taker*. Two 10-minute rounds (Ghar Ka Swaad and a backup persona), rotating roles, then 2 minutes to score: how many hidden facts did the Liaison uncover? |
| 50–60 | Share & reflect | Each triad shares its most useful follow-up question. Exit ticket. Mentor checks each team's shadow log status. |

**Discovery call script (Studio standard, 25–30 min):**
```
0. (Studio Lead opens) Introductions, purpose, time check, consent to take notes.
   "We'll ask lots of questions today. We won't talk prices on this call;
    our Studio Lead will send a written proposal within 5 working days."
1. The business (5 min)
   - Tell us about your business. How did it start? Who are your regular customers?
   - What does a busy day look like?
2. The goal (5 min)
   - If this project goes really well, what's different in 3 months?
   - How will you know it worked? (calls, WhatsApp orders, walk-ins, fewer repeated questions)
   - Why now? (use 5 Whys if the answer is vague)
3. Audience (4 min)
   - Who should use this? On what phone? Which language(s)? (Hindi / English / regional)
4. Content & features (6 min)
   - What must people be able to do? What do customers ask you most often?
   - What content exists already (menu, photos, logo, prices)? Who will write the rest?
   - Show us a website or page you like, and one you don't. Why?
5. Constraints (4 min)
   - Is there a date that matters? (festival, launch, season)
   - Who will update the site later? How comfortable are they with tech?
   - Will you collect any customer details? (flag for privacy)
6. Close (2 min)
   - Repeat back the top 3 goals. "Did we get that right?"
   - Next steps and dates. (Studio Lead closes)
```

**Discovery notes sheet (one per call):** Client · Date · Present (always including the Studio Lead) · Top 3 goals (client's words) · Audience · Must-haves · Nice-to-haves · Content they have / need · Deadline & why · Who maintains it · Customer data collected (privacy flag Y/N) · Open questions · Next step + owner.

**Differentiation:** *Support:* a laminated question card the Liaison can read from. *Stretch:* practise with a "difficult client" persona card (keeps asking for a price, changes the goal mid-call).

**Common misconceptions:** "Silence is awkward, so fill it." (Silence makes clients add detail.) "Technical words make us sound professional." (Plain words build trust: "a page that works well on phones" beats "a responsive SPA".)

**Exit ticket:** Write the exact sentence you say when a client asks on a call, *"So how much will it cost?"*

**Facilitator notes:** Each persona card hides 4 facts (e.g., Mrs. Jain's daughter-in-law runs the Instagram; 60% of orders come from one housing society; Navratri thali pre-orders matter most; she doesn't want online payment). Keep the bad-call demo light and funny. Anxious speakers can start as note-takers but must be Liaison at least once by S8.

---

### LF-C11-M2-S3 · Studio session (90 min) · "From Notes to Scope"

**Objectives:** Students will be able to (1) write a scope with features in/out using MoSCoW, (2) write user stories with acceptance criteria, (3) draft a sitemap.

**Remember Ring:**
1. (1 week back) What do we say on a call when asked for a price?
2. (1 week back) Name two parts of the discovery script.
3. (12 weeks back, M1) What does "Scope" check for in the code-review checklist?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show two one-line scopes: *"Make a nice website"* vs *"A 5-page mobile-first site with a weekly menu page Mrs. Jain can edit herself and a WhatsApp order button; no online payment, no app."* Which can you finish? Which can a client argue about forever? |
| 10–20 | Teach | MoSCoW; the user story format *"As a ___, I want ___ so that ___"*; acceptance criteria as *"Given / When / Then"*; why the **Out of scope** list is the most important part of the document. |
| 20–35 | Guided build | Write 2 user stories with acceptance criteria for "weekly menu" together. |
| 35–80 | Team build: **Scope doc v1** | Teams fill in the scope template (below) for Ghar Ka Swaad from their S2 notes, draw a sitemap on paper and list the content the client must provide. |
| 80–90 | Share & reflect | Teams swap scopes and each marks one ambiguous sentence in the other's scope. Exit ticket. |

**Scope template (Studio standard):**
```
PROJECT: ______   CLIENT: ______   STUDIO LEAD: ______   VERSION/DATE: ______
1. Goal (client's words):
2. Success measure (how we'll know it worked):
3. Audience & devices/languages:
4. IN SCOPE (Must) – user stories + acceptance criteria
5. IN SCOPE (Should) – if time allows within the price
6. OUT OF SCOPE (Won't, this project): e.g., online payments, mobile app,
   logo design, content writing beyond __ pages, SEO campaigns, ongoing maintenance
7. Client provides (by date): logo, photos, menu text, contact details, domain access
8. Milestones: wireframes → design → build → UAT → launch
9. Assumptions & risks:
10. Privacy: personal data collected? which fields? consent notice? (no children's/health data)
```

**Differentiation:** *Support:* pre-written user stories to sort into MoSCoW. *Stretch:* add non-functional requirements (loads in under 3 s on 4G, Lighthouse accessibility ≥90, Hindi + English toggle).

**Common misconceptions:** "An out-of-scope list is rude." (It protects both sides.) "Acceptance criteria are only for testers." (They are how the client signs off.)

**Exit ticket:** Write one acceptance criterion for "Customers can order on WhatsApp".

**Facilitator notes:** Push for at least 5 out-of-scope lines. Teams keep this scope for S5–S7. Homework (async, ≤30 min): read your shadow project's redacted SOW and find its out-of-scope list.

---

### LF-C11-M2-S4 · Client/Mentor Check-in (60 min) · "Shadow Session #1: Watching a Live Project"

**Objectives:** Students will be able to (1) observe a live Studio standup or client call professionally, (2) record observations in a shadow log, (3) connect what they saw to the project life-cycle.

**Remember Ring:**
1. (1 week back) What's the most important section of a scope doc, and why?
2. (1 week back) Write the user story format from memory.
3. (12 weeks back, M1) Name two safeguarding "Don'ts".

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook / briefing | Observer rules: camera off unless asked, mic muted, no chat messages to the client, no screenshots, notes in the shadow log only. |
| 10–15 | Teach | What to watch for: how the Lead opens and closes; how decisions are recorded; how a change request is handled; how status is reported. |
| 15–40 | Guided observation | Teams join their live project's standup or client call (online, Revonix-hosted, Studio Lead present). If no live call falls in this slot, they watch a consented recording. They log observations. |
| 40–55 | Debrief with Studio Lead | 15 minutes of Q&A with the Studio Lead after the client has left: *"Why did you say no to that request?" "How did you estimate this sprint?"* |
| 55–60 | Exit ticket | |

**Shadow log template:** Date · Project (code name) · Meeting type · Who spoke most · One decision made + how it was recorded · One risk/issue raised · One phrase the Lead used that I want to use · One thing I'd do differently · Life-cycle stage the project is in.

**Differentiation:** *Support:* shadow log with tick-box prompts. *Stretch:* compare the live project's estimated vs actual hours so far (if the Lead shares them).

**Common misconceptions:** "Real projects run smoothly." (They don't; watch how problems are handled calmly.) "Observers can help by suggesting things to the client." (Suggestions go to the Lead after the call.)

**Exit ticket:** The Lead's phrase you'll borrow, and where you'll use it.

**Facilitator notes:** Use project code names ("Project Neem") in all student notes. Tell the client in advance that observers will be present (SOW clause). If a client objects, use a recording from a past client who consented.

---

### LF-C11-M2-S5 · Studio session (90 min) · "Estimation: How Long Will It Really Take?"

**Objectives:** Students will be able to (1) break a scope into a work breakdown structure, (2) produce three-point estimates and a padded total, (3) explain why estimates are ranges.

**Remember Ring:**
1. (1 week back) Name one thing you must never do while observing a client call.
2. (1 week back) What does MoSCoW stand for?
3. (12 weeks back, M1) What does the Studio PR checklist say about secrets?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook: **Calibration game** | Each student privately writes how many minutes it will take them to build a responsive 3-card "Today's thali" section. |
| 10–32 | Guided build (timed) | Everyone builds it with a visible timer. Stop at 22 minutes whether finished or not, and record actual time (or "unfinished at 22"). |
| 32–40 | Teach | Compare estimates with actuals on the board: most people under-estimate. Three-point estimate: *Optimistic (O), Most likely (M), Pessimistic (P)*; expected = (O + 4M + P) / 6. Studio rule: **pad the total by 1.5×** for communication, review, QA and surprises. Hours are not calendar days: with a ~4 hr/week async cap, 20 hours is 5 weeks for one person. |
| 40–50 | Guided build | Estimate one Must-have user story together on the worksheet. |
| 50–80 | Team build: **Estimate v1** | Teams complete the estimation worksheet for their Ghar Ka Swaad scope, then turn it into a calendar using the team's real exam calendar (blackout weeks = 0 hours). |
| 80–90 | Share & reflect | Teams post their total hours; discuss the spread (why does one team say 30 hours and another 70?). Exit ticket. |

**Estimation worksheet (Studio standard, worked example):**

| # | Task (from WBS) | Owner role | O (hrs) | M (hrs) | P (hrs) | Expected (O+4M+P)/6 | Notes / assumptions |
|---|---|---|---|---|---|---|---|
| 1 | Discovery call + notes | PM + Liaison | 2 | 3 | 4 | 3.0 | Lead present |
| 2 | Sitemap + wireframes (5 pages) | Designer | 3 | 5 | 8 | 5.2 | |
| 3 | Visual design / style tile | Designer | 3 | 4 | 7 | 4.3 | |
| 4 | Build: layout + 5 pages | Dev | 8 | 12 | 18 | 12.3 | |
| 5 | Weekly menu editable via Google Sheet | Dev | 4 | 6 | 10 | 6.3 | Simple CMS option |
| 6 | WhatsApp order button + enquiry form with consent notice | Dev | 1 | 2 | 4 | 2.2 | No payments |
| 7 | QA (devices, Lighthouse, accessibility) | QA | 3 | 4 | 6 | 4.2 | |
| 8 | Client reviews + revisions (2 rounds) | All | 3 | 5 | 8 | 5.2 | |
| 9 | Handover doc + training video | PM | 2 | 3 | 4 | 3.0 | |
| | **Subtotal** | | | | | **45.7** | |
| | **× 1.5 pad** | | | | | **≈ 69 hrs** | |
| | **Team of 4 at ≤4 async hrs/week each (16 team-hrs/week)** | | | | | **≈ 4.5 weeks** | Plus exam blackout weeks |

**Differentiation:** *Support:* pre-filled WBS rows, so students estimate only O/M/P. *Stretch:* add a risk column and a confidence rating; identify the two tasks that cause most of the uncertainty.

**Common misconceptions:** "Padding is cheating the client." (It's honesty about uncertainty; on a fixed price, the client never pays for overruns.) "Estimates are promises." (Estimates are ranges; the *proposal* sets the commitment and the Lead approves it.) "Four people = four times faster." (Coordination takes time.)

**Exit ticket:** Your calibration estimate vs your actual time, and one reason for the gap.

**Facilitator notes:** Keep each student's calibration numbers; the game is repeated in M4-S5 to show improvement (estimation accuracy feeds the Professional skills score). Never let teams estimate in calendar days first.

---

### LF-C11-M2-S6 · Client/Mentor Check-in (60 min) · "Pricing in INR + the Ethics of Pricing"

**Objectives:** Students will be able to (1) compare fixed, hourly and value-based pricing, (2) build a Studio price from costs and price bands, (3) identify unethical pricing and proposal practices.

**Remember Ring:**
1. (1 week back) What is the formula for a three-point estimate?
2. (1 week back) Why does the Studio pad by 1.5×?
3. (4 weeks back) What's a "requested solution"?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | *"A Delhi agency quotes ₹90,000, a college student quotes ₹6,000 and Revonix Studio quotes ₹14,500 for the same 5-page site. Who is right?"* |
| 8–16 | Teach | Three models: **hourly** (₹500–2,000/hr market reference; the Studio does not bill hourly), **fixed price** (Studio default: a price for an agreed scope), **value-based** (price linked to the value to the client). Studio price bands: 1–5 page brochure ₹8,000–15,000; 5–10 pages + CMS/forms ₹20,000–40,000; simple booking/e-commerce ₹30,000–60,000 (payments set up by staff); small FAQ bot or internal tool ₹15,000–50,000; maintenance ₹2,000–6,000/month (staff/alumni). Revonix adds and files GST. Students never quote to a client; they recommend a price to the Lead. |
| 16–30 | Guided practice: **Pricing sheet** | Price Ghar Ka Swaad together (table below). |
| 30–40 | Team practice | Teams price their own scope, choose a band and write a 3-line justification. Then they price a reduced **"Starter" option** for a client with a smaller budget (cut scope, not quality). |
| 40–55 | **Digital citizenship micro-lesson (15 min): Honest pricing and proposals** | See below. |
| 55–60 | Exit ticket | |

**INR pricing exercise (worked example, Ghar Ka Swaad):**

| Line | Basis | INR |
|---|---|---|
| Padded estimate | ~69 hrs | — |
| Internal planning reference (never shown to the client) | 69 hrs × an internal ₹200 planning rate, used only to sanity-check the band | 13,800 |
| Contingency for revisions (10%) | | 1,380 |
| **Recommended fixed price** (upper end of the ₹8k–15k brochure band because of the editable menu) | | **₹14,500 + GST** |
| Third-party costs (domain ~₹900/yr; hosting on free tier) | Passed through, paid by the client, renewed yearly | ~900 |
| Payment terms (Revonix invoices) | 50% advance, 50% on launch | ₹7,250 + ₹7,250 (+ GST) |
| Starter option | 3 pages, menu as a downloadable image/PDF, no editable menu | ₹9,000 + GST |

*Facilitator: the internal planning rate is a business-arithmetic teaching device, not a wage. Never present it as what students earn.*

**Digital citizenship micro-lesson: "Honest pricing and proposals" (15 min)**
- *5 min:* Four red flags, each with an example: **lowballing** to win the work, then charging for "extras" that were obviously needed; **hidden costs** (not mentioning domain renewal); **overpromising** ("you'll get 1,000 orders a month", "top of Google in 2 weeks"); **undisclosed template or AI use** when the client believes everything is custom.
- *5 min:* Small groups rewrite a dishonest proposal paragraph into an honest one.
- *5 min:* Studio commitments: we state what's not included, we disclose third-party and renewal costs, we never promise business results, we tell clients when we use templates or AI tools, and client data never goes into AI tools.

**Differentiation:** *Support:* a pricing sheet with formulas already built. *Stretch:* work out the value-based case: if the site brings 5 extra tiffin subscriptions at ₹2,500/month, what would a fair price be, and why does the Studio still stay inside its bands?

**Common misconceptions:** "Cheaper is kinder." (Underpricing weakens the Studio's ability to support the client and sets false expectations.) "Price = hours × rate." (Price reflects scope, value, risk and support.) "Students set the price." (The Lead approves every number a client sees.)

**Exit ticket:** List two things your proposal must state so the client isn't surprised later.

**Facilitator notes:** For CBSE 066 students, link to business arithmetic: fixed vs variable costs, contingency, margin. Keep the conversation on pricing *the work*, never on students' earnings.

---

### LF-C11-M2-S7 · Studio session (90 min) · "Writing the Proposal"

**Objectives:** Students will be able to (1) write a client-ready proposal using the Studio template, (2) use AI as a reviewer without sharing client details, (3) peer-review a proposal for clarity and honesty.

**Remember Ring:**
1. (1 week back) Name the three pricing models. Which does the Studio use?
2. (1 week back) Name one dishonest proposal practice.
3. (12 weeks back, M1) What is the Studio confidentiality "rule of three"?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show a 9-page jargon-heavy proposal next to a clear 2-page one. *"Mrs. Jain reads this on her phone between lunch orders. Which one gets signed?"* |
| 10–18 | Teach | Walk through the template (below). Rules: 2 pages max, plain language, the goal in the client's own words, options rather than ultimatums, an explicit out-of-scope list, dates that respect the team's exam calendar. **AI rule:** you may ask an approved AI tool to check clarity and grammar only on a copy where the client's name and details are replaced by placeholders; log it. (Ghar Ka Swaad is fictional, but we practise the habit.) |
| 18–30 | Guided build | Write the "Understanding of your needs" section for Ghar Ka Swaad together. |
| 30–75 | Team build: **Proposal v1** | Teams write the full proposal from their scope, estimate and price. The Designer formats it on the Revonix letterhead template. |
| 75–90 | Share & reflect: **Proposal swap** | Teams review another team's proposal with the checklist: Is the goal in the client's words? Is out-of-scope clear? Any promise we can't keep? Any hidden cost? Exit ticket. |

**Proposal template (Revonix Studio, max 2 pages):**
```
REVONIX STUDIO – PROPOSAL                      Ref: RS-2026-__  Date: __
Prepared for: <Client name, business>          Valid for: 30 days
Studio Lead (your contact): <Adult name, Revonix email/phone>

1. Understanding of your needs
   In your words: "<goal quote>". Today, <current situation>. You'd like <outcome>.
2. What we'll deliver (in scope)
   - <Feature 1, in plain language> ...
   Not included in this project: <out-of-scope list>
3. How we'll work
   Discovery ✓ → Wireframes (week _) → Design (week _) → Build → Testing (UAT)
   → Launch + handover (how-to guide and short training video).
   Weekly update from our Studio channel every <day>.
4. Timeline
   Start: on signing + advance. Launch target: <date>. (We plan around our
   student team's school exams; final dates are agreed with you in the SOW.)
5. Investment (prices exclude GST; invoiced by Revonix Labs)
   Option A – Standard: ₹____   Option B – Starter: ₹____
   Payment: 50% advance, 50% at launch. Third-party costs: domain ₹___/yr
   (renews yearly, paid by you).
6. What we need from you
   Logo, photos and menu text by <date>; one decision-maker; feedback within 3 working days.
7. About Revonix Studio
   A supervised studio where Class 11–12 students build real projects under an
   experienced Studio Lead, who reviews all work and is your point of contact.
   Revonix Labs signs the agreement with you and stands behind the work.
8. Next step
   Reply "Go ahead with Option A" (or B) and our Studio Lead will send the
   agreement (SOW) for signature.
```

**Differentiation:** *Support:* paragraph frames for each section. *Stretch:* add a one-page "Why this approach" appendix that compares a website with a WhatsApp Business catalogue + Google Business Profile and recommends honestly.

**Common misconceptions:** "Longer proposals look more professional." (Clear and short wins.) "We should promise a fast date to win." (Promise a date that survives exams and revisions.) "It's fine to paste a real client brief into AI to polish it." (Never; use placeholders.)

**Exit ticket:** Paste one sentence from your proposal you're proud of, and one you'd still improve.

**Facilitator notes:** Check AI logs for placeholder use. Teams fix their proposals async (≤45 min) before S8. Remind them that S8 is a role-played client pitch.

---

### LF-C11-M2-S8 · Client/Mentor Check-in (60 min) · "Proposal Pitch, Push-back and Shadow Debrief"

**Objectives:** Students will be able to (1) present a proposal in 4 minutes, (2) handle client push-back (discount, extra features, earlier date) by offering options instead of promises, (3) reflect on shadowing and give Glow & Grow feedback.

**Remember Ring:**
1. (1 week back) What's the maximum length of a Studio proposal?
2. (1 week back) What must you do before asking AI to check a proposal?
3. (4 weeks back) What's an acceptance criterion?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–4 | Warm-up | Remember Ring. |
| 4–7 | Hook | The "client panel" enters: the facilitator as Mrs. Jain, the Studio Lead as her son-in-law who "knows computers", and an optional parent volunteer. |
| 7–12 | Teach | Push-back responses: **trade, don't cave**. "We can do ₹9,000 with the Starter scope." "Adding online payment is a change request; our Lead will quote it separately." "An earlier date would mean fewer pages at launch; here's what we could do." |
| 12–44 | Team pitches | 4 teams × 8 min: a 4-minute pitch followed by 4 minutes of panel push-back (each team gets one discount request, one feature add and one date squeeze). |
| 44–54 | Share: **Glow & Grow** + shadow debrief | Proposals are laid out as a gallery; each team gets one Glow and one Grow from another team and from the panel. Each team shares one lesson from shadowing. |
| 54–60 | Reflect | Exit ticket; badge criteria reminder; portfolio entry assigned. |

**Differentiation:** *Support:* a cue card with three push-back responses. *Stretch:* handle a "can you do it free for exposure?" request professionally.

**Common misconceptions:** "Saying no loses the client." (Clear options build trust.) "Negotiation means fighting." (It means finding a scope that fits the budget.)

**Exit ticket:** Write your best response to: *"My nephew can do it for ₹3,000."*

**Facilitator notes:** Assess the proposal and estimate with the monthly rubric, and record each student's role-play as Liaison (needed for Client Ready). Portfolio entry (async, ≤30 min): the proposal + a reflection on "what I learned about scoping". With the Studio Lead, confirm the August client pipeline and team allocations.

---

### Month 2 project brief: Mock Proposal + Estimate ("Ghar Ka Swaad", Indore)

**Brief:** Mrs. Rekha Jain runs a home-tiffin service in Indore with about 40 regular customers. She wants "a website like Swiggy". As a Studio team of 3–4, run a role-played discovery call, write a scope, estimate it, price it in INR within the Studio bands and present a 2-page proposal to the client panel.

**Deliverables:** discovery notes, scope doc, estimation worksheet, pricing sheet (with a Starter option), 2-page proposal, 4-minute pitch, individual shadow log (2 entries).

**Rubric:**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (does the proposal do its job?) | Missing sections; client couldn't decide | Most sections present; scope or price unclear | Complete, clear, 2 pages; client could say yes or no | Options well judged; reads like a real Studio proposal |
| **Concept use** (scoping, estimation, pricing) | No WBS; price unjustified | WBS present; estimates unpadded or price outside bands | WBS + three-point estimates + 1.5× pad; price within band with justification | Estimates show assumptions and risks; Starter option cuts scope sensibly |
| **Craft / communication** | Jargon; long; errors | Mostly plain; some jargon | Plain language, client's words, clean layout | Persuasive, warm and precise; pitch handles push-back with trade-offs |
| **Process & professionalism** | Promises results or dates it can't keep | Some overpromising; out-of-scope list thin | Honest: out-of-scope, renewal costs, no promises of results; good role-play | Models ethical pricing; balanced roles; uses shadowing insights |
| **Responsible AI** (check) | Client details put into AI, or AI use unlogged | Logged but vague | Placeholders used; logged | Logged with a critique of AI suggestions |

### Digital citizenship micro-lesson

**"Honest pricing and proposals"**, run in S6 (15 min). See S6.

### Skill Badge: **Client Ready**

**Criteria:** Proficient or above on Concept use and Process for the mock proposal; ran at least one role-played discovery call as Liaison using the script; 2 shadow log entries.

### Parent update (send after S8)

> This month your child learned "client craft": how to run a discovery conversation, write a clear scope, estimate time realistically and write a professional proposal, practising on a fictional home-tiffin business in Indore. They also observed a live Revonix Studio project under a Studio Lead's supervision. From August they will join a team on a real client project. Revonix signs all client agreements, and an adult Studio Lead is present in every client conversation. Please check that your child's school exam dates are up to date in the Studio calendar.

### Facilitator tips & troubleshooting (Month 2)

| Problem | Fix |
|---|---|
| Role-plays turn silly | Give the "client" a hidden-facts card with a score; laughter is fine, the score keeps focus. |
| Teams' estimates are wildly low | Run the calibration game again with a different task; show the shadow project's estimated vs actual hours. |
| A student asks what they'll earn | "We never promise amounts. Some projects are pro-bono; paid ones follow the agreement. We grade your skill, not money." |
| Not enough live projects to shadow | Pair teams on one project; use consented recordings; invite a Studio alumnus (18+) to walk through a past project. |
| Students get private work requests from relatives | Remind them that Revonix can't supervise work outside the Studio; any request goes through the Studio Lead. |
| Monsoon power or internet cuts | Role-plays and paper templates need no internet; move the shadow observation to a recording. |

---

## Month 3: August — First Paid Project: Discovery and Design

| | |
|---|---|
| **Month #** | M3 (Core unit) |
| **Calendar month** | August |
| **Theme** | First Paid Project (team of 3–4 under a Studio Lead): discovery and design |
| **Sessions** | 8 (Studio S1, S3, S5, S7 at 90 min; Check-ins S2, S4, S6, S8 at 60 min) |
| **Driving question** | *"What does this client actually need, and how will we both know when we've delivered it?"* |

### Month 3 learning outcomes

Students will be able to:
1. Form a project team with a written charter, roles, a working agreement and an hours/contribution rule.
2. Contribute to a real discovery call (with the Studio Lead present) and synthesise the findings into a scope that the Lead turns into a Revonix-signed SOW.
3. Design the information architecture and mobile-first wireframes for a real client, including privacy-by-default for any forms.
4. Run a design crit, present designs to the client in a Lead-chaired review, and log feedback and change requests.
5. Write clear weekly status updates.

### Standards mapping

- **CBSE 066 (Class 11):** *Understanding the market* (the client's customers and competitors); *resource mobilisation* (team, tools, client-provided content, time as a resource); *entrepreneurship: concept and functions* (functions of a service business in action).
- **CBSE 803:** web page design, layout, multimedia content.
- **NEP / NCF-SE 2023:** apprenticeship-style learning with a real stakeholder; collaboration and communication.
- **CSTA:** 3B-AP-17 (life-cycle process for a real audience), 3A-AP-23 (document design decisions), 3A-AP-22 (team roles, collaborative tools), 3A-IC-29 (privacy concerns in data collection).

### Materials & tech

- **Client allocation pack** (prepared by the Studio Lead before S1): one client per team, with the client dossier (public information only: Google Business Profile, Instagram, existing site, competitors), the Lead's pre-call notes and the draft SOW skeleton. Typical Class 11 projects: a brochure site for a sweet shop in Jaipur, a bilingual (Tamil/English) site for a Coimbatore textile retailer, a WhatsApp FAQ bot for a cycle repair shop in Kochi, a site for an adult yoga studio in Bhubaneswar, an information site for a local NGO (pro-bono).
- Figma (Education), printed paper wireframe kit (mobile frames, A4), sticky notes.
- Team project board (GitHub Projects or Trello), team charter template, hours log, feedback log, risk register.
- Revonix-hosted video call (Meet/Zoom on the Revonix account) for client calls; Studio channel (Revonix email alias / WhatsApp group with Studio Lead).
- **Offline fallback:** paper wireframes photographed into Figma later; charter on paper.

### Key vocabulary

Team charter · RACI · working agreement · Statement of Work (SOW) · client inputs · content inventory · information architecture (IA) · sitemap · wireframe (low-fi / hi-fi) · style tile · design crit · feedback log · change request · risk register · status update · privacy-by-default · consent notice.

---

### LF-C11-M3-S1 · Studio session (90 min) · "Meet Your Client: Team Charter and Project Setup"

**Objectives:** Students will be able to (1) write a team charter with roles and a working agreement, (2) set up the project board, repo and hours log, (3) analyse a client dossier to prepare for discovery.

**Remember Ring:**
1. (1 week back) Give a "trade, don't cave" response to a discount request.
2. (4 weeks back, M2) What must the Studio Lead say at the start of a discovery call?
3. (12+ weeks back, M1) What's your weekly hours cap, and what counts towards it?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–12 | Hook | Studio Lead reveals each team's client (code name + one-line description) with a 1-minute voice note from the client recorded with consent ("Namaste! We're Mehta Mithai Bhandar, 40 years on Johari Bazaar..."). |
| 12–20 | Teach | Charter essentials: goal, roles, decision rule, communication norms (Studio channel only, response time, no messages after 9 pm), hours-and-contribution rule (how the team share of any honorarium is split, e.g., by logged hours capped at each person's weekly limit, reviewed by the Lead), conflict process, exam calendar. |
| 20–32 | Guided build | Fill in the team charter template together section by section (each team on its own copy). |
| 32–77 | Team build | (a) Finish the charter and sign it (students + Lead). (b) Set up repo from the Studio starter template, board columns (Backlog / This week / Doing / Review / Done), hours log. (c) Dossier analysis: list what you already know, 10 discovery questions tailored to this client, and 3 risks. (d) Assign call roles for S2: Liaison (2 students split sections), Note-taker, Timekeeper. |
| 77–90 | Share & reflect | Each team presents its client in 60 seconds and its top question. Exit ticket. |

**Team charter template:**
```
TEAM: ____  CLIENT (code name): ____  STUDIO LEAD: ____
Goal for this project (one line):
Roles (this project): PM __ | Designer __ | Dev __ | Dev/QA __ | Call Liaison(s) __
Decisions: team proposes, Studio Lead decides anything client-facing.
Communication: Studio channel only; reply within 24 hrs on school days;
               nothing after 9 pm; client messages are drafted, Lead approves.
Hours: each of us ≤4 async hrs/week; logged daily; exam weeks = 0.
Contribution rule (for any honorarium): __________ (agreed with Lead)
When we disagree: talk within 48 hrs → PM mediates → Studio Lead decides.
Our exam blackout dates: __________
Signed: ______ ______ ______ ______   Studio Lead: ______
```

**Differentiation:** *Support:* a sample completed charter from a past team. *Stretch:* add a RACI table for the 10 life-cycle stages.

**Common misconceptions:** "The best coder should be PM." (PM is about organisation and communication; rotate.) "The contribution rule is about money, so it's awkward." (Writing it down now prevents awkwardness later; it's about fairness.)

**Exit ticket:** Your role this project, and one thing you'll do this week in that role.

**Facilitator notes:** Every team's client must have agreed (in writing to Revonix) to student involvement and to observers/recordings where used. If a client falls through, switch to a pro-bono or Studio-internal client with the same process; say so plainly. Check every student on a client team has the Participation Agreement and Studio Certified on file.

---

### LF-C11-M3-S2 · Client/Mentor Check-in (60 min) · "Real Discovery Call #1"

**Objectives:** Students will be able to (1) rehearse and run their sections of a real discovery call, (2) take accurate notes, (3) debrief and identify gaps.

**Remember Ring:**
1. (1 week back) What does your charter say about messages after 9 pm?
2. (4 weeks back, M2) What's the talk/listen ratio on a discovery call?
3. (4 weeks back, M2) What's a "hidden fact" you uncovered in role-play, and which question got it?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring (fast, then into rehearsal). |
| 5–15 | Rehearsal (guided) | Each team runs a 5-minute speed rehearsal with the Lead playing the client; Lead gives 2 pointers. |
| 15–45 | **Client call** (team work, Lead present throughout) | Studio Lead opens (introductions, recording consent if recording is used, "no prices today"). Liaisons ask questions using the script; Note-taker fills the discovery notes sheet; Timekeeper signals. Lead closes with next steps. If teams' calls are scheduled at different times, teams not on a call work on the content inventory. |
| 45–57 | Debrief | Client leaves. Team + Lead: What did we learn? What didn't we ask? Any red flags (scope too big, data concerns, unrealistic date)? Notes cleaned up and filed in the project folder. |
| 57–60 | Exit ticket | |

**Differentiation:** *Support:* nervous students take the Note-taker role first and ask one prepared question. *Stretch:* Liaison handles an unexpected question live (with the Lead ready to step in).

**Common misconceptions:** "The client will be offended if we ask basic questions." (Clients like being understood.) "We should show our ideas on the first call." (Listen first; ideas come in the proposal and wireframes.)

**Exit ticket:** The most surprising thing the client said, and what it changes in the scope.

**Facilitator notes:** Calls happen only on the Revonix account with the Studio Lead hosting. If a client wants to call a student's phone, the Lead redirects politely. Recording only with the client's explicit consent, stored in the Revonix drive. Where calls happen outside session time (client availability), they still count within students' hour caps and never during school hours or after 9 pm.

---

### LF-C11-M3-S3 · Studio session (90 min) · "Synthesis: From Call to Scope Draft"

**Objectives:** Students will be able to (1) synthesise discovery notes into goals, user stories and an out-of-scope list, (2) build a content inventory and client-inputs list, (3) start a risk register.

**Remember Ring:**
1. (1 week back) Who closes a discovery call, and what do they say?
2. (4 weeks back, M2) Write the acceptance-criterion format.
3. (4 weeks back, M2) What's in section 10 of the scope template?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Lead shows two real (anonymised) scope lines from past projects that caused disputes ("a gallery" — the client meant 400 photos). |
| 10–20 | Teach | Affinity mapping: one sticky note per fact from the call, cluster, name clusters → goals and stories. Content inventory: page by page, what exists and who provides it. |
| 20–35 | Guided build | Affinity-map one team's notes on the board together. |
| 35–80 | Team build: **Scope draft + estimate** | Teams produce scope v1 (M2 template), content inventory, client-inputs list with dates, risk register (top 5 risks with owner and mitigation), and an updated estimate using the M2 worksheet. |
| 80–90 | Share & reflect | Teams exchange risk registers; each adds one risk the other missed. Exit ticket. |

**Risk register template:** Risk · Likelihood (L/M/H) · Impact (L/M/H) · Owner · Mitigation · Status. *Common entries:* client content late; exam weeks clash with UAT; client wants extra pages; photos low quality; domain owned by a relative nobody can reach.

**Differentiation:** *Support:* a partially completed affinity map. *Stretch:* write the "Assumptions" section as testable statements and plan how to check each.

**Common misconceptions:** "Every request from the call goes into scope." (Some become Should/Could or out-of-scope.) "Risks are pessimism." (Naming risks early is professionalism.)

**Exit ticket:** Your top risk and its mitigation.

**Facilitator notes:** The Studio Lead converts scope v1 into the Revonix SOW (legal language, payment terms, IP clause, portfolio-display consent, observers clause). Students do not edit the SOW's legal sections.

---

### LF-C11-M3-S4 · Client/Mentor Check-in (60 min) · "Scope Sign-off, Status Updates and Privacy-by-Default"

**Objectives:** Students will be able to (1) explain how their scope becomes a Revonix-signed SOW, (2) write a weekly status update, (3) design client forms with privacy-by-default.

**Remember Ring:**
1. (1 week back) What goes in a risk register row?
2. (4 weeks back, M2) What payment terms does the Studio use?
3. (12+ weeks back, M1) Who signs the contract with the client, and why can't a student?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | Lead shows the SOW for one project on screen (with the price section hidden from students' view only if the client asked) and points out where the team's scope landed. |
| 8–15 | Teach | SOW flow: team scope → Lead's SOW → client signs **with Revonix** → 50% advance invoiced by Revonix → project starts. Status update template (below); every Friday, PM drafts, Lead approves and sends from the Studio channel. |
| 15–25 | Guided practice | Each PM drafts status update #1; team reviews against the template. |
| 25–40 | **Digital citizenship micro-lesson (15 min): Privacy-by-default for client sites** | See below. |
| 40–55 | Team work + mentor check-in | Teams finalise client-inputs request (drafted message for the Lead), update board; mentor checks hours logs (anyone over 4 async hrs?). |
| 55–60 | Exit ticket | |

**Weekly status update template (sent by the Studio Lead from the Studio channel):**
```
[Project code] – Weekly update #__ – <Fri date>
Hi <client name>,
✅ Done this week: <2–3 bullets, plain language, links to preview>
🔜 Next week: <2–3 bullets>
🙋 Need from you: <item> by <date> (e.g., 6 shop photos, final menu prices)
⚠️ Risks / changes: <none, or one line + proposed option>
📅 Milestone check: Wireframes <on track / at risk>; launch target <date>
Thanks, <Studio Lead name> for Team <name>, Revonix Studio
```

**Digital citizenship micro-lesson: "Privacy-by-default for client sites" (15 min)**
- *5 min:* DPDP for the client's customers: the client is the data fiduciary; Revonix is the processor. Every form must have a purpose, collect the minimum, show a consent notice in plain language (and in the site's other language), and say how to contact the business to delete data.
- *5 min:* Form makeover: students cut a 12-field enquiry form ("date of birth", "Aadhaar number", "father's name", "email", "phone", "address"...) down to what the sweet shop actually needs (name, phone, order note) and write the consent line: *"We'll use your number only to reply to this enquiry. To delete it, WhatsApp us at ___."*
- *5 min:* Studio red lines: no children's data, no health data, no ID numbers, no payment card data; real submissions go to the client's inbox/sheet, never to student accounts; test with dummy data like "Test Kumar, 90000 00000".

**Differentiation:** *Support:* status update with sentence starters. *Stretch:* draft a short privacy notice page for the client site.

**Common misconceptions:** "A consent checkbox fixes everything." (Minimal data and clear purpose matter more.) "Status updates are only for bad news." (Regular updates build trust even when all is on track.)

**Exit ticket:** Name the three fields you'd keep on the client's enquiry form and why.

**Facilitator notes:** If the client hasn't signed the SOW by S5, teams continue internal design work but nothing is shown publicly and no client-facing work happens beyond discovery. Track signed SOW dates per team.

---

### LF-C11-M3-S5 · Studio session (90 min) · "Information Architecture and Mobile-First Wireframes"

**Objectives:** Students will be able to (1) design a sitemap and page priorities from user stories, (2) sketch mobile-first low-fi wireframes, (3) plan for bilingual content where needed.

**Remember Ring:**
1. (1 week back) What are the five headings of the status update?
2. (1 week back) Write a one-line consent notice for an enquiry form.
3. (Creator) What's the difference between a wireframe and a prototype?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show stats framing: most of a local shop's visitors arrive on a phone, often a budget Android on 4G, many from Google Maps or a WhatsApp link. *"Design for the customer standing outside the shop at 7 pm."* |
| 10–20 | Teach | IA basics: top tasks first (call/WhatsApp, timings, location, menu/products, prices); sitemap; thumb zone; one primary action per screen; bilingual patterns (language toggle, not mixed paragraphs; ask the client who translates). |
| 20–35 | Guided build: **Crazy 8s** | Each student sketches 8 home-screen ideas in 8 minutes on folded paper; team picks the best parts. |
| 35–80 | Team build | Sitemap; low-fi wireframes for every page at 360 px width on paper, then the 2 key screens in Figma; annotate which user story each block serves. |
| 80–90 | Share & reflect | 2-minute "thumb test": a peer from another team tries to "find the timings" on your paper prototype. Exit ticket. |

**Differentiation:** *Support:* Figma mobile frame and component starter. *Stretch:* design the empty/error states (closed today, festival holiday, form error).

**Common misconceptions:** "Desktop first, then squish it." (Mobile first, then expand.) "Pretty colours now." (Structure first; visuals in S7.) "Translate with an AI tool and publish." (The client approves translations; AI drafts are flagged as drafts.)

**Exit ticket:** What is the one primary action on your home screen, and where does the thumb reach it?

**Facilitator notes:** Keep teams at low fidelity; the crit in S6 depends on being able to change things cheaply.

---

### LF-C11-M3-S6 · Client/Mentor Check-in (60 min) · "Design Crit and Status Update #2"

**Objectives:** Students will be able to (1) give and receive design critique using a structured protocol, (2) revise wireframes based on critique, (3) send status update #2 through the Lead.

**Remember Ring:**
1. (1 week back) What's a "thumb zone"?
2. (1 week back) Why mobile-first for a local shop?
3. (4 weeks back, M2) What's the difference between Must and Should in MoSCoW?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | Lead shows a wireframe from a past project before and after crit. |
| 8–13 | Teach | Crit protocol (**"I like / I wonder / What if"**): presenter states goal + user story (2 min), silent review (2 min), I like / I wonder / What if (5 min), presenter responds only at the end. |
| 13–43 | Guided + team crits | Pairs of teams crit each other (2 rounds × 15 min), Studio Lead floats. |
| 43–55 | Team work | Teams prioritise feedback (fix now / later / no), update wireframes; PM drafts status update #2 for Lead. |
| 55–60 | Exit ticket | |

**Differentiation:** *Support:* crit sentence-starter cards. *Stretch:* run a 5-second test (show the home wireframe for 5 s; ask what the shop sells and how to contact it).

**Common misconceptions:** "Crit is criticism of me." (It's about the design meeting the goal.) "We must apply every suggestion." (The team decides using the user stories.)

**Exit ticket:** One crit comment you accepted and one you declined, with a reason.

**Facilitator notes:** Watch time strictly; crits drift. Collect status update drafts and check they don't promise dates the exam calendar can't support.

---

### LF-C11-M3-S7 · Studio session (90 min) · "Visual Design, Accessibility and the Clickable Prototype"

**Objectives:** Students will be able to (1) create a style tile that reflects the client's brand, (2) apply accessibility basics (contrast, size, labels), (3) build a clickable prototype for the client review.

**Remember Ring:**
1. (1 week back) What are the three parts of the crit protocol?
2. (4 weeks back, M2) What is a change request?
3. (12+ weeks back, M1) What does the code-review checklist say about accessibility?

**Flow (90 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show the client's existing signboard/visiting card photos: *"Their brand already exists in the real world. Our job is to bring it online, not to invent a new one."* |
| 10–19 | Teach | Style tile: logo, 2–3 colours (+ contrast ratio ≥4.5:1 for text), 2 fonts (Google Fonts with Devanagari/Tamil support where needed, e.g., Noto Sans / Mukta / Hind), button style, photo style. Licensing: only client-provided, Revonix-licensed or free-licensed images (Unsplash/Pexels) with notes. |
| 19–34 | Guided build | Each designer builds a style tile; others check contrast with a contrast checker. |
| 34–80 | Team build | Hi-fi screens for home + 1–2 key pages; clickable Figma prototype; walkthrough script for the client review (3 minutes, goal-first: "You told us customers keep asking your timings; here's how they'll find them in one tap"). Devs spike the riskiest technical item (e.g., editable menu from Google Sheets, WhatsApp click-to-chat link format). |
| 80–90 | Share & reflect | Teams rehearse the walkthrough once for another team. Exit ticket. |

**Differentiation:** *Support:* a style tile template with slots. *Stretch:* add a reduced-motion and large-text check; document design tokens for the dev handoff.

**Common misconceptions:** "Any image on Google Images is fine." (Licences matter; record each source.) "Accessibility is only for blind users." (Contrast and size help everyone on a sunny street.)

**Exit ticket:** Your text/background contrast ratio and your font's script support.

**Facilitator notes:** Prototype links shared only via the Studio channel. Devs' technical spike results go in the repo `docs/` folder.

---

### LF-C11-M3-S8 · Client/Mentor Check-in (60 min) · "Client Design Review + Competition Registration"

**Objectives:** Students will be able to (1) present designs to the client in a Lead-chaired review, (2) capture feedback and triage change requests, (3) choose a competition track and complete registration steps with consent.

**Remember Ring:**
1. (1 week back) What makes a good walkthrough script opening?
2. (1 week back) Name a font that supports Devanagari.
3. (4 weeks back, M2) How do we respond when a client asks for a feature that's out of scope?

**Flow (60 min):**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–35 | **Client design review** (team work, Lead chairs) | Lead opens; team walkthrough (3 min) → client explores the prototype → questions → feedback. Note-taker logs every comment in the feedback log. Lead confirms decisions and next milestone. |
| 35–45 | Debrief + triage | Feedback log triage: *in scope (do)*, *needs clarity (ask)*, *change request (Lead quotes)*. |
| 45–55 | Guided: **Competition registration** | Facilitator presents the October entry options (verify current windows on official sites): **SBI Youth Ideathon** (IIT Delhi; Classes 8–12), **ATL Marathon** (for students in ATL schools), **Conrad Challenge** (Aug–Oct activation; teams of 2–5; innovation stage due ~early Jan). Teams note which they're eligible for, and the Revonix adult advisor/mentor is assigned. Consent forms for competition entry go home (separate DPDP opt-in). |
| 55–60 | Reflect | Exit ticket; badge criteria; portfolio entry. |

**Feedback log template:** # · Date · From (client/Lead) · Comment (exact words) · Screen · Type (in scope / clarify / change request) · Decision · Owner · Status.

**Change request form (drafted by PM, priced and sent by the Studio Lead):**
```
CR-__  Project: ____  Requested by: ____  Date: ____
What's asked (client's words):
Why it's outside the signed scope:
Options: (a) add with extra cost ₹__ (Lead quotes) and new date __;
         (b) swap with an in-scope item of similar effort: __;
         (c) park for a later phase.
Effect on timeline/exam plan:
Client decision: ____  (recorded by Studio Lead)
```

**Differentiation:** *Support:* a scripted opening for the walkthrough. *Stretch:* handle a live "can we also add online ordering?" request using the CR options.

**Common misconceptions:** "If the client loves it, no notes needed." (Log everything, including praise, for the case study.) "Competitions are about winning." (They're about external feedback and a deadline; entering is the achievement.)

**Exit ticket:** List your top 3 feedback items and their type.

**Facilitator notes:** Client reviews may be scheduled separately; the Lead is always present. Approved wireframes/design = milestone signed in the feedback log by the Lead. Portfolio entry (async, ≤30 min): before/after wireframes (client-consented, no private information), with a 100-word design rationale.

---

### Month 3 project brief: Signed Scope + Client-Reviewed Design

**Brief:** For your team's real client, run discovery, produce the scope that the Studio Lead turns into a Revonix-signed SOW, and deliver mobile-first wireframes and a clickable prototype the client has reviewed.

**Deliverables:** team charter; discovery notes; scope v1 + content inventory + client-inputs list + risk register; updated estimate; 2 status updates; sitemap + wireframes + style tile + clickable prototype; feedback log with triage; change requests (if any).

**Rubric:**

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (scope and design meet the client's goals) | Scope vague; design ignores key user stories | Scope mostly clear; design misses 1–2 top tasks | Scope clear with in/out; design serves every Must story on mobile | Design solves the goal elegantly; client approves with minor notes |
| **Concept use** (discovery, IA, privacy, accessibility) | No synthesis; forms over-collect | Partial synthesis; some accessibility gaps | Affinity-mapped synthesis; minimal-data forms with consent notice; contrast ≥4.5:1 | Tested IA (thumb/5-second test); bilingual and edge states planned |
| **Craft / communication** | Unclear walkthrough; messy files | Walkthrough understandable; uneven files | Goal-first walkthrough; clean Figma; clear status updates | Status updates and walkthrough are client-ready with no Lead edits |
| **Process & professionalism** | Charter missing; hours over cap; comms outside the Studio channel | Charter present; uneven contributions | Charter followed; hours within cap; feedback logged and triaged | Proactive risk management; constructive crits; clean CR handling |
| **Responsible AI** (check) | Client info put into AI | AI use logged vaguely | No client info in AI; drafts/translations flagged for client approval | Reflects on AI limits (e.g., translation errors spotted) |

### Digital citizenship micro-lesson

**"Privacy-by-default for client sites"**, run in S4 (15 min). See S4.

### Skill Badge: **Discovery Pro**

**Criteria:** Took an active role (Liaison or Note-taker) in a real discovery call; contributed to a Lead-approved scope; team design reviewed by the client; Proficient or above on Concept use and Process.

### Parent update (send after S8)

> This month your child's team started a real Revonix Studio client project. With their adult Studio Lead present at every meeting, they ran a discovery conversation with the client, helped write the project scope (Revonix has signed the agreement with the client) and designed mobile-first page layouts the client has now reviewed. They also chose a competition to enter in October; a separate consent form for competition entry is attached. September is exam month: your child's Studio work will drop to near zero during their exam dates.

### Facilitator tips & troubleshooting (Month 3)

| Problem | Fix |
|---|---|
| Client cancels or goes silent | Lead follows up twice; after 10 days, switch the team to a backup pro-bono/internal client and keep the same process. Explain that this happens in real agencies. |
| Client wants to talk to "the boy who designed it" directly | Lead: "Happy to set up a call with the whole team; I'll host it." Never one-to-one. |
| SOW not signed before design | Continue internal design; no public sharing; no build of client-specific features until signed. |
| Client provides no content | Use the client-inputs list with dates in status updates; design with realistic placeholder text marked clearly; flag as a risk. |
| Team conflict over roles | Return to the charter; PM mediates; Lead decides within 48 hours. |
| A student is quietly over the hours cap | Check logs weekly; reassign tasks; talk with the student and parent if it repeats. |
| Clients ask about price discounts for "student work" | Lead explains the Studio price includes supervision and support; options come from scope, not from undervaluing students. |

---

## Month 4 — September: Build Sprints (Async) + Contracts & IP Literacy

**Sessions:** 6 (S1, S3, S5 = 90-min Studio; S2, S4, S6 = 60-min Check-in). **Light month:** September is exam month, so build work is asynchronous, in small tasks inside the 6–8 hr/week cap, and drops to zero on each student's exam dates (the Studio exam calendar is the source of truth).
**Driving question:** *"How do professionals keep a build moving when the whole team is busy, and who owns what we make?"*

- **Outcomes:** (1) Deliver committed sprint tasks asynchronously through GitHub issues, PRs and a written weekly update, within the hours cap. (2) Explain in plain words what a service agreement, SOW, IP assignment, licence and confidentiality clause do. (3) Plan work around exams with a capacity table and tell the PM early when capacity changes.
- **Standards (CBSE 066 Informatics Practices):** web front-end build practice; societal impact (IPR, licensing, cyber law); professional communication.
- **Materials/templates:** sprint board (GitHub Projects), capacity table, async update template (Done / Next / Blocked), PR template from M1, "Contracts in Plain English" one-pager, clause cards (scope, payment, IP, confidentiality, termination), licence comparison card (MIT, CC BY, all-rights-reserved).
- **Vocabulary:** sprint, capacity, async, blocker, definition of done, SOW, IP assignment, licence, confidentiality, work-for-hire, change request.
- **Professional-ethics micro-lesson (10 min, S3):** *Who owns what you make?* Work for a Revonix client is delivered under Revonix's signed agreement; ownership passes to the client on terms Revonix sets, not students. Students may show work in a portfolio only as the agreement and client allow, never copy client code, content or data elsewhere, and never share confidential details, even casually.
- **Skill Badge:** **Sprint Keeper** (committed sprint work within the hours cap and exam plan, plus the contracts and IP quiz).
- **Parent update (send after S6):** This month your child's team kept their client project moving in short, flexible tasks around school exams; nobody is expected to work on exam days. They also learned how contracts and ownership of creative work operate. Revonix signs all client contracts; your child never signs or negotiates one.
- **Troubleshooting:** (1) Student disappears for exams without telling anyone: capacity table is filled in S1; the Lead reassigns tasks and checks in supportively, not as a penalty. (2) Hours creep above the cap: weekly log check; remove tasks rather than silently extending deadlines. (3) "Can I keep the code?": point to the IP clause card and the Lead; the answer is by agreement, never assumed.

| Lesson ID | Type | Objective | Flow with minutes | Exit ticket / deliverable |
|---|---|---|---|---|
| LF-C11-M4-S1 | Studio (90) | Plan the sprint around exam dates and set async working rules | Do-now: exam dates on the board (5) · Capacity table and commitments (20) · Write 4–6 sprint issues with definition of done (25) · Async rules: update template, response time, blockers (15) · Pair-claim issues (15) · Start first task (10) | Capacity table + claimed issues; exit: "my exam dates and my commitment in one line" |
| LF-C11-M4-S2 | Check-in (60) | Lead and team alignment on a lighter month; clean async handoffs | Warm-up (5) · Lead briefs on client status (10) · Each pair reads its Done/Next/Blocked (20) · PR review in pairs (15) · Risk reset: what slips if exams run long? (10) | One blocker named, owner assigned |
| LF-C11-M4-S3 | Studio (90) | Read a service agreement and explain ownership, licences and confidentiality | Do-now: "Who owns a photo you took on a school trip?" (5) · Clause-card sort: match clause to plain meaning (20) · Mini-lesson: IP assignment vs licence; MIT / CC BY / all-rights-reserved (20) · Ethics micro-lesson (10) · Case: a freelancer reuses a client's template elsewhere, what went wrong? (15) · Quiz (15) · Exit (5) | Contracts and IP quiz (pass at 80%) |
| LF-C11-M4-S4 | Check-in (60) | Mid-sprint demo and an honest status update | Standup round (10) · Demo finished tasks to the Lead (15) · Draft the weekly client status update with the PM (15) · Change-request drill: client asks for "one small extra" (15) · Reflection (5) | Status update draft approved by the Lead |
| LF-C11-M4-S5 | Studio (90) | Finish the sprint, tidy the repo, write handoff notes for QA month | Do-now: definition-of-done self-check (5) · Merge-ready PRs, resolve review notes (35) · README and changelog (20) · Known-issues list (15) · Peer walkthrough (10) · Hours-cap self-audit (5) | Merged sprint work + known-issues list |
| LF-C11-M4-S6 | Check-in (60) | Sprint review, hours audit, badge | Review vs commitments (15) · Hours-log audit with the Lead (10) · Self-assessment vs rubric (15) · What October QA needs from us (10) · Badge + parent note (10) | Sprint Keeper decision; one lesson learned |

**Deliverable brief:** Deliver the tasks you committed to on your sprint board, asynchronously and within the 6–8 hr/week cap, with PRs, a weekly Done/Next/Blocked update and a repo another person can understand. Pass the contracts and IP quiz. Never share client details outside the Studio channel.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Function (committed work delivered) | Under half of tasks merged | Most merged; gaps unexplained | All committed tasks merged and meeting definition of done | Also finishes a stretch task without exceeding the cap |
| Concept use (contracts and IP) | Cannot explain ownership or licences | Explains one or two clauses | Explains scope, IP, licence, confidentiality; passes quiz | Applies to a new scenario and flags a risky clause to the Lead |
| Communication/craft (updates, PRs) | Updates missing or vague | Updates late or incomplete | Weekly Done/Next/Blocked, clear PRs, README | Updates are client-ready and anticipate questions |
| Process and professionalism | Hours over cap; exam plan ignored | Cap respected but late flags | Within cap; capacity changes flagged early; Studio channel only | Helps teammates re-plan; models boundaries |

### Hand-off to Month 6
October is **Build, QA and client demo** plus the competition entry. Carry forward the merged sprint code, the known-issues list (it becomes the QA test plan), the updated capacity table, and your chosen competition from M3 S8 with its consent form.

---

## Month 5 — October: Build, QA and Client Demo (+ Competition Entry)

**Sessions:** 7 (S1, S3, S5, S7 = 90-min Studio; S2, S4, S6 = 60-min Check-in).
**Driving question:** *"How do we prove our work is good enough to show a client, and to show the world?"*

- **Outcomes:** (1) Write and run a QA plan (functional, mobile, accessibility, performance, cross-browser) and log bugs with steps, severity and screenshots. (2) Fix bugs through reviewed PRs and retest. (3) Run a client demo with a clear agenda and submit a competition entry with consent and Lead approval.
- **Standards (CBSE 066):** testing and debugging; web technologies; responsible, ethical use of technology; communicating a solution.
- **Materials/templates:** QA checklist, bug report template, severity scale (S1 blocker to S4 cosmetic), Lighthouse and WAVE, demo script, competition brief and rubric for SBI Youth Ideathon, ATL Marathon or Conrad Challenge (team picks one; the Lead verifies current dates, rules, age limits and fees on the official site), parent/guardian competition consent form, pitch one-pager.
- **Vocabulary:** QA, regression, severity, reproduce, acceptance criteria, UAT, WCAG, Lighthouse, demo, eligibility, originality.
- **Professional-ethics micro-lesson (10 min, S4):** *Honest demos.* Show what works and say what does not; never fake data or a feature. For competitions: originality, credit teammates and sources, no client confidential material in a public entry, no plagiarism, and AI use logged and disclosed.
- **Skill Badge:** **QA Guardian**; also **Competition Entrant** (any submitted entry; never for winning alone).
- **Parent update (send after S7):** This month your child's team tested the client project like professionals, fixed bugs and showed a demo to the client with the Studio Lead present. They also entered a youth competition; this needs your signed consent form and no entry fee is paid by your child. Results do not affect marks.
- **Troubleshooting:** (1) Team skips QA to add features: freeze features and apply the definition of done. (2) Competition rules or dates changed: the Lead re-verifies on the official page in S2 and records the source. (3) Client unavailable for the demo: record it on the Studio call, share via the Lead, log the feedback date.

| Lesson ID | Type | Objective | Flow with minutes | Exit ticket / deliverable |
|---|---|---|---|---|
| LF-C11-M5-S1 | Studio (90) | Build a QA plan from acceptance criteria | Do-now: break a live site in 3 ways (10) · Mini-lesson: types of testing (15) · Turn user stories into test cases (30) · Device and browser matrix (15) · Lighthouse and WAVE baseline (15) · Claim areas (5) | QA plan v1 with 20+ test cases |
| LF-C11-M5-S2 | Check-in (60) | Choose a competition that fits | Lead presents three options with verified rules (15) · Teams score fit 1–5 (15) · Consent forms and fee check (10) · Choose and set a timeline (15) · Exit (5) | Competition, deadline and consent status |
| LF-C11-M5-S3 | Studio (90) | Run tests and file good bug reports | Do-now: spot the bad bug report (5) · Test sprint in pairs (40) · File bugs with steps, expected, actual, severity (25) · Triage with PM (15) · Exit (5) | 15+ logged, triaged bugs |
| LF-C11-M5-S4 | Check-in (60) | Honest-demo ethics and demo script | Ethics micro-lesson (10) · Draft a 7-minute demo script (20) · Rehearse with Lead feedback (20) · Top-blocker list (10) | Demo script v1; blocker list |
| LF-C11-M5-S5 | Studio (90) | Fix bugs via reviewed PRs and retest | Do-now: pick bug by severity (5) · Fix-and-PR in pairs (45) · Peer code review (20) · Regression retest (15) · Update bug log (5) | S1/S2 bugs closed with retest evidence |
| LF-C11-M5-S6 | Check-in (60) | Client demo with the Lead present | Setup and roles (5) · Demo (15) · Client Q&A (15) · Feedback capture and change requests (15) · Close and thank (10) | Client feedback log; follow-up actions |
| LF-C11-M5-S7 | Studio (90) | Competition entry: write, review, submit | Do-now: rubric re-read (5) · Draft entry from client-approved material or the startup idea (35) · Peer review against rubric (20) · Lead approval and consent check (10) · Submit (10) · Retro and badges (10) | Submission confirmation; QA Guardian decision |

**Deliverable brief:** Run QA on the project, close severe bugs, present a demo to the client and submit one competition entry. Your QA report shows what you tested, found, fixed and what remains. The entry uses only material the client allows or your own startup idea.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Function (project after QA) | Several S1/S2 bugs open | Most S1 fixed; some S2 open | All S1/S2 closed and retested; mobile works | Lighthouse and accessibility targets met, with evidence |
| Concept use (testing method) | Random clicking | Plan exists but incomplete | Plan covers functional, mobile, accessibility, performance; reproducible reports | Prioritises by risk; adds regression checks |
| Communication (demo and entry) | Demo unclear or misleading | Demo works, agenda unclear | Clear agenda, honest about gaps, feedback logged; entry on time | Client praises clarity; entry shows original insight |
| Process and professionalism | Consent missing; hours over cap | Late consent or uneven roles | Consent, Lead approval, within cap, sources credited | Plans entry around exams; supports teammates |

### Hand-off to Month 6
The QA-passed build, closed bug log and client feedback feed the **Launch Checklist** and client UAT in November (Part B, months-06-10.md).

---
