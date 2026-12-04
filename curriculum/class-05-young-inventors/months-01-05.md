# Class 5: Young Inventors — Months 1–5 (April to October)

*Revonix Labs Explorer Level, Class 5. Part A of the class plan (Class Overview + Months 1–5). Part B (`months-06-10.md`) covers Months 6–10 and the Year-End section. Follows `00-framework.md` v1 (October 2026).*

---

## CLASS OVERVIEW

### Year identity

**"I can design a solution, combine code + AI, and explain whether it is fair."**

Class 5 is the last year of the Explorer level. Students stop being "players who code" and become **inventors**: they plan before they build, they work in teams with roles, they manage game *state* with several variables, they make sprites talk to each other with broadcasts, they package code into their own blocks, and they meet the big AI idea of the year: **rules written by people vs patterns learned from data**. The year ends with a community capstone pitched at the Revonix Expo and a graduation portfolio that bridges to the Builder level (web, App Inventor, micro:bit).

| Item | Detail |
|---|---|
| Ages | 10–11 |
| Level | Explorer (final year) |
| Sessions | 68 × 50 minutes (2 per week), 10 months |
| Batch | ≤20 in-school with 2 adults; ≤8 online |
| Devices | 1 device per 1–2 students (Class 5 target: 1 per student for build sessions where possible) |
| Unplugged : plugged | 20 : 80 |
| Session split | Instruction/demo 20% (~10 min), guided build 35% (~17 min), independent/team build 30% (~15 min), share/reflect 15% (~8 min). The 5-minute Remember Ring sits inside the instruction share |
| Team structure | Teams of 3 with rotating roles: **Designer** (storyboard, art, sound), **Driver** (hands on keyboard/mouse), **Tester-Navigator** (reads the plan, tests, keeps the bug log). Roles swap every 10–12 minutes on a timer |
| Big new ideas this year | Multiple variables and game state; broadcasts and multi-level games; custom blocks (first idea of a *function*); planning with storyboards and flowcharts; rule-based vs learned AI; AI in games; bias and fairness; community problem solving |

**Lesson ID convention:** `LE-C5-M[month]-S[session]` (L = level, E = Explorer). Example: `LE-C5-M2-S3` = Class 5, Month 2 (July), Session 3.

### Prior-knowledge assumptions (Classes 3–4 completed)

Students who finished Revonix Class 3 (*Story Explorers*) and Class 4 (*Game Builders*) can:
- Use Scratch 3 confidently: sprites, costumes, backdrops, Motion, Looks, Sound, Events, Control.
- Use `forever`, `repeat`, `wait`, `if`, `if-else`, and sensing blocks (`touching`, `touching colour`, `key pressed`).
- Move a sprite on the x-y grid (x from −240 to 240, y from −180 to 180) and use `go to x: y:`, `change x by`, `pick random`.
- Create and use **one** score variable (`set`, `change`).
- Use `ask` and `answer`, `if-else` in a quiz; Pen (repeat + turn for kolam patterns); Text-to-Speech and Translate.
- Explain at a basic level that "AI learns from examples" and that bad data makes a biased model (AI for Oceans, Teachable Machine recycle sorter).
- Follow the debugging routine (Read → Predict → Test → Fix one thing → Test again) and remix with credit.

**New joiners** (no Revonix Class 4): run the M1 diagnostic in S1–S2. Give them the *Class 4 Catch-Up Pack* (3 starter files: catch game, x-y movement, quiz) as Summer Sprint/async work and pair them with a confident partner in M2. Do not hold the whole batch back.

### Year goals / exit capabilities

By the end of Class 5, a Young Inventor can:
1. **Plan** a project with a storyboard, a simple flowchart (start/end, action, decision) and a task list, and work in a team with clear roles (CSTA 1B-AP-11, 1B-AP-13, 1B-AP-16).
2. **Build** games that use several variables (score, lives, timer, level, speed), start/end screens and a game-state variable (1B-AP-09, 1B-AP-10).
3. **Coordinate** sprites using broadcasts and build multi-level games; package repeated code into **custom blocks** with inputs (1B-AP-10, 1B-AP-11).
4. **Collect, organise and present** class data as an animated chart and explain what it shows (1B-DA-06, 1B-DA-07; NCERT "Data Through Pictures").
5. **Compare** a rule-based program with a machine-learning model, train a classifier and use it inside Scratch (AI4K12 Big Ideas 2 and 3).
6. **Build an AI-controlled game** (gesture, sound or text) and **fix a biased model** by improving its data (AI4K12 Big Ideas 1, 3, 5; covered in M6–M7).
7. **Explain** their code and their choices in a 2-minute demo, and say who a product could be unfair to (1B-AP-17, 1B-IC-20).
8. **Act safely online:** protect private information, give credit when remixing, and know that "my data belongs to me" and "the robot is not always right".

### Tools & kit list (with INR estimates)

All software is free. Prices are 2026 retail estimates for one batch of 20 students; schools usually already own the devices.

| Item | Use | Ratio | Est. cost (INR) |
|---|---|---|---|
| Laptops / Chromebooks / desktops (school-owned) | All plugged work | 1 per 1–2 students | Existing |
| **Scratch 3** online via **Scratch Teacher Account** (scratch.mit.edu/educators) | Core platform; class studios | 1 student account per child (first name + number, no photos) | Free |
| **Scratch Desktop (offline app)** on every device | Offline fallback; no data collection | All devices | Free |
| USB pendrive (32 GB) with Scratch Desktop installer, all starter `.sb3` files, sounds, backdrops | Offline install and file transfer | 2 per centre | ₹400–600 |
| **Machine Learning for Kids** (machinelearningforkids.co.uk), teacher-managed class account or "Try it now" mode | M5 text classifier; M6 image/sound models | Teacher account; students in teams | Free |
| Google Teachable Machine (teachablemachine.withgoogle.com) | M6–M7 (objects/sounds/poses, no faces stored) | Per team | Free |
| Projector or large TV + teacher laptop | Demos, Remember Ring, ML for Kids training | 1 per room | Existing |
| Headphones (wired, labelled) | Sound work, TTS, playtesting | 1 per device | ₹300–500 each (₹6,000–10,000 per 20) |
| USB webcam (for desktops without one) | M6 Video Sensing / gesture games | 1 per 2–3 students | ₹1,200–1,800 each |
| **Inventor's Journal** (A5, 40 pages, printed with storyboard grids, flowchart templates, bug-log pages) | Planning, reflection, exit tickets | 1 per student | ₹60–80 each |
| Printed card packs: flowchart symbol cards, Broadcast Relay cards, "Be the Bot" rule cards, sentence-sorting cards | Unplugged activities | 1 set per team of 3 | ₹150 per set (≈₹1,000 per batch) |
| Role lanyards / badges (Designer, Driver, Tester-Navigator) | Team roles | 1 set per team | ₹50 per set |
| Chart paper, sketch pens, sticky notes (Glow = yellow, Grow = green) | Storyboards, gallery walks | Shared | ₹500 per month |
| Sand timer / kitchen timer (or on-screen timer) | Role swaps | 1 per room | ₹150 |
| Skill Badge stickers + badge card | Monthly badges | 1 per student per month | ₹10 per sticker (≈₹200 per month) |

**Approximate consumables per student per year:** ₹450–600 (journal, card share, stickers, chart paper share). One-time centre kit (headphones, pendrives, webcams): ₹12,000–20,000 per 20-seat lab.

### Standards mapping summary

| Framework | How Class 5 maps |
|---|---|
| **CBSE CT&AI curriculum (2026–27), Class 5** | Four learning-outcome strands: **Abstract thinking** (flowcharts, custom blocks, models), **Pattern recognition** (game loops, data patterns, training examples), **Decomposition** (storyboards, levels, team task lists), **Algorithmic thinking** (game state, broadcast order, rules). Curricular goals CG-1 (problem solving), CG-2 (reasoning), CG-3 (computers, hardware and software). Revonix is the *plugged, making* layer on top of CBSE's unplugged CT periods |
| **NCERT Class 5 Maths (*Maths Mela*)** | "We the Travellers" (large numbers/time in timers), "Angles as Turns" (sprite direction, platformer jumps), "Maps and Locations" (x-y levels, level maps), "Data Through Pictures" (M4 data story), Fractions (probability/random, chart scales). TWAU themes: water, waste, environment, festivals and food of India. *Facilitators: verify exact chapter numbers against the current NCERT edition each April; this plan cites chapters by title* |
| **CSTA K-12 (Level 1B, grades 3–5)** | 1B-AP-08 compare/refine algorithms; 1B-AP-09 variables; 1B-AP-10 control structures; 1B-AP-11 decompose; 1B-AP-12 modify/remix; 1B-AP-13 plan iteratively with users; 1B-AP-14 credit/attribution; 1B-AP-15 test and debug; 1B-AP-16 collaborative roles; 1B-AP-17 explain choices; 1B-DA-06/07 data; 1B-IC-18 to 21 impacts of computing; 1B-NI-05 protecting information. *(2017 numbering; check against the 2025 revision before publishing alignment sheets)* |
| **AI4K12 Five Big Ideas** | 1 Perception (M6 video/sound sensing), 2 Representation & Reasoning (M1 flowcharts, M5 rule bots), 3 Learning (M5 text classifier, M6 models in games), 4 Natural Interaction (M5 chatbots, TTS/Translate), 5 Societal Impact (M5 "Is the robot always right?", M7 bias, deepfakes, M8 ethics card) |
| **UNESCO AI Competency Framework (2024)** | "Understand" level in all four dimensions, moving to "Apply" (train and use a classifier) |
| **NEP 2020 / NCF-SE 2023** | Preparatory-stage bridge to Middle stage; experiential, project-based, competency-based; 360° Holistic Progress Card evidence from portfolio |

### The 10-month arc (from Framework §7)

| M | Month | Sessions | Theme | Project / artifact |
|---|---|---|---|---|
| M1 | Apr | 5 | Kick-off: inventor mindset, storyboards & flowcharts, team roles | Planned mini-project |
| M2 | Jul | 8 | Game State: multiple variables, lives, timer, start/end screens | Single-level "Clean India" game |
| M3 | Aug | 8 | Messages & Levels: broadcasts, multi-level games, custom blocks (intro to functions) | Multi-level platformer |
| M4 | Sep | 6 | Review & Remix (light): data story; survey the class and build an animated chart (NCERT "Data Through Pictures") | Data story |
| M5 | Oct | 7 | Rules vs Learning + **Festival Hack**: rule-based Scratch chatbot vs ML text classifier (ML for Kids, teacher-managed) | Festival helper chatbot (rules) + classifier comparison |
| M6 | Nov | 8 | AI-Powered Games: Teachable Machine / ML-for-Kids model in Scratch, Video Sensing, sound commands | Gesture- or clap-controlled game |
| M7 | Dec | 7 | Bias Detective + Term 1 Showcase: fix a biased model, deepfake awareness (teacher-run demo), "my data belongs to me" | Before/after bias fix; showcase |
| M8 | Jan | 8 | Community Capstone: "Solve a problem in my school/community" in teams; pitch poster + ethics card | Capstone build |
| M9 | Feb | 7 | Revonix Expo + Explorer Level Certificate | Pitched capstone |
| M10 | Mar | 4 | Graduation (light): graduation portfolio, bridge to Builder (web, App Inventor, micro:bit preview) | Graduation portfolio |
| | | **68** | | |

### Badges for the year

Eight monthly **Skill Badges** (a student needs ≥6 of 8 for the Explorer Level Certificate), plus the two framework term badges.

| # | Month | Skill Badge | Earned by |
|---|---|---|---|
| 1 | M1 Apr | **Blueprint Maker** | A storyboard + flowchart + role plan that matches a working mini-project |
| 2 | M2 Jul | **State Keeper** | A game that correctly uses ≥3 variables (score, lives, timer) with start and end screens |
| 3 | M3 Aug | **Level Architect** | A ≥2-level game using broadcasts and at least one custom block |
| 4 | M4 Sep | **Data Storyteller** | An honest animated chart from real class data, with a spoken "what we found" |
| 5 | M5 Oct | **Bot Builder** | A working rule-based helper bot + a rules-vs-learning comparison scorecard |
| 6 | M6 Nov | **AI Game Engineer** | A game controlled by a trained model or sensing (gesture/sound) |
| 7 | M7 Dec | **Fair-AI Detective** | A before/after bias fix with evidence |
| 8 | M8 Jan | **Community Inventor** | A team capstone build with pitch poster and ethics card |
| Term | Dec | *Showcase Star* | Presents at the Term 1 Showcase |
| Term | Feb | *Capstone Complete* | Capstone pitched at the Revonix Expo |

Badges are physical stickers on the badge card plus a record in the private portfolio. **No public leaderboard** (DPDP: no behavioural profiling of children).

### Assessment summary

No percentage marks. Report cards show the **skills radar** (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship) at **Emerging / Developing / Proficient / Advanced**.

| Component | Weight | In Class 5 |
|---|---|---|
| Monthly project (4-criterion rubric: Function, Concept use, Creativity/Design, Process) | 40% | One rubric per month; Process includes the Inventor's Journal (storyboard, flowchart, bug log) |
| Exit tickets / Remember Ring | 15% | 1–3 items per session, recorded as ✓ / ~ / ✗ in the facilitator tracker |
| Reflection and portfolio entry | 15% | Monthly: `.sb3` file + 30–60 s screen recording + "What I made / what was hard / what I'd change" |
| Collaboration and digital citizenship | 10% | Role checklist (did each role get done?) + micro-lesson participation |
| Term capstone and showcase | 20% | Term 1 Showcase (Dec) and Revonix Expo capstone (Feb) |

**Artifact interviews:** at the end of each month, the facilitator does a 2-minute "walk me through it" with 4–5 students (rotate so every child is interviewed at least 3 times a year) and notes it in the **Teacher Observation Journal** (mirrors CBSE's practice).

### Safety, privacy and AI rules for Class 5

- **Verifiable parental consent** collected at enrolment (DPDP Act 2023 + Rules 2025). Separate opt-in for photos/videos. In-school delivery runs under the school's Data Processing Agreement.
- **Scratch Teacher Accounts** only: usernames like `ravi_c5_07`, no surnames, no school name, no face photos as sprites, no real addresses or phone numbers in projects. Studios are class-private until parents opt in to sharing.
- **No chatbot accounts. No generative AI in students' hands.** ML for Kids runs through a **teacher-managed class account** or "Try it now" mode; Teachable Machine runs in the browser and samples are not saved to Drive. Generative AI appears **only as a teacher-run demo** on the projector.
- **No face data:** train on objects, hand shapes and sounds (claps, whistles), never on classmates' faces. Delete training samples at the end of each session.
- Digital citizenship micro-lesson every month (15–20 min).

---

## MONTH 1 — APRIL: Kick-off — The Inventor's Mindset

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M1 | April | Kick-off: inventor mindset, storyboards & flowcharts, team roles | 5 (light) | **"How do inventors plan before they build, and how do teams build together?"** |

### Month learning outcomes
Students will be able to:
1. Describe the inventor's cycle (**Notice a problem → Plan → Build → Test → Improve**) and give one Indian example of an everyday invention.
2. Draw a **storyboard** (4–6 panels) and a **flowchart** using three symbols (oval = start/end, rectangle = action, diamond = decision) for a small program.
3. Turn a flowchart into a working Scratch script using events, `if-else` and `ask`/`answer`.
4. Work in a team of three using the **Designer / Driver / Tester-Navigator** roles and swap roles on a timer.
5. Follow the class safety and privacy agreement (Inventor's Code).

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Class 5) | Decomposition (storyboard panels, task lists); Algorithmic thinking (flowcharts, ordered steps); CG-3 basics of hardware/software (S1 device rules) |
| NCERT | *Maths Mela*: "We the Travellers" (time and sequence of a journey, used in the flowchart warm-up); TWAU: daily routines, water and health (hand-wash timer, water reminder project ideas) |
| CSTA 1B | 1B-AP-10 (events, conditionals), 1B-AP-11 (decompose), 1B-AP-13 (plan with user in mind), 1B-AP-16 (roles), 1B-AP-17 (explain), 1B-NI-05 (protect personal info) |
| AI4K12 | Big Idea 2 Representation & Reasoning: a flowchart is a way to represent decisions, the same way a computer "decides" with rules |
| NEP/NCF-SE | Experiential, collaborative, competency-based; Holistic Progress Card baseline |

### Materials & tech
- Scratch 3 via Teacher Account (class studio "C5 Young Inventors 2026–27"); Scratch Desktop installed as fallback.
- Starter files (on pendrive and in studio): `M1_Diagnostic_Bugs.sb3`, `M1_Chai_Flowchart_Demo.sb3`, `M1_Bag_Packer_Starter.sb3`, `M1_Handwash_Timer_Starter.sb3`.
- Inventor's Journals (1 per student), flowchart symbol card packs (1 per team), role lanyards, chart paper, sticky notes, timer.
- Printed **Inventor's Code** poster and consent check-list (from enrolment records).
- Projector + teacher laptop.
- **Offline fallback:** everything this month runs in Scratch Desktop; flowcharts and storyboards are paper.

### Key vocabulary
| Term | Child-friendly meaning | Hindi gloss (optional) |
|---|---|---|
| Inventor | Someone who notices a problem and makes something new to solve it | आविष्कारक |
| Storyboard | Comic-strip boxes showing what the project will look like, step by step | चित्र-कथा योजना |
| Flowchart | A map of steps and decisions using shapes and arrows | प्रवाह चार्ट |
| Decision | A question with a yes/no answer that changes what happens next | निर्णय |
| Role | Your job in the team (Designer, Driver, Tester-Navigator) | भूमिका |
| Prototype | A first, rough version you build to test an idea | नमूना |
| User | The person who will use what you make | उपयोगकर्ता |

---

### Session plans

#### LE-C5-M1-S1 — Welcome, Young Inventors!

**Objectives.** Students will be able to:
- State the 5 parts of the Inventor's Code (safety and privacy agreement) and explain why private information stays private.
- Log in to their Scratch Teacher-Account student login (or open Scratch Desktop) and find the class studio.
- Show their Class 4 skills in a short unplugged + plugged diagnostic.

**Remember Ring (from Class 4: 12+ weeks back).**
1. What does a `forever` loop do that `repeat 10` does not?
2. Your score variable shows 5. Which block makes it 0 at the start of a new game?
3. Name one thing that made the AI recycle sorter (or AI for Oceans) make mistakes. *(Expected: not enough or unfair examples.)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Three questions on the projector. Students answer on mini whiteboards or by holding up 1/2/3 fingers for multiple-choice versions. Note who struggles; this is part of the diagnostic. |
| 5–10 | Hook | Show 4 photos on screen: a pressure cooker whistle, a UPI QR code, a solar lantern, a dabbawala colour-code tiffin. Ask: *"Each of these solves a problem. What problem?"* Reveal: "This year YOU are inventors. Last year you built games; this year you plan and build solutions." |
| 10–18 | Teach | **Inventor's Code** (5 rules) co-written on chart paper: (1) I keep my real name, address, phone, school and photo out of my projects. (2) I am kind in comments and gallery walks. (3) I give credit when I remix. (4) I ask a trusted adult before using a new website or app. (5) I take care of devices (no food, two hands, report damage). Students sign the poster with first names. Explain Teacher Account usernames (`name_c5_NN`). |
| 18–33 | Guided build: **Diagnostic Part A (unplugged, 5 min) + Part B (Scratch, 10 min)** | **A:** On a printed 6×6 grid, write the arrow steps for a "mango cart" to reach the market avoiding 3 potholes, using a repeat where possible. **B:** Open `M1_Diagnostic_Bugs.sb3` — a catch game with 4 planted bugs: (1) score never resets (missing `set score to 0`), (2) fruit only falls once (missing `forever`), (3) basket moves the wrong way on the left arrow (`change x by 10` instead of `-10`), (4) score goes up when the fruit hits the ground (wrong `if` condition). Students fix as many as they can and tick them in the journal. |
| 33–43 | Independent build | Add one feature of your choice to the fixed game (a sound, a second fruit, a "Game Over" message). Facilitator circulates with the diagnostic tracker: *Bugs fixed 0–1 = Emerging, 2 = Developing, 3 = Proficient, 4 + feature = Advanced.* |
| 43–50 | Share & reflect | 2 volunteers show their fix for one bug. Exit ticket. Students write "One thing I want to invent this year" on a sticky note for the "Inventor Wall". |

**Differentiation.**
- *Support:* bug-hint cards (one per bug, e.g. "Look at the start of the green flag script"); pair a new joiner with a Revonix Class 4 graduate.
- *Stretch:* add a `lives` variable that goes down when fruit is missed (preview of M2).

**Common misconceptions.**
- "Variables reset themselves." They keep their last value until you `set` them.
- "Private info means only passwords." Name + school + photo together is also private.

**Exit ticket.** (1) Which Inventor's Code rule do you think matters most online, and why? (2) Circle the bugs you fixed: 1 2 3 4.

**Facilitator notes.**
- Before class: confirm the consent list from the enrolment records; any child without photo consent gets a dot on their journal so you never photograph their face. Pre-create all Scratch student accounts and print login slips (keep slips in a sealed envelope, collect them back).
- If the internet fails, switch everyone to Scratch Desktop; the diagnostic file is on the pendrive.
- Key line: *"Inventors don't start with code. They start with a problem."*
- Keep the diagnostic results private; use them to form balanced teams for S4.

---

#### LE-C5-M1-S2 — Think Like an Inventor: Problems Worth Solving

**Objectives.** Students will be able to:
- Describe the inventor's cycle: Notice → Plan → Build → Test → Improve.
- Identify 3 small problems in school or home life and say who the *user* is for each.
- Use `ask` and `answer` with `if-else` to make a simple helper program (refresh of Class 4 quiz skills).

**Remember Ring.**
1. (1 session back) Name two rules from our Inventor's Code.
2. (Class 4) Which block lets the user type something in Scratch? *(`ask [ ] and wait`)*
3. (Class 4) In `if <> then … else …`, when does the `else` part run?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Quick-fire; students answer with partner then share. |
| 5–10 | Hook | Story: *"Meera, Class 5, Pune, kept forgetting her Thursday PT shoes. She made a checklist on the fridge. That's an invention!"* Show the inventor's cycle as a 5-step circle. |
| 10–18 | Teach (unplugged) | **Problem Hunt:** in teams, students list small problems on sticky notes (forgetting water bottle, washing hands too fast, not knowing the timetable, wasting water while brushing, lunch-box mix-ups). For each, answer "Who is the user? What is the problem?" Sort notes into "Can a Scratch program help?" Yes / Maybe / No. |
| 18–33 | Guided build | Open `M1_Bag_Packer_Starter.sb3`. Build together: `when green flag clicked` → `ask [What day is tomorrow?] and wait` → `if <(answer) = [Monday]> then say [Pack Maths, EVS, PT shoes!] for 3 seconds else say [I only know Monday so far!]`. Students add Tuesday with a second `if-else` nested inside the `else`. Discuss: "What happens if I type 'monday' with a small m?" (Scratch's `=` ignores capital letters, so it still works; but 'Mon' does not.) |
| 33–43 | Independent build | Add at least 3 days. Tester-Navigator types tricky answers ("tuesday ", "Tues") and records what breaks in the journal's bug log. |
| 43–50 | Share & reflect | Two teams demo their trickiest bug. Exit ticket. |

**Differentiation.**
- *Support:* a partially built file with Monday–Tuesday done; students copy the pattern.
- *Stretch:* use `(answer) contains [Mon]` from the Operators category so "Mon", "Monday" and "monday" all work.

**Common misconceptions.**
- "The computer understands what I mean." It only matches what the rules say; typos break it. (This seeds M5's rules-vs-learning idea.)
- Nesting confusion: students put the second `if` *after* the first block instead of inside the `else`. Use colour-coded arrows on the projector.

**Exit ticket.** Write one problem from today's Problem Hunt and its user: "The problem is ___. The user is ___."

**Facilitator notes.**
- Keep the Problem Hunt sticky notes on the wall; teams choose their M1 mini-project from them in S4.
- Key line: *"An invention always has a user. If you can't name the user, you haven't found the problem yet."*

---

#### LE-C5-M1-S3 — Storyboards & Flowcharts: Plans Computers Can Follow

**Objectives.** Students will be able to:
- Draw a flowchart with start/end ovals, action rectangles and decision diamonds.
- Trace a flowchart and predict the output for given inputs.
- Translate a flowchart with one decision into Scratch blocks.

**Remember Ring.**
1. (1 session back) What are the 5 steps of the inventor's cycle?
2. (4 weeks back = Class 4 March, talking storybook) Which extension speaks text out loud? *(Text to Speech)*
3. (12 weeks back = Class 4 January, ML) What does a machine-learning model need to learn? *(examples / data)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Projector + mini whiteboards. |
| 5–9 | Hook | "Making chai" flowchart jumbled on the board (boil water, add tea leaves, *Is there milk? → yes: add milk / no: make black tea*, add sugar, strain, serve). Teams race to put the symbol cards in order. |
| 9–17 | Teach | Introduce the three symbols with the chai example. Then show a **storyboard** (comic panels) for the same chai video: panel 1 kettle, panel 2 leaves, etc. Key idea: *storyboard = what the user SEES; flowchart = what the program DOES.* Open `M1_Chai_Flowchart_Demo.sb3`; class predicts what the sprite says if the user answers "no" to "Is there milk?" Run to check. |
| 17–32 | Guided build | **Flowchart → code.** Give each team the "Hand-wash helper" flowchart: Start → Ask "Did you use soap?" → decision: yes → start 20-second count → say "Clean hands!" → End; no → say "Soap first, please!" → back to Ask. Students build it from `M1_Handwash_Timer_Starter.sb3` using `repeat until <(answer) = [yes]>` around the ask, then `repeat 20` with `wait 1` and `change [count] by 1` (count variable already in the starter). |
| 32–42 | Independent build | Each student draws a flowchart for one problem from the Problem Hunt wall (max 1 decision for Support, 2+ for Stretch) and a 4-panel storyboard. |
| 42–50 | Share & reflect | Swap flowcharts with a partner: partner "runs" it aloud like a robot and finds one missing step. Exit ticket. |

**Differentiation.**
- *Support:* flowchart template with shapes printed; students only fill words.
- *Stretch:* add a loop arrow (back to an earlier step) and explain where the program could get stuck forever.

**Common misconceptions.**
- Decision diamonds with more than two exits: at this level each diamond is one yes/no question.
- "A storyboard and a flowchart are the same." Use the "what the user sees vs what the program does" phrase.
- Forgetting an End: every path must reach End (or loop on purpose).

**Exit ticket.** Draw the correct shape for: (a) "Is it raining?" (b) "Take an umbrella" (c) "Start".

**Facilitator notes.**
- Laminate the symbol cards; they are reused in M3 (level flowcharts) and M5 (chatbot rules).
- The 20-second hand-wash timer is a deliberate preview of M2 timers.

---

#### LE-C5-M1-S4 — Team Roles & Planning the Mini-Project

**Objectives.** Students will be able to:
- Describe the three team roles and swap roles on a timer.
- Write a one-line problem statement, a storyboard and a flowchart for their team mini-project.
- Start building the first script of the mini-project.

**Remember Ring.**
1. (1 session back) Which flowchart shape is used for a yes/no question?
2. (1 session back) Storyboard or flowchart: which shows what the user sees?
3. (Class 4) What is "remixing" and what must you do when you remix? *(Change someone's project; give credit.)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Quick review; correct with symbol cards. |
| 5–9 | Hook | 60-second "bad teamwork" skit by the two adults: one hogs the mouse, one is on their phone, one shouts. Students name what went wrong. |
| 9–15 | Teach | Roles on lanyards: **Designer** (storyboard, sprites, sounds, looks), **Driver** (only person on the mouse/keyboard, builds what the team agrees), **Tester-Navigator** (reads the flowchart aloud, tests, keeps the bug log, keeps time). Rule: roles swap when the timer rings (every 10 min). Polite phrases: "Can I suggest…", "Let's test it", "Your turn to drive." |
| 15–20 | **Digital citizenship micro-lesson (part 1, 5 min of 18)** | See the Month 1 micro-lesson below. Part 1 here: "What is private information?" sorting game. |
| 20–35 | Guided planning | Teams of 3 (formed from diagnostic results: mix of levels) pick one mini-project from the menu (below) or the Problem Hunt wall. Fill the **Project Plan page**: Problem, User, Storyboard (4 panels), Flowchart, Task list (who does what). Facilitator signs off each plan before building. |
| 35–45 | Team build | Driver builds the first script (the start/event script). Timer swap at 10 minutes. |
| 45–50 | Share & reflect | Each team reads its problem statement aloud. Exit ticket. |

**Mini-project menu ("Helper Inventions"):**
1. **School Bag Packer** — asks the day, lists books (from S2).
2. **Hand-wash Helper** — 20-second timer with a song (from S3).
3. **Water Saver Tap** — click the tap to turn it off; a counter shows "litres saved".
4. **Lunch-box Matcher** — click a tiffin; it says whose it is by colour code (like Mumbai dabbawalas), no real names.
5. **Monsoon Ready?** — asks 3 yes/no questions (umbrella? raincoat? plastic cover for books?) and gives a result.

**Differentiation.**
- *Support:* teams choosing menu items 1 or 2 get the starter file from earlier sessions.
- *Stretch:* a team plan must include at least two decisions and one loop.

**Common misconceptions.**
- "Driver decides everything." The Driver builds what the *team* agreed on the plan.
- "Planning wastes time." Show that changing a plan on paper takes 10 seconds; changing code takes 10 minutes.

**Exit ticket.** "My role today was ___. One thing I did in that role was ___."

**Facilitator notes.**
- Sign off plans with a small tick; don't let teams start coding without a plan (this is the Blueprint Maker badge evidence).
- If devices are 1:2, teams of 3 share one device for build time and use the second for testing; adjust to 2 teams of 2–3 around one device.
- Watch for one child dominating; the role swap timer is non-negotiable.

---

#### LE-C5-M1-S5 — Build, Test, Show: Mini-Project Gallery Walk

**Objectives.** Students will be able to:
- Complete and test their planned mini-project, checking it matches the flowchart.
- Give and receive Glow & Grow feedback.
- Record a portfolio entry and reflect on planning.

**Remember Ring.**
1. (1 session back) Name the three team roles and one job of each.
2. (2 sessions back) Draw the flowchart shape for "Start".
3. (Class 4) Which block makes a sprite go to a random spot? *(`go to random position` or `go to x: (pick random) y: (pick random)`)*

| Min | Segment | What happens |
|---|---|---|
| 0–4 | Warm-up / Remember Ring | Fast round. |
| 4–6 | Hook | "Today your invention meets its users." Show the Glow (yellow) and Grow (green) sticky notes. |
| 6–10 | Teach | **Test against the plan:** Tester-Navigator reads each flowchart path aloud; Driver runs it; tick each path that works. Model with one team's plan. |
| 10–25 | Guided build / test | Finish and test. Roles swap at 10 min. Every team must test at least one "wrong" input (typo, clicking the wrong thing). |
| 25–33 | **Digital citizenship micro-lesson (part 2, 8 min)** | Finish the micro-lesson (below): "Would you put this in your project?" scenarios. Teams check their own project for private info. |
| 33–45 | Gallery walk | Half the teams stay to demo, half walk; swap after 6 min. Each visitor leaves 1 Glow and 1 Grow. |
| 45–50 | Share & reflect | Portfolio entry (journal page + `.sb3` saved to studio). Badge announcement. Exit ticket. |

**Differentiation.**
- *Support:* teams that are behind present their plan + partial build ("prototype"), which is fine at M1.
- *Stretch:* add a sound and a start screen; record a 30-second screen recording.

**Common misconceptions.**
- "If it runs once, it works." Testing means every path in the flowchart, including wrong answers.
- Glow/Grow is not "good/bad"; a Grow is a next step.

**Exit ticket.** "Did our code match our plan? Yes / Partly / No. One thing we changed from the plan and why: ___."

**Facilitator notes.**
- Run the rubric (below) during the gallery walk with a clipboard.
- Summer note for parents: optional Summer Sprint (not counted) with 3 "Helper Invention" ideas.
- Save every project to the class studio *and* the pendrive.

---

### Month 1 project brief: "Helper Invention" (planned mini-project)

**Brief.** In your team of three, notice a small problem at home or school, plan a Scratch helper with a storyboard and flowchart, build it, test every path, and show it at the gallery walk.

**Must have:** a problem + user statement; a 4-panel storyboard; a flowchart with ≥1 decision; a Scratch project with an event, `if-else`, and `ask`/`answer` or a click interaction; a bug log with ≥2 entries; a role swap record.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Starts but stops or gives wrong output on most paths | Main path works; other paths break | All flowchart paths work, including a wrong-input test | Works on all paths and handles unexpected input gracefully (e.g. "I don't understand, try again") |
| **Concept use** | Uses events only | Uses events + one `if` | Uses events, `if-else` and `ask`/`answer` (or a counter) correctly | Adds loops (`repeat until`) or nested decisions that match the flowchart |
| **Creativity/Design** | Default sprite/backdrop, no clear user | Some theming; user is vague | Clear user; look and sound fit the problem | Thoughtful, user-friendly design (clear instructions, Indian context, accessible text size) |
| **Process** | No plan, or plan done after coding | Plan exists but code does not match | Storyboard + flowchart signed off before coding; bug log with 2 entries; roles swapped | Plan updated when the team changed its mind, with a reason; bug log shows fix + retest |

### Month 1 digital citizenship micro-lesson (18 min, split S4 + S5): "Private Stays Private"
- **Part 1 (S4, 5 min) — Sort it:** cards with: favourite colour, home address, pet's name, school name, mother's phone number, favourite cricketer, photo of your face, your Scratch username. Teams sort into **Public OK / Ask an adult / Private**. Discuss why "school name + photo + first name" together can identify you.
- **Part 2 (S5, 8 min) — Would you put this in your project?** Scenarios: (a) a sprite that says "Hi, I am Aarav from DPS Sector 12" — fix it; (b) a classmate asks to use your photo as a sprite; (c) a pop-up asks for your phone number to "unlock" a costume. Students practise saying "No, I'll ask a trusted adult."
- **Part 3 (S5, 5 min) — Check your own project** for private info. Add the check to the gallery-walk checklist.

### Skill Badge: **Blueprint Maker**
Earned when: (1) the team's storyboard and flowchart were approved *before* coding; (2) the finished project matches the plan or the plan was updated with a reason; (3) the student completed at least two different roles. Recorded on the badge card and in the portfolio.

### Parent update (send at end of April)
> This month your child began Class 5 *Young Inventors* at Revonix Labs. They learned to plan like inventors, using storyboards and flowcharts, and worked in a team of three with roles (Designer, Driver, Tester-Navigator) to build a small "helper invention" in Scratch. Ask them: *"What problem did your invention solve, and who is the user?"* Over the summer break, an optional Summer Sprint idea sheet is attached; it is not required.

### Facilitator tips & troubleshooting (Month 1)
| Issue | Fix |
|---|---|
| Student forgot Scratch login | Teacher Account → reset student password; or use Scratch Desktop and save to pendrive, upload later |
| Projects not saving online | "Save now" fails on slow Wi-Fi: File → Save to your computer, then upload next session |
| Team conflict over the mouse | Enforce the timer; Driver changes only on the bell. Tester-Navigator can call a 1-minute "plan check" |
| A team wants a huge project ("a full Free Fire game!") | Praise the idea, put it in the "Big Ideas Parking Lot" for M8 capstone, and help them shrink it to one helper |
| `answer` comparison fails with spaces ("Monday ") | Show `contains`; or tell users to type exactly; record it in the bug log as a real-world bug |
| New joiners lost with variables | Give the Class 4 Catch-Up Pack for summer; pair with a Class 4 graduate in July |
| Gallery walk too noisy | Use the "3-voice levels" sign; demos limited to 60 seconds per visitor group |

---

## MONTH 2 — JULY: Game State — "Clean India" Game

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M2 | July | Game State: multiple variables, lives, timer, start/end screens | 8 | **"How does a game remember everything that is happening, and how can a game make people care about a cleaner India?"** |

### Month learning outcomes
Students will be able to:
1. Create and use **several variables** (score, lives, timer, speed) and choose "for all sprites" vs "for this sprite only".
2. Build a **countdown timer** and end the game when time runs out or lives reach 0.
3. Use a **game-state variable** (`gameState` = start / play / over) and backdrops to make start and end screens.
4. Playtest a game with a peer, record bugs, and fix them one at a time.
5. Explain how their game connects to a real cleanliness issue (Swachh Bharat, waste segregation) without shaming people.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Class 5) | Algorithmic thinking (multi-step rules for win/lose); Decomposition (game broken into player, litter, timer, screens); Pattern recognition (falling-object loop reused for every litter item); Abstract thinking (a variable as a "labelled box") |
| NCERT | *Maths Mela*: "We the Travellers" (time, counting down seconds, minutes ↔ seconds); number sense with negative change (`change lives by -1`). TWAU: waste, cleanliness and our environment; wet and dry waste |
| CSTA 1B | 1B-AP-09 (variables), 1B-AP-10 (conditionals, loops), 1B-AP-11 (decompose), 1B-AP-13 (playtest with users), 1B-AP-15 (test/debug), 1B-AP-16 (roles), 1B-IC-18 (computing for social good) |
| AI4K12 | Big Idea 2 Representation & Reasoning: the game "represents" the world with numbers (state); rules decide what happens next |
| NEP/NCF-SE | Project-based learning; environmental education link (Swachh Bharat, SDG 11/12) |

### Materials & tech
- Scratch 3 (Teacher Account) + Scratch Desktop fallback. Headphones.
- Starter files: `M2_CleanIndia_Use.sb3` (complete playable game to investigate), `M2_CleanIndia_Starter.sb3` (sprites + backdrops, no code), `M2_Scoreboard_Cricket.pdf` (printable), `M2_Playtest_Checklist.pdf`.
- Sprite/backdrop pack (on pendrive): green and blue dustbins, plastic bottle, chips packet, banana peel, newspaper, a beach backdrop (Juhu, Mumbai), a ghat backdrop (Varanasi), a school-ground backdrop, "Start" and "Game Over" backdrops. All CC0 or Revonix-made.
- Inventor's Journals, role lanyards, sticky notes, timer.
- **Offline fallback:** all files on pendrive; Scratch Desktop.

### Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Variable | A labelled box that stores a value that can change (score, lives) | चर |
| Game state | Everything the game must remember right now: score, lives, time, which screen | खेल की स्थिति |
| Global variable | "For all sprites": every sprite can read and change it | सभी स्प्राइट के लिए |
| Local variable | "For this sprite only": only that sprite has it | केवल इस स्प्राइट के लिए |
| Countdown timer | A variable that goes down by 1 every second | उलटी गिनती |
| Condition | A true/false check (`lives = 0`) | शर्त |
| Playtest | Letting someone else play your game to find problems | खेल-परीक्षण |

---

### Session plans

#### LE-C5-M2-S1 — What Does a Game Need to Remember?

**Objectives.** Students will be able to:
- List the pieces of information (state) a game must remember.
- Investigate a finished Scratch game and find where each variable is set and changed.
- Predict how the game behaves when a variable value is changed.

**Remember Ring.**
1. (M1, April) Name the three team roles.
2. (M1) What does a decision diamond in a flowchart hold? *(a yes/no question)*
3. (Class 4) What does `change [score] by 1` do?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Welcome back after summer. Questions on the projector; "stand up if you think the answer is A". |
| 5–12 | Hook (unplugged) | **Scoreboard Cricket.** Teacher narrates a 2-over match ("Four! … Wicket! … Wide ball!"). Teams keep score on the printed scoreboard. Ask: *"What did you have to remember?"* → runs, wickets, balls left, which team is batting. "Each of these is a **variable**. Together they are the **game state**." |
| 12–20 | Teach (Use / Predict) | Open `M2_CleanIndia_Use.sb3` on the projector. Predict: "What happens when the bottle hits the sand?" Run. Tick the variable checkboxes to show `score`, `lives`, `time` on stage. Investigate: find each `set` block. |
| 20–35 | Guided investigation | Teams play the Use file, then answer the **Investigate sheet**: (1) Where is `lives` set to 3? (2) Which sprite changes `score`? (3) What makes the game end? (4) Change `set lives to 3` to 10: predict, run, describe. (5) Change `set time to 60` to 15. |
| 35–45 | Independent modify | Make one change that makes the game harder and one that makes it easier, using only variables. Write both in the journal. |
| 45–50 | Share & reflect | Two students share their "harder" change. Exit ticket. |

**Differentiation.**
- *Support:* Investigate sheet with screenshots of the scripts to circle.
- *Stretch:* find the `speed` variable and explain why the game gets faster over time.

**Common misconceptions.**
- "A variable is a sprite." A variable is a value stored in a box; a sprite is a character.
- "Ticking the checkbox creates the variable." The checkbox only shows it on the stage.

**Exit ticket.** List 3 variables a Kabaddi game would need.

**Facilitator notes.**
- Re-form teams from M1 (keep them balanced; pair new joiners with Class 4 graduates).
- Key line: *"A game is a machine that remembers numbers and follows rules about them."*

---

#### LE-C5-M2-S2 — Score and Lives: Building with Two Variables

**Objectives.** Students will be able to:
- Create two variables (`score`, `lives`) and set them at the start of the game.
- Change each variable at the correct moment using `if touching` and position checks.
- Explain the difference between "for all sprites" and "for this sprite only".

**Remember Ring.**
1. (1 session back) What is "game state"?
2. (M1) What is a storyboard for?
3. (Class 4) Which blocks make a sprite fall smoothly? *(`change y by -5` inside `forever`)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Show a game where the score keeps climbing even after you lose. "What's broken?" |
| 8–15 | Teach | Variables → Make a Variable → `score` (for all sprites), `lives` (for all sprites). Demonstrate a *local* variable: `fallSpeed` "for this sprite only" in a litter sprite, so each litter item falls at its own speed. Analogy: a global box on the teacher's desk vs a box in each student's bag. |
| 15–32 | Guided build | From `M2_CleanIndia_Starter.sb3`, build together:<br>**Stage:** `when green flag clicked` → `set [score] to 0` → `set [lives] to 3`.<br>**Dustbin:** `forever` → `if <key [left arrow] pressed> then change x by -10`; same for right with `10`.<br>**Bottle:** `when green flag clicked` → `go to x: (pick random -220 to 220) y: 180` → `forever` → `change y by -4` → `if <touching [Dustbin]?> then change [score] by 1; go to x: (pick random -220 to 220) y: 180` → `if <(y position) < -170> then change [lives] by -1; go to x: (pick random -220 to 220) y: 180`. |
| 32–44 | Independent build | Duplicate the bottle to make a chips packet and a banana peel. Give each a different `fallSpeed` (local) and use `change y by ((0) - (fallSpeed))`. Test that all three change the *same* score. |
| 44–50 | Share & reflect | Ask: "Why must `score` be for all sprites?" Exit ticket. |

**Differentiation.**
- *Support:* bottle script provided; students duplicate and edit.
- *Stretch:* when lives reach 0, `say [Game over!]` and `stop [all]`.

**Common misconceptions.**
- Making `score` "for this sprite only" in each litter sprite gives three separate scores. Show the duplicate names in the palette.
- Putting `set score to 0` inside `forever` (the score never grows).

**Exit ticket.** A coin sprite and a gem sprite both add to the score. Should `score` be for all sprites or this sprite only? Why?

**Facilitator notes.**
- Prepare litter costumes with the centre in the middle so `y position` checks behave.
- The "y < −170" ground check is simpler than colour sensing this month; colour sensing returns in M3 platformers.

---

#### LE-C5-M2-S3 — Beat the Clock: Timers

**Objectives.** Students will be able to:
- Build a countdown timer using `repeat until`, `wait 1` and `change by -1`.
- Compare the built-in `timer` block with a countdown variable.
- End the game with a win or lose result when time reaches 0.

**Remember Ring.**
1. (1 session back) What is the difference between a global and a local variable?
2. (1 session back) Which block makes lives go down by one? *(`change [lives] by -1`)*
3. (M1) What is the Tester-Navigator's job?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–9 | Hook | Class counts down from 10 out loud like an ISRO launch. "What did your brain do every second?" → subtract 1, wait, check if zero. |
| 9–16 | Teach | Two ways: (a) Sensing → `timer` counts *up* from the last `reset timer`; (b) a countdown variable `time`. Stage script:<br>`when green flag clicked` → `set [time] to 60` → `repeat until <(time) = 0>` { `wait 1 seconds` → `change [time] by -1` } → `stop [all]`.<br>Maths link: 60 seconds = 1 minute; how many seconds in 2½ minutes? (150) |
| 16–32 | Guided build | Add the countdown to the game. Replace `stop all` with: `if <(score) > 9> then switch backdrop to [You Win] else switch backdrop to [Try Again]`. Test with time set to 10 ("test with small numbers"). |
| 32–44 | Independent build | Add a `speed` variable that increases every 15 seconds: inside the timer loop, `if <((time) mod (15)) = 0> then change [speed] by 1`; litter uses `change y by ((0) - (speed))`. Support teams skip `mod` and `change [speed] by 0.1` every second. |
| 44–50 | Share & reflect | Two teams show their win/lose rule. Exit ticket. |

**Differentiation.**
- *Support:* timer script on a printed card to copy.
- *Stretch:* show time as minutes:seconds with `join (floor of ((time) / (60))) (join [:] ((time) mod (60)))`.

**Common misconceptions.**
- `repeat until <(time) < 0>` ends the game at −1. Discuss "equal to 0" vs "less than 1".
- Putting a timer script in every litter sprite, so time drops three times too fast. One clock, on the Stage.

**Exit ticket.** Put these in order for a 30-second countdown: `wait 1`, `set time to 30`, `change time by -1`, `repeat until time = 0`.

**Facilitator notes.**
- `wait 1` inside a loop drifts slightly; fine for games. The built-in `timer` is more exact (stretch discussion).
- Key line: *"Test with small numbers."*

---

#### LE-C5-M2-S4 — Start Screens, End Screens and Game State

**Objectives.** Students will be able to:
- Use a `gameState` variable with text values ("start", "play", "over") to control what runs.
- Use `when backdrop switches to` to show start and end screens.
- Explain why sprites must hide or stop when the game is over.

**Remember Ring.**
1. (1 session back) Why should there be only one countdown script?
2. (1 week back) What does "for this sprite only" mean?
3. (M1) What is a flowchart's oval used for? *(start/end)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Play a game where litter keeps falling during the "Game Over" screen. "What's wrong?" |
| 8–15 | Teach | Flowchart on board: Start screen → (Space pressed) → Play → (lives = 0 or time = 0) → Over screen. Introduce `gameState` (global).<br>**Stage:** `when green flag clicked` → `set [gameState] to [start]` → `switch backdrop to [Start]`.<br>`when [space] key pressed` → `if <(gameState) = [start]> then` { `set [gameState] to [play]`, `set score/lives/time`, `switch backdrop to [Beach]` }.<br>**Litter:** `when backdrop switches to [Beach]` → `show` → `repeat until <not <(gameState) = [play]>>` { fall rules } → `hide`. |
| 15–20 | **Digital citizenship micro-lesson (part 1, 5 min)** | "Is my game kind to the player?" (see below). |
| 20–35 | Guided build | Add Start and Game Over backdrops. Start the timer only when the state becomes "play". When lives = 0: `set [gameState] to [over]`, `switch backdrop to [Game Over]`. |
| 35–45 | Independent build | Add "Press Space to play again" on the Game Over screen (resets all variables). Test the full loop: start → play → over → start. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* starter with backdrops and the Stage script ready; students add the litter `show`/`hide` rules.
- *Stretch:* two end screens (Win vs Lose) and a `highScore` variable that changes only `if <(score) > (highScore)>`.

**Common misconceptions.**
- Typos in state values: Scratch's `=` ignores capital letters, but "play " with a trailing space fails. Copy-paste the word.
- "`stop all` is the only way to end." It also stops the restart; a game state is cleaner.

**Exit ticket.** Draw the 3 game states as boxes with arrows and label what moves the game from one to the next.

**Facilitator notes.**
- `when backdrop switches to` is a gentle preview of broadcasts (M3): "the Stage announced something and sprites reacted".
- Teach "File → Save to your computer" as a backup before big changes.

---

#### LE-C5-M2-S5 — Design Your Clean India Game

**Objectives.** Students will be able to:
- Plan an original single-level game with a storyboard, a state flowchart and a variable table.
- Choose a real cleanliness problem and a user (who plays it, what should they learn?).
- Begin building their team game from the plan.

**Remember Ring.**
1. (1 session back) Name the 3 values our `gameState` used.
2. (2 sessions back) Say the countdown loop in words.
3. (M1) What is a "user"?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Photos: Indore (repeatedly ranked India's cleanest city in Swachh Survekshan), a beach clean-up at Versova, wet/dry dustbins in school. "Which problem will YOUR game help people think about?" |
| 10–15 | **Digital citizenship micro-lesson (part 2, 5 min)** | "Kind, not shaming" (see below). |
| 15–30 | Guided planning | Each team completes the **Game Design page**: Problem + user; Theme (beach, ghat, school canteen, railway platform, park); Storyboard (start, play, win, lose); **Variable table** (name, global/local, starting value, what changes it); Win/lose rules. Facilitator approves. Idea bank: wet/dry segregation (two bins, press W/D to switch `binType`, wrong bin = −1 life); "Plastic-free river" boat; canteen tray sorting; tree-planting before the monsoon timer ends. |
| 30–45 | Team build | Start from `M2_CleanIndia_Starter.sb3` or remix the S2–S4 practice file. Roles swap every 7–8 minutes. |
| 45–50 | Share & reflect | Each team reads out its variable table. Exit ticket. |

**Differentiation.**
- *Support:* use the beach template, changing art and one rule.
- *Stretch:* ≥4 variables including one local variable and a difficulty `speed` variable.

**Common misconceptions.** "More variables = better game." Each variable must have a job in the table.

**Exit ticket.** "Our game teaches the player that ___."

**Facilitator notes.**
- Variable tables are key Process evidence; keep the journal page.
- Steer teams to *positive action* framing (clean, sort, recycle), never "catch the dirty people".

---

#### LE-C5-M2-S6 — Build & Mid-Point Playtest

**Objectives.** Students will be able to:
- Build the core play loop from their plan.
- Playtest another team's game with a checklist and give specific feedback.
- Log bugs as "expected / happened / fix".

**Remember Ring.**
1. (1 session back) What goes in a variable table?
2. (1 week back) How do you stop litter falling on the Game Over screen?
3. (Class 4) What is the debugging routine? *(Read → Predict → Test → Fix one thing → Test again)*

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–7 | Hook | "Today a real player tries your game." |
| 7–12 | Teach | Model a bug-log entry: *Expected: lives go down once when the bottle hits the sand. Happened: lives went down 3 times. Guess: bottle stayed below −170 for 3 frames. Fix: move it to the top straight after `change lives`.* |
| 12–30 | Team build | Build until the core loop works (move, fall, score, lives, timer). Checkpoint at minute 25: each team shows score + lives working. |
| 30–42 | Mid-point playtest | Teams pair up. Team A's Tester-Navigator plays Team B's game for 3 min with the **Playtest Checklist**: Can I tell how to play? Does score go up correctly? Do lives go down? Does time end the game? Too easy/hard? One Glow, one Grow. Swap. |
| 42–50 | Share & reflect | Teams choose their top 2 fixes for next session. Exit ticket. |

**Differentiation.**
- *Support:* facilitator sits with teams that missed the checkpoint; reduce scope to score + timer.
- *Stretch:* a rare power-up (compost bin gives +1 life) that appears when `pick random 1 to 10 = 1`.

**Common misconceptions.** "The tester is criticising me." Feedback is about the game, not the person.

**Exit ticket.** Write one bug you found or fixed: expected / happened / fix.

**Facilitator notes.** Protect the playtest time; collect playtest sheets as Process evidence.

---

#### LE-C5-M2-S7 — Polish: Balance, Sound and Fixes

**Objectives.** Students will be able to:
- Fix playtest bugs and retest.
- Balance difficulty by tuning one variable value at a time.
- Add instructions, sounds and visual feedback that help the user.

**Remember Ring.**
1. (1 session back) What three things go in a bug-log entry?
2. (1 week back) How does `repeat until <(time) = 0>` work?
3. (M1) Name one Inventor's Code rule.

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Play a "too hard" version (speed 15) and a "too easy" one (speed 1). "Which is fun?" |
| 8–14 | Teach | **Balancing:** change one number, test, note. **Feedback:** `start sound [pop]` on catch, `change [color] effect by 25` flash on a lost life, `say [+1] for 0.5 seconds`. Big-text instructions on the Start screen. |
| 14–30 | Guided build | Fix the top-2 playtest issues. Tune `speed`, `lives`, `time` for a 60-second game a Class 3 child could almost win. |
| 30–36 | **Digital citizenship micro-lesson (part 3, 6 min)** | "My screen week" check-in (see below). |
| 36–45 | Independent build | Add instructions, sounds and a positive real-world message on the win screen ("Separate wet and dry waste at home!"). Avoid made-up statistics. |
| 45–50 | Share & reflect | Save to studio + pendrive; record a 30–60 s screen recording (no faces; no voice unless consented). Exit ticket. |

**Differentiation.**
- *Support:* checklist of 3 polish items; do any 2.
- *Stretch:* keep `highScore` across "play again" (do not reset it on restart).

**Common misconceptions.** Changing three values at once and not knowing which one helped.

**Exit ticket.** "We changed ___ from ___ to ___ because ___."

**Facilitator notes.** Check any facts students add; a general message is safer than a wrong number.

---

#### LE-C5-M2-S8 — Clean India Arcade: Gallery Walk & Badge

**Objectives.** Students will be able to:
- Demo their game and explain each variable (2-minute "walk me through it").
- Give and receive Glow & Grow feedback.
- Write a portfolio reflection.

**Remember Ring.**
1. (1 session back) Why change only one number at a time when balancing?
2. (1 week back) What does a game-state variable do?
3. (M1) Storyboard vs flowchart: what's the difference?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Set up the "Clean India Arcade": devices open on Start screens, a table card with team name and the problem the game is about. |
| 8–12 | Teach | Model a 1-minute walk-through: "Our game is about ___. Our variables are ___. Lives go down when ___. The game ends when ___." |
| 12–32 | Gallery walk | Two rounds of 9 minutes (half demo, half visit) with a 2-minute changeover. Visitors play and leave Glow/Grow notes. Facilitator does 4–5 artifact interviews and fills the rubric. |
| 32–42 | Reflection | Portfolio page: What I made / What was hard / What I'd change. Team self-assessment against the rubric. |
| 42–50 | Share & close | **State Keeper** badge ceremony. Preview M3: "Next month your game gets levels, and sprites send each other messages." Exit ticket. |

**Differentiation.**
- *Support:* sentence-starter card for the walk-through.
- *Stretch:* explain one bug you fixed and how you found it.

**Common misconceptions.** "Glow & Grow is a score." It is advice for the next version.

**Exit ticket.** Rate yourself: "I can use several variables in a game" — Emerging / Developing / Proficient / Advanced.

**Facilitator notes.** If parents visit, apply photo-consent rules. Add every final game to the class studio "Clean India Arcade 2026".

---

### Month 2 project brief: "Clean India" single-level game

**Brief.** Design and build a one-level Scratch game that helps players think about keeping India clean (litter, plastic, wet/dry waste, clean rivers). Your game must remember its state using variables.

**Must have:** a start screen with instructions; a play screen; **≥3 variables** (score, lives, time) set at the start; a countdown timer; win and/or lose screens controlled by `gameState` or backdrop events; "play again"; a positive real-world message; the Game Design page (storyboard + variable table) and a bug log.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Game starts but score/lives/time rules don't work | Core loop works; ending or restart is buggy | Start → play → end → play again works reliably | Works reliably and is balanced (fair difficulty, tested with a player) |
| **Concept use** | One variable used | 2–3 variables, some not reset at start | ≥3 variables set at start and changed correctly; countdown timer; game-state control | Also uses a local variable, a speed variable or a high score correctly, and explains global vs local |
| **Creativity/Design** | Default art; theme unclear | Theme clear; little feedback to the player | Clear theme and user; instructions; sound/visual feedback | Original twist (wet/dry sorting, power-ups); respectful, positive message; very easy to understand |
| **Process** | No plan or bug log | Plan exists; bug log thin | Variable table done before coding; playtest done; ≥3 bug-log entries with fixes | Playtest-driven changes recorded with before/after; roles shared fairly |

### Month 2 digital citizenship micro-lesson (16 min, split S4 + S5 + S7): "Is My Game Kind?"
- **Part 1 (S4, 5 min) — Screen balance:** "How long should a game take?" Why our games are 60 seconds, not endless. Name tricks that keep people playing too long (endless levels, "come back tomorrow for a reward"). Class rule: *our games have a clear end.*
- **Part 2 (S5, 5 min) — Kind, not shaming:** a game that says "People from ___ are dirty" is unkind and untrue. Rewrite examples into positive actions ("Help clean the ghat!").
- **Part 3 (S7, 6 min) — My screen week:** students fill a mini chart in their journal (it stays with them; Revonix collects nothing) and choose one offline swap (play outside, read, help at home).

### Skill Badge: **State Keeper**
Earned when the team game uses **≥3 variables** that are set at the start and changed correctly, has working start and end screens, and the student can explain in the walk-through what each variable does and when it changes.

### Parent update (end of July)
> In July your child built a "Clean India" game in Scratch with their team. They learned how games remember things using **variables** (score, lives, a countdown timer) and how to make start and game-over screens. Ask them to show you the game and explain: *"What happens when lives reach zero?"* Ask too what message their game shares about keeping India clean.

### Facilitator tips & troubleshooting (Month 2)
| Issue | Fix |
|---|---|
| Score shows two different values | A duplicate local `score` exists in one sprite; delete it (right-click the variable → delete) |
| Lives drop by 2–3 per miss | Sprite stays below the ground line for several frames; move it to the top immediately after `change lives` |
| Timer goes down too fast | Countdown script copied into several sprites; keep it only on the Stage |
| Game keeps running on the Game Over screen | Litter loops don't check `gameState`; use `repeat until <not <(gameState) = [play]>>` then `hide` |
| Variable monitors clutter the stage | Right-click → "large readout" for score; untick internal variables (`speed`, `gameState`) |
| New joiner still lost | Give a "Driver-light" job (sprites/sounds); 5-minute side lesson on `set` vs `change` |
| Shared-device teams of 3 | Strict 7–8 min role swaps; the non-driver plays on a second device when testing |

---

## MONTH 3 — AUGUST: Messages & Levels — Multi-Level Platformer

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M3 | August | Messages & Levels: broadcasts, multi-level games, custom blocks (intro to functions) | 8 | **"How do the parts of a big program talk to each other, and how can we stop writing the same code again and again?"** |

### Month learning outcomes
Students will be able to:
1. Use `broadcast`, `broadcast and wait` and `when I receive` to coordinate several sprites and the Stage.
2. Build a game with **≥2 levels** using a `level` variable, backdrop changes and level-start messages.
3. Create **custom blocks** in My Blocks (with and without inputs) and explain them as "a recipe with a name" (first idea of a function).
4. Investigate and modify platformer movement (gravity, jumping, ground detection) using a `yVelocity` variable.
5. Comment their code and explain the order in which messages happen.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Class 5) | Abstract thinking (custom blocks hide detail behind a name); Decomposition (levels, messages, block definitions); Algorithmic thinking (order of messages; gravity rules); Pattern recognition (each level reuses the same pattern) |
| NCERT | *Maths Mela*: "Maps and Locations" (designing level maps on the x-y grid, start and goal coordinates); "Angles as Turns" (jump arcs, direction 90/−90). TWAU: landforms and regions of India (levels themed on backwaters, desert, mountains) |
| CSTA 1B | 1B-AP-10 (control structures, events/messages), 1B-AP-11 (decompose), 1B-AP-12 (modify/remix starter), 1B-AP-14 (credit when remixing), 1B-AP-15 (debug), 1B-AP-16 (roles), 1B-AP-17 (comments, explain) |
| AI4K12 | Big Idea 2 Representation & Reasoning: a program is made of parts that send signals, like sensors and systems in a robot |
| NEP/NCF-SE | Inquiry and project-based learning; cross-curricular geography link |

### Materials & tech
- Scratch 3 (Teacher Account) + Scratch Desktop. Headphones.
- Starter files: `M3_Assembly_Use.sb3` (school-assembly broadcast demo), `M3_Countdown_Wait_Demo.sb3`, `M3_Platformer_Starter.sb3` (player with gravity, 1 level, ground in a single green colour #00AA00, a goal flag), `M3_MyBlocks_Practice.sb3`, `M3_Level_Template.sb3` (3 empty level backdrops: "Level 1", "Level 2", "Level 3").
- **Broadcast Relay** card pack (message cards + "listener" role cards), symbol cards from M1.
- Backdrop pack: Kerala backwaters, Thar desert, Himalayan snow, Mumbai monsoon street; sprites: auto-rickshaw, camel, yak, umbrella, puddle.
- **Offline fallback:** pendrive + Scratch Desktop.

### Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Broadcast | Sending a message to every sprite and the Stage at once | संदेश भेजना |
| Receive | A script that starts when a certain message arrives | संदेश प्राप्त करना |
| Broadcast and wait | Send a message and wait until all receivers finish | संदेश भेजकर रुकना |
| Level | A stage of a game; a `level` variable remembers which one | स्तर |
| Custom block | Your own block made in My Blocks; a named set of steps | अपना ब्लॉक |
| Input (parameter) | A value you give a custom block, like `jump (15)` | इनपुट |
| Gravity | A rule that keeps pulling the sprite down | गुरुत्वाकर्षण |
| Comment | A note in the code for humans, not the computer | टिप्पणी |

---

### Session plans

#### LE-C5-M3-S1 — Broadcast Relay: How Sprites Talk

**Objectives.** Students will be able to:
- Explain broadcasting as "one sender, many listeners".
- Predict which scripts run when a message is broadcast.
- Investigate a project that uses broadcasts and find each sender and receiver.

**Remember Ring.**
1. (1 week back, M2) What does a `gameState` variable do?
2. (4 weeks back, M2 start) What is the difference between a global and local variable?
3. (12 weeks back, M1) Draw the flowchart shape for a decision.

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–13 | Hook (unplugged) | **Broadcast Relay.** Each student gets a secret listener card: "When you hear GREEN, wave", "When you hear GREEN, clap twice", "When you hear RAIN, open an imaginary umbrella", "You listen for nothing". The teacher calls messages; the class reacts. Then a student becomes the broadcaster. Debrief: one message, many reactions; listeners who don't listen for a message ignore it. |
| 13–20 | Teach (Predict → Run) | Open `M3_Assembly_Use.sb3`: the Principal sprite does `broadcast [anthem]`; students (3 sprites) `when I receive [anthem]` → stand (switch costume); the Stage plays music. Predict what happens if one student sprite listens for "Anthem2" instead. Run. Show the message dropdown → "New message". |
| 20–35 | Guided investigate / modify | Investigate sheet: list every message, who sends it, who receives it (table: Message / Sender / Receivers / What happens). Modify: add a new message `prayer` sent when the bell is clicked; two sprites fold hands. |
| 35–45 | Independent build | Add your own message to the assembly (e.g. "announcement" → a sprite says "Holiday tomorrow for Raksha Bandhan!", the others jump). |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* pre-made message names; students only connect `when I receive` blocks.
- *Stretch:* make a chain: message A causes a sprite to broadcast message B.

**Common misconceptions.**
- "A broadcast goes to one sprite." It goes to all; only scripts with a matching `when I receive` respond.
- "Broadcasts carry a value." In Scratch they carry only a name; values travel in variables.

**Exit ticket.** Fill in: Message ___ is sent by ___ and received by ___ who then ___.

**Facilitator notes.** Keep the Broadcast Relay cards for S2 and M4 reuse. Key line: *"A broadcast is a school-bell announcement: everyone hears it, only some act."*

---

#### LE-C5-M3-S2 — Broadcast and Wait: Getting the Order Right

**Objectives.** Students will be able to:
- Choose between `broadcast` and `broadcast and wait`.
- Use broadcasts to run a start screen and a "Level 1" message.
- Debug a timing problem caused by message order.

**Remember Ring.**
1. (1 session back) What block starts a script when a message arrives?
2. (1 week back, M2) Why should a countdown script be on the Stage only?
3. (M1) Name one Inventor's Code rule.

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–9 | Hook | Run `M3_Countdown_Wait_Demo.sb3`: a race starts *while* "3, 2, 1" is still being said. "Why did the runners cheat?" |
| 9–17 | Teach | `broadcast [countdown]` = send and carry on immediately. `broadcast [countdown] and wait` = send and wait until every receiver's script finishes. Fix the demo by changing one block. Board pattern:<br>`when green flag clicked` → `broadcast [show start screen]`<br>`when [space] key pressed` → `broadcast [countdown] and wait` → `broadcast [start level 1]`. |
| 17–33 | Guided build | Remix your M2 Clean India game (or the M2 Use file): replace backdrop-switch events with broadcasts `start game`, `game over`, `you win`. The Stage sends; the dustbin, litter and Stage receive. Test that litter only falls after the countdown. |
| 33–44 | Independent build | Add a 3-2-1 countdown sprite that runs on `when I receive [countdown]`. Use `broadcast and wait` so the game waits for it. |
| 44–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* step cards showing which old block to swap for which broadcast.
- *Stretch:* add a "pause" message on the P key that stops litter (`stop [other scripts in sprite]`) and a "resume" message.

**Common misconceptions.**
- Using `broadcast and wait` with a receiver that runs `forever`: the sender waits forever. Spot it in the demo.
- Two scripts receiving the same message run "at the same time", not in a guaranteed order; don't rely on which goes first.

**Exit ticket.** Which block would you use for "Show instructions, and only after they finish, start level 1"? Why?

**Facilitator notes.** Students keep their M2 game as a separate copy ("Save as a copy") before converting it.

---

#### LE-C5-M3-S3 — Jump! Platformer Physics

**Objectives.** Students will be able to:
- Explain gravity in a game as "change y-velocity by −1 every frame".
- Modify jump height, gravity and speed using variables.
- Use colour sensing to detect the ground and stop falling.

**Remember Ring.**
1. (1 session back) `broadcast` vs `broadcast and wait`: what's the difference?
2. (1 week back) What is a broadcast?
3. (Class 4) Which block checks if a sprite touches a colour?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–9 | Hook | Toss a soft ball up: it slows, stops, then falls faster. "Can we teach a sprite to do that?" |
| 9–17 | Teach (Predict → Run → Investigate) | Open `M3_Platformer_Starter.sb3`. Player script:<br>`when I receive [start level]` → `set [yVelocity] to 0` → `forever` {<br>&nbsp;&nbsp;`change [yVelocity] by -1` → `change y by (yVelocity)`<br>&nbsp;&nbsp;`if <touching color [green]?> then` { `repeat until <not <touching color [green]?>>` { `change y by 1` } → `set [yVelocity] to 0`<br>&nbsp;&nbsp;&nbsp;&nbsp;`if <key [up arrow] pressed?> then set [yVelocity] to 12` }<br>&nbsp;&nbsp;`if <key [right arrow] pressed?> then change x by 5`; left = −5 }<br>Predict: what if `yVelocity` starts at 12 and drops by 1 each frame? (rises 12, 11, 10… then falls). |
| 17–33 | Guided modify | Modify one variable at a time and record in the journal: jump 12 → 18; gravity −1 → −0.5 (moon level!); speed 5 → 8. Then add a `gravity` variable so each level can have different gravity. |
| 33–44 | Independent build | Draw your own ground platforms on the backdrop in the *same* green (use the colour picker). Add a goal flag sprite: `if <touching [Player]?> then say [Level complete!]`. |
| 44–50 | Share & reflect | Show a "moon gravity" version. Exit ticket. |

**Differentiation.**
- *Support:* only modify the numbers; no new scripts.
- *Stretch:* wall detection: after `change x by 5`, `if <touching color [brown]?> then change x by -5`.

**Common misconceptions.**
- Ground in slightly different greens → sprite falls through. Use the eyedropper for the exact colour.
- "Jumping in the air again" (double jump): the up-arrow check must be inside the "touching ground" `if`.

**Exit ticket.** If `yVelocity` is 3 and gravity is −1, what is `yVelocity` after 2 frames? *(1)*

**Facilitator notes.** The physics script is given (Use/Modify); students are not expected to invent it. NCERT "Angles as Turns" link: direction 90 = right, −90 = left; `point in direction` to face the way you walk.

---

#### LE-C5-M3-S4 — My Blocks: Recipes with a Name

**Objectives.** Students will be able to:
- Create a custom block with My Blocks and use it in several places.
- Add an input to a custom block (e.g. `jump (height)`).
- Explain why custom blocks make code shorter and easier to fix.

**Remember Ring.**
1. (1 session back) What does `change [yVelocity] by -1` do every frame?
2. (1 week back) What happens if a receiver of `broadcast and wait` never ends?
3. (4 weeks back, M2) How do you make a countdown timer?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook (unplugged) | Recipe card: "Dal: wash dal, boil, **make tadka**, mix." "Sabzi: chop, cook, **make tadka**, serve." Ask: why does the recipe just say "make tadka" and not repeat the 5 steps? "Make tadka" is a named recipe used inside other recipes. That is a **custom block** (programmers call it a *function*). |
| 10–17 | Teach | My Blocks → Make a Block → `reset player`. Under `define reset player`: `go to x: -200 y: -100`, `set [yVelocity] to 0`, `point in direction 90`, `show`. Use it at level start *and* when the player touches lava. Then make `jump (height)` with a number input: `define jump (height)` → `set [yVelocity] to (height)`. Show "Run without screen refresh" for the ground-fixing loop (`define land on ground`). |
| 17–22 | **Digital citizenship micro-lesson (part 1, 5 min)** | "Remix with respect" (see below). |
| 22–37 | Guided build | In `M3_MyBlocks_Practice.sb3` (a messy platformer with the same 6 blocks copied in 4 places), replace the copies with `reset player` and `jump (12)`. Count blocks before and after. |
| 37–45 | Independent build | Make one more custom block for your platformer (`move (speed)`, `next level`, `lose a life`). Add a comment to each `define` explaining what it does. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* make `reset player` only (no inputs).
- *Stretch:* `define jump (height) times (n)` for a double-bounce power-up; or a `spawn enemy at x: (x) y: (y)` block.

**Common misconceptions.**
- "The define block runs on its own." It only runs when the custom block is *used* (called).
- Input names (`height`) only exist inside the `define` script; dragging them elsewhere gives an empty value.

**Exit ticket.** Write the name of a custom block you would make for a cricket game and the 3 steps inside it.

**Facilitator notes.** Key line: *"If you copy the same blocks a third time, make a block."* Custom blocks are per-sprite in Scratch; each sprite needs its own definitions.

---

#### LE-C5-M3-S5 — Plan Your Multi-Level Platformer: "Bharat Yatra"

**Objectives.** Students will be able to:
- Plan a 2–3 level game with a level map, a message flowchart and a custom-block list.
- Decide what changes between levels (backdrop, gravity, enemies, speed).
- Build Level 1 with level-start broadcasts.

**Remember Ring.**
1. (1 session back) What is a custom block? Give an example.
2. (1 session back) What does an input do in `jump (height)`?
3. (1 week back) Why must all ground be one exact colour?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–9 | Hook | Show a sample "Bharat Yatra": Level 1 Kerala backwaters (jump between boats), Level 2 Thar desert (avoid moving dunes), Level 3 Himalaya (lower gravity, slippery ice). "Where will YOUR yatra go?" |
| 9–16 | Teach | The **level pattern**:<br>Stage: `when I receive [start game]` → `set [level] to 1` → `broadcast [start level]`.<br>Stage: `when I receive [start level]` → `switch backdrop to (join [Level ] (level))`.<br>Goal flag: `if <touching [Player]?> then change [level] by 1; if <(level) > 3> then broadcast [you win] else broadcast [start level]`.<br>Enemy: `when I receive [start level]` → `if <(level) = 2> then show else hide`. |
| 16–31 | Guided planning | **Level Plan page**: level map sketches on an x-y grid (start x/y, goal x/y), what changes per level, a **message flowchart** (start game → start level → … → you win / game over), a variable table (`level`, `lives`, `gravity`, `yVelocity`), custom-block list. Facilitator approves. Themes: Bharat Yatra, Monsoon Mumbai (puddles, umbrellas), Save the Sundarbans (mangroves, tides), Space with ISRO (Moon, Mars gravity). |
| 31–45 | Team build | From `M3_Level_Template.sb3` + the physics player: build Level 1 and the level pattern. Swap roles every 7 minutes. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* 2 levels only; same enemies, different backdrops.
- *Stretch:* 3 levels plus a different `gravity` per level, set in `when I receive [start level]`.

**Common misconceptions.** Using a separate green-flag script per level instead of one `start level` message; levels then all start at once.

**Exit ticket.** List the messages in your game in the order they are sent.

**Facilitator notes.** Level maps on x-y grid are the NCERT "Maps and Locations" link; display them on the wall.

---

#### LE-C5-M3-S6 — Build Levels & Mid-Point Peer Check

**Objectives.** Students will be able to:
- Build Level 2 (and 3) using the level pattern and custom blocks.
- Peer-check another team's game against its plan.
- Fix message-order bugs.

**Remember Ring.**
1. (1 session back) Which variable tells the game which level it is on?
2. (1 week back) Why use "Run without screen refresh" for the landing loop?
3. (4 weeks back, M2) What goes in a bug-log entry?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–7 | Hook | "Halfway check: can a stranger reach Level 2?" |
| 7–12 | Teach | Debugging messages: add a temporary `say (join [got start level, level = ] (level)) for 1 seconds` to see when a message arrives. Remove it later. |
| 12–30 | Team build | Build Level 2. Checkpoint at minute 25: touching the flag moves to Level 2 with the player reset (`reset player`). |
| 30–42 | Mid-point peer check | Pair teams. Checklist: Does Level 1 start correctly? Does the player reset on each level? Does the enemy appear only on its level? Is there a custom block? Is it fair (can you reach the goal)? Glow + Grow. |
| 42–50 | Share & reflect | Plan top-2 fixes. Exit ticket. |

**Differentiation.**
- *Support:* facilitator gives a working `next level` custom block to drop in.
- *Stretch:* a `lives` system across levels using the M2 pattern, broadcasting `game over` at 0.

**Common misconceptions.** Flag touching for several frames → level jumps 1 → 3. Fix: hide the flag or `wait until <not <touching [Player]?>>` after `change level by 1`.

**Exit ticket.** Expected / happened / fix for one bug.

**Facilitator notes.** Level-skipping is the #1 bug this month; have the fix ready on a card.

---

#### LE-C5-M3-S7 — Polish: Win Screen, Comments and Fair Levels

**Objectives.** Students will be able to:
- Complete the final level and the win and game-over screens.
- Add comments to explain scripts and custom blocks.
- Test difficulty so each level is a little harder but fair.

**Remember Ring.**
1. (1 session back) How do you stop the level jumping from 1 to 3?
2. (1 week back) Why use a custom block for `reset player`?
3. (M1) Who is the "user" of your platformer?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Show two versions of the same script: one with comments, one without. "Which would you rather fix in December?" |
| 8–13 | Teach | Right-click → Add Comment. A good comment says *why*: "Reset here so the player doesn't start inside the wall." Difficulty curve: Level 1 easy, Level 2 adds one challenge, Level 3 adds one more. |
| 13–19 | **Digital citizenship micro-lesson (part 2, 6 min)** | Credits screen (see below). |
| 19–36 | Guided / team build | Finish levels, `you win` and `game over` screens (broadcast-driven). Add ≥3 comments. Add a credits line if any assets were remixed. |
| 36–45 | Independent test | Each team member plays all levels once; Tester-Navigator records time to finish and deaths per level; tune one number per level. |
| 45–50 | Share & reflect | Save to studio + pendrive; screen recording. Exit ticket. |

**Differentiation.**
- *Support:* 2 levels finished and polished is a full success.
- *Stretch:* a level-select start screen (press 1/2/3 sets `level` and broadcasts `start level`).

**Common misconceptions.** "Comments slow the game." The computer ignores them.

**Exit ticket.** Copy one comment you wrote and say why it helps.

**Facilitator notes.** Check credits: Scratch library assets don't need credit, but remixed projects and other people's art do.

---

#### LE-C5-M3-S8 — Platformer Showcase & Badge

**Objectives.** Students will be able to:
- Demo their multi-level game and explain the message flow and one custom block.
- Give and receive Glow & Grow feedback.
- Reflect in the portfolio.

**Remember Ring.**
1. (1 session back) What makes a good comment?
2. (1 week back) What is a broadcast? Give one from your game.
3. (4 weeks back, M2) What are the three game states?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | "Bharat Yatra Expo": every game open with a sign showing its route. |
| 8–12 | Teach | Model the walk-through: "Our game has ___ levels. When you reach the flag, the flag sends ___. Our custom block ___ does ___." |
| 12–32 | Gallery walk | Two 9-minute rounds + 2-minute changeover. Facilitator interviews and does a **live modification** check with 3–4 students ("Make the jump higher on Level 2 only"). |
| 32–42 | Reflection | Portfolio entry; team self-assessment. |
| 42–50 | Share & close | **Level Architect** badge ceremony. Preview M4: "Next month is exam month. We'll go lighter and tell a story with *data* from our own class." Exit ticket. |

**Differentiation.**
- *Support:* sentence-starter card.
- *Stretch:* show the message flowchart and point to where each message is in the code.

**Common misconceptions.** "My game has no bugs." Every game has a next version; name one Grow.

**Exit ticket.** "A custom block is like ___ because ___."

**Facilitator notes.** The live-modification check is a capstone skill; practise it lightly now.

---

### Month 3 project brief: "Bharat Yatra" multi-level platformer

**Brief.** Design a platformer with at least 2 levels set in different places (or worlds). Sprites coordinate with broadcasts, and your team packages repeated code in custom blocks.

**Must have:** start screen; ≥2 levels controlled by a `level` variable and a `start level` broadcast; player reset each level; ≥1 custom block (≥1 with an input for Proficient/Advanced); win and game-over screens; ≥3 comments; Level Plan page (maps, message flowchart, variable table); bug log.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Level 1 playable; next level doesn't load | Levels load but with bugs (skipping, wrong enemies) | All levels load correctly; win and game-over work | Smooth and fair; difficulty rises level by level; tested by others |
| **Concept use** | Green-flag scripts only | Broadcasts used but order bugs remain | Broadcasts + `level` variable + ≥1 custom block used correctly | Custom block with input used in several places; `broadcast and wait` used where needed; can explain message order |
| **Creativity/Design** | Default art, one theme repeated | Different backdrops per level | Each level has its own place and challenge | Original level ideas (gravity changes, Indian geography details); clear instructions and credits |
| **Process** | No plan | Plan exists; code differs without reasons | Level Plan approved before building; peer check done; ≥3 bug-log entries; comments | Peer feedback acted on with before/after; comments explain *why* |

### Month 3 digital citizenship micro-lesson (11 min + reflection, split S4 + S7): "Remix with Respect"
- **Part 1 (S4, 5 min):** What is a remix? Scratch shows "Remixed from" credit automatically online. Scenario cards: (a) you use a friend's sprite and say you drew it; (b) you change 2 numbers in someone's game and call it "my game"; (c) you remix and add "Thanks to ___ for the original!" Which are fair? Rule: *change something meaningful and give credit.*
- **Part 2 (S7, 6 min):** Add a **credits screen** or note in the project: who made what, what was remixed, music source. Discuss Creative Commons in one sentence: "Some people share their work and say how you may use it."
- **Reflection (in S8 portfolio):** "Something I borrowed and how I gave credit."

### Skill Badge: **Level Architect**
Earned when the team game has **≥2 working levels** coordinated with broadcasts and a `level` variable, uses **≥1 custom block**, and the student can explain the message order in the walk-through.

### Parent update (end of August)
> This month your child built a multi-level platform game ("Bharat Yatra") in Scratch. They learned how different parts of a program send each other **messages (broadcasts)**, and how to make their own **custom blocks**, which is the first step towards what programmers call *functions*. Ask them: *"What message does your game send when you reach the flag?"* They also learned to give credit when they reuse other people's work.

### Facilitator tips & troubleshooting (Month 3)
| Issue | Fix |
|---|---|
| Player falls through the ground | Ground colour doesn't exactly match the `touching color` block; use the eyedropper; draw platforms thicker than the fall speed |
| Player sinks then pops up slowly | Use "Run without screen refresh" on the custom `land on ground` block |
| Level jumps from 1 to 3 | Flag touched for several frames; hide the flag or `wait until not touching` after `change level by 1` |
| Enemy from Level 2 appears in Level 1 | Each enemy needs `when I receive [start level]` with `if <(level) = 2> then show else hide` |
| `broadcast and wait` freezes the game | A receiver has a `forever`; change the sender to plain `broadcast` |
| Custom block "doesn't exist" in another sprite | My Blocks are per sprite; define it in each sprite that needs it (or drag the script onto the other sprite to copy) |
| Team argues about level themes | Each member designs one level (Designer role rotates per level) |

---

## MONTH 4 — SEPTEMBER: Review & Remix — "Our Class in Numbers" Data Story

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M4 | September | Review & Remix (light; half-yearly exams): data story; survey the class and build an animated chart (NCERT "Data Through Pictures") | 6 (light) | **"What does our class think, and how can a program tell that story honestly?"** |

*Light month: half-yearly exams. No homework, no heavy new concepts. Every new skill here reuses M2 variables, M3 broadcasts and custom blocks in a new context (spaced review). Pen `stamp` is the only small new block.*

### Month learning outcomes
Students will be able to:
1. Design a fair, anonymous survey question with 3–5 answer choices and collect class data with a tally.
2. Store survey results in variables (one per category) and show them as a **pictograph** and an **animated bar chart** in Scratch.
3. Reuse custom blocks and broadcasts to build a 3-scene **data story** (question → chart → what we found).
4. Spot a misleading chart (wrong scale, missing data) and explain why honest charts matter.
5. Recall and apply M1–M3 skills in quick review challenges.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Class 5) | Decomposition (sorting and tabulating data); Pattern recognition (reading trends); Abstract thinking (one picture = several people; scale); Algorithmic thinking (drawing a chart with repeat) |
| NCERT | *Maths Mela*: **"Data Through Pictures"** (tally marks, pictographs with a key, bar graphs, reading and interpreting). Fractions link ("half the class walks to school"). TWAU: how we travel, food we eat, games we play |
| CSTA 1B | 1B-DA-06 (organise and present data visually), 1B-DA-07 (use data to make a claim), 1B-AP-09 (variables), 1B-AP-11, 1B-AP-12 (remix), 1B-AP-17 (explain), 1B-NI-05 / 1B-IC-20 (data privacy, diverse perspectives) |
| AI4K12 | Big Idea 3 Learning (prep): data is the raw material of AI; Big Idea 5 Societal Impact: whose data is it, and is anyone left out? This prepares M5's training data |
| NEP/NCF-SE | Exam-month lightness; integration with Maths; competency-based review |

### Materials & tech
- Scratch 3 + Scratch Desktop; **Pen extension**; **Text to Speech** extension (online only; offline fallback: students record their own narration or use speech bubbles).
- Starter files: `M4_Review_Stations.sb3` (4 bug-fix challenges, one per M1–M3 skill), `M4_Pictograph_Starter.sb3` (icon sprites: bus, cycle, auto, walking feet, car), `M4_BarChart_Starter.sb3`, `M4_Misleading_Charts.pdf`.
- Secret-ballot slips (blank paper squares), a ballot box (any cardboard box), tally sheets, chart paper, coloured pens.
- **Offline fallback:** all offline except Text to Speech.

### Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Data | Facts or numbers we collect | आँकड़े |
| Survey | Asking many people the same question | सर्वेक्षण |
| Tally | Marks in groups of five to count | मिलान चिह्न |
| Pictograph | A chart that uses pictures; a key says what one picture means | चित्रालेख |
| Bar graph | A chart with bars; taller bar = more | दंड आलेख |
| Scale | How much one picture or one step of the bar stands for | पैमाना |
| Anonymous | Nobody can tell who gave which answer | गुमनाम |

---

### Session plans

#### LE-C5-M4-S1 — Review Stations + Design a Fair Survey

**Objectives.** Students will be able to:
- Fix review bugs using variables, broadcasts and custom blocks.
- Write a survey question with clear, non-overlapping choices.
- Collect anonymous class data with a secret ballot and tally it.

**Remember Ring.**
1. (1 week back, M3) What does `broadcast and wait` do?
2. (4 weeks back, M2/M3 boundary) What is a custom block?
3. (12 weeks back, M1) What is a storyboard for?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | "In your Maths book there's a chapter about data. Today you become the data scientists of your own class." |
| 8–23 | Guided review: **Review Stations** (`M4_Review_Stations.sb3`, 4 stations × ~3.5 min, teams rotate) | (1) Score never resets (M2 `set`). (2) Timer counts too fast: two countdown scripts (M2). (3) Level 2 enemy shows on Level 1 (M3 `when I receive` + `if level`). (4) Player resets in 4 places: replace with a `reset player` custom block (M3). Teams tick each fixed bug. |
| 23–31 | Teach (unplugged) | **Good question vs bad question.** "Do you like cricket or football or sports?" (overlapping) vs "Which ONE way do you mostly come to school? Walk / Cycle / School bus / Auto or van / Car or two-wheeler." Rules: one question, choices don't overlap, include "Other", **no names on slips**, don't ask private things (religion, family income, marks, health). |
| 31–43 | Team build (unplugged) | Each team writes one question (facilitator approves). The class votes on 2–3 questions to run. Secret ballot: everyone writes an answer on a slip, folds it, drops it in the box. Teams count slips and tally on chart paper. |
| 43–50 | Share & reflect | Each team reads its totals. Exit ticket. |

**Differentiation.**
- *Support:* use the ready-made question "How do you come to school?"
- *Stretch:* predict the result before counting and compare.

**Common misconceptions.**
- "A survey has to use everyone's name." Anonymous surveys are fairer and safer.
- Tally groups of five: the fifth mark crosses the four.

**Exit ticket.** Which is the better survey question and why? (a) "Do you eat healthy food?" (b) "Which fruit did you eat most this week: banana, apple, mango, guava, other?"

**Facilitator notes.** Keep the tally sheets; totals are used all month. With ≤20 students, results are small numbers, which keeps scales easy. Exam week: no homework.

---

#### LE-C5-M4-S2 — Data in Variables: Pictograph in Scratch

**Objectives.** Students will be able to:
- Store each category total in its own variable.
- Draw a pictograph with `repeat (count)` and pen `stamp`.
- Choose a key/scale (1 picture = 1 or 2 students).

**Remember Ring.**
1. (1 session back) Why are our survey slips anonymous?
2. (1 week back, M3) How do you make a custom block with an input?
3. (4 weeks back, M2) Global or local: which should `walkCount` be if the Stage and a sprite both use it?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Show the NCERT-style pictograph on paper: one bus picture = 2 children. "Let's make the computer draw it." |
| 8–16 | Teach | Make variables `walk`, `cycle`, `bus`, `auto`, `car` (for all sprites). Set them to the class totals. Add the Pen extension. New block: `stamp` (prints a copy of the sprite on the stage). Custom block in the icon sprite:<br>`define draw row (count) at y (rowY)` → `go to x: -150 y: (rowY)` → `repeat (count)` { `stamp` → `change x by 40` }.<br>Main: `erase all` → `switch costume to [bus]` → `draw row (bus) at y (100)` → `switch costume to [cycle]` → `draw row (cycle) at y (40)` … |
| 16–32 | Guided build | Build the pictograph in `M4_Pictograph_Starter.sb3` with the class data. Add labels with a label sprite or by `say`-ing the category name. |
| 32–44 | Independent build | Change the key to "1 picture = 2 students": use `repeat ((count) / (2))` and discuss what happens with odd numbers (Stretch: draw a half picture using a half-costume when `(count) mod 2 = 1`). |
| 44–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* `draw row` block pre-made; students only set variables and call it.
- *Stretch:* add a `wait 0.2` inside the repeat so the pictograph "grows" one picture at a time.

**Common misconceptions.**
- `stamp` moves the sprite. It does not; you move it with `change x`.
- Forgetting `erase all` at the start, so old pictures stay.

**Exit ticket.** If 1 picture = 2 students and 8 students cycle, how many pictures? *(4)*

**Facilitator notes.** NCERT link is direct: say "key" and "scale" the way the textbook does.

---

#### LE-C5-M4-S3 — Animated Bar Chart + "Data with Care"

**Objectives.** Students will be able to:
- Draw an animated bar chart with a custom block `draw bar (value) (x) (colour)`.
- Choose a sensible scale (e.g. 1 student = 20 steps).
- Explain who owns survey data and how to keep it safe.

**Remember Ring.**
1. (1 session back) What does `stamp` do?
2. (1 session back) What is the "key" of a pictograph?
3. (1 week back, M3) Why do we add comments to code?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | A bar that grows slowly on screen, like a TV election result. "How did it do that?" |
| 8–15 | Teach | In `M4_BarChart_Starter.sb3` (a small pen sprite):<br>`define draw bar (value) at x (barX) colour (c)` → `pen up` → `go to x: (barX) y: -140` → `set pen color to (c)` → `set pen size to 30` → `pen down` → `repeat ((value) * (4))` { `change y by 5` } → `pen up`.<br>Scale: 1 student = 20 steps; the tallest bar must fit below y = 160 (max 15 students). Turn on "Run without screen refresh" = instant bar; turn it off = animated bar. |
| 15–30 | Guided build | Draw bars for each category with the class data. Add labels and a title. |
| 30–45 | **Digital citizenship micro-lesson (15 min): "Data with Care"** | See below. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* only call the ready-made block with the 5 values.
- *Stretch:* calculate the scale automatically so the biggest bar always fits: `(300) / (biggest)` (students find the biggest by comparing with `if >`).

**Common misconceptions.**
- Bars start at different heights: every bar must start at the same baseline (y = −140).
- A wider bar does not mean "more"; only height shows the amount.

**Exit ticket.** Write one rule for keeping survey data safe.

**Facilitator notes.** The micro-lesson sits mid-session this month because exams shorten attention for long builds; it's also the planned DC moment.

---

#### LE-C5-M4-S4 — From Chart to Story: Data Story with Broadcasts

**Objectives.** Students will be able to:
- Build a 3-scene data story driven by broadcasts (question → chart → finding).
- Write a "what we found" sentence backed by the data (e.g. "Most of us…", "Twice as many…").
- Remix a classmate's chart scene with credit (mini-challenge).

**Remember Ring.**
1. (1 session back) What is a scale in a bar chart?
2. (1 week back) How do you make a survey anonymous?
3. (4 weeks back, M3) Which block starts a script when a message arrives?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | Play a sample 40-second data story: "How does Class 5 travel to school?" with narration and growing bars. |
| 8–14 | Teach | Story structure on the board, as messages:<br>Stage: `when green flag clicked` → `broadcast [scene question] and wait` → `broadcast [scene chart] and wait` → `broadcast [scene finding]`.<br>Narrator sprite: `when I receive [scene question]` → `speak [We asked 20 students how they come to school]` (Text to Speech) or `say … for 3 seconds`.<br>Chart sprite: `when I receive [scene chart]` → draw the bars. Finding: compare numbers ("The school bus is the most popular: 8 of 20, that's 2 out of 5"). |
| 14–31 | Guided build | Teams combine their chart into the 3-scene story. Write 2 "what we found" sentences in the journal first, then code them. |
| 31–43 | Remix mini-challenge | Swap projects with another team for 8 minutes: add one improvement (a title animation, a sound, a better label) and a credit note "Remixed by Team ___". Swap back and review the change. |
| 43–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* story template with the 3 messages already set up.
- *Stretch:* add a 4th scene, "What could we change?" (e.g. "More cycle stands would help"), turning data into an idea for action.

**Common misconceptions.**
- "The biggest bar is the answer to everything." A finding must match the question asked.
- Using `broadcast` (not `and wait`) makes all scenes happen at once.

**Exit ticket.** Write one true "what we found" sentence from your class data using "more than", "fewer than" or "twice as many".

**Facilitator notes.** Text to Speech needs internet; offline teams use speech bubbles. Voices are synthetic; no student voice is recorded.

---

#### LE-C5-M4-S5 — Honest Charts: Spot the Trick, Then Polish

**Objectives.** Students will be able to:
- Identify two ways a chart can mislead (a baseline that doesn't start at zero; missing categories).
- Check their own chart for honesty and fix it.
- Peer-check a data story with a checklist.

**Remember Ring.**
1. (1 session back) Why do we use `broadcast and wait` between scenes?
2. (1 week back) Why must all bars start at the same baseline?
3. (12 weeks back, M1) What is a prototype?

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | `M4_Misleading_Charts.pdf`: an advert-style chart where "Brand A toothpaste" looks 3 times better than "Brand B" because the bars start at 90, not 0. "What's the trick?" |
| 10–16 | Teach | Two tricks: (1) cut-off baseline makes small differences look huge; (2) leaving out categories ("Other" vanished). Also: a tiny survey (5 people) can't speak for all of India. Honesty rule for our data stories: start at zero, show all categories, say how many people answered. |
| 16–28 | Guided peer check | Pair teams. **Honest Chart Checklist**: Does every bar start at the same baseline? Are all categories shown? Does the story say how many people answered? Does the finding match the numbers? Is anything private shown? Glow + Grow. |
| 28–44 | Team polish | Fix checklist issues; add title, labels, "Data: 20 Class 5 students, September 2026". Save + screen recording. |
| 44–50 | Share & reflect | Exit ticket. |

**Differentiation.**
- *Support:* one fix from the checklist is enough.
- *Stretch:* deliberately make a "tricky" version of your own chart and a slide explaining the trick (keep the honest version as the main project).

**Common misconceptions.** "A chart on a computer is always correct." Charts are made by people who choose what to show (a bridge to "Is the robot always right?" in M5).

**Exit ticket.** Name one way a chart can trick you.

**Facilitator notes.** Keep advert examples generic (invented brand names), never real companies.

---

#### LE-C5-M4-S6 — Data Story Gallery & Badge

**Objectives.** Students will be able to:
- Present their data story and answer "How do you know?" with numbers.
- Give Glow & Grow feedback.
- Complete the portfolio entry and term-1 review reflection.

**Remember Ring.**
1. (1 session back) What is a cut-off baseline?
2. (1 week back) What does a good "what we found" sentence include?
3. (4 weeks back, M3) Name one custom block you made and what it does.

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–8 | Hook | "Data Film Festival": each story plays on its device with a title card. |
| 8–12 | Teach | Model the 1-minute presentation: question → how we collected it → what we found → one thing we could change. |
| 12–30 | Gallery walk | Two 8-minute rounds + 2-minute changeover. Visitor question card: "How do you know?" Facilitator fills rubric and interviews. |
| 30–42 | Reflection | Portfolio page + "My half-year so far": three projects (Helper Invention, Clean India, Bharat Yatra, Data Story) — which am I proudest of and why? |
| 42–50 | Share & close | **Data Storyteller** badge. Preview M5: "Next month: Festival Hack! You'll build a helper bot with rules, then train a computer to learn from examples, and see which works better." Exit ticket. |

**Differentiation.**
- *Support:* sentence-starter card.
- *Stretch:* explain the scale you chose and why.

**Common misconceptions.** "Data stories are only for Maths." They're used by journalists, doctors, cricket analysts and city planners.

**Exit ticket.** "One thing data can tell us is ___. One thing it can't tell us is ___."

**Facilitator notes.** Keep the survey slips only until the end of the month, then shred them (show students; it reinforces "data with care").

---

### Month 4 project brief: "Our Class in Numbers" data story

**Brief.** Ask your class a fair, anonymous question, count the answers, and build a 3-scene animated data story in Scratch that shows the results honestly and says what you found.

**Must have:** an approved survey question; a tally; one variable per category; a pictograph *or* animated bar chart drawn by a custom block; 3 scenes driven by broadcasts; ≥1 "what we found" sentence using comparison words; "how many answered" note; Honest Chart Checklist completed.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Chart doesn't draw or values are wrong | Chart draws; scenes overlap or labels missing | All 3 scenes play in order; chart matches the tally | Smooth animated story; fits the stage; works offline and online |
| **Concept use** | Values typed into `say` only | Variables used; no custom block | Variables + custom block with inputs + broadcasts used correctly | Automatic scale or growing animation; reuses blocks for several charts |
| **Creativity/Design** | Plain chart, no story | Title and labels | Clear story with narration/speech, labels, key or scale | Engaging, honest storytelling; suggests a real action from the data |
| **Process** | No tally or plan | Tally done; checklist incomplete | Fair anonymous survey; tally; peer check done and fixes made | Explains choices (scale, question wording) and how they kept data safe |

### Month 4 digital citizenship micro-lesson (15 min, S3): "Data with Care"
1. **Whose data is it? (4 min):** "The survey answers came from you. Data about you belongs to you." (This seeds M7's "my data belongs to me".)
2. **Safe or not? (6 min):** sort survey-question cards: "Favourite fruit" (OK), "Your Aadhaar number" (never), "Your exam marks" (private), "Your caste/religion" (private, can be hurtful), "Your favourite game" (OK), "Where do you live?" (private). Why do apps ask for so much? Some collect data to show ads.
3. **Our promise (5 min):** class writes a 3-line Data Promise: "We ask only what we need. We don't write names. We delete the slips when we're done." Students sign it. Facilitator shreds the slips in S6.

### Skill Badge: **Data Storyteller**
Earned when the student's team builds an **honest** animated chart from real class data (baseline at zero, all categories, sample size stated) and the student can say one "what we found" sentence backed by the numbers.

### Parent update (end of September)
> During exam month, Revonix Labs kept things light. Your child surveyed their class (anonymously) and built an animated **data story** in Scratch, linked to their NCERT Maths chapter "Data Through Pictures". They also learned how charts can be misleading and how to keep people's data safe. Ask them: *"What did your class survey find, and how can a chart trick you?"*

### Facilitator tips & troubleshooting (Month 4)
| Issue | Fix |
|---|---|
| Bars go off the top of the stage | Scale too big; use 1 student = 15 or 20 steps, or the automatic scale stretch |
| Pen lines appear between bars | Missing `pen up` before `go to`; check the order in the custom block |
| Old drawings stay | Add `erase all` at the green flag |
| Text to Speech silent | Needs internet; check headphones; fall back to `say` |
| Some students absent for exams | They join any team as Tester-Navigator; the review stations file works as catch-up |
| A student wants to ask a personal question ("Who has the most money?") | Use it as a teachable moment with the Data Promise; offer a safe alternative |
| Exam stress | Keep sessions calm; no homework; celebrate small fixes |

---

## MONTH 5 — OCTOBER: Rules vs Learning — Festival Hack

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M5 | October | Rules vs Learning: build a rule-based Scratch helper bot, then an ML text classifier, and compare them in a Festival Hack | 7 | **"When should a computer follow our rules, and when should it learn from examples?"** |

*Festival month (Dussehra / Diwali break): sessions are short on new syntax and long on testing. Bots here are Scratch programs on the class laptops. Children never open an account on any chatbot. The text model runs on the teacher-managed ML for Kids class account.*

### Month learning outcomes
Students will be able to:
1. **Build** a rule-based helper bot in Scratch using `ask`, `answer`, `if-else`, a list of keywords and a custom block.
2. **Explain** the difference between a rule (a person writes every case) and learning (a model finds a pattern in labelled examples).
3. **Compare** a rule-based bot with an ML text classifier on the same 12 test sentences, using a scorecard, and say which is better for which job.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 | Algorithmic thinking (conditions, lists), pattern recognition (classes and examples), abstraction (custom block "reply") |
| NCERT Class 5 | English (greetings, short dialogues); TWAU / EVS (festivals, safe celebrations); Maths (tallies, "out of 12") |
| CSTA 1B | 1B-AP-10 (control structures), 1B-AP-12 (modify and remix with credit), 1B-AP-15 (test and debug), 1B-IC-20 (diverse perspectives) |
| AI4K12 | 3 Learning (training data and labels), 4 Natural Interaction (language), 5 Societal Impact (bots are not people) |

### Materials & tech
Laptops with Scratch; ML for Kids teacher-managed class account (Text project; "Try it now" mode as fallback); projector; printed Rule Cards and Scorecards; 12-sentence Test Deck (printed, mixed English / Hinglish, with 3 tricky sentences); chart paper; sticky notes. Offline fallback: Scratch Desktop and paper sort-cards, where the class "is" the classifier.

### Key vocabulary
rule, condition, keyword, list, custom block, classifier, label, training example, confidence, brittle. *(Hindi gloss: rule = नियम, example = उदाहरण, pattern = पैटर्न.)*

### Session plans
| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C5-M5-S1 — Rules Make a Helper** | Build a bot that answers 3 festival questions with `if-else` | 0–5 Remember Ring (M2 variables, M4 broadcasts) · 5–15 Hook "Pretend to be a robot": one child follows only written rule cards while the class tries to break it; teach `ask` + `answer` + `if-else` · 15–35 Build "Mithai Bot" with 3 rules · 35–45 Partner "break the bot" test; log failures in the bug log · 45–50 Share and exit | *Support:* Rule Card with half-filled script. *Stretch:* add a sound for each reply | Name one question your bot can answer and one it cannot. |
| **LE-C5-M5-S2 — Lists, Keywords and a Reply Block** | Use a keyword list and a custom block to cut repeated code | 0–5 Remember Ring · 5–15 Teach `contains`, a `keywords` list and a `reply (text)` custom block (M3 spiral) · 15–35 Rebuild Mithai Bot with 6 keywords · 35–45 Count: how many rules for 20 festivals? Class discusses "rules grow and grow" · 45–50 Exit | *Support:* pre-made list. *Stretch:* default reply when no keyword matches | Why is a `reply` block better than copying the same script 6 times? |
| **LE-C5-M5-S3 — Learning from Examples (teacher-managed)** | Explain how a text classifier learns labels from examples | 0–5 Remember Ring · 5–17 Teacher demo on projector: ML for Kids Text project, labels "greeting / food / safety" · 17–35 Groups write 6 safe example sentences per label (no names, no personal facts) on cards; teacher types them in · 35–45 Train, then test with new sentences and read the confidence · 45–50 Exit | *Support:* sentence starters. *Stretch:* find a sentence the model gets wrong and add a fix example | A model needs ______ and ______ before it can predict. |
| **LE-C5-M5-S4 — Rules vs Learning: Fair Test** | Compare both bots on a Test Deck and read the scorecard | 0–5 Remember Ring · 5–15 Set up Scorecard (12 sentences × 2 bots) · 15–35 Run all 12; mark right / wrong / "not sure"; 3 tricky ones (spelling slip, Hinglish, sarcasm) · 35–45 Tally; whole-class chart: "Rules: exact but brittle. Learning: flexible but needs data and can be wrong." · 45–50 Exit | *Support:* tally partner. *Stretch:* write scores as "out of 12" fractions | Name one job where rules win and one where learning wins. |
| **LE-C5-M5-S5 — Festival Hack: Plan and Start** | Plan a team festival helper that uses both approaches | 0–5 Remember Ring · 5–15 Brief: "Festival Helper" for a younger class (Diwali safety, Dussehra story, Eid / Christmas greetings); roles Designer / Driver / Tester-Navigator · 15–40 Team storyboard + flowchart, then build the rule half · 40–45 Mid-check with facilitator · 45–50 Exit | *Support:* template flowchart. *Stretch:* two languages in the rule list | Our bot's user is ______ and its job is ______. |
| **LE-C5-M5-S6 — Festival Hack: Build and Stress-Test** | Add the ML half and test it for odd or unfair answers | 0–5 Remember Ring · 5–13 Teacher-run generative AI demo on the projector (never student-operated): same question, different answers; "it predicts words, it does not know" · 13–35 Build; hook up the model via the teacher account · 35–45 Fairness test: Hinglish, spelling, regional words · 45–50 Exit | *Support:* paired debugging. *Stretch:* add examples to fix a missed dialect | One thing the bot got wrong, and how we fixed it: ______ |
| **LE-C5-M5-S7 — Hack Fair and Badge** | Present, compare and reflect | 0–5 Setup · 5–30 Hack Fair: half host, half visit (10 + 10, 5 reset); visitors use the scorecard · 30–40 Teams finish the Rules-vs-Learning scorecard · 40–45 **Bot Builder** badge · 45–50 Portfolio entry and exit | *Support:* hosting prompt card. *Stretch:* host explains one limit honestly | "A bot is a ______, not a ______." (program / person) |

### Month 5 project brief: "Festival Helper Bot"
Teams of 3 build a Scratch helper for a younger class. **Must have:** a rule half (≥6 keywords, a `reply` custom block, a default reply) and a learning half (ML for Kids text model, ≥3 labels, ≥6 examples per label), plus a **Rules vs Learning scorecard** on the 12-sentence Test Deck. No personal data in examples; no student-facing generative AI. Save as `C5-M5-<team>`.

| Criterion | Emerging | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Bot answers 1 question | Rule half works; ML half not connected | Both halves work; default reply present | Handles tricky input gracefully with friendly replies |
| **Concept use** | `if` only | Keyword list or custom block used, not both | List + `reply` block + labelled model used correctly | Explains why each approach fits each job using scorecard evidence |
| **Creativity / Design** | Generic bot | Festival theme but unclear user | Clear user and theme; friendly tone | Adds inclusive choices (Hinglish, large text, audio) |
| **Process** | No bug log | Scorecard started | Scorecard complete; ≥3 fixes logged | Retested after fixes and compared before/after |

### Month 5 digital citizenship micro-lesson (15 min, S3 + S6): "A Bot Is Not a Person"
1. **(5 min)** Show a chat-style bot reply on screen. "Does it care about you?" It follows rules or patterns, has no feelings and may be wrong.
2. **(6 min)** Sort cards: "my address", "my class", "my favourite sweet", "a secret", "my parent's phone number". Which never go into any bot or form? Which only a trusted adult handles?
3. **(4 min)** Class rule: "If a bot or screen asks something that feels odd, I stop and tell a trusted adult." Add it to the Inventor's Code poster.

### Skill Badge: **Bot Builder**
Earned when the student's team has a working rule-based helper bot (keyword list, `reply` block, default reply) and a completed rules-vs-learning scorecard, and the student can give one reason each approach is useful.

### Parent update (end of October)
> This month your child built a **helper bot** in Scratch that follows rules, then trained a small model that **learns from examples**, and compared the two for a festival helper. They also learned that a bot is a program, not a person, and never to share private information with one. Ask them: *"When is a rule better than learning?"* Happy Diwali!

### Facilitator tips & troubleshooting (Month 5)
| Issue | Fix |
|---|---|
| `answer` comparisons miss because of extra words or spaces | Use `contains` on a keyword rather than `=` on the whole answer |
| ML for Kids confidence is low or random | Too few examples (<6) or labels too similar; add varied examples and retrain (teacher-managed only) |
| Festival break leaves many absent | Tester-Navigator updates the Task Board; the S2 starter file is the catch-up |
| A child wants to try a public chatbot at home | Explain the no-chatbot-accounts rule; offer to ask their question during the teacher demo |

### Hand-off to Month 6
Students now know that **rules are written by people** and **models learn from the examples they are given**. Month 6 ("AI-Powered Games") keeps the same teacher-managed ML for Kids / Teachable Machine route but moves to **images, sounds and hand shapes** as game controllers, and builds on today's "confidence" idea with *Sure or Not Sure?* thresholds. Carry forward: the bug log, the scorecard habit and the Data Promise. Keep the M5 `.sb3` for the Year-End portfolio.

---
