# Class 9: Full-Stack Designer, Part B: Months 6–10 and Year-End

*"Build for the Web, Design for People." Creator level, standard calendar. Version 1, October 2026.*

This file continues `months-01-05.md` (Class Overview + Months 1–5). It follows `00-framework.md` §8.

**Conventions used in this file**

| Item | Convention |
|---|---|
| Lesson ID | `L3-C9-M[month]-S[session]` (L3 = Creator level, C9 = Class 9) |
| Session length | **85 minutes**. Every flow table below adds up to 85. |
| Time split (Creator) | About 15% instruction/demo, 25% guided build, 45% independent/team build, 15% share/reflect |
| Remember Ring | 5-minute warm-up with 3 questions: **(1w)** about 1 week back, **(4w)** about 4 weeks back, **(12w)** about 12 weeks back (teaching weeks, skipping breaks) |
| AI Gears | **G1** = Hands only, no AI. **G2** = Tutor: AI explains, hints and reviews but writes no code (Class 9 default). **G3** = Pair programmer, Class 10 only; in Class 9 it appears only as a facilitator-led *preview* in M10. All AI goes through the **Revonix AI Gateway** tutor profile; students never hold provider keys. |
| AI log | Every G2 use is logged: date, what I asked, what AI said, what I changed, and whether I understood it. |
| Feedback | **Glow & Grow** (one strength, one suggestion) in every share-out and gallery walk |
| Rubric levels | Beginning / Developing / Proficient / Advanced. Radar skills: CT, Coding, Design, AI, Communication, Entrepreneurship |
| Badges (fixed in Overview §10 of `months-01-05.md`) | M6 **User-Tested** (Skill Badge 6), M7 **Component Crafter** (7) + term badge *Showcase Star*, M8 **Full-Stack Builder** (8), M9 term badge *Capstone Complete*. M9 and M10 award no new Skill Badge; M9 is the badge **catch-up window** and M10 completes the portfolio needed for certification. |

**Where Months 6–10 sit in the year**

| M | Month | Theme | Sessions | Project / artifact |
|---|---|---|---|---|
| M6 | Nov | Product Design: interviews, personas, Figma wireframes → prototype, usability testing | 8 | User-tested Figma prototype of a school problem |
| M7 | Dec | Components + **Term 1 Showcase**: Alpine/Svelte (React stretch), prototype → UI | 7 | Front-end of the prototype; showcase |
| M8 | Jan | Backend-as-a-Service: Supabase auth, CRUD, database (bridge from 402); team sprint with GitHub Issues (Scrum-lite) | 8 | Full-stack team app build |
| M9 | Feb | **Ship & Demo Day** + Creator-9 Certification | 7 | **Full-stack team web app** (login + live data) deployed |
| M10 | Mar | Reflect & Level Up (light): portfolio case study, Class 10 AI preview | 4 | Case study |

**Hand-off from M5 (what students can already do by November):** semantic HTML, flexbox/grid, responsive and accessible pages (M2 portfolio live on GitHub Pages); DOM, events, arrays/objects, functions, localStorage (M3 to-do/study timer); code-reading and refactoring (M4); `fetch`, JSON, `async/await` and open APIs (M5 AQI/weather mini-app). They have used Git/GitHub since M1 and met design thinking in the April d.school Wallet Project. They have an AI log and know Gears 1–2.

**The year's through-line:** one school problem travels from November to March. *November:* interview users and prototype the solution in Figma. *December:* build the prototype's front-end with components. *January–February:* teams of 3–4 pick the strongest prototype and make it full-stack with Supabase, then ship it at Demo Day. *March:* write it up as a portfolio case study.

**Approved project bank (school problems, from the Creator research brief)**

| # | Project | Users | What the full-stack version needs |
|---|---|---|---|
| 1 | **Canteen pre-order / token app** (beat the 20-minute recess queue) | Students, canteen staff | Menu table, orders table, order status, realtime "token ready" |
| 2 | **Lost & Found board** with photo upload | Students, staff | Items table, Supabase Storage, "claimed" status |
| 3 | **Peer tutoring matcher** (seniors ↔ juniors by subject) | Students | Profiles (subjects offered/needed), requests, simple matching |
| 4 | **Library book finder / waitlist** (with voice search stretch) | Students, librarian | Books table, availability, reserve |
| 5 | **Sports equipment borrowing log** | PE teacher, students | Equipment, loans, due dates |
| 6 | **Eco-club waste & plantation tracker** | Eco-club, classes | Entries per class, totals dashboard |
| 7 | **Stationery / book swap for juniors** | Students | Listings, requests |
| 8 | **Kirana shop catalogue + WhatsApp order link** (local, not school) | A neighbourhood shop | Products table, admin edit page |
| 9 | **Bus late-alert board** (in-charge posts updates) | Parents, transport in-charge | Routes, status posts (no live GPS in Class 9) |

Students may propose their own problem if it passes the **safeguarding check**: no collecting other minors' personal data beyond the minimum, no medical or legal "advice", teacher approval before any public launch, and moderation on anything users can post.

---

## Month 6 (November): Product Design

| | |
|---|---|
| **Month #** | M6 |
| **Calendar month** | November |
| **Theme** | Product Design: interviews, personas, Figma wireframes → prototype, usability testing |
| **Sessions** | 8 × 85 min |
| **Driving question** | *"How do we design something people at our school will actually use, and how do we know before we write a single line of code?"* |
| **Project** | A user-tested Figma prototype of a school problem |

### 6.1 Learning outcomes

Students will be able to:
1. **Plan and conduct** 3–5 empathy interviews with consent, using open, non-leading questions, and synthesise the notes into insights (affinity map).
2. **Define** a problem with a persona, a "How might we…" question and a one-line problem statement backed by user quotes.
3. **Turn** a chosen idea into a mobile-first Figma wireframe and a clickable prototype (frames, auto layout, components, prototype links).
4. **Run** a task-based usability test with 5 users, log what confused them, and make and justify at least 3 changes.
5. **Apply** privacy-by-design to their own research: collect the minimum, store it safely, anonymise it, delete raw notes.

### 6.2 Standards mapping

| Framework | Mapping |
|---|---|
| CBSE AI (417) Class IX | Unit 1 *AI Project Cycle*: **Problem Scoping** and the **4Ws canvas** (Who, What, Where, Why). Students met it in school; here they run it for real with live users. Do not re-teach it; reference it. Part A Employability Skills: communication skills (interviewing, listening). |
| CBSE IT (402) Class IX | Part A communication and self-management skills; presentation skills when sharing test findings. |
| NEP 2020 / NCF-SE 2023 | Experiential, project-based learning; local problem solving; vocational exposure (design as a profession); competency-based assessment with portfolio evidence. |
| CSTA 3A *(verify codes against the 2026 revision)* | 3A-AP-19 (design programs for broad audiences using user feedback), 3A-AP-21 (make artifacts more usable and accessible), 3A-AP-23 (document design decisions), 3A-IC-24 (impact of computing), 3A-IC-29 (privacy concerns in data collection). |
| Revonix radar | Design (primary), Communication, CT, Entrepreneurship |

### 6.3 Materials and tech

| Item | Details | Ratio / cost (INR) |
|---|---|---|
| **Figma** (education plan) | https://www.figma.com/education/. Revonix creates a **Revonix Education team**; students join with a Revonix-issued account, not a personal one. *(Verify Figma's minimum age and the school-account route before rollout.)* | 1 per student, ₹0 |
| **Penpot** (offline-friendly fallback, open source) | https://penpot.app. Runs in the browser; can be self-hosted on a lab server if the internet is weak. | ₹0 |
| Paper prototyping kit | Printed phone frames (360 × 800, 6 per A4), sticky notes, sketch pens, chart paper for the quotes wall, dot stickers | ~₹1,200 per batch |
| Interview kit | Printed consent script card, question sheet, note template (no names column) | Printed in-house |
| Test phones | Students test on their own phones only if parents allow; otherwise 2 Revonix budget Android test phones per batch (~₹8,000 each, optional) | Shared |
| Timer and projector | For Crazy 8s and demos | 1 per room |
| Offline fallback | Full paper prototype, photographed and linked with a free "click-through" (images + `<a>` links on a GitHub Pages page students already know how to make) | — |

### 6.4 Key vocabulary

empathy interview · open question · leading question · insight · affinity map · persona · pain point · "How might we…" (HMW) · problem statement · Crazy 8s · dot-voting · impact/feasibility grid · user flow · wireframe (lo-fi) · mockup (hi-fi) · prototype · frame · auto layout · component / instance · usability test · think-aloud · task success · severity · iteration · privacy-by-design · data minimisation · anonymise · consent

*(Hindi gloss for the quotes wall: user = उपयोगकर्ता, problem = समस्या, prototype = नमूना / प्रोटोटाइप.)*

### 6.5 Session plans

---

#### L3-C9-M6-S1 · Hook & Learn: Problem Hunt and the Art of Asking

**Objectives:** Students will be able to (1) list real pain points at school and pick one area to investigate; (2) tell open questions from leading and closed ones; (3) draft a 6-question interview guide.

**Remember Ring**
1. (1w) In your Festival Hack app, what does `await response.json()` give you, and why do we need `await`?
2. (4w) Name one refactor you made in the September Refactor Challenge and why it made the code better.
3. (12w) In the August study-timer app, how did you save data so it survived a page refresh? What is one thing `localStorage` cannot do? *(answer: share data between devices/users; this is the hook for January)*

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring on the board; pairs answer, then cold-call. | G1 |
| 8 | Hook | Show two photos: the canteen queue at recess and a pile of unclaimed water bottles. Ask: "Who loses here? How much time? Who has tried to fix it?" Then show a "failed" app: a beautiful Kerala tourism-style canteen app that nobody used because it needed a login every time. Say: *"It was well built. It was the wrong thing. This month we learn to build the right thing."* | G1 |
| 12 | Teach | The design loop: Discover → Define → Ideate → Prototype → Test (link to the April Wallet Project and to 417's 4Ws canvas). Open vs closed vs leading questions with examples: "Do you hate the queue?" (leading) vs "Tell me about the last time you bought something at the canteen." (open). The "5 Whys" follow-up. | G1 |
| 20 | Guided build | **Problem hunt**: in 4 groups, walk the "map of the school day" (bus → assembly → classes → recess → library → sports → home) and write pain points on sticky notes, 1 per note. Dot-vote. Each student picks one **problem area** (not a solution) from the board or the project bank. | G1 |
| 30 | Independent build | Draft a 6-question interview guide for your problem area using the template: 1 warm-up, 3 "tell me about the last time…", 1 "what have you tried?", 1 "if you had a magic wand…". Swap with a partner, who marks any leading or yes/no question with a red dot; rewrite. Then **G2 check**: paste your guide into the Revonix Tutor with the prompt "Point out any leading or closed questions. Do not rewrite them for me." | G1 → G2 |
| 10 | Share & Reflect | 4 students read their best question aloud; class says "open or leading?" Exit ticket. Hand out the **interview plan** homework: who are your 3–5 interviewees? | G1 |

**Differentiation.** *Support:* give a partly filled interview guide for the canteen problem; student adapts 3 questions. *Stretch:* add an "observation plan" (watch the canteen queue for 10 minutes at recess and time it) and a question for a non-student user (canteen staff, librarian).

**Common misconceptions.** "Interviews are surveys": no, surveys count, interviews explain *why*. "I should ask people what app they want": users describe problems well and solutions badly. "My friends are my users": include at least 1 person outside your friend group and 1 adult (staff).

**Exit ticket.** Rewrite this as an open question: *"Would you use an app to pre-order canteen food?"* Name your problem area and your first interviewee (role only, no name).

**Facilitator notes.** Pre-clear interviews with the school coordinator: students may interview classmates, juniors (with a teacher present), and staff who agree. **No interviewing strangers outside school without a parent.** Keep the sticky-note board up all month; it becomes the quotes wall. Script: *"We fall in love with the problem, not with our first idea."*

---

#### L3-C9-M6-S2 · Hook & Learn: Interviews and Affinity Mapping

**Objectives:** Students will be able to (1) conduct a consented interview using the guide, (2) record quotes and observations without personal identifiers, (3) cluster notes into themes and write 2 insights.

**Remember Ring**
1. (1w) What makes a question "leading"? Give an example.
2. (4w) In JSON from an API, what is the difference between `{}` and `[]`?
3. (12w) What does `array.filter()` return if nothing matches?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Facilitator role-plays a bad interview (interrupts, suggests answers, records a name and phone number). Students count the mistakes. | G1 |
| 10 | Teach | The **consent script** (read it every time): "I'm a Class 9 student designing something for our school. Can I ask you a few questions for 10 minutes? I won't write your name. You can stop any time." Note-taking: quote vs observation vs my interpretation (3 colours). Use roles, not names: "Student, Class 7", "Canteen staff". | G1 |
| 20 | Guided build | **Interview round 1** in session: pairs from *different* problem areas interview each other (interviewer, interviewee, note-taker rotate in triads, 6 min each). Facilitator invites 2–3 staff (canteen, library, PE) for a 15-minute "user visit" if possible. | G1 |
| 33 | Independent build | **Affinity mapping**: write every quote/observation on a sticky note; cluster by theme; name each cluster. Write 2 insights in the form "Users ___ because ___, which means ___." Photograph the board for the portfolio (no faces). | G1 |
| 12 | Share & Reflect | Each student shares 1 surprising quote. Glow & Grow on one insight. Exit ticket. Homework: complete **3–5 interviews total** before S3 (at least 1 adult staff member), using the consent script. | G1 |

**Differentiation.** *Support:* note-taking template with three columns already labelled (Quote / Seen / I think). *Stretch:* add a short 5-question Google Form survey (with no name or email collected) to test whether the insight holds for 20+ students.

**Common misconceptions.** "Insight = what they said": an insight explains a need behind it. "More notes = better": 3 deep interviews beat 10 shallow ones. "I can record audio on my phone": only with explicit consent, and delete it after notes are made (see S3 micro-lesson).

**Exit ticket.** Write one quote and one insight from today. Which theme had the most sticky notes?

**Facilitator notes.** Watch for students "selling" their idea during interviews; stop and coach. If a student's interviewee mentions bullying, health or safety issues, the student must tell the facilitator, who follows the school's safeguarding process. Do not let that content go on the public quotes wall.

---

#### L3-C9-M6-S3 · Practice & Modify: Persona, HMW and Problem Statement (+ Digital Citizenship: Privacy-by-Design)

**Objectives:** Students will be able to (1) build a persona grounded in interview evidence, (2) write a "How might we…" question and problem statement, (3) apply 4 privacy-by-design rules to their research data.

**Remember Ring**
1. (1w) What three things must you say in the consent script?
2. (4w) Which HTTP status code means "Not Found", and how did you handle errors in your Festival Hack fetch?
3. (12w) What is the difference between `let` and `const` for an array you add items to?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Show two personas for the canteen app: "Rahul, 14, likes cricket" vs "Recess-Rusher Riya, Class 8, has 20 min, spends 12 in the queue, skips lunch on test days." Which helps us design? | G1 |
| 10 | Teach | Persona template: role-based name, context, goals, pain points (with quotes), "a day in their life" moment, tech access (budget Android, shared family phone, data limits). HMW: not too broad ("HMW fix lunch?") or too narrow ("HMW add a QR code?"). Problem statement: *[User] needs a way to [need] because [insight].* | G1 |
| 18 | **Digital citizenship micro-lesson** | **Privacy-by-design in research** (see §6.7). | G1 |
| 15 | Guided build | Build your persona in Figma using the Revonix persona template (duplicate from the team library). Each pain point must cite a quote ID from your notes. | G1 |
| 22 | Independent build | Write 3 HMW questions, pick 1, write the problem statement. Apply the privacy checklist to your interview notes: remove identifiers, re-label as P1–P5, delete raw audio/photos of people. **G2:** ask the Revonix Tutor "Is my HMW too broad or too narrow? Explain, don't rewrite." Log it. | G1 → G2 |
| 10 | Share & Reflect | Pair-share problem statements. Partner checks: is it evidence-based? Is it a problem, not a solution? Exit ticket. | G1 |

**Differentiation.** *Support:* persona template with prompts in each box and a word bank. *Stretch:* create a second, "edge-case" persona (e.g. a student with low vision, a parent who reads mainly Marathi) and add one accessibility need.

**Common misconceptions.** "Personas are made up": they are composites of real evidence. "A persona should be a real classmate": never, that is a privacy breach. "The problem statement can mention my app": no solution words yet.

**Exit ticket.** Your problem statement in one sentence. Name one privacy rule you applied to your notes today.

**Facilitator notes.** Check that no persona uses a real classmate's name or photo. Use illustrated avatars (e.g. Figma community avatar sets under open licences) or initials. Script: *"If your notes leaked tomorrow, would anyone be embarrassed or identifiable? If yes, fix it today."*

---

#### L3-C9-M6-S4 · Practice & Modify: Ideate, Pick, Flow, Paper Prototype

**Objectives:** Students will be able to (1) generate 8 ideas in 8 minutes and converge using dot-voting and an impact/feasibility grid, (2) draw a 4–6 step user flow for the core task, (3) build and quick-test a paper prototype.

**Remember Ring**
1. (1w) Name the four privacy-by-design rules from last session.
2. (4w) What is a query parameter in a URL like `?city=Pune&units=metric`?
3. (12w) What does `event.preventDefault()` stop in a form submit?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Show 3 solutions to the same HMW (canteen: pre-order app, token SMS, a printed "today's menu + price" board). "Is an app always the answer?" | G1 |
| 8 | Teach | Diverge then converge. Crazy 8s rules (quantity, no judging). Impact/feasibility 2×2: "Could a Class 9 team build this in 5 weeks with Supabase?" User flow: one core task end-to-end (e.g. open → choose item → pay at counter → get token → collect). | G1 |
| 20 | Guided build | **Crazy 8s** (8 min, fold A4 into 8). Partner dot-votes (3 dots). Plot top 3 on the 2×2. Pick one concept and write a one-line concept: "*[App name]* lets *[persona]* *[core task]* so that *[benefit]*." | G1 |
| 35 | Independent build | Draw the **user flow** (boxes and arrows, max 6 steps). Build a **paper prototype** on printed phone frames: one screen per step. Do a 3-minute "Wizard of Oz" test with a partner: you swap paper screens as they tap. Note 2 confusions. | G1 |
| 12 | Share & Reflect | Gallery of paper prototypes on desks; Glow & Grow sticky notes. Exit ticket. | G1 |

**Differentiation.** *Support:* a starter user flow for the canteen app to adapt. *Stretch:* add an "unhappy path" (item sold out; no internet) to the flow.

**Common misconceptions.** "More features = better product": choose **one core task**. "Paper is childish": paper testing is used by professional UX teams because changes cost seconds. "Feasible = easy": feasible means buildable by us in the time we have.

**Exit ticket.** Your one-line concept. What is the core task? What will you deliberately leave out?

**Facilitator notes.** Push back on "social network" and "AI chatbot" ideas for Class 9. Ask: *"What is the smallest version that does one job end-to-end?"* Keep all Crazy 8s sheets; they are portfolio evidence of process.

---

#### L3-C9-M6-S5 · Create: Figma Wireframes (Lo-Fi)

**Objectives:** Students will be able to (1) set up mobile frames and a simple grid, (2) use auto layout and basic components (button, card, nav bar), (3) convert paper screens into grey-box wireframes.

**Remember Ring**
1. (1w) What is the difference between a user flow and a wireframe?
2. (4w) In CSS, what does `display: flex; flex-direction: column; gap: 12px;` do? *(this is auto layout's twin)*
3. (12w) Name 2 semantic HTML elements you used in your July portfolio and why.

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring (Q2 sets up the "auto layout = flexbox" link). | G1 |
| 5 | Hook | Side by side: Figma auto layout panel and a CSS flexbox rule. "You already know this tool. It just has buttons." | G1 |
| 12 | Teach | Live demo in Figma: frame (Android Compact, 360 × 800), layout grid (4 columns, 16 px margins), text styles (2 sizes only), auto layout (direction, gap, padding), create a component (button) and use instances; change the main component and watch instances update. Grey boxes only, no colours yet. | G1 |
| 20 | Guided build | Follow-along: build the **first screen** of your flow (e.g. Menu list): nav bar, card component (name, ₹ price, "Add" button), list in auto layout. | G1 |
| 35 | Independent build | Wireframe the remaining 3–5 screens of your flow. Rules: tap targets ≥ 44 px, max 2 font sizes, real text (not lorem ipsum), prices in ₹. **G2:** stuck on a Figma feature? Ask the tutor "How do I…" questions; log them. | G1 → G2 |
| 8 | Share & Reflect | 2-minute "screen swap": a partner tries to guess the task from your wireframes without explanation. Exit ticket. | G1 |

**Differentiation.** *Support:* duplicate the Revonix "Lo-fi kit" file (ready-made grey components). *Stretch:* add a variant property to the button component (default / disabled) and a bilingual label (English + Hindi/regional).

**Common misconceptions.** "Wireframes must look pretty": lo-fi is for structure; colour comes later. "Groups = auto layout": groups don't resize; auto layout does. "Detaching an instance is fine": it breaks the link to the main component.

**Exit ticket.** Which CSS property is like auto layout's "gap"? Screenshot your best screen into the portfolio folder.

**Facilitator notes.** The first Figma session always overruns on log-in problems: have Penpot open as a fallback and pre-create student accounts in the Revonix team the week before. Check browser zoom is 100% in labs. Students on weak PCs: turn off Figma's high-quality rendering in preferences.

---

#### L3-C9-M6-S6 · Create: Clickable Prototype and Mid-Point Peer Check

**Objectives:** Students will be able to (1) add a basic visual style (colour, type) with contrast that passes WCAG AA, (2) link screens into a clickable prototype with interactions, (3) write a usability test plan with 3 tasks.

**Remember Ring**
1. (1w) What happens to instances when you edit a main component?
2. (4w) What does `JSON.stringify()` do, and when did you use it?
3. (12w) What contrast ratio is the minimum for normal body text (WCAG AA)? *(4.5:1)*

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Show an Indian railway booking screen with low-contrast grey text. Run a contrast checker live: it fails. "Who can't read this in sunlight on a ₹8,000 phone?" | G1 |
| 12 | Teach | Mid-fi styling: 1 primary colour + neutrals, colour styles, contrast check (Figma plugin or WebAIM checker). Prototype tab: connections, "On tap → Navigate to", back navigation, overlays (for "Order placed!" toast), starting point, sharing a prototype link (view-only). | G1 |
| 15 | Guided build | Apply colour/text styles; wire the **happy path** end-to-end. Test it yourself on a phone using the prototype link. | G1 |
| 15 | **Mid-point peer check** | Triads: each student gets 4 minutes as "user" on another's prototype with no help, then 1 minute Glow & Grow. Note: dead ends, unclear labels, tiny tap targets. | G1 |
| 25 | Independent build | Fix dead ends from the peer check. Write a **usability test plan**: 3 realistic tasks ("You're hungry and recess starts in 2 minutes. Order a samosa and find your token number."), success criteria, the think-aloud prompt, what you'll measure (success, time, confusion points). **G2:** ask the tutor to check whether your tasks reveal the answer (e.g. "click the Order button"), without rewriting. | G1 → G2 |
| 8 | Share & Reflect | Exit ticket. Remind about recruiting 5 testers for S7 (from another batch, juniors with a teacher, or staff). | G1 |

**Differentiation.** *Support:* a checklist of the 6 connections every flow needs (start, forward ×N, back, confirmation). *Stretch:* add Smart Animate or a "loading" state, and an error screen ("Item sold out").

**Common misconceptions.** "If it works for me it works": you already know where to tap. "Tasks should name the button": that tests reading, not design. "A prototype needs every screen": only the screens for the tested tasks.

**Exit ticket.** Paste your prototype link (view-only). Write task 1 of your test plan.

**Facilitator notes.** Set prototype links to "anyone with the link can view" inside the Revonix team only; no public community publishing. Arrange testers in advance with the coordinator (e.g. a Class 7 section during a free period, with their teacher present).

---

#### L3-C9-M6-S7 · Create: Usability Testing Day

**Objectives:** Students will be able to (1) run a structured think-aloud test without leading the user, (2) log task success and issues with a severity rating, (3) prioritise the top 3 changes.

**Remember Ring**
1. (1w) Why should a test task not mention the button's name?
2. (4w) What is the difference between `.then()` and `await`?
3. (12w) How does `addEventListener('click', ...)` differ from writing `onclick` in HTML?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Clip/role-play: a tester struggles; the designer jumps in, "No, no, just tap there!" Freeze. "What did we just lose?" | G1 |
| 8 | Teach | Test roles: **facilitator** (reads tasks, stays quiet, asks "What are you thinking?"), **note-taker** (logs quotes, taps, time), **observer**. Severity scale: 1 cosmetic, 2 slows them down, 3 blocks the task. Thank the tester; no names recorded. | G1 |
| 47 | Independent build (testing block) | Triads rotate through tests. Each student runs tests with **5 users** total (some in session with visiting testers, the rest before S8 as homework). Log in the test-log table: Tester ID (T1–T5), task, success Y/N/partial, time, quote, issue, severity. | G1 |
| 12 | Guided build | Synthesis: tally issues across testers; anything seen by 3+ testers or rated severity 3 goes to the top. Choose **3 changes** and write "We saw ___, so we will change ___." | G1 |
| 8 | Share & Reflect | Each triad shares their biggest surprise. Exit ticket. | G1 |

**Differentiation.** *Support:* the facilitator sits in on the student's first test and models the role. *Stretch:* calculate task success rate (%) and average time for each task; add a 1–5 ease rating question after each task.

**Common misconceptions.** "The user did it wrong": if users fail, the design failed. "Testers liked it, so it's good": compliments are not data; watch behaviour. "Fix everything": fix the highest-severity, most-frequent issues first.

**Exit ticket.** Your test log's top issue (severity + how many testers hit it) and your planned change.

**Facilitator notes.** This is the noisiest session of the month: use separate corners and a visible timer. Visiting juniors must have their teacher present; no photos of testers. If testers are scarce, pair batches across schools online (screen-share, no camera required). Script for students: *"Your job today is to be surprised, not to defend."*

---

#### L3-C9-M6-S8 · Polish & Showcase: Iterate, Gallery Walk, Badge

**Objectives:** Students will be able to (1) implement and justify 3 evidence-based changes, (2) present a before/after story in 2 minutes, (3) self-assess against the rubric and file the portfolio entry.

**Remember Ring**
1. (1w) What does severity 3 mean in our test log?
2. (4w) What is an API key and why should it never be in front-end code?
3. (12w) What are two ways to make a page more accessible for keyboard users?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Show a famous before/after redesign (e.g. an Indian government form simplified). "Every change had a reason." | G1 |
| 5 | Teach | The 2-minute **design story** structure: problem (quote) → persona → concept → test finding → change (before/after) → what's next. | G1 |
| 30 | Independent build | Make the 3 changes in a new page "v2" (keep v1 for comparison). Build a one-frame "case board": problem statement, persona, before/after of each change with its evidence. | G1 |
| 25 | Share & Reflect (gallery walk) | Gallery walk: laptops open on the prototype, case board beside it. Visitors try the core task and leave Glow & Grow notes. Facilitator scores with the rubric (§6.6) while circulating. | G1 |
| 15 | Share & Reflect | Self-assessment on the rubric; write the portfolio entry (link, 3 sentences: what I learned about users). Badge announcements. Preview December: *"Next month this prototype becomes real code."* | G1 |

**Differentiation.** *Support:* case-board template with labelled boxes. *Stretch:* record a 60-second screen video of the prototype for the portfolio (no face, own voice optional).

**Common misconceptions.** "v2 should replace v1": keep both; the difference is the evidence of learning. "Changes = colour tweaks": at least one change must address a severity-2 or -3 issue.

**Exit ticket.** One thing you believed about your users on day 1 that turned out to be wrong.

**Facilitator notes.** Students who missed interviews or tests: give them a 1-week catch-up window and a reduced target (3 interviews, 3 testers) to stay eligible for the badge. Save each student's Figma link and test log into the portfolio tracker today; December depends on these files.

### 6.6 Monthly project brief and rubric

**Brief: "Design It Before You Build It."** Pick a real problem at your school. Interview 3–5 people, define the problem with a persona and HMW, and prototype one core task in Figma (4–6 screens). Test it with 5 users and make 3 evidence-based changes.

**Deliverables:** interview notes (anonymised), affinity map photo, persona, problem statement + HMW, Crazy 8s sheet, user flow, Figma prototype link (v1 and v2), test plan and test log, case board, AI log entries.
**Gear:** G1 for research and design; G2 allowed for feedback on questions, HMW and test tasks (logged).

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (prototype works) | Static screens; few or no links | Happy path mostly clickable, with dead ends | Full core task clickable end-to-end; back navigation works; tested on a phone | Plus error/empty states and realistic content; flows tested with 5 users without facilitator help |
| **Concept use** (design process) | Interviews missing or leading; no persona | 2–3 interviews; persona weakly tied to evidence | 3–5 consented interviews; persona and HMW cite quotes; 5-user test log with severity | Insights reframe the problem; test data summarised (success rate, time); clear link from evidence to every change |
| **Creativity / Design** | Cluttered; inconsistent styles; fails contrast | Mostly consistent; some contrast or tap-target issues | Consistent components and styles; passes AA contrast; tap targets ≥ 44 px; mobile-first | Elegant and original; accessibility or bilingual support built in; distinctive concept that fits the persona |
| **Process** (iteration and evidence) | No v2 | v2 with cosmetic changes | v2 with 3 justified changes; Crazy 8s and flow kept | Multiple iterations; documents rejected ideas and why; case board tells a clear story |
| **Responsible AI and privacy** | AI used without a log, or notes contain names | AI logged but used to write content | G2 use logged with what changed; notes anonymised | Reflects critically on AI suggestions (accepted/rejected and why); privacy checklist fully applied, raw data deleted |

### 6.7 Digital citizenship micro-lesson (S3, 18 min): Privacy-by-Design in Research

**Big idea:** the most private data is data you never collect.

1. **(3 min) Scenario.** "A Class 9 student interviews 5 juniors about canteen money. Their notes say: *'Aarav (7B) only gets ₹20 a day, his dad lost his job.'* The notebook is left in the lab." What harm could happen?
2. **(7 min) Four rules** (write them on the wall; they come back in January for the database):
   - **Collect the minimum.** Do you need a name? A section? Usually only a role.
   - **Ask clearly.** Consent script every time; people can stop or withdraw.
   - **Protect what you keep.** Notes in your Revonix drive, not a public repo or a WhatsApp group.
   - **Delete when done.** Raw audio and photos deleted after notes are written; anonymised notes kept for the portfolio.
3. **(5 min) Apply.** Students audit their own notes in pairs and redact identifiers (P1–P5 labels).
4. **(3 min) Link forward.** *"India's DPDP Act treats everyone under 18 as a child whose data needs a parent's consent. In January your app will store real data. Privacy-by-design starts now, in your notebook."*

### 6.8 Skill Badge: **User-Tested** (Skill Badge 6 of 8)

Criteria: (1) ≥3 consented, anonymised interviews with an affinity map; (2) evidence-based persona + problem statement; (3) clickable Figma prototype of one core task; (4) usability test with ≥5 users logged with severity; (5) v2 with ≥3 justified changes; (6) Proficient or above on at least 3 of the 5 rubric rows.

### 6.9 Parent update (send after S8)

> This month your child worked like a professional product designer. They interviewed real users at school (with consent and without recording names), built a "persona", designed an app screen-by-screen in Figma, and tested it with 5 people before writing any code. Ask them: *"What did your testers get stuck on, and what did you change?"* In December they will turn this design into a working web page, shown at the Term 1 Showcase.

### 6.10 Facilitator tips and troubleshooting

| Problem | Fix |
|---|---|
| Figma log-in fails / org blocks Figma | Use Penpot (browser, no install). Last resort: paper prototype photographed and linked as images on a GitHub Pages "click-through" page. |
| Lab PCs too slow for Figma | Close other tabs; turn off high-quality rendering; work at 50% zoom; let students prototype on their phone in the Figma mobile app for testing only. |
| Students cannot find 5 testers | Swap testers across batches; online test with another Revonix centre over screen share; staff count. Minimum for badge with catch-up: 3. |
| Everyone picks the canteen | Fine for 2–3 students. Push others toward library, sports equipment, lost & found, peer tutoring, so January teams have varied ideas. |
| Student designs a "do everything" app | Ask for the one core task. Move extras to a "Later" list (it becomes the January backlog). |
| Interviewee shares sensitive personal information | Student stops, does not write it down, tells the facilitator. Facilitator follows the school's safeguarding policy. |
| Students lean on AI to "write the persona" | G2 forbids AI-generated content in research artifacts. Ask them to point to the quote behind each pain point. |

---

## Month 7 (December): Components + Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 |
| **Calendar month** | December |
| **Theme** | Components: Alpine.js or Svelte (React stretch); turning the Figma prototype into real UI; **Term 1 Showcase** |
| **Sessions** | 7 × 85 min (showcase in S7, timed to the school annual day and before winter break) |
| **Driving question** | *"How do we turn a design people tested into a real interface we can build once and reuse everywhere?"* |
| **Project** | The working front-end of the November prototype, built from reusable components with mock data, deployed, and shown at the Term 1 Showcase |

### 7.1 Learning outcomes

Students will be able to:
1. **Explain** what a component is (markup + style + state + behaviour bundled together) and map Figma components to code components.
2. **Build** reactive UI with Alpine.js (`x-data`, `x-text`, `x-bind`, `x-on`, `x-model`, `x-for`, `x-show`, `Alpine.data`, `Alpine.store`) **or** Svelte 5 (props, `$state`, `$derived`, `{#each}`, events). Advanced students also build one React component with `useState` and props.
3. **Translate** Figma styles into CSS custom properties (design tokens) and build 4–6 screens from mock JSON data.
4. **Credit and licence** every font, icon, image and code snippet they reuse, in a `CREDITS.md`.
5. **Present** a 2-minute design-to-code story to parents and guests.

### 7.2 Standards mapping

| Framework | Mapping |
|---|---|
| CBSE AI (417) Class IX | Part A Employability Skills: communication (showcase), self-management (deadlines). Unit 1 *Ethics*: link to licensing and fair credit. |
| CBSE IT (402) Class IX | Presentation skills (showcase talk); digital documentation (README, CREDITS). |
| NEP 2020 / NCF-SE 2023 | Experiential learning, public demonstration of competencies, art-integrated learning (visual design), 360° holistic feedback (parents and peers). |
| CBSE CT & AI framework | Decomposition (screens → components), abstraction (props), debugging. |
| CSTA 3A *(verify codes)* | 3A-AP-17 (decompose into components), 3A-AP-18 (create artifacts using procedures/modules), 3A-AP-20 (evaluate licences), 3A-AP-21 (usability/accessibility refinement), 3A-AP-23 (document design decisions), 3A-IC-28 (intellectual property). |
| Revonix radar | Coding (primary), Design, Communication |

### 7.3 Materials and tech

| Item | Details | Ratio / cost (INR) |
|---|---|---|
| **Alpine.js** (default track) | CDN `https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js`; no build step; deploys to GitHub Pages as before. Save a copy in the lab pack USB. | ₹0 |
| **Svelte 5** (choice track) | Learn in https://svelte.dev/playground, build in **StackBlitz** (Vite + Svelte template) or locally with `npm create vite@latest my-app -- --template svelte` | ₹0 |
| **React** (advanced stretch) | StackBlitz Vite + React template; https://react.dev/learn | ₹0 |
| Starter repo | `revonix-c9-components-starter` (GitHub Classroom): `index.html`, `tokens.css`, mock data `menu.json`, `lostfound.json`, `tutors.json`, `CREDITS.md` template | 1 per student |
| Figma file | Each student's v2 prototype from M6 (Inspect / Dev Mode panel for sizes and colours) | — |
| Licensed assets | Google Fonts (SIL OFL), Lucide or Heroicons icons (ISC/MIT), unDraw illustrations, Unsplash/Pexels photos | ₹0 |
| Showcase kit | Projector, 1 extension board per 4 laptops, printed QR codes to live URLs, Glow & Grow feedback cards for guests, name tents with first name or pseudonym only, coloured "no photo" lanyards | ~₹800 per batch |
| Offline fallback | Alpine from the USB copy plus local mock JSON works fully offline (VS Code Live Server). Deploy later. | — |

### 7.4 Key vocabulary

component · props · state · reactive · derived value · directive (`x-…`) · event handler · binding · two-way binding · loop rendering (`x-for` / `{#each}`) · conditional rendering · store (shared state) · mock data · design token · CSS custom property · build step · bundle · `dist` folder · licence · attribution · open source · MIT · CC BY · CC0 · SIL OFL · public domain · trademark

### 7.5 Session plans

---

#### L3-C9-M7-S1 · Hook & Learn: Why Components? Alpine.js with PRIMM

**Objectives:** Students will be able to (1) explain why components beat copy-paste, (2) predict and modify a reactive Alpine counter, (3) build a card component from their own prototype with state.

**Remember Ring**
1. (1w) What happens to every instance when you change a Figma main component?
2. (4w) Name one change you made after your usability test and the evidence behind it.
3. (12w) In the September refactor, why did we turn repeated code into a function?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Show the M3 to-do app's code: ~40 lines of `createElement` and `innerHTML` to keep a counter and a list in sync. Then the same thing in 6 lines of Alpine. "What if the canteen menu has 30 items and prices change daily?" | G1 |
| 12 | Teach (PRIMM: Predict → Run → Investigate) | Project the snippet below. **Predict** on paper: what shows after clicking + three times and − once? **Run** it. **Investigate**: which part is state? Which part is display? What is `@click` short for? | G1 |
| 20 | Guided build (Modify) | Modify the snippet: (a) stop qty going above 5 (canteen rule), (b) show "Add something!" when total is 0, (c) add an `x-model` "note" input ("less spicy") and echo it below. | G1 |
| 33 | Independent build (Make) | Build one **component from your own prototype** (menu card, lost-item card, tutor card, book card) with at least 2 pieces of state and 1 derived value, styled with your Figma colours. **G2:** if it breaks, ask the Revonix Tutor to *explain the error message*, not to fix the code. Log it. | G1 → G2 |
| 10 | Share & Reflect | 3 students demo; the class predicts what will happen before each click. Exit ticket. | G1 |

```html
<!-- menu-card.html : Alpine.js counter component (PRIMM snippet) -->
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js"></script>

<article class="card" x-data="{ name: 'Samosa', price: 15, qty: 0 }">
  <h3 x-text="name"></h3>
  <p>₹<span x-text="price"></span> each</p>
  <button @click="qty > 0 && qty--" aria-label="Remove one">−</button>
  <span x-text="qty" aria-live="polite"></span>
  <button @click="qty++" aria-label="Add one">+</button>
  <p>Total: ₹<span x-text="qty * price"></span></p>
</article>
```

**Differentiation.** *Support:* a half-built component with blanks (`x-text="___"`). *Stretch:* add `x-show` to reveal the note box only when qty > 0, and `:class` to highlight the selected card.

**Common misconceptions.** "Alpine replaces JavaScript": the values inside `x-…` attributes *are* JavaScript expressions. "`x-text` and `innerHTML` are the same": `x-text` sets plain text, so it cannot inject HTML (this links to XSS in February). "State lives in the HTML": the page *shows* state; Alpine keeps it in a JS object.

**Exit ticket.** In `x-data="{ qty: 0 }"`, what is the state? Write the directive that shows a "Max 5" label only when `qty >= 5`.

**Facilitator notes.** Everyone starts on Alpine today, even future Svelte and React choosers: the concepts transfer. `defer` matters; without it Alpine may start before the page is parsed. Script: *"In Figma you made a button once and reused it. Today we do the same thing in code."*

---

#### L3-C9-M7-S2 · Hook & Learn: Lists, Reusable Components and Shared State

**Objectives:** Students will be able to (1) render a list from mock JSON with `x-for`, (2) define a reusable component with `Alpine.data`, (3) share state between components with `Alpine.store` (a cart, "my claims", "my requests").

**Remember Ring**
1. (1w) What does `@click` stand for in Alpine?
2. (4w) What is a "derived value"? Give one from your persona's app.
3. (12w) How did you load JSON in your October API app? Write the two `await` lines.

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring (Q3 is reused directly today). | G1 |
| 5 | Hook | "The canteen adds pav bhaji on Fridays. Who edits the HTML?" Show `menu.json`: change the data and the page changes. | G1 |
| 12 | Teach (PRIMM) | Predict-run-investigate the code below: where does the data come from? What is `init()`? Why `:key`? What does `$store.cart` let two separate components do? | G1 |
| 20 | Guided build (Modify) | Add a `veg: true/false` field in `menu.json` and show a green/red dot; add a "Veg only" checkbox using `x-model` and the computed `visible` list (`filter`, from M3). | G1 |
| 33 | Independent build (Make) | Apply the pattern to your own project: write mock JSON (8–12 realistic records, **fake data only, no real names**), render the list screen from your Figma v2, add one shared store. **G2** for explanations, logged. | G1 → G2 |
| 10 | Share & Reflect | Pair code-read: your partner explains *your* `init()` back to you. Exit ticket. | G1 |

```html
<main x-data="menuList">
  <label><input type="checkbox" x-model="vegOnly"> Veg only</label>
  <template x-for="item in visible" :key="item.id">
    <article class="card">
      <h3 x-text="item.name"></h3>
      <p>₹<span x-text="item.price"></span></p>
      <button @click="$store.cart.add(item)" :disabled="!item.available"
              x-text="item.available ? 'Add' : 'Sold out'"></button>
    </article>
  </template>
  <p x-show="error" x-text="error" role="alert"></p>
</main>

<aside x-data>
  <p>Items: <span x-text="$store.cart.items.length"></span> · Total ₹<span x-text="$store.cart.total"></span></p>
</aside>

<script>
  document.addEventListener('alpine:init', () => {
    Alpine.store('cart', {
      items: [],
      add(item) { this.items.push(item) },
      get total() { return this.items.reduce((sum, i) => sum + i.price, 0) }
    })

    Alpine.data('menuList', () => ({
      items: [], vegOnly: false, error: '',
      async init() {                      // Alpine calls init() automatically
        try {
          const res = await fetch('menu.json')
          if (!res.ok) throw new Error('Menu not found')
          this.items = await res.json()
        } catch (e) { this.error = 'Could not load the menu. Try again.' }
      },
      get visible() { return this.vegOnly ? this.items.filter(i => i.veg) : this.items }
    }))
  })
</script>
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js"></script>
```

**Differentiation.** *Support:* a starter repo per project-bank idea with mock JSON ready. *Stretch:* add a search box (`x-model="q"` + `includes()`), and persist the cart in `localStorage` with `$watch` (link to M3).

**Common misconceptions.** "`:key` is decoration": it lets Alpine track which item is which when the list changes. "`fetch('menu.json')` works by double-clicking the file": browsers block `file://` fetches; use a server (Live Server, GitHub Pages). "The store is a database": it vanishes on refresh. That is January's problem.

**Exit ticket.** Why does the total in `<aside>` update even though it is a different component?

**Facilitator notes.** The top bug today is opening `index.html` straight from disk: teach Live Server or `npx serve` early. Check mock data for real names or phone numbers; insist on fake data ("Student A", "Steel bottle, blue").

---

#### L3-C9-M7-S3 · Practice & Modify: The Same Idea in Svelte (React Stretch); Choose Your Track

**Objectives:** Students will be able to (1) build the menu card as a Svelte 5 component with props and `$state`, (2) compare Alpine and Svelte (build step, files, syntax), (3) choose and justify a track for their project.

**Remember Ring**
1. (1w) What does `Alpine.store` give you that `x-data` alone does not?
2. (4w) In your test log, what did "task success" mean?
3. (12w) What is the difference between an array and an object? Give one of each from your mock data.

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | The same menu card in Alpine, Svelte and React side by side. "Three dialects, one idea: data in, UI out." | G1 |
| 15 | Teach (PRIMM) | In the Svelte playground: **Predict** what `$derived` does; **Run**; **Investigate** `$props()`, `{#each}`, `onclick`. Then 3 minutes on what a build step and `npm run build` produce (`dist/`). | G1 |
| 20 | Guided build (Modify) | Everyone rebuilds their S1 card in Svelte in the playground, passing `name` and `price` as props from `App.svelte`, and adds `{#if qty >= 5}` for "Max 5". | G1 |
| 30 | Independent build | **Track choice.** *Alpine (default):* continue your project screens. *Svelte:* create a StackBlitz Vite + Svelte project and port your list screen. *React stretch (advanced, facilitator approval):* build `MenuCard` with `useState`. Everyone writes 3 lines in `DECISIONS.md`: "I chose ___ because ___; the trade-off is ___." **G2** for explanations. | G1 → G2 |
| 10 | Share & Reflect | Count per track; 2 students per track explain their choice. Exit ticket. | G1 |

```svelte
<!-- MenuCard.svelte (Svelte 5) -->
<script>
  let { name, price, veg = true } = $props();
  let qty = $state(0);
  let total = $derived(qty * price);
</script>

<article class="card">
  <h3>{name} <span class={veg ? 'dot veg' : 'dot nonveg'} aria-label={veg ? 'veg' : 'non-veg'}></span></h3>
  <p>₹{price} each</p>
  <button onclick={() => qty > 0 && qty--} aria-label="Remove one">−</button>
  <span aria-live="polite">{qty}</span>
  <button onclick={() => qty < 5 && qty++} aria-label="Add one">+</button>
  {#if qty >= 5}<small>Max 5 per order</small>{/if}
  <p>Total: ₹{total}</p>
</article>
```

```svelte
<!-- App.svelte -->
<script>
  import MenuCard from './MenuCard.svelte';
  const menu = [
    { id: 1, name: 'Samosa', price: 15, veg: true },
    { id: 2, name: 'Veg puff', price: 20, veg: true },
    { id: 3, name: 'Egg roll', price: 35, veg: false }
  ];
</script>

{#each menu as item (item.id)}
  <MenuCard name={item.name} price={item.price} veg={item.veg} />
{/each}
```

```jsx
// React stretch: MenuCard.jsx
import { useState } from 'react';

export default function MenuCard({ name, price }) {
  const [qty, setQty] = useState(0);
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>₹{price} each</p>
      <button onClick={() => setQty(q => Math.max(0, q - 1))}>−</button>
      <span>{qty}</span>
      <button onClick={() => setQty(q => Math.min(5, q + 1))}>+</button>
      <p>Total: ₹{qty * price}</p>
    </article>
  );
}
```

**Differentiation.** *Support:* stay on Alpine (no penalty; it is the default and fully meets the badge). *Stretch:* in Svelte, lift the cart total into `App.svelte` with a callback prop (`onadd`); in React, lift state with `onAdd`.

**Common misconceptions.** "React is better, so I must use it": the best tool is the one your team can explain line by line at the viva. "Svelte runs in the browser as written": it is compiled first. "`qty = qty + 1` updates the screen in React": you must call `setQty`.

**Exit ticket.** Name your track and one trade-off. In Svelte 5, which rune makes a variable reactive?

**Facilitator notes.** Steer about 70% of students to Alpine: it avoids npm installs on locked lab PCs and keeps January simple. Svelte/React students need StackBlitz or Node installed; check before approving. Tell them now that January teams will share **one** track.

---

#### L3-C9-M7-S4 · Practice & Modify: From Figma to Code (+ Digital Citizenship: Licensing)

**Objectives:** Students will be able to (1) extract design tokens from Figma into CSS custom properties, (2) build their first full screen to match the prototype, (3) choose correctly licensed fonts, icons and images and credit them.

**Remember Ring**
1. (1w) Which track did you choose and why?
2. (4w) What does a Figma colour style become in code? *(a CSS variable)*
3. (12w) What does `@media (min-width: 768px)` do, and why do we write mobile styles first?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | An (anonymised) student site using a paid font and an IPL team logo from Google Images. "Is this allowed? Who could complain?" | G1 |
| 10 | Teach | Figma Inspect: read colours, spacing, font sizes. Write `tokens.css` (`--color-primary`, `--space-2`, `--radius`, `--font-body`). Component inventory: list every Figma component and its code twin. | G1 |
| 18 | **Digital citizenship micro-lesson** | **Licensing for builders** (see §7.8). | G1 |
| 15 | Guided build | Write `tokens.css` from your Figma file and apply it to your components. Replace any unlicensed asset. Start `CREDITS.md`. | G1 |
| 24 | Independent build | Build screen 1 (list/home) close to Figma v2 at 360 px wide, then check at 768 px. **G2:** ask the Revonix Tutor to *review* your CSS for repeated values that should be tokens. Log it. | G1 → G2 |
| 8 | Share & Reflect | Side-by-side screenshot (Figma vs browser) posted to the class board. Exit ticket. | G1 |

```css
/* tokens.css : design tokens copied from Figma styles */
:root {
  --color-primary: #0f766e;   /* 4.5:1+ on white */
  --color-bg: #ffffff;
  --color-text: #1f2937;
  --space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px;
  --radius: 12px;
  --font-body: "Noto Sans", "Noto Sans Devanagari", system-ui, sans-serif; /* SIL OFL */
}
.card { padding: var(--space-3); border-radius: var(--radius); color: var(--color-text); }
.btn-primary { background: var(--color-primary); color: #fff; min-height: 44px; }
```

**Differentiation.** *Support:* a token template with the variable names listed. *Stretch:* add a dark theme by redefining tokens under `@media (prefers-color-scheme: dark)`.

**Common misconceptions.** "If it's on Google Images it's free": most images are copyrighted. "Credit makes anything legal": credit satisfies CC BY, not "All rights reserved". "Tutorial code is mine": check the licence; MIT requires keeping its notice. "AI images have no rules": the tool's terms apply, and you should label them as AI-generated.

**Exit ticket.** Name the licence of your font and your icon set. What does CC BY require you to do?

**Facilitator notes.** Many Figma files used community kits: check their licences too. `CREDITS.md` is a showcase requirement: no credits, no QR code on the showcase table.

---

#### L3-C9-M7-S5 · Create: Build the Screens, Navigate, Deploy (Mid-Point Peer Check)

**Objectives:** Students will be able to (1) build the remaining 3–5 screens with mock data, (2) add screen navigation (hash routes or `x-show`/`{#if}` views), (3) deploy the front-end and pass a peer check against the prototype.

**Remember Ring**
1. (1w) What does CC0 mean?
2. (4w) What is the "happy path" in your user flow?
3. (12w) What is the difference between `git add`, `git commit` and `git push`?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | Open a classmate's live URL on the projector phone: "Could a parent use this at the showcase without you?" | G1 |
| 8 | Teach | Two ways to switch screens: (a) `x-data="{ view: 'menu' }"` with `x-show`; (b) hash routing so the back button works (snippet). Deploy recap: Alpine → GitHub Pages (as in M1); Svelte/React → `npm run build`, then GitHub Pages via the official Actions workflow (set `base: '/repo-name/'` in `vite.config.js`) or the Revonix Netlify team. | G1 |
| 20 | Guided build | Add navigation for the happy path; commit with meaningful messages (`feat: cart screen`, `fix: total on empty cart`); deploy. | G1 |
| 15 | **Mid-point peer check** | A partner does the M6 core task on your **live** app while comparing it to Figma v2: mismatches, broken steps, keyboard-only pass (can you Tab to every button?). | G1 |
| 25 | Independent build | Fix the top 3 peer-check issues; finish screens; add empty and error states ("No lost items reported yet"). **G2** for debugging explanations, logged. | G1 → G2 |
| 7 | Share & Reflect | Post your live URL to the portfolio tracker. Exit ticket. | G1 |

```html
<!-- Simple hash router in Alpine: the browser back button works -->
<body x-data="{ view: location.hash.slice(1) || 'menu' }"
      @hashchange.window="view = location.hash.slice(1) || 'menu'">
  <nav><a href="#menu">Menu</a> <a href="#cart">Cart</a> <a href="#token">My token</a></nav>
  <section x-show="view === 'menu'">…menu list…</section>
  <section x-show="view === 'cart'">…cart…</section>
  <section x-show="view === 'token'">…token screen…</section>
</body>
```

**Differentiation.** *Support:* reduce scope to 3 screens (the core task only). *Stretch:* loading skeleton, `x-transition`, or a small Svelte store for the current view.

**Common misconceptions.** "Deployed = done": test the *live* URL on a phone; paths that work locally may 404 on GitHub Pages (case-sensitive filenames, wrong `base`). "`x-show` removes the element": it hides it; `<template x-if>` removes it.

**Exit ticket.** Paste your live URL. Which peer-check issue did you fix first, and why?

**Facilitator notes.** Freeze scope today; anything not in the prototype goes to the "Later" list (January backlog). Svelte/React deploys eat time: keep a working Alpine fallback copy for the showcase in case the build breaks.

---

#### L3-C9-M7-S6 · Polish & Showcase: Accessibility, Performance and Rehearsal

**Objectives:** Students will be able to (1) run Lighthouse and keyboard checks and fix top issues, (2) prepare a 2-minute design-to-code story, (3) rehearse and act on feedback.

**Remember Ring**
1. (1w) Why might a page that works locally 404 on GitHub Pages?
2. (4w) What were your persona's top 2 pain points?
3. (12w) What does an `alt` attribute do, and when should it be empty (`alt=""`)?

**Flow (85 min)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Remember Ring. | G1 |
| 5 | Hook | 20 seconds of a screen reader (NVDA/ChromeVox) on unlabelled icon buttons: "button, button, button." | G1 |
| 10 | Teach | Lighthouse (Accessibility ≥90; Performance on "Slow 4G"), Squoosh image compression, labels on icon-only buttons, visible focus styles. The **2-minute story**: problem quote → persona → test finding → live demo of the core task → what's next (January: real data). | G1 |
| 25 | Independent build | Fix Lighthouse and keyboard issues. Finish `README.md` (what, who, how to use, track, credits link) and an A5 "story card" with a QR code to the live URL. **G2** review allowed. | G1 → G2 |
| 25 | Guided build (rehearsal) | Rehearsal in fours: each presents 2 minutes; listeners practise with the guest feedback card and ask one tough question ("Why not just use WhatsApp?"). | G1 |
| 15 | Share & Reflect | **Team-formation interest form** for January ("Which 3 classmates' projects would you like to build with real data?"); showcase roles and photo-consent briefing. Exit ticket. | G1 |

**Differentiation.** *Support:* story-card template with sentence starters. *Stretch:* volunteer as showcase **host** or **tech crew** (projector, QR codes, timekeeping).

**Common misconceptions.** "A demo is a feature tour": tell the user's story and do one task. "Lighthouse 100 = accessible": automated tools catch only part of the issues; the keyboard and screen-reader checks still matter.

**Exit ticket.** Your Lighthouse Accessibility score before and after. Your showcase opening sentence.

**Facilitator notes.** Print the photo-consent list from enrolment records; students without photo consent wear a coloured lanyard and are never photographed. Confirm the showcase slot with the school (annual-day week). Test every live URL on the venue Wi-Fi and keep offline copies on laptops.

---

#### L3-C9-M7-S7 · Term 1 Showcase (Parents and Guests) + Badges

**Objectives:** Students will be able to (1) demo their front-end to an authentic audience, (2) answer questions about design decisions and code, (3) turn feedback into a January plan.

**Remember Ring** *(quick "pit-stop" before guests arrive)*
1. (1w) Your one-sentence problem statement.
2. (4w) One usability change and its evidence.
3. (12w) One thing your October API app taught you that this project could use.

**Flow (85 min): detailed timings in the run-sheet (§7.6)**

| Min | Segment | What happens | AI Gear |
|---|---|---|---|
| 5 | Warm-up | Pit-stop Remember Ring; laptops charged, URLs open, story cards on desks. | G1 |
| 10 | Hook (opening) | Student hosts welcome guests; 3-minute "From interviews to interface" journey; facilitator explains Gears 1–2 and the privacy rules (fake data, no surnames). | G1 |
| 45 | Showcase stations (independent) | Guests try the core task on each student's phone/laptop; students give the 2-minute story to every visiting group; guests fill Glow & Grow cards. Facilitators score the rubric and ask each student one "explain this line" question. Includes a 5-minute "tough question" spotlight. | G1 |
| 15 | Share & Reflect | Guests leave; students read feedback cards and write keep / change / add notes for January. | G1 |
| 10 | Badges and close | **Showcase Star** for all who presented; **Component Crafter** for those meeting the criteria (others get a catch-up checklist). Announce January teams and Supabase. | G1 |

**Differentiation.** *Support:* anxious students may pair-present or show a pre-recorded 60-second screen video followed by live Q&A. *Stretch:* present to the principal or the annual-day chief guest; invite the canteen staff or shopkeeper whose problem inspired a project.

**Common misconceptions.** "Parents will judge the code": they judge clarity and care, so tell the story. "Questions mean I failed": questions mean they are interested.

**Exit ticket.** From your feedback cards: one thing to keep, one to change, one to add in January.

**Facilitator notes.** Keep to the run-sheet. If the school wants a longer annual-day exhibition, reuse the same stations. Photograph feedback cards for portfolios (no guest names).

### 7.6 Term 1 Showcase run-sheet

**Before the day**

| When | Task | Owner |
|---|---|---|
| 2 weeks before | Book venue and date with the school coordinator, aligned with annual day; invite parents through the official school channel (no personal WhatsApp groups) | Lead facilitator |
| 1 week before | Print the photo/video consent list; lanyards for "no photo" students; invite note: "Photos only of students with consent; no surnames displayed" | Facilitator + coordinator |
| 3 days before | Test venue Wi-Fi with every live URL; offline copies on each laptop; extension boards; projector check | Tech-crew students + facilitator |
| 1 day before | Print story cards with QR codes, ~5 Glow & Grow cards per student, name tents (first name or pseudonym), station map | Students |

**On the day (85 minutes)**

| Clock | Segment | Detail |
|---|---|---|
| T−20 min | Setup | Stations in a U-shape; each laptop open on the core-task screen; a phone at each station for "try it yourself" |
| 0:00–0:05 | Pit-stop | Remember Ring; roles confirmed (2 hosts, 2 tech crew, 1 timekeeper) |
| 0:05–0:15 | Welcome + opening | Hosts greet; guests get feedback cards and the station map; 3-minute journey talk; facilitator explains AI and privacy rules in 2 minutes |
| 0:15–0:35 | Stations, round 1 | Guests visit 4–5 stations; bell every 8 minutes |
| 0:35–0:40 | Tough-question spotlight | 3 volunteers answer a live guest question at the projector ("What if 200 students order at once?") |
| 0:40–0:60 | Stations, round 2 | Remaining stations; facilitators finish rubric notes and line questions |
| 0:60 | Closing for guests | Thanks; one parent and one staff member share a Glow; January preview; guests leave |
| 0:60–0:75 | Student reflection | Read cards; keep / change / add notes |
| 0:75–0:85 | Badges | Showcase Star and Component Crafter; photos only of consenting students |

**After:** upload feedback-card photos and live URLs to portfolios; send the parent update (§7.10); form January teams from the interest forms (3–4 per team, same track, mixed skills; facilitator has the final say).

### 7.7 Monthly project brief and rubric

**Brief: "From Prototype to Interface."** Rebuild your November prototype as a working front-end using components (Alpine by default; Svelte or React by approval). Use mock JSON data, your Figma design tokens and licensed assets credited in `CREDITS.md`. Deploy it and present it at the Term 1 Showcase.

**Deliverables:** live URL; repo with ≥8 meaningful commits; ≥3 reusable components (or `Alpine.data` definitions) with state; mock JSON; `tokens.css`; `README.md`, `DECISIONS.md`, `CREDITS.md`; Lighthouse screenshot; story card; AI log.
**Gear:** G1 for PRIMM tasks and exit tickets; G2 for debugging and review (logged). No AI-written code.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Static page; components don't update | Core screen reactive; navigation or data loading broken in places | Core task works end-to-end on the live URL with mock data; empty and error states present | Plus filter/search or persisted state; works on a budget phone on slow 4G; no console errors |
| **Concept use** (components, state, data) | Copy-pasted markup; no state | Some state; repeated markup instead of loops/components | ≥3 reusable components; list rendered from JSON; shared state (store or props) used correctly; can explain each directive | Clean separation of data, state and view; derived values; reasoned `DECISIONS.md` |
| **Creativity / Design** | Doesn't match the prototype; inconsistent | Partly matches; hard-coded colours and sizes | Matches Figma v2 through design tokens; Lighthouse Accessibility ≥90; keyboard usable | Polished and distinctive; dark mode or bilingual labels; screen-reader tested |
| **Process** | Few commits; no README | Commits with vague messages; partial docs | ≥8 meaningful commits; README, CREDITS, DECISIONS complete; peer-check fixes made | History tells the story; acts on showcase feedback; helps peers debug |
| **Responsible AI and licensing** | Unlicensed assets; AI use unlogged | Some credits missing; thin AI log | All assets licensed and credited; G2 use logged with what changed | Explains licence choices; critically evaluates AI explanations (catches a wrong one) |

### 7.8 Digital citizenship micro-lesson (S4, 18 min): Licensing for Builders

**Big idea:** everything online is owned by someone until a licence says otherwise.

1. **(4 min) Sort it.** Cards: a Google Fonts font, a Bollywood movie poster, a Lucide icon, an Unsplash photo, a Stack Overflow snippet, an IPL team logo, an AI-generated image, a classmate's Figma component. Groups sort them into "use freely", "use with credit/notice", "ask permission / don't use".
2. **(6 min) The licence ladder.** Public domain / CC0 (no conditions) → MIT / ISC / SIL OFL (keep the licence notice) → CC BY (credit the creator) → CC BY-NC / BY-SA (extra conditions) → All rights reserved (permission needed). In India the Copyright Act, 1957 protects creative work automatically, without registration. Trademarks (team logos, brand names) are separate: never use them as if you were the brand.
3. **(5 min) Audit.** Each student lists every asset in `CREDITS.md`: name, source URL, licence, how it is used.
4. **(3 min) Your own work.** In March you will choose a licence for your own repo (MIT for code, CC BY for your case study) so others can learn from it and credit you.

### 7.9 Skill Badge: **Component Crafter** (Skill Badge 7 of 8) + term badge *Showcase Star*

**Component Crafter:** (1) the prototype's core task rebuilt as a live front-end; (2) ≥3 reusable components with state and list rendering from mock JSON; (3) design tokens from Figma; (4) `CREDITS.md` with every asset licensed; (5) passes a 2-minute "explain this line" check; (6) Proficient or above on ≥3 rubric rows.
**Showcase Star:** presented at the Term 1 Showcase (in person, or a recorded demo plus live Q&A for an approved absence).

### 7.10 Parent update (send after S7)

> Thank you for supporting our Term 1 Showcase. This month your child turned the app they designed in November into a real, working web page built from "components", the reusable building blocks professional developers use. They wrote the code themselves; AI was used only as a tutor that explains, and every use is logged. Ask them: *"What is a component, and what did a guest suggest at the showcase?"* In January they join a team to connect the app to a real database with logins.

### 7.11 Facilitator tips and troubleshooting

| Problem | Fix |
|---|---|
| Alpine does nothing | Check `defer`; check the CDN loaded (Network tab); make sure the `alpine:init` listener comes **before** the Alpine script; look for a syntax error inside an `x-data` string (console). |
| `fetch('menu.json')` fails | Page opened from `file://`. Use Live Server / `npx serve` or the GitHub Pages URL. Check filename case. |
| `npm` blocked on lab PCs | Svelte/React students use StackBlitz; if StackBlitz is blocked too, move them to Alpine for this month (no penalty). |
| Vite app is blank on GitHub Pages | Missing `base: '/repo-name/'` in `vite.config.js`, or `dist` not deployed. Use the Pages Actions workflow or the Revonix Netlify team. |
| A student pastes AI-written components | The line check catches it. Ask them to rebuild the component live with you, and have a private G2 conversation; no public shaming. |
| Showcase Wi-Fi fails | Offline copies (Alpine + local JSON run without internet); facilitator hotspot for QR demos only. |
| Winter break right after the showcase | Optional async "Holiday 3": fix 3 issues from feedback cards; no new features. North-India centres usually restart mid-January, so plan January as 3 sessions a week for 2 weeks if needed (agree with the school). |

---

## Month 8 — January: Backend-as-a-Service with Supabase (Team Sprint)

**Sessions:** 8 × 85 min (teams of 3-4; Scrum-lite with GitHub Issues and Projects)
**Driving question:** *"How does an app remember things for everyone, not just for me, and who is allowed to see or change them?"*

- **Outcomes.** Students will be able to: (1) **model** data as tables, rows and relations (bridge from CBSE IT-402 databases) and create them in Supabase; (2) **build** sign-up, login, logout and CRUD with the `supabase-js` client, protected by Row Level Security (RLS); (3) **run** a one-week sprint as a team: backlog, Issues, standups, pull requests, a sprint review.
- **Standards.** CSTA 3A-DA-09/10 *(verify codes)* (data organisation), 3A-NI-04/05 (security), 3A-AP-19 (collaborative development), 3A-IC-26 (privacy). CBSE IT-402 database and data-entry units; AI-417 data ethics. Radar: Coding, CT, Communication.
- **Materials.** One Supabase project per team (free tier, set up by the facilitator under the school org; students join as developers; **only the public anon key appears in client code; the service-role key is never given to students**). Starter `revonix-c9-fullstack-starter` (Vite-free, CDN `supabase-js@2` plus Alpine); a per-project schema card for the bank (canteen, lost and found, tutoring, library...); GitHub Project board template; seed CSV with fake data; offline fallback: Supabase CLI local stack or `localStorage` mock behind the same function names.
- **Vocabulary.** backend · BaaS · table · row · column · primary key · foreign key · relation · CRUD · authentication vs authorisation · session · Row Level Security (RLS) · policy · anon key vs service-role key · realtime · Scrum-lite · backlog · sprint · standup · user story · pull request · merge conflict.
- **Digital citizenship micro-lesson (S4, 15 min): "Whose Data Is It? DPDP and Your Users."** Students list every field their app collects and mark each *needed / nice-to-have / remove*. Learn the DPDP Act basics (consent, purpose, minimum data, a child's data needs a parent's consent). Rules for Class 9: pseudonyms or school IDs, no phone or address, no minors outside our group in the database, a delete-my-data path. Close: write a 3-line privacy note for your app.
- **Skill Badge: Full-Stack Builder (8 of 8).** Team app with working auth (sign up, log in, log out) and CRUD on a Supabase table with RLS policies on.
- **Parent update.** "This month your child's team connected their app to a real online database with logins, the same building blocks used by working developers. They practised teamwork with task boards and code reviews. Their app uses only made-up or pseudonymous data. Ask: *'Who can see your data in the app, and how did you stop others from changing it?'*"
- **Troubleshooting.**
  - Insert returns empty or 401/403: RLS is on with no policy; add the policy and re-test in the Table editor.
  - "Invalid API key": mixed up project URL and anon key, or a trailing space in the copy.
  - Two students overwrite each other's work: branch per Issue, small PRs, pull before pushing.
  - Supabase blocked on lab network: offline mock with identical function names; switch the import when the network returns.

### Session plans

| Lesson ID | Objective | Flow (85 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **L3-C9-M8-S1** | Choose a project, form roles, write user stories | 5 Remember Ring (G1: Jan 1w winter-break recall, 4w Figma prototype, 12w fetch) · 15 Hook: demo a finished canteen app with login; "what must the server remember?" · 15 Teach: Scrum-lite roles, user stories ("As a student I want to..."), MoSCoW · 35 Team: pick a bank project from the best November prototypes, write 8-10 user stories as GitHub Issues, set labels · 10 Backlog share and vote · 5 Log | *Support:* story templates. *Stretch:* add acceptance criteria to each story. | Write one user story and its done-test for your app. |
| **L3-C9-M8-S2** | Design tables and relations; create them in Supabase | 5 Remember Ring · 10 Hook: unplug the lights, only the spreadsheet survives; why a database · 15 Teach: tables, PK/FK, one-to-many, types; draw an ER sketch for the canteen (`menu`, `orders`, `order_items`) · 35 Team: ER sketch on paper, then create tables in the Table Editor and seed CSV rows · 10 Cross-team ER review · 10 Tutor window (G2): "Is my relation one-to-many? Explain, don't draw it." Log | *Support:* partially filled schema card. *Stretch:* add a status enum and timestamps. | Which column links `orders` to the `menu`, and why is it a foreign key? |
| **L3-C9-M8-S3** | Read data and create rows from the front-end | 5 Remember Ring · 10 PRIMM Predict: 6 lines of `supabase.from('menu').select('*')` (G1) · 15 Teach: client init, `select`, `insert`, `async` errors `{ data, error }` · 35 Build: list rows on the page (reuse M5 render and error states); add a form that inserts a row · 10 Pair test with DevTools Network · 10 Standup | *Support:* working `select` snippet to modify. *Stretch:* filter and order results. | What does `error` contain when an insert fails, and what do you show the user? |
| **L3-C9-M8-S4** | Sign up, log in, log out; privacy by design | 5 Remember Ring · 15 Micro-lesson: Whose Data Is It? · 15 Teach: authentication vs authorisation, sessions, email+password, password rules, never store passwords yourself · 35 Build: sign-up, log-in, log-out buttons; show the user's pseudonym; hide actions when logged out · 10 Security quick-check by a peer · 5 Log | *Support:* auth snippet with TODOs. *Stretch:* magic-link login. | Name one thing a logged-out visitor must not be able to do. |
| **L3-C9-M8-S5** | Update and delete, and protect rows with RLS | 5 Remember Ring · 15 Teach: `update`, `delete`, `eq`; Row Level Security: "a row is only visible to its owner" · 10 Demo: break the app by editing someone else's row, then fix it with a policy `auth.uid() = user_id` · 40 Team build: owner column, enable RLS, write select/insert/update/delete policies, test with two accounts · 10 Tutor window (G2): "Why does RLS return 0 rows? Hint only." · 5 Log | *Support:* policy templates. *Stretch:* staff role policy (e.g. canteen staff see all orders). | What does RLS do that hiding a button in the UI does not? |
| **L3-C9-M8-S6** | Core feature sprint with pull requests | 5 Standup (done/next/blocked) · 10 Teach: PR checklist; reviewing a teammate's database code · 55 Build: each person takes an Issue on a branch; open PRs; two peer reviews per PR; merge to `main` · 10 Test: whole-team run-through with two accounts · 5 Update the board | *Support:* pair programming within team. *Stretch:* add a realtime subscription (e.g. "token ready"). | Which PR taught you something from a teammate's review? |
| **L3-C9-M8-S7** | Test, fix and deploy | 5 Standup · 10 Teach: test plan (happy path, empty, error, two users), accessibility pass on forms · 45 Build: fix top bugs by priority label; add loading/error/empty states; deploy to GitHub Pages or Netlify (Supabase URL and anon key only) · 15 Cross-team bug bash: break another team's app, file Issues · 10 Plan M9 | *Support:* facilitator-led deploy checklist. *Stretch:* Lighthouse accessibility 90+ on login page. | Which bug from the bug bash do you fix first, and why? |
| **L3-C9-M8-S8** | Sprint review, retrospective and badge | 5 Warm-up (G1) · 30 Sprint review: each team demos login and CRUD live, with explain-it on a line · 15 Retrospective: Start / Stop / Continue on the board · 15 Individual explain-it viva (3 lines each, G1) · 15 Badge decisions; Issues carried into M9 backlog · 5 Close | *Support:* scripted demo steps. *Stretch:* explain RLS to a visitor in 60 seconds. | One thing our team should keep, and one thing to change before Demo Day. |

### Monthly project brief: "Full-Stack Team App (v1)"

In teams of 3-4, turn your best November prototype into a working app: pages from your December components, tables in Supabase, working sign-up and log-in, at least one full CRUD flow, and RLS policies. Deliver: deployed URL, repo with 15+ commits across all members, GitHub board with closed Issues, privacy note, `ai-log.md` per student. Fake or pseudonymous data only; Gear 2 only.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Cannot log in or save data | Login or CRUD works, not both | Login, full CRUD and RLS work for two accounts | Realtime or roles work; handles errors gracefully |
| **Concept use** (tables, auth, RLS, async) | Data hard-coded in the page | Tables exist; no relations or policies | Sensible tables/relations; policies match user stories; keys used correctly | Justifies schema choices; tests policies; explains authentication vs authorisation |
| **Creativity / Design** | Unstyled; unclear flow | Consistent styling; some screens off-prototype | Follows the tested prototype; clear states and feedback | Improves on the prototype based on user testing evidence |
| **Process** (teamwork, privacy) | One person commits; no board | Board exists; uneven contribution | Issues, branches, PRs and standups; fair split; privacy note | Evidence of reviews improving code; retrospective actions followed |
| **Responsible AI use** | AI-written code or log missing | Log vague | Log complete; passes explain-it test | Records where the Tutor was wrong and how it was checked |


---

## Month 9 — February: Ship & Demo Day + Creator-9 Certification

**Sessions:** 7 × 85 min (Demo Day in S7; S1-S6 are the build, polish and viva-prep sprint; badge catch-up window runs through the month)
**Driving question:** *"Can a stranger use what we built, and can each of us explain every part of it?"*

- **Outcomes.** Students will be able to: (1) **ship** a deployed full-stack app with auth, live data, tested accessibility and a clear README; (2) **explain and modify** their own code live ("walk me through it" plus a small change on request); (3) **present** the product story to an authentic audience and respond to feedback.
- **Standards.** CSTA 3A-AP-17/23 *(verify codes)* (decompose, test, refine), 3A-AP-21 (usability), 3A-IC-24/26 (access, privacy). CBSE AI-417 Part A communication and the viva format; IT-402 digital documentation and presentation. Radar: Coding, Communication, Design, Entrepreneurship.
- **Materials.** Team repos from M8; Lighthouse; WAVE or axe extension; Demo Day kit (projector, QR sheet to live URLs, feedback cards, judges' rubric sheets, name tents with first names or pseudonyms, laptop chargers); recorded fallback demo per team; certificate templates (Open Badges 3.0 issuing under the Revonix account). Supabase seeded with fake data and a reset script.
- **Vocabulary.** release · bug triage · severity vs priority · regression · smoke test · Lighthouse · accessibility audit (WCAG AA) · README · demo script · walkthrough · live modification · viva · rubric · portfolio.
- **Digital citizenship micro-lesson (S4, 15 min): "Accessibility Is a Right, and Open Source Is How We Share."** Use a screen reader on one student page for 3 minutes; list barriers (no alt text, low contrast, keyboard traps). Then: choose an open licence for your repo (MIT for code, CC BY for your case study), credit your sources, and know what a README must say so a stranger can run your app.
- **Skill Badge:** none new. M9 awards the term badge **Capstone Complete** (deployed team app + oral "walk me through it" + live modification) and is the **catch-up window** for any of the 8 Skill Badges still missing.
- **Parent update.** "Next week is Demo Day, where your child's team shows its working app to parents and guests. Every student will explain their own code and make a small live change on request; this shows the work is theirs. Ask: *'What part did you build, and what did the viva teach you?'* Please come, or ask for a recorded demo and Q&A if you cannot."
- **Troubleshooting.**
  - Deploy works locally, fails online: check Supabase URL and anon key in the build, relative paths, and CORS site-URL setting in Supabase Auth.
  - A teammate is absent or silent: agree roles in S1; the viva is individual, so every member must understand every layer at a basic level.
  - Demo Day network fails: run the recorded demo plus offline mock (`localStorage` behind the same functions).
  - Anxiety about the viva: practise in pairs with the 5 standard questions; the live modification is small by design.

### Session plans

| Lesson ID | Objective | Flow (85 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **L3-C9-M9-S1** | Plan the ship: scope, backlog triage, definition of done | 5 Remember Ring (1w sprint review, 4w RLS, 12w fetch states) · 10 Hook: show last year's launch-failure story (no tests, no error text) · 15 Teach: severity vs priority, scope cut, Definition of Done checklist · 40 Team: triage open Issues, cut features, assign owners, write the "Demo script" skeleton · 10 Standup per team · 5 Log | *Support:* DoD checklist. *Stretch:* add a "known limitations" section. | Which feature will you cut, and why is that the right call? |
| **L3-C9-M9-S2** | Finish core features and fix top bugs | 5 Standup · 10 Teach: smoke test of the 5 flows (sign up, log in, create, edit, delete) · 55 Build sprint on assigned Issues; PRs with peer review · 10 Smoke test the whole app · 5 Update board | *Support:* paired debugging. *Stretch:* add realtime or an admin view. | What was your highest-severity bug and how did you confirm it was fixed? |
| **L3-C9-M9-S3** | Accessibility, performance and UX polish | 5 Standup · 10 Teach: Lighthouse and WAVE; contrast, alt text, labels, focus order · 50 Audit and fix: run Lighthouse (target Accessibility 90+), fix 5 issues, test with keyboard only · 10 Peer usability test: one classmate completes the core task, no help · 10 Record results in README | *Support:* fix-list from audit. *Stretch:* test with a screen reader. | Name a barrier you fixed and who it helps. |
| **L3-C9-M9-S4** | README, licence and open-source habits | 5 Standup · 15 Micro-lesson: Accessibility and Open Source · 15 Teach: README structure (what, who for, how to run, data and privacy, credits, licence) · 40 Write README, add LICENSE, `CREDITS.md`, screenshots with alt text; a stranger test: another team follows it · 10 Fix gaps | *Support:* README template. *Stretch:* add a CONTRIBUTING note and issue templates. | One thing missing in your README that a stranger would need. |
| **L3-C9-M9-S5** | Demo script and viva practice | 5 Standup · 15 Teach: 3-minute story arc (problem, users, demo, tech, what we learned); the 5 viva questions: *What does this line do? Why is it here? What breaks if I change it? How is data protected? What did you learn?* · 45 Rehearse: team demo to a rotating panel; each student answers 2 viva questions on a random file (G1) · 10 Live modification practice (change a label, add a field, flip a sort order) · 10 Feedback via Glow & Grow | *Support:* viva question cards with model answers. *Stretch:* handle a curveball ("what if 1000 users sign up?"). | Which of the 5 viva questions is hardest for you, and what will you review? |
| **L3-C9-M9-S6** | Dress rehearsal, catch-up and freeze | 5 Standup · 40 Full dress rehearsal on the Demo Day run-sheet (timings, tech check, fallback video) · 25 Badge catch-up clinic: students missing a badge fix criteria with facilitator and peers; or finish the viva · 10 Code freeze: tag `v1.0`, lock `main`, final deploy · 5 Logistics | *Support:* checklists. *Stretch:* mentor a team needing catch-up. | Is your `v1.0` URL working on a phone? Show it. |
| **L3-C9-M9-S7** | Demo Day, vivas and certification | 5 Set-up and tech check · 55 Demo Day per the run-sheet below · 15 Individual viva and live modification (during the gallery; facilitators and a guest judge) · 10 Awards, certificate announcements, Glow & Grow, close | *Support:* pair-present, recorded fallback. *Stretch:* present to the principal or a local developer. | One thing a guest said that changed how you see your app. |

### Demo Day run-sheet (85 min)

| Time | Segment | Notes |
|---|---|---|
| T-30 | Tech check | Wi-Fi, projector, QR codes, each team's live URL and fallback video; fake-data reset script run |
| 0-5 | Welcome | Student host; the year's through-line; Gears 1-2 and privacy rules (fake data, first names only) |
| 5-35 | Team pitches | 6 teams × 5 min: 3-min demo, 2-min Q&A; timekeeper holds up cards; every member speaks |
| 35-60 | Gallery stations | Guests try each app on a phone/laptop; teams hand out feedback cards (Glow & Grow); judges score the capstone rubric |
| 60-75 | Vivas | Facilitator or guest picks 3 lines per student: explain-it questions plus one live modification (about 2.5 min each, three tables at once) |
| 75-85 | Awards and close | *Capstone Complete* announcements; Bronze/Silver/Gold previewed; feedback cards collected (no guest names recorded) |

### Monthly project brief: "Full-Stack Team Web App (Ship)"

Ship the team app: v1.0 deployed, login plus live data, README with licence and credits, accessibility audit at Lighthouse 90+ (target), privacy note, and a 3-minute demo. Individually: pass the viva (explain any 3 lines) and one live modification. Gear 2 only; AI log complete.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (works for a stranger) | Not deployed or login broken | Deployed; some flows fail | Deployed; login, CRUD and RLS work on phone and laptop | Handles edge cases; realtime or roles; clear errors |
| **Concept use** (viva) | Cannot explain own code | Explains the UI but not data or auth | Explains 3 chosen lines and one data flow; makes the live change | Explains design trade-offs and security choices; makes the change cleanly |
| **Creativity / Design** | Inconsistent; no user focus | Follows prototype loosely | Consistent, accessible, tested with at least one user | Evidence of design iteration; polished micro-interactions |
| **Process and communication** | No README; little teamwork | README partial; uneven demo | Complete README and credits; fair contribution; clear 3-min story | Teaches the audience something; thoughtful answers to a curveball |


---

## Month 10 — March: Reflect & Level Up (Light): Case Study and Class 10 Preview

**Sessions:** 4 × 85 min (light month; exam season, so no new tools and little homework)
**Driving question:** *"What did I really learn this year, and how do I show it to someone who has never met me?"*

- **Outcomes.** Students will be able to: (1) **write** a portfolio case study (problem, process, evidence, outcome, reflection) for the team app; (2) **curate** a portfolio site with licensed, privacy-safe work; (3) **try** a facilitator-led preview of AI writing code (Gear 3) and judge it using what they know.
- **Standards.** CSTA 3A-AP-23 *(verify codes)* (document decisions), 3A-IC-25/26 (impact, privacy). CBSE AI-417 Part A employability and Unit 1 Ethics; IT-402 digital documentation. Radar: Communication, AI, Design.
- **Materials.** Portfolio repo from M2; case-study template (below); screenshot and annotation tool (Figma or browser); badge and certificate list; one projector; the Gear 3 preview uses the Revonix AI Gateway **facilitator profile on the projector only** (students do not get Gear 3 access in Class 9).
- **Vocabulary.** case study · evidence · reflection · impact · metric · trade-off · portfolio · alt text · Gear 3 · specification (spec) · prompt · code review of AI output.
- **Digital citizenship micro-lesson (S2, 15 min): "Your Digital Footprint and Your Portfolio."** Audit the portfolio for personal data (surnames, school ID, location in screenshots, other minors' faces, user names in feedback). Decide what goes public, unlisted or private. Add image credits and alt text. Close: ask for consent before showing anyone else's words or face.
- **Skill Badge:** none new (M10 is a second chance for any missing M1-M8 badge; certificate decisions are confirmed here).
- **Parent update.** "This month your child wrote a case study of their team app and updated their portfolio website, and saw a demonstration of AI writing code, which they will learn to use responsibly in Class 10. Please help them choose which work is public. Ask: *'Which part of your case study are you proudest of?'* Certificates will be shared with you at year-end."
- **Troubleshooting.**
  - Blank page syndrome: use the headline prompts ("We wanted to... so we... which showed...") and a timer.
  - Team member's contribution unclear: each student writes "my part" from the Git log and Issues; no credit claims without evidence.
  - Pressure from exams: sessions can be done on paper first; the site update is a pull request, not an overnight build.

### Session plans

| Lesson ID | Objective | Flow (85 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **L3-C9-M10-S1** | Reflect on the year and plan a case study | 5 Remember Ring (G1: 12w and further back: git init, a flex layout, first fetch) · 15 Hook: "Timeline of your year": place 8 sticky notes (one per month) on a wall, mark highs and lows · 15 Teach: case-study structure: *Problem, Users, Process, Evidence, Outcome, What I'd do differently* · 40 Plan: outline with screenshots, metrics (users tested, Lighthouse score, commits) and one quote from a user · 10 Pair share (Glow & Grow) | *Support:* sentence-starter template. *Stretch:* add a "decision log" of 3 trade-offs. | Write the one-sentence problem your team solved, and for whom. |
| **L3-C9-M10-S2** | Write and design the case study; audit privacy | 5 Remember Ring · 15 Micro-lesson: Digital Footprint and Your Portfolio · 50 Write: draft in Markdown, add annotated screenshots with alt text; Tutor (G2) may give feedback on clarity ("Which paragraph is unclear? No rewriting.") and is logged · 10 Peer review via Issue · 5 Revise plan | *Support:* paragraph-by-paragraph prompts. *Stretch:* produce a 60-second screen-recorded walkthrough. | One item you removed or blurred from your case study, and why. |
| **L3-C9-M10-S3** | Publish the portfolio; Class 10 AI preview (Gear 3 demo) | 5 Remember Ring · 30 Portfolio: add case study page to the M2 site, link live apps, Lighthouse check, choose licence, merge PR · 10 Teach: what changes in Class 10 (Gear 3, AI Gateway, specs first) · 30 Facilitator-led demo on projector: the class dictates a *spec* for a small feature of someone's app; the AI writes code; students review it for bugs, security and clarity, then run the explain-it test on it · 10 Debrief: what would you still need to know to trust this code? | *Support:* spec frame (inputs, outputs, edge cases). *Stretch:* find an issue in the AI code before it is run. | Name one thing AI got right and one you would double-check. |
| **L3-C9-M10-S4** | Certification, gallery and bridge to Class 10 | 5 Warm-up (G1) · 30 Portfolio gallery walk with Glow & Grow, 3 stations each · 20 Badge and attendance check; catch-up of unfinished badges; certificate tier decisions recorded · 20 Bridge: Class 10 preview (April start, AI Product Builder, capstone doubles as CBSE 417 project); students write an intention letter to their future selves · 10 Celebration and close | *Support:* pair for the letter. *Stretch:* mentor a Class 8 student for 10 minutes. | One goal for Class 10 and one habit from Class 9 you will keep. |

### Monthly project brief: "Portfolio Case Study"

Publish a case study page for the team app, linked from your portfolio: the problem and users, three key decisions with evidence (interview quote, test result, Lighthouse score, commit), your own contribution, a licence, credits and "what I'd do differently". Include a privacy-safe screenshot gallery with alt text. Gear 2 may give clarity feedback only; no AI-written text or code.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (published and complete) | Not published or sections missing | Published; some sections thin | All sections present; links work; Lighthouse accessibility 90+ | Includes live demo, short video or metrics that show impact |
| **Reflection and evidence** | Opinions only | Some evidence, little analysis | Claims backed by evidence from the year; honest about failures | Compares options, quantifies results, names trade-offs |
| **Communication and design** | Hard to follow | Readable; inconsistent layout | Clear story arc; consistent with portfolio design tokens; alt text | Memorable voice; writes for two audiences (parents and developers) |
| **Responsible AI and privacy** | Personal data exposed; no AI disclosure | Mostly private; AI use vaguely stated | Privacy audit done; credits complete; AI use disclosed | Documents choices on consent, licence and where AI helped or failed |

---

## Year-End: Certification, Capstone Rubric, Portfolio and Bridge to Class 10

### 1. Creator-9 certification (Bronze / Silver / Gold)

**Eligibility for any tier:** attendance of at least 75%, at least 6 of the 8 Skill Badges, the term badge *Capstone Complete* (M9) and a published portfolio (Framework §5). Certificates are Open Badges 3.0 (verifiable).

| Tier | Meaning | Requirements (on top of eligibility) |
|---|---|---|
| **Bronze** | Meets | Capstone rubric Proficient on at least 2 of 4 criteria, none Beginning; passes the viva |
| **Silver** | Strong | Capstone Proficient on all 4 criteria (or Advanced on 2); at least 7 Skill Badges; Responsible AI row Proficient or above in at least 8 projects |
| **Gold** | Outstanding | Capstone Advanced on at least 3 criteria, including Concept use; all 8 badges; plus an **external audience** (e.g. Demo Day judge, shopkeeper, or school leadership) who signed an endorsement or feedback form; the portfolio case study is Advanced |

Students who fall short get an individual **improvement plan** with a re-viva date (not a fail); the tier can be upgraded within one term.

### 2. Capstone rubric (team app plus individual viva)

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (deployed login plus live data) | Not deployed or login broken | Deployed; some flows fail or data not saved | Deployed; sign-up, log-in, CRUD and RLS work for two accounts on phone and laptop | Edge cases, realtime or roles; clear error handling |
| **Concept use** (stack understanding) | Cannot explain own code | Explains the UI but not data or auth | Explains the front-end to database flow; correct use of auth and RLS | Justifies architecture choices; spots security trade-offs |
| **Creativity / Design** | No user focus | Loosely follows prototype | Consistent, accessible, tested with users | Visible iteration from user evidence; delightful and inclusive |
| **Process and collaboration** | One contributor; no board | Board exists; uneven work | Issues, branches, PRs; fair split; retrospective | Reviews improve code; team practices show leadership |

**Explain-your-code viva (individual, 5-6 min, Gear 1).** A facilitator (and a guest judge when available) picks 3 lines or a function the student claims to have written, then asks:
1. *What does this line do?* 2. *Why is it here, and what else could you have done?* 3. *What breaks if I change X?* 4. *Where does the data go and who can see it?* 5. *Make this small change live* (e.g. change a label, sort order or add a field).

Scored **Beginning** (cannot explain), **Developing** (explains what, not why), **Proficient** (explains what and why and makes the change), **Advanced** (also predicts consequences and security implications). A student who cannot explain a part of their repo re-does that part in Gear 1 and re-sits the viva; unexplained AI-written code is treated as a learning issue first.

### 3. Portfolio checklist

- [ ] Portfolio site live (semantic, responsive, Lighthouse accessibility 90+)
- [ ] Wallet Project page, Study Buddy, City Dashboard and Refactor PR linked (M1-M5)
- [ ] November Figma prototype with research summary and 3 documented changes
- [ ] December component front-end with `CREDITS.md`
- [ ] Capstone team app: live URL, repo, README, licence, privacy note
- [ ] Case study page (problem, evidence, own contribution, reflection)
- [ ] Skill Badge list and certificate tier
- [ ] Every page free of surnames, school ID, location and other minors' faces
- [ ] AI-use statement and `ai-log.md` summaries across projects
- [ ] One user testimonial or feedback quote with consent

### 4. Bridge to Class 10: AI Product Builder

Class 10 (board calendar, April start) moves from Gears 1-2 to **Gear 3**: students write a specification, AI writes code, and they must still pass a spot oral check on any line. They will use the **Revonix AI Gateway** (server-held keys, quotas, safety layer) to build AI tools. Class 9 skills that transfer directly: `fetch` and `async/await` (calling the gateway), Supabase (storing results and RAG data), reading and refactoring code (reviewing AI output), user research and Figma (the capstone problem brief), the explain-it test (the viva). The Class 10 capstone doubles as the **CBSE 417 project** (SDG-linked, with at least five portfolio activities and a viva). Students bring: a live portfolio, a deployed full-stack app, and a problem they care about.
