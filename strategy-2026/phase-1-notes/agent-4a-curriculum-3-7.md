# Agent 4A: Curriculum Audit, Classes 3–7

*Product and Curriculum Researcher (Classes 3–7) · Revonix Labs strategy project · 2026-12-04*
*Scope: `curriculum/` (framework, research briefs, class 3–7 plans) and `book/class-03` to `book/class-07` plus `book/shared/`. Every claim cites a file path and, where useful, a heading. Nothing in the repo was modified except this file.*

---

## 1. Executive summary

- **The repo has a full, consistent year of curriculum for every class from 3 to 7.** Each class has 10 numbered months (68 sessions) plus an 8-session May Module, so **76 sessions a year** (`curriculum/README.md` "Calendar at a glance"; `curriculum/00-framework.md` §2.1). Sessions are **50 min for Classes 3–5** and **70 min for Classes 6–7** (§3).
- **The plans are deep.** They follow a fixed lesson template: Remember Ring, minute-by-minute flow, support and stretch, misconceptions, exit ticket, rubric, badge, parent update and troubleshooting (`00-framework.md` §8). They are heavily Indianised (mangoes, Panchatantra, kolam, dabbawalas, Diwali) and mapped to CBSE CT&AI 2026–27, NCERT, CSTA and AI4K12.
- **Detail is uneven by design.** Some months are written as full per-session plans and others as compact one-row-per-session tables (`curriculum/README.md` "Note on detail level"). See §3.
- **The product is coding-first, not broad-STEM.** Classes 3–5 are Scratch plus AI literacy. Classes 6–7 are web (HTML/CSS/JS), MIT App Inventor and physical computing (micro:bit, then Arduino). Science and maths appear only as NCERT "links", not as content in their own right.
- **Finished print assets exist for every class.** Each class has a ~130-page workbook generated from a reusable JS templating engine (`book/shared/wb-engine.js`, `book-parts.js`). Teacher guides exist only for **Class 3 and Class 6** (76 session entries each, `tg-engine.js`). Class 3 also has a **Robo Raju** picture book with a character-consistency prompt sheet already written for AI image generation (`book/class-03/robo-raju-story.md`).
- **How it fits the new strategy (AI animated video + worksheets + activities):**
  - **High fit:** Classes 3–5 and the concept parts of 6–7 (circuits, sensors, AI, internet). The workbook engine and Robo Raju cast can be reused almost directly.
  - **Lower fit:** tool-UI tutorial content (typing HTML, App Inventor screens, Arduino IDE), which suits screen recordings better than cartoons, plus the Class 6–7 units that depend on hardware.

---

## 2. Class-by-class profiles

### 2.1 Common format (all five classes)

| Item | Explorer (3–5) | Builder (6–7) | Source |
|---|---|---|---|
| Session length | 50 min, 2/week | 70 min, 2/week | `00-framework.md` §3 |
| Sessions/year | 68 + 8 (May) = 76 | 68 + 8 (May) = 76 | §2.1; each class's "10-month arc" table |
| Session flow | Remember Ring 5 → Hook 5 → Teach 8–10 → Guided 15 → Independent 10–12 → Share 5–7 | ~20% demo / 30% guided / 35% independent / 15% share | `class-03.../months-01-05.md` "Conventions used in this plan"; `class-07.../months-01-05.md` "Assessment summary" |
| Monthly rhythm | Hook & Learn → Practice & Modify → Create → Polish & Showcase | same | `00-framework.md` §4.1 |
| Assessment | No marks; skills radar (Emerging→Advanced); project rubric 40%, exit tickets 15%, portfolio 15%, collaboration/citizenship 10%, capstone 20%; 8 skill badges; Bronze/Silver/Gold certificates | Same, plus a **Responsible AI use** rubric row and oral "walk me through it" + live modification | `00-framework.md` §5 |
| Pair/team model | Driver/Navigator pairs (3–4); teams of 3 with Designer/Driver/Tester (5) | Pairs; kits shared 1:2–1:3 | class overviews |
| Digital citizenship | 10–20 min micro-lesson every month | same | §6 |
| AI access | No student AI accounts; teacher demos only; Teachable Machine / ML for Kids teacher-managed | Class 6: facilitator-only AI on projector. Class 7: moderated helper or school Gemini, mandatory AI log | §6 table; `class-06.../months-01-05.md` "Class 6 AI rule"; `class-07.../months-01-05.md` "AI rules for Class 7" |

### 2.2 Class 3: Story Explorers (ages 8–9)

- **Identity:** "I can tell a story with code." Big idea: sequence (`class-03-story-explorers/months-01-05.md` "Year identity").
- **Tools:** unplugged cards and a floor grid; **Scratch 3** (Teacher Account or offline Desktop). ScratchJr is an optional on-ramp only. Quick, Draw! is teacher-demo only. Unplugged:screen ratio is **40:60** ("Tools and kit list"; "The 10-month arc").

| Month | Unit (plan / workbook title) | Project | Badge |
|---|---|---|---|
| Apr (5) | Hello, Computer! | "My Name" animation | Robot Commander |
| May (8) | Picture Stories Camp | "Summer Mango Seller" scene | Mango Maker |
| Jul (8) | Sequences & Sprites | "My Day" scene | Scene Maker |
| Aug (8) | Events & Dialogue | 2-character conversation | Chatterbox Director |
| Sep (6) | Review & Remix (binary bead bracelet) | Remixed story | Remix Ranger |
| Oct (7) | Loops & Dance + Festival Hack | Diwali/Dussehra greeting card | Loop Dancer |
| Nov (8) | Stories in Scenes | Panchatantra storyboard + scene 1 | Storyboard Artist |
| Dec (7) | Panchatantra Premiere + Term 1 Showcase | 2–3 scene folk tale | Folk-Tale Animator |
| Jan (8) | How Machines Learn (unplugged AI) | AI poster + "Robot Helper" story | AI Explorer |
| Feb (7) | Final Showcase + certification | Dance party / own-story capstone | Capstone Complete |
| Mar (4) | Reflect & Level Up | Portfolio video | — |

- **Materials:** consumables cost about ₹16–18k per 20-child batch per year. Items include a floor grid mat, arrow cards, beads, a 60-card Indian fruit deck (M8) and design notebooks ("Tools and kit list"; `months-06-10.md` M8 "Materials & tech").
- **Assessment:** "I can" star rubrics, picture exit tickets and a Teacher Observation Journal ("Assessment summary").

### 2.3 Class 4: Game Builders (ages 9–10)

- **Identity:** "I can make things people play, and I know machines learn from data." Big idea: interactivity (forever loops, conditionals, sensing, a score variable) (`class-04-game-builders/months-01-05.md` "Year identity").
- **Tools:** Scratch with the Pen, TTS and Translate extensions; Code.org **AI for Oceans**; **Teachable Machine** (objects only). Unplugged:plugged ratio is **30:70**.

| Month | Unit | Project | Badge |
|---|---|---|---|
| Apr | From Stories to Games | Click-the-sprite game | Game Spark |
| May | Game Design Camp | Scratch Lagori / Snakes & Ladders lite | Rule Maker |
| Jul | Coordinates & Control | "Dabbawala Dash" | Grid Navigator |
| Aug | If This, Then That | "Catch the Falling Mangoes" | If-Then Thinker |
| Sep | Review & Remix + Bug Hunter | Debugged remix | Bug Hunter |
| Oct | Pen Art (kolam) + Festival Hack | Kolam/rangoli generator | Kolam Coder |
| Nov | Mazes & Maps | Indian city maze | Maze Maker |
| Dec | Quiz Master + Arcade Showcase | "Bharat & Beyond" talking quiz | Quiz Master |
| Jan | Machines that Learn | Recycle-sorter AI demo | AI Trainer |
| Feb | Game Jam Capstone | Original game, Expo arcade | Capstone Complete |
| Mar | Reflect & Level Up | Hindi/regional talking storybook | — |

- **Hardware:** 1 USB webcam per group for M8 (`curriculum/equipment-list.md` "Class 4"). Consumables cost about ₹4,500 per batch ("Tools & kit list").

### 2.4 Class 5: Young Inventors (ages 10–11)

- **Identity:** "I can design a solution, combine code + AI, and explain whether it is fair." Big ideas are multiple variables, broadcasts, custom blocks, rules vs learning, and bias (`class-05-young-inventors/months-01-05.md` "Year identity").
- **Tools:** Scratch, Video Sensing, ML for Kids (teacher-managed account), Teachable Machine. Ratio is 20:80.

| Month | Unit | Project | Badge |
|---|---|---|---|
| Apr | The Inventor's Mindset | Planned "Helper Invention" | Blueprint Maker |
| May | Inventor Camp: Beat the Heat | Water-saving Scratch game | Heat Beater |
| Jul | Game State | "Clean India" game | State Keeper |
| Aug | Messages & Levels | "Bharat Yatra" platformer | Level Architect |
| Sep | Data Stories | "Our Class in Numbers" animated chart | Data Storyteller |
| Oct | Rules vs Learning + Festival Hack | Festival Helper Bot + scorecard | Bot Builder |
| Nov | AI-Powered Games | Gesture/clap-controlled game | AI Game Engineer |
| Dec | Bias Detective + Showcase | Before/after bias fix; teacher-run deepfake demo | Fair-AI Detective |
| Jan | Community Capstone | Team build, pitch poster, ethics card | Community Inventor |
| Feb | Pitch at the Expo | Pitched capstone | Capstone Complete |
| Mar | Graduation & Next Level | Graduation portfolio | — |

- **Hardware:** webcams for each group and headphones with mics for sound commands (`equipment-list.md`). The one-time centre kit costs ₹12–20k per lab ("Tools & kit list").

### 2.5 Class 6: Maker (ages ~11–12)

- **Identity:** "computers you can see and touch". The year has three strands: hand-typed HTML/CSS, MIT App Inventor, and micro:bit/Tinkercad. Each student uses a pseudonymous "Maker Name" (`class-06-maker/months-01-05.md` "1. Year identity").

| Month | Unit | Project | Badge |
|---|---|---|---|
| Apr | Welcome to Making (MakeCode) | micro:bit name badge (simulator) | Maker Spark |
| May | Digital Basics Camp: Mango Dash | MakeCode Arcade game + "How the web works" poster | Net Navigator |
| Jul | My First Web Page | "About Me" page | Tag Tamer |
| Aug | Style It (CSS) | 3-page "My World" site | Style Smith |
| Sep | Review & Remix | Credited remix | Remix Ranger |
| Oct | First Apps (App Inventor) + Festival Hack | 2-screen festival app | App Igniter |
| Nov | Circuits 101 | Tinkercad circuits + micro:bit reaction game | Circuit Cadet |
| Dec | Gadgets with Sensors + Showcase | Room thermometer / Plant Thirst Alarm | Sensor Scout |
| Jan | Maker Capstone | Site + app + gadget on one theme | Triple Maker |
| Feb | Final Showcase | Demo Day | Capstone Complete |
| Mar | Reflect & Level Up | Portfolio | — |

- **Hardware:** micro:bit V2 at 1:2 (about ₹1,400–1,600 per student), Android tablets for the AI2 Companion, and croc clips, LEDs and buzzers. A **simulator-only path costs about ₹250–300 per student** ("4.2 Lab and hardware"). The rules are 5V/3.3V only and no soldering (`equipment-list.md`).

### 2.6 Class 7: Coder (ages ~12–13)

- **Identity:** "programs that remember and decide". Students move from blocks to text in every strand: JavaScript and the DOM, App Inventor with TinyDB, and Arduino blocks → C++. The rule is "Write it, then ask AI" (`class-07-coder/months-01-05.md` "Year identity", "AI rules for Class 7").

| Month | Unit | Project | Badge |
|---|---|---|---|
| Apr | Hello, JavaScript | Console fortune teller | Console Cadet |
| May | JS Bridge Camp | Mango price calculator | (May variant) |
| Jul | JavaScript Basics | Interactive quiz page | DOM Dynamo |
| Aug | Logic & Data | Recipe scaler / monsoon checklist | Logic Weaver |
| Sep | Review, Debug & Remix (+AI bias) | Bug-hunt pack | Bug Hunter |
| Oct | Apps that Remember + Festival Hack | Festival budget app (TinyDB) | Memory Keeper |
| Nov | Arduino Uno (Wokwi → hardware) | "Smart Junction" traffic light | Circuit Coder |
| Dec | Sensors that React + Demo Day | Parking sensor / smart dustbin lid | Sensor Scout |
| Jan | Data Capstone | Teachable Machine classifier app or sensor logger | Data Detective |
| Feb | Final Showcase | Demo Day | Capstone Complete |
| Mar | Reflect & Level Up | Portfolio | — |

- **Hardware:** Arduino Uno kit with HC-SR04, LDR, SG90 servo, I2C LCD and DHT11, at about ₹1,500–1,800 per kit or ₹600–900 per student at 1:2–1:3, plus Android test devices ("Tools & kit list"; `equipment-list.md`).

---

## 3. Asset inventory and completeness

### 3.1 Lesson-plan completeness (full per-session plans vs compact tables)

Based on heading structure (`#### LE-…`/`### LB-…` per-session sections vs a single `| Lesson ID |` table):

| Class | Full per-session plans | Compact table months | Evidence |
|---|---|---|---|
| 3 | M1, M6, M7, M8, M9 | May, M2–M5, M10 | `class-03.../months-01-05.md` M2 "### Session plans" (table); `months-06-10.md` `#### LE-C3-M6-S1`… |
| 4 | M1–M3, M6–M9 | May, M4, M5, M10 | `class-04.../months-01-05.md` lines ~1104/1172 tables |
| 5 | M1–M4, M6–M8 | May, M5, M9, M10 | `class-05.../months-01-05.md` M5 table; `months-06-10.md` M9 "Session plans" |
| 6 | M1–M8 | May, M9, M10 | `class-06.../months-01-05.md` `### LB-C6-M1-S1`…; `months-06-10.md` |
| 7 | M1, M2, M6–M8 | May, M3–M5, M9, M10 | `class-07.../months-01-05.md` M3–M5 short sections |

The compact tables still list an objective, a timed flow, support and stretch, and an exit ticket for every session (`curriculum/README.md` "Note on detail level"). For video scripting, both formats are usable. The full months need far less invention.

### 3.2 Print and story assets (`book/`)

| Class | Workbook | Teacher guide | Story / extras | Photos |
|---|---|---|---|---|
| 3 | `class-3-coding-workbook.html/.pdf` (132 pp; 11 units; ~100 activity pages + "Let's learn" reading pages in `units/read.js`) | **Yes**: `class-3-teacher-guide.html`, `guide/guide-a.js` + `guide-b.js` = 76 session entries, 11 months | **Robo Raju**: `robo-raju-story.md` (7-page script + AI image prompts), `robo-raju.html` (SVG-illustrated A4 picture book), `robo-raju-follows-the-steps.pdf` (8 pp, raster illustrations); `book-1-hello-computer.html/.pdf` (17 pp textbook for April); `workbook-1-hello-computer.html/.pdf` (24 pp); `assets/characters.js` (SVG character kit) | 12 Wikimedia photos, `photos/credits.json` |
| 4 | `class-4-coding-workbook` (130 pp, 11 units) | No | — (`curriculum/build-book-sample-class4-august.pdf`, 7-page "Build Book" prototype) | 12 photos |
| 5 | `class-5-coding-workbook` (130 pp) | No | — | 12 photos |
| 6 | `class-6-maker-workbook` (130 pp) | **Yes**: `class-6-teacher-guide.html`, 76 session entries | — | 12 photos |
| 7 | `class-7-coder-workbook` (130 pp) | No | — | 12 photos |

Page counts come from `pdfinfo`. Unit counts come from the `unit({ … })` calls in `book/class-0X/units/units-a.js`/`units-b.js`: 11 units per class (Apr, May, Jul–Mar) with 98–100 `page()` calls per class.

**Workbook style:** short daily activity pages (match, order, fill-in, mazes, coordinate grids, Scratch block stacks, predict-the-output), each with a parent tip and an auto-collected answer key. Example: Class 4 Unit 1 "Story or game?", "Four parts of a fun game" (`book/class-04/units/units-a.js`). The covers say "One short page a day, mostly without a computer" (`class-3-coding-workbook.html`, `class-4-coding-workbook.html` `blurb`). That is a strong worksheet asset for a video-plus-worksheet product.

**Build Book sample** (`curriculum/build-book-sample-class4-august.pdf`, 7 pp): Concept page → Unplugged activity → Concept + practice ("The Score Box") → Planning sheet (rule table) → Predict & Bug Hunt → Playtest card + bug log → Reflection + badge + parent corner. Every page is tagged to a session (e.g. "Class 4 · August · Session 1"). This is close to the per-lesson worksheet pack the new strategy needs.

### 3.3 The generation system (is it reusable?)

Yes. It is a lightweight, data-driven templating system:
- `book/shared/wb-engine.js`: "Units register pages with unit() and page(); render() writes the whole book: cover, copyright page, parents' page, contents, each unit… answer key and back cover. Page numbers, contents and answers are generated, so content files only describe pages." It provides widget helpers (`Q`, `MATCH`, `ORDER`, `FLOW`, `TABLE`, `MAZE`, `COORD`, Scratch `B`/`HAT` blocks, `STACK`).
- `book/shared/book-parts.js` `setupBook(cfg)`: per-class cover, blurb and trademark notice (Scratch Foundation, Teachable Machine, AI for Oceans).
- `book/shared/tg-engine.js` `month()`/`session()`/`renderGuide()`: the teacher guide pulls workbook page titles and answers automatically ("answers are pulled from the workbook automatically", header of `book/class-03/guide/guide-a.js`).
- Shared CSS themes (`workbook.css`, `maker.css`, `teacher-guide.css`) and SVG line-art libraries (`lineart*.js`). The PDFs are rendered with headless Chrome (PDF metadata of the build-book sample).

**Implication:** content is plain JS objects separated from layout. An AI pipeline could emit `unit()`/`page()`/`session()` objects per lesson and get print-ready workbooks and teacher guides for free. The same data could seed video scripts.

### 3.4 Licensing notes

- Unit photos are Wikimedia Commons images. In Class 3–7 `credits.json` files the licences are mixed: CC BY-SA 4.0/3.0/2.0, CC BY 4.0/3.0/2.0, CC0 and public domain. For example, Class 5 has 7 of 12 photos under CC BY-SA 4.0. **BY-SA images used inside a sold video or worksheet impose share-alike and attribution obligations.** Replace them with owned or AI-generated art for commercial video.
- The Robo Raju illustrations come from prompts written for "Google's 'banana nano' (Gemini image) generator" (`robo-raju-story.md` header). The commercial-use terms of that output need legal checking.
- Third-party tools named in content (Scratch, Teachable Machine, AI for Oceans) carry a non-affiliation notice (`book/shared/book-parts.js` line ~33). Showing the Scratch Cat or tool UIs in animated videos needs a trademark check, which is not covered in the repo.

---

## 4. Quality assessment

| Dimension | Rating | Evidence |
|---|---|---|
| Pedagogical depth | **High** | Use→Modify→Create, PRIMM for text code, spaced "Remember Ring" with tagged look-backs, misconceptions per session (`00-framework.md` §4; e.g. `class-03.../months-01-05.md` LE-C3-M1-S1 "Common misconceptions") |
| Research grounding | **High** | Briefs cite CBSE CT&AI 2026–27 handbooks, CSTA, AI4K12, UNESCO, unplugged-vs-plugged studies (`00-research/explorer-classes-3-5.md` §2–3, §9) |
| Indian localisation | **Very high** | Chai/lassi algorithms, Panchatantra, kolam angles, Dabbawala Dash, Indian fruit deck, Hindi glossaries, festival hacks |
| Safety and compliance | **Very high** | DPDP consent, no student AI accounts below Class 7, objects-not-faces ML, 5V-only electronics (`00-framework.md` §6) |
| Age-appropriateness | **Good** | Explorer chunks of 10–15 min, picture exit tickets, mouse checks (`explorer-classes-3-5.md` §5; Class 3 "Prior-knowledge assumptions"). Watch-outs: Class 7 asks 12-year-olds to write ~50-line JS, use the DOM and move Arduino blocks → C++ in one year (`class-07.../months-01-05.md` "Year goals"), which is ambitious. Class 6 hand-typing HTML assumes typing skills the plan itself says are "not assumed" ("2. Prior-knowledge assumptions"). |
| Internal consistency | **High** | Badge names are fixed across Part A/B, hand-off sections at M5/M6, and workbook unit titles match plan themes |
| Delivery realism | **Medium** | Assumes trained facilitators, 2 adults per 20 in Explorer, 1:1 PCs in Builder, Android tablets, and kit logistics |

### 4.1 Coding-heavy vs broad-STEM

| Class | Coding/CT | AI literacy | Electronics | Science | Maths | Design/communication |
|---|---|---|---|---|---|---|
| 3 | ●●●● | ●● (M8) | — | ○ (TWAU links) | ●○ (sequence, patterns, binary) | ●● (stories) |
| 4 | ●●●● | ●● (M8) | — | ○ (recycling, Solar System quiz) | ●● (coordinates, angles, symmetry) | ●● |
| 5 | ●●●● | ●●● (M5–M7) | — | ○ | ●● (data story) | ●●● (capstone, pitch) |
| 6 | ●●● | ●○ (facilitator-led) | ●● (M6–M7) | ● (temperature, circuits) | ○ | ●● |
| 7 | ●●●● | ●● (M4, M8) | ●●● (M6–M8) | ● (sensors) | ○ (map(), averages) | ●● |

*● = substantial, ○ = incidental link only. Based on the month themes in `00-framework.md` §7 and the standards-mapping tables in each plan.*

**Overall:** about 70–80% of contact time is coding or computational thinking. Science and maths are named as cross-curricular "links" in the standards tables (e.g. Class 6 M7 maps to NCERT *Curiosity* "Temperature and its Measurement", `class-06.../months-06-10.md` §7.2). There are no units whose goal is science or maths knowledge.

---

## 5. Reusability for the new strategy (AI animated video + worksheets + activities)

### 5.1 What transfers directly

1. **Scope and sequence plus driving questions.** Each month already has a child-friendly driving question, which works well as an episode hook. Examples: "How does a game *decide* what happens next?" (C4 M3); "How can a machine learn to tell a mango from a banana, and why does it sometimes get it wrong?" (C3 M8).
2. **Unplugged hooks and stories.** Most sessions open with a narrative or embodied hook that could be animated almost word-for-word: the teacher-robot, the chai-making recipe, "If-Then Simon Says", the "Human Circuit", the "packet post" internet role-play.
3. **Workbooks become worksheets.** About 100 activity pages per class with answer keys, already split per unit. The Build Book format (§3.2) is a ready per-lesson worksheet template.
4. **Templating engine.** It separates content from layout, so it suits automated generation (§3.3).
5. **Rubrics, badges and parent updates.** These can be reused as-is for a school-facing package.

### 5.2 What does not transfer well

- **Facilitator-dependent mechanics:** gallery walks, pair swaps, live "walk me through it" orals, and teacher-run demos. A video course for schools still needs a classroom teacher, so these move into a lighter teacher guide.
- **Tool-click tutorials** (Scratch editor, HTML typing, App Inventor Designer, Arduino IDE, Wokwi). Animated cartoons are a poor medium for precise UI steps, and UIs change. Better options are short screen-capture segments inside the episode, or the existing workbook pages.
- **Hardware-led months** (C6 M6–M8, C7 M6–M8). Concept explainers animate well. The build itself needs kits, so schools without kits get only half the value.

### 5.3 Best candidates for animated video lessons

| Rank | Class / unit | Why it animates well | Source |
|---|---|---|---|
| 1 | C3 Apr "Hello, Computer!" | Robo Raju lassi story is already scripted with a character lock and 7 scenes | `book/class-03/robo-raju-story.md` |
| 2 | C3 Jan "How Machines Learn" | Robo-Raju at the sabzi mandi misclassifies green mangoes; fruit-sorting; senses vs sensors | `class-03.../months-06-10.md` M8, LE-C3-M8-S6/S7 hooks |
| 3 | C4 Jan "Machines that Learn" / C5 Dec "Bias Detective" | Train-test-improve, bad data, "The Case of the Confused Fruit Sorter" is a natural mystery plot | `class-04.../months-06-10.md` 8.5; `class-05.../months-06-10.md` LE-C5-M7-S1 |
| 4 | C5 Oct "Rules vs Learning" | "Mithai Bot" rules vs learned classifier; "A Bot Is Not a Person" | `class-05.../months-01-05.md` Month 5 |
| 5 | C4 Aug "If This, Then That" | If-Then Simon Says, Catch the Falling Mangoes; concept page already exists | `class-04.../months-01-05.md` LE-C4-M3-S1; build-book sample |
| 6 | C4 Jul "Coordinates & Control" / Nov "Mazes & Maps" | Human floor grid, Dabbawala Dash on a city map | `class-04.../months-01-05.md` M2 |
| 7 | C4 Oct "Pen Art & Kolams" | Angles as turns, symmetry, rangoli. Visual and maths-rich | `class-04.../months-01-05.md` M5 |
| 8 | C3 Nov–Dec Panchatantra | Story decomposition into scenes. The folk tale itself is the animation | `class-03.../months-06-10.md` M6–M7 |
| 9 | C6 May "How the web works" | Packet-post role-play (paper-cup routers, slips as packets) | `class-06.../month-may.md` LB-C6-MAY-S1/S2 |
| 10 | C6 Nov "Circuits 101" / Dec sensors | Human circuit, "LED Survival", "A sensor turns the world into a number" | `class-06.../months-06-10.md` LB-C6-M6-S1/S3, LB-C6-M7-S1 |
| 11 | C7 Dec "Sensors that React" | "Bat Vision" ultrasonic, smart dustbin, street light | `class-07.../months-06-10.md` LB-C7-M7-S1/S2 |
| 12 | C5 Sep "Data Stories" | Honest charts, "Data with Care" | `class-05.../months-01-05.md` Month 4 |
| — | Digital-citizenship micro-lessons (all classes) | Short, scenario-based ("My Private Treasure", "Never Share Secrets with Apps", "Real or Made?") | Each month's micro-lesson section |

### 5.4 Characters usable as a recurring mascot

- **Robo Raju** is a child-sized cardboard robot (silver shoebox head, green bottle-cap eyes, straw antenna with red pom-pom, carton body with red/yellow/blue buttons, paper-cup limbs). He comes with **Anaya**, **Kabir** and **Dadi**. All four have locked visual descriptions in `book/class-03/robo-raju-story.md` "Character Consistency Lock".
- They are also coded as parametric SVG functions (`anaya()`, `kabir()`, `robo()`, `dadi()`) in `book/class-03/assets/characters.js`, which is "shared by the Class 3 books".
- `book-1-hello-computer.html` introduces them as friends who "will learn with you all year". Robo-Raju reappears in the Class 3 Jan AI unit (`class-03.../months-06-10.md` lines ~982–1014) and the Class 3 teacher guide (`book/class-03/guide/guide-b.js`).
- **Gap:** the cast is used **only in Class 3**. Class 4 mentions a generic "Raju" in one hook (`class-04.../months-01-05.md` LE-C4-M1-S1). Classes 4–7 have no recurring character. Robo Raju is a strong, culturally grounded, low-cost-to-render mascot that could be "upgraded" each year (cardboard → micro:bit brain → Arduino body). The repo does not do this today.

---

## 6. Gaps

| Gap | Detail | Evidence |
|---|---|---|
| **Science** | No science-content units. Science appears only as NCERT links (temperature, circuits, plants/fruit features) | Standards tables, e.g. `class-06.../months-06-10.md` §7.2, `class-03.../months-06-10.md` M8 "Standards mapping" |
| **Maths** | Good incidental maths in C4 (coordinates, angles, symmetry) and C5 (data); weak in C6–C7; no maths-learning objectives | `class-04.../months-01-05.md` "Standards mapping summary" |
| **Electronics in Explorer** | None in Classes 3–5 (by design). Electronics starts in C6 M6 | `equipment-list.md` quick summary |
| **AI coverage** | Conceptual only in C3–C5 (no generative AI in student hands); Class 6 is facilitator-led; generative AI as a topic gets only teacher demos and a deepfake awareness lesson. Safe, but thin on "how generative AI works" for a 2026 market | `00-framework.md` §6; `class-05.../months-06-10.md` LE-C5-M7-S4 |
| **Teacher guides** | Missing for Classes 4, 5, 7 (only 3 and 6 exist) | `book/` listing |
| **Story assets** | Only one picture book (C3 April) | `book/class-03/` |
| **Media assets** | No videos, slide decks, starter `.sb3` files or solution files in the repo, although plans reference them (e.g. `C3-M1-MyName-Starter.sb3`, `M3-Mangoes-Solution.sb3`) | `class-03.../months-01-05.md` M1 "Materials and tech"; `class-04.../months-01-05.md` M3 materials |
| **Verification debts** | NCERT chapter titles, CBSE CT&AI strand names and CSTA 2025 numbering are all flagged "verify" | `curriculum/README.md` "Needs checking before launch" |
| **Session-count wording** | Plans say "68 sessions" (excluding May) while the README says 76 including May. Not a gap, but specify which in sales material | `class-03.../months-01-05.md` arc table; `README.md` |

---

## 7. Hardware dependence

| Class | Minimum to deliver | Kit-dependent months | Simulator / no-kit path | Video-only viability |
|---|---|---|---|---|
| 3 | PCs 1:2 with offline Scratch; printed cards | None | Paper Scratch fallback in M1 | **High** |
| 4 | PCs 1:2; 1 webcam/group (M8) | M8 (webcam) | AI for Oceans needs no camera | **High** |
| 5 | PCs 1:2; webcam + mic (M6) | M6–M7 | Teachable Machine sound/pose, ML for Kids text | **High** |
| 6 | PCs 1:1; Android tablets (M5); micro:bit 1:2 (M6–M8) | M5, M6–M8 | MakeCode simulator + Tinkercad, "every lesson has a simulator path" (`class-06.../months-01-05.md` §4.2) | **Medium** |
| 7 | PCs 1:1; Android 1:3; Arduino kit 1:2–1:3 | M5, M6–M8 | Wokwi/Tinkercad "first, always"; Chromebooks can't upload to Arduino | **Medium-low** for M6–M8 |

ATL compatibility is stated for C6–C7 kits (`class-06.../months-01-05.md` §4.2; `class-07.../months-01-05.md` "Standards mapping summary" ATL row). That supports a "video + ATL kit activation" bundle.

---

## 8. Recommendations for Phase 4 (curriculum architecture)

1. **Lead the video product with Classes 3–5.** They need no hardware, the concepts are visual, Robo Raju already exists, and the workbooks are complete. Use the 11-unit-per-class structure as the season/episode map: about 1–2 animated episodes per unit plus the existing workbook pages.
2. **Make Robo Raju and friends the cross-class mascots.** Extend `characters.js` and the consistency lock to Classes 4–7 (Robo Raju "levels up" with new hardware each year).
3. **For Classes 6–7, split each unit** into an animated concept episode (circuits, sensors, internet, data, AI bias) and a screen-capture "how-to" track. Offer kits as an optional add-on, using the existing simulator paths as the default.
4. **Close the broad-STEM gap deliberately** if the strategy targets "STEM" rather than "coding". Add science/maths-led episodes that reuse existing hooks (temperature and states of water, light, angles/symmetry, data handling) and map them to NCERT chapters already cited.
5. **Reuse the engine.** Have the AI production pipeline emit `unit()/page()/session()` data so workbooks and teacher guides regenerate automatically. Generate the missing teacher guides for Classes 4, 5 and 7 first.
6. **Clear the licensing.** Replace BY-SA Wikimedia photos and verify the commercial terms for AI-generated art and tool-trademark depictions before selling video.
