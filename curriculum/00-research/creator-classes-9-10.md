# Research Brief: CREATOR Level (Classes 9–10, ages ~14–16)

**Level promise:** full websites, AI-powered apps built on APIs, product design. **Visible output:** a real app or tool that solves a school or local problem, used by real people.
**Entry profile:** HTML/CSS/basic JS, MIT App Inventor, Arduino/IoT basics (Classes 6–8).
**Research date:** October 2026. Items marked *(verify)* need a re-check before content is locked.

---

## 1. Executive summary

1. **The school boards leave a gap we can fill.** CBSE's two Class 9–10 tech skill subjects teach *about* AI (417) and office productivity (402). Neither teaches building and shipping web software, product design, or calling AI models from code. Revonix should own that gap and avoid re-teaching board content.
2. **Board pressure is real and now spans two windows.** From 2026, Class 10 sits a compulsory board exam in February–March and an optional improvement exam in May. Class 10 Revonix work should peak from July to November, pause or go light from December to March, and end with a showcase in April or May.
3. **Students must not hold their own LLM API keys.** Google's Gemini API terms require users to be 18+ and forbid apps "directed towards or likely to be accessed by" under-18s. Consumer terms for Claude.ai are also 18+. OpenAI's terms allow ages 13–17 with parental permission. Revonix should run one org-owned **AI gateway/proxy** that students call. This fixes compliance, key leakage and cost at the same time.
4. **Teach fundamentals *with* AI assistants, not instead of them.** Use a staged-permission model: no AI for core drills, then AI as a tutor that explains, then AI as a pair programmer whose code students must explain line by line before it is accepted.
5. **Class 9 = web builder + product designer. Class 10 = AI app maker + shipper.** Each year ends in a deployed product that real users have tested.

---

## 2. Standards alignment

### 2.1 CBSE Artificial Intelligence (Code 417), the skill subject many of our students will also take

| | Class IX (2025-26/2026-27) | Class X (2026-27) |
|---|---|---|
| Part A (10 marks) | Employability skills: communication, self-management, ICT, entrepreneurial, green | Same, level II |
| Part B units | 1. AI Reflection, Project Cycle & Ethics · 2. Data Literacy · 3. Math for AI (Statistics & Probability) · 4. **Introduction to Generative AI** · 5. Introduction to Python | 1. Revisiting AI Project Cycle & Ethical Frameworks · 2. Advanced Concepts of Modeling · 3. Evaluating Models · 4. Statistical Data (Orange, no-code) · 5. Computer Vision (Teachable Machine/Orange) · 6. NLP (sentiment analysis in Orange) · 7. Advance Python (Jupyter, NumPy, Matplotlib, CSV) |
| Practical/project (50 marks) | Python program file; AI project | Practical file of ≥15 programs; **SDG-linked project** (e.g. penguin species prediction, coral bleaching CV, sentiment analysis); portfolio of ≥5 activities (hackathons, AI fests, competitions); viva |

**Implications:**
- 417 is conceptual and no-code first, with Python limited to lists, loops, NumPy and charts. It never touches web apps, APIs, deployment or UX. **Do not re-teach** the AI project cycle, confusion matrices or Orange workflows. **Reference** them instead, e.g. "you met the AI Project Cycle in school; now we ship one."
- **Strong complement:** a Revonix Class 10 capstone can serve as the student's 417 project and portfolio evidence (it is SDG-linked, has a viva-style demo and counts as a hackathon entry). Tell parents this explicitly, because it reduces the sense that Revonix competes with boards for time.
- The Class 9 "Introduction to Generative AI" unit covers tools, benefits, limits and ethics as a user. Revonix moves students from *users* to *builders* of GenAI features.

### 2.2 CBSE Information Technology (Code 402)

- Class IX: IT-ITeS intro, data entry and keyboarding, digital documentation, spreadsheets, presentations.
- Class X (2026-27 curriculum): digital documentation (advanced), spreadsheets (advanced), **database management (LibreOffice Base)**, and workplace health/safety/security. The older "Web Applications and Security" unit still appears in the detailed list. *(verify which version your schools follow)*
- **Implication:** 402 teaches tables, queries and forms in LibreOffice Base. Revonix can build on this by mapping "tables → Supabase/Firebase collections" in one bridging lesson. There is **no overlap** with real web development.

### 2.3 NEP 2020 and NCF-SE 2023

NEP 2020 calls for vocational and skill exposure from Class 6, coding from the middle stage, and project-based, experiential learning. It also ties assessment to competencies rather than rote learning. Skill subjects (417, 402, etc.) are the board's vehicle for this. Revonix's portfolio and demo-based assessment fits NEP language. Use NEP terms such as "experiential", "competency-based", "360° holistic progress card" and "local problem solving" in parent and school communications.

### 2.4 CSTA K-12 Standards, Level 3A (grades 9–10)

Map Revonix outcomes to these strands. The 2017 standards are being revised, and Code.org already cites "2026 CSTA Standards" for middle school. *(verify 3A codes against the new release)*

| CSTA strand | 3A expectation (paraphrased) | Revonix evidence |
|---|---|---|
| Algorithms & Programming | Design and iteratively develop programs that combine control structures, use lists and procedures, and are built collaboratively with version control; get user feedback; document code | Git history, modular JS, user-test logs |
| Data & Analysis | Create data collection/storage solutions; use models and simulations | Supabase/Firebase schema, dashboards |
| Networks & Internet | Explain how data travels and is secured; evaluate security trade-offs | API calls, HTTPS, key-safety lesson |
| Impacts of Computing | Evaluate bias, accessibility, privacy and the social impact of software | Accessibility audit, AI-bias red-team, privacy notice |
| Computing Systems | Troubleshoot complex systems | Debugging journals, deploy failures |

---

## 3. Benchmark curricula: what to borrow

| Program | What it does well | Borrow for Revonix |
|---|---|---|
| **Harvard CS50x / CS50 Web / CS50 AI** | Rigorous problem sets, "the duck" (CS50.ai) as an AI tutor that guides instead of answering, final project of the student's own choosing | The **AI tutor that refuses to write the code for you** pattern; problem-set rhythm; "final project = your own problem" |
| **The Odin Project** | Project-heavy, real tooling (Git, terminal, VS Code) from day 1, community review | Real tools early; "build, then read the docs" |
| **freeCodeCamp** | Responsive Web Design and JS certifications built from small projects, free | Use as optional self-paced homework or extension track |
| **Code.org AI Foundations (9–12)** | Year-long; semester 2 "Designing and Building with AI" teaches JavaScript with AI as a creative partner; embedded AI tutor; ethics woven through | Closest analogue to Revonix Class 10. Mirror its "not an AI-awareness course; you build" stance |
| **Code.org CS Principles** | Create task (program + video + written response), big ideas of the internet and data | **Create-task style assessment**: program + 1-min video + written explanation of your code |
| **Apple "Develop in Swift" / App Design Workbook** | Brainstorm → plan → prototype → evaluate cycle for teens | App Design Workbook structure for product design phase |
| **Google UX Design Certificate** (adult) | Research, wireframes, Figma, usability testing | Scale down: 3 user interviews, 1 lo-fi + 1 hi-fi prototype, 5-user test |
| **Stanford d.school K12 Lab / IDEO Design Thinking for Educators** | Empathize, define, ideate, prototype, test; the "Wallet Project" as an intro sprint | Run the Wallet Project (90 min) as Class 9 week 1 kickoff |
| **Technovation Girls** | Junior division (ages 13–15) builds mobile/web/AI apps for community problems; requires user feedback in the pitch, a technical video and an ethics focus | Adopt its deliverables (pitch video, tech video, business plan lite); **enter teams**. Season runs roughly Oct–Apr |
| **Congressional App Challenge** | US-only, but its rubric (originality, implementation, demo video) is a good model | Borrow the rubric; not eligible to enter |
| **ATL Marathon (Atal Innovation Mission)** | Indian national challenge: teams pick community problems and build working prototypes/MVPs; past themes include health, education, energy, inclusion | **Primary Indian competition target** for Class 9–10 teams; aligns with ATL schools |
| **CBSE / Intel AI for Youth, Google Code to Learn, WRO, IRIS National Fair** | Indian recognition pathways | Count toward 417 portfolio |

---

## 4. Modern stack for teens (2026)

### 4.1 Recommended stack (progressive)

| Layer | Class 9 | Class 10 | Rationale |
|---|---|---|---|
| Editor | VS Code (desktop) or GitHub Codespaces / StackBlitz in labs with weak PCs | + Cursor-style AI IDE features (gated) | Real tooling; browser IDEs fix the "school lab PC" problem |
| Language | **JavaScript** (DOM, fetch, async/await, modules) | JS + small **Python** bridge (reuse 417 Python for data scripts) | JS runs everywhere students ship; Python already comes from school |
| UI | Semantic HTML + modern CSS (flex/grid, variables), then **one** lightweight framework option: **Alpine.js or Svelte** for most students; **React** for the advanced track | React (via Vite) or keep Svelte; component thinking | React is the industry default, but its tooling overhead is high for 14-year-olds. Teach components *conceptually* first |
| Data / auth | **Supabase** (Postgres, ties to 402 DB concepts) *or* **Firebase** (simpler realtime, Google ecosystem) | + Row-level security, auth, storage | Free tiers suffice. Pick one org-wide, ideally Supabase for SQL transfer to Class 11 CS |
| Deploy | **GitHub Pages** (static) → **Netlify / Vercel** (with serverless functions) | Vercel/Netlify serverless functions call the Revonix AI gateway | Deploy from week 2: "it's live" is the motivator |
| Version control | Git + GitHub (13+ per GitHub ToS) | Branches, pull requests, code review, Issues as a backlog | Portfolio artefact; CSTA 3A |
| Design | **Figma** (education plan) or Penpot (open source) | Figma prototyping + design system basics | Industry standard *(verify Figma minimum age / school account route)* |
| AI | Use AI *tools* for learning (tutor mode) | **Call LLM APIs** via the Revonix gateway: prompts, system prompts, structured JSON output, vision, simple RAG over school docs | Core Class 10 skill |

**Avoid in Class 9–10:** Next.js App Router complexity, Kubernetes/Docker, native mobile toolchains (App Inventor/Expo only if a project truly needs a phone app), paid hosting.

### 4.2 LLM API access: age and safety (critical)

| Provider | Finding (Oct 2026) | Implication |
|---|---|---|
| **Google Gemini API** | Terms (effective 23 Mar 2026): "You must be 18 years of age or older to use the APIs." Also bans use in apps directed at or likely accessed by under-18s. Free-tier prompts may be used to improve Google products and may be read by human reviewers | Students **cannot** create their own AI Studio keys. Do not send student personal data on the free tier. Using Gemini at all for a minor-facing product needs a legal review |
| **OpenAI** | Terms of Use: 13+; under-18s need parent/guardian permission. Terms cover the API | Most permissive, but still use an org-held key and collect parental consent |
| **Anthropic (Claude)** | Consumer Claude.ai is 18+. API use is under Commercial Terms ("not for consumer use"). The Usage Policy governs minor-facing products, which are allowed for organizations that implement safeguards *(verify)* | Revonix as the organization holds the key and applies safeguards |
| **Open models** (Llama, Gemma, Qwen via Groq/OpenRouter/local Ollama) | Varies by host | Good fallback for offline labs and cost control |

**Recommendation: a "Revonix AI Gateway".** A single serverless endpoint (e.g. a Vercel/Cloudflare Worker) holds the org's keys. It issues per-student tokens with daily quotas, logs usage, applies a moderation and safety system prompt, strips PII and allows a whitelist of models. Students call `https://ai.revonix.../v1/chat` with their student token.

This approach has three benefits:
- **(a)** It is compliant: no under-18 holds a provider account.
- **(b)** It teaches the *real* pattern professionals use: never put keys in front-end code, call through a backend.
- **(c)** It caps cost.

The first lesson on APIs should include a "leaked key" demo: push a fake key to a public repo and show automated scanners finding it.

### 4.3 AI coding assistants: teaching fundamentals alongside them

Evidence is still thin for high school. University studies show AI-assisted novices complete more and feel more confident but can hide gaps in understanding. Novices also give AI far less context than experienced students. Practitioners in 2025-26 (e.g. a Chicago high school "Vibe Coding Studio") use peer code review and security audits before deploying.

Recommended **"Three Gears"** policy, visible on every Revonix project brief:

| Gear | When | Rule |
|---|---|---|
| Gear 1 – Hands only | Core concept drills (DOM, loops, fetch, CSS layout), weekly quizzes | No AI. Builds the mental model |
| Gear 2 – Tutor | Homework, debugging | AI may explain, hint and review, but not write code (CS50-duck style; configure the Revonix gateway with a tutor system prompt) |
| Gear 3 – Pair programmer | Capstone, feature sprints (Class 10) | AI may generate code, but the student must (a) write the prompt/spec first, (b) commit with an explanation, and (c) pass a **"explain-this-line" oral check** on any randomly chosen block. Specs, prompts and reviews are assessed, not just output |

Also teach **prompting as specification**: user story → acceptance criteria → prompt. Teach **reading and testing AI code**: console, devtools, simple unit tests. Teach **security review of AI code**: keys, input validation, XSS.

---

## 5. Product design for teens

A scaled-down professional loop. Each step produces an artefact for the portfolio:

| Step | Teen-scaled activity | Artefact | Time |
|---|---|---|---|
| Discover | 3–5 empathy interviews with real users (classmates, teachers, canteen staff, a shopkeeper, grandparents) | Interview notes, quotes wall | 1 week |
| Define | Persona + "How might we…" + problem statement | 1-page problem brief | 2 sessions |
| Ideate | Crazy 8s, dot-voting, feasibility vs impact grid | Chosen concept | 1 session |
| Prototype | Paper prototype → Figma wireframe → clickable Figma prototype | Figma file link | 1–2 weeks |
| Test | 5-user usability test with tasks; note what confuses them | Test log + 3 changes made | 1 week |
| MVP | Smallest working version that does *one* job end-to-end; deploy | Live URL | 3–5 weeks |
| Measure | Real users for 2 weeks; simple analytics or feedback form | Usage numbers + quotes | 2 weeks |

Teach **accessibility** (contrast, alt text, keyboard navigation, Hindi/regional-language support) and **mobile-first** design. Most Indian users are on budget Android phones with patchy data, so cover performance budgets and offline-friendly PWAs.

---

## 6. Recommendations for Class 9 / 10 progression

### Class 9: "Build for the Web, Design for People" (~32 weeks, ~2–3 hrs/week)

| Term | Focus | Milestone |
|---|---|---|
| T1 (Apr–Jul) | Design thinking kickoff (Wallet Project), Git/GitHub, modern HTML/CSS, responsive layout, accessibility, deploy to GitHub Pages | **Personal portfolio site** live |
| T2 (Jul–Oct) | JavaScript deep dive: DOM, events, arrays/objects, fetch + public APIs (weather, Indian railways/open-government data), async, localStorage | **Data mini-app** using an open API (e.g. AQI for your city) |
| T3 (Oct–Dec) | Product design: interviews, personas, Figma wireframes and prototypes, usability testing. Intro to components (Svelte/Alpine; React for the advanced track) | **Figma prototype** of a school problem, user-tested |
| T4 (Jan–Mar) | Backend-as-a-service (Supabase/Firebase): auth, CRUD, a database bridged from 402 concepts. Team sprint (Scrum-lite, GitHub Issues). Light load during school annual exams | **Full-stack team web app** (login + data) deployed, demo day |

AI in Class 9: Gears 1–2 only. One "AI as a user" ethics module that builds on 417 Unit 4.

### Class 10: "Ship an AI Tool That Matters" (front-loaded around the boards)

| Window | Focus | Milestone |
|---|---|---|
| Apr–Jun | LLM fundamentals for builders: tokens, prompts, system prompts, temperature, JSON/structured output, vision input. API key safety. Revonix AI Gateway. Serverless functions | **3 AI micro-tools** (e.g. summariser, quiz generator, image-to-text) |
| Jul–Sep | Capstone discovery: local problem, interviews, MVP spec. Simple RAG over a small doc set (school handbook, syllabus). Evaluation of AI output (accuracy, bias, hallucination red-team), connected to 417 "Evaluating Models" | Problem brief + Figma + working core feature |
| Oct–Nov | Build and ship: Gear-3 pair programming, user testing with ≥10 real users, privacy notice, accessibility audit. Competition entries (ATL Marathon, Technovation Junior for eligible teams) | **Live capstone** with real usage data |
| Dec–Mar | **Board season: light or optional mode.** Monthly 1-hr "maintainer" sessions only (bug fixes, answering users). No new content | Capstone stays live |
| Apr–May (post-Feb boards; May exam is optional/partial) | Final showcase / demo day, portfolio polish, handover to the school or junior students, bridge to Class 11 (Python/CS track) | **Public showcase + portfolio** |

Total Class 10 contact time should be about 70–75% of Class 9's, concentrated before December.

---

## 7. Project ideas (school and local Indian problems)

| # | Project | Users | Key tech | Class |
|---|---|---|---|---|
| 1 | **Lost & Found board** for school with photo upload | Students, staff | Supabase storage, auth | 9 |
| 2 | **Canteen pre-order / queue token** app | Students, canteen | Realtime DB | 9 |
| 3 | **Bus tracker / late-bus alert** (driver shares location) | Parents, transport in-charge | Geolocation, Firebase realtime | 9/10 |
| 4 | **Local kirana shop catalogue + WhatsApp order link** | Neighbourhood shops | Static site + sheet/DB | 9 |
| 5 | **Peer tutoring matcher** (seniors ↔ juniors by subject) | Students | Auth, matching logic | 9 |
| 6 | **AQI + health advisory dashboard** for the city | Students, sports teacher | CPCB/open AQI API, charts | 9 |
| 7 | **Bilingual NCERT doubt-helper** (Hindi/regional ↔ English) that hints instead of answering, RAG over the class syllabus | Classes 6–8 students | LLM + RAG, tutor system prompt | 10 |
| 8 | **Circular/notice summariser**: paste a school circular, get a 3-line summary in the parent's language | Parents | LLM, translation | 10 |
| 9 | **Crop/plant disease photo helper** for a family/village kitchen garden | Local farmers | Vision model via gateway, connects to 417 CV | 10 |
| 10 | **Waste segregation coach** (photo → which bin) for the school eco-club | Students | Vision LLM, links to 417 Green Skills | 10 |
| 11 | **Government scheme finder** (scholarships for students, eligibility Q&A) | Families | Structured data + LLM explanation | 10 |
| 12 | **Accessible library catalogue** with voice search | Library, visually impaired students | Web Speech API + DB | 9/10 |
| 13 | **Exam-stress study planner** that builds a timetable from the date sheet | Class 10 peers | LLM structured output, calendar export | 10 |
| 14 | **IoT + web dashboard**: classroom CO₂/temperature sensor (reuses Class 6–8 Arduino/ESP32) | School admin | ESP32 → Firebase → web charts | 9/10 |

**Safeguarding rules for projects:** no collection of other minors' personal data beyond the minimum; teacher approval before public launch; content moderation on any user-generated or AI text; no medical or legal "advice" features without an adult expert reviewer.

---

## 8. Assessment approach

| Component | Weight (suggested) | Method |
|---|---|---|
| Portfolio of shipped work | 35% | GitHub repos + live URLs + Figma files. Rubric: works, usable, accessible, documented |
| Process evidence | 20% | Interview notes, test logs, Git commit history, AI-usage log (prompts + what the student changed) |
| Concept checks (Gear 1) | 15% | Short no-AI coding tasks and quizzes; "predict the output", "fix the bug" |
| Explain-your-code viva | 15% | 5-minute oral: random code block, "why this design?", "what happens if…?" Mirrors the CBSE 417 viva |
| Demo day / pitch | 15% | Code.org Create-task style: 1-min video + live demo + written reflection, judged with Technovation/ATL-style rubric (problem, user evidence, technical quality, impact, ethics) |

Award **digital badges** per milestone (Deployed, Full-Stack, User-Tested, AI Builder, Shipped-with-Users). Map these to the CBSE 417 portfolio requirement of ≥5 activities so schools can count them. Feed the results into the NEP "holistic progress card" language for parents.

---

## 9. Open questions / risks

- **LLM terms for minor-facing products:** get legal review of the gateway design, especially Gemini's under-18 clause and India's DPDP Act 2023 / DPDP Rules 2025 rules on children's data (verifiable parental consent, no tracking or targeted ads for under-18s).
- **Lab infrastructure:** many school labs lack admin rights or fast internet. Browser-based IDEs plus offline fallback lessons are needed.
- **Teacher capacity:** Class 10 AI-API content needs trainer upskilling. Build a trainer playbook with ready gateway tokens.
- **Board-schedule variation:** ICSE and state boards have different exam calendars. Keep the Dec–Mar "light mode" configurable per school.

---

## 10. Sources

- CBSE AI (417) Class IX curriculum: https://cbseacademic.nic.in/web_material/Curriculum26/sec/417-AI-IX.pdf
- CBSE AI (417) Class X curriculum 2026-27: https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-X.pdf
- CBSE AI (417) Class X 2024-25: https://www.cbseacademic.nic.in/web_material/Curriculum25/sec/417-AI-X.pdf
- CBSE IT (402) Class X 2026-27: https://cbseacademic.nic.in/web_material/Curriculum27/Sec/402-IT-X.pdf
- CBSE IT (402) Class IX 2026-27: https://cbseacademic.nic.in/web_material/Curriculum27/Sec/402-IT-IX.pdf
- CBSE two board exams for Class 10 from 2026: https://news.careers360.com/twice-year-board-exams-for-class-10-from-2026-phase-1-mandatory-phase-2-optional-cbse ; https://news.allen.in/cbse-issues-notification-two-board-exams-in-class-10-from-2026/ ; https://www.theweek.in/wire-updates/national/2025/06/25/del73-cbse-board-exams.html
- NEP 2020: https://www.education.gov.in/sites/upload_files/mhrd/files/NEP_Final_English_0.pdf
- CSTA K-12 CS Standards: https://csteachers.org/k12standards/
- Gemini API Additional Terms (age 18+, under-18 apps, free-tier data use): https://ai.google.dev/gemini-api/terms
- OpenAI Terms of Use (13+, parental permission under 18): https://openai.com/policies/terms-of-use/
- Anthropic Consumer Terms (18+): https://www.anthropic.com/legal/consumer-terms ; Commercial Terms: https://www.anthropic.com/legal/commercial-terms ; Usage Policy: https://www.anthropic.com/legal/aup
- Code.org AI Foundations / "Designing and Building with AI": https://code.org/codeai-launches-ai-foundations-and-ai-discoveries ; https://code.org/artificial-intelligence
- Code.org 2024–25 curriculum updates: https://codeorg.medium.com/ai-game-design-and-more-in-code-orgs-2024-25-curriculum-updates-caff691935ad
- CS50 (Harvard): https://cs50.harvard.edu/x/ ; CS50 Web: https://cs50.harvard.edu/web/ ; CS50 AI: https://cs50.harvard.edu/ai/
- The Odin Project: https://www.theodinproject.com/
- freeCodeCamp: https://www.freecodecamp.org/learn
- Technovation Girls program overview and 2026 season: https://technovationchallenge.org/program-overview/ ; https://technovationchallenge.org/get-involved/students ; https://uwaterloo.ca/women-in-computer-science/youth-programs/technovation-girls-waterloo/technovation-current-season
- Congressional App Challenge: https://www.congressionalappchallenge.us/
- Atal Innovation Mission / ATL: https://aim.gov.in/ ; ATL Newsletter Apr 2025: https://aim.gov.in/pdf/ATL-Newsletter-April-2025.pdf ; CBSE ATL Marathon circular: https://www.cbseacademic.nic.in/web_material/Circulars/2022/37_Circular_2022.pdf ; Mega Tinkering Day 2025: https://www.drishtiias.com/state-pcs-current-affairs/mega-tinkering-day-2025
- Stanford d.school K12 / design thinking resources: https://dschool.stanford.edu/ ; https://designthinking.ideo.com/resources/the-d-school-starter-kit ; https://www.teachthought.com/pedagogy/45-design-thinking-resources-for-educators/
- Student–AI interaction in vibe coding (arXiv 2025): https://arxiv.org/html/2507.22614v2
- High school "Vibe Coding Studio" practitioner deck (May 2026): https://reflib.1990institute.org/wp-content/uploads/2026/05/Tom-Lee-AI-Vibe-Coding-1990-Institute-AI-Workshop-May-2026.pptx-1.pdf
- CodeHS AI-assisted coding: https://alb.codehs.com/vibecoding
- Apple Develop in Swift / App Design Workbook: https://www.apple.com/education/k12/teaching-code/
- Google UX Design Certificate: https://grow.google/certificates/ux-design/
- Supabase: https://supabase.com/pricing ; Firebase: https://firebase.google.com/pricing ; Vercel: https://vercel.com/pricing ; Netlify: https://www.netlify.com/pricing/ ; GitHub Pages: https://pages.github.com/
- Figma Education: https://www.figma.com/education/
