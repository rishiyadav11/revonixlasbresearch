# Class 6: Maker — Plan Part A (Class Overview + Months 1–5)

*Revonix Labs Curriculum 2.0 · Builder Level · Version 1, October 2026*
*Follows `curriculum/00-framework.md` (binding). Months 6–10 and the Year-End section are in `months-06-10.md`.*

> **Lesson ID format:** `LB-C6-M[month]-S[session]` (L**B** = Level Builder). Every session is **70 minutes**. Builder time split target: ~20% instruction/demo, ~30% guided build, ~35% independent build, ~15% share/reflect.

---

# CLASS OVERVIEW

## 1. Year identity

**Class 6 = "Maker".** The big idea of the year: *computers you can see and touch*. Students move from Scratch on a screen to three kinds of making that "leave the screen":

| Strand | What they make by hand | Tool |
|---|---|---|
| **Web** | A 3-page personal site, every tag and CSS rule typed by hand | Plain text editor + browser |
| **Apps** | A 2-screen phone app with buttons, sounds, images | MIT App Inventor |
| **Gadgets** | A micro:bit gadget that senses and reacts | MakeCode simulator → micro:bit; Tinkercad Circuits |

**Year motto (put it on the wall):** *"I made it, I can explain every part of it, and I kept myself safe while making it."*

**Maker identity:** on Day 1 every student chooses a **Maker Name** (pseudonym, e.g. *PixelTiger*, *NeelKanth42*, *ChaiCoder*) and draws an **avatar**. These are used on every artifact all year. Real names, photos, school name, address, phone numbers and birthdays never appear on a page, an app, a gadget or in any AI prompt.

## 2. Prior-knowledge assumptions (Explorer level complete)

Students who did Revonix Classes 3–5 can:
- Build Scratch projects with **events, sequences, forever/repeat loops, if/else, sensing, variables (score, lives, timer), broadcasts, multiple levels and simple custom blocks**.
- Plan with storyboards and simple flowcharts; work in team roles.
- Explain in kid language that machines learn from examples, that bad data makes biased models, and that "the robot is not always right".
- Follow the "never share secrets with apps" rule.

**New joiners** (no Explorer background): the M1 diagnostic (S1) flags them. Give them the **"Scratch in 2 sessions" catch-up pack** (events, loops, if/else, one variable) as optional async work in April–May, and pair them with an Explorer graduate as "maker buddy". MakeCode in M1 is gentle enough that most new joiners catch up by July.

**Not assumed:** any typing speed, any text coding, any electronics, any English beyond Class 6 school level. Typing practice (10 min/week, async) is recommended for all.

## 3. Year goals and exit capabilities

By the end of Class 6 a student can:
1. **Web:** hand-write a valid 3-page HTML/CSS site with headings, paragraphs, lists, images with alt text, internal and external links, a shared stylesheet, a navigation bar, classes and the box model — and explain what each line does.
2. **Apps:** build a 2-screen App Inventor app with buttons, labels, images, sounds and event blocks, test it on a real Android device, and export the `.aia` file.
3. **Gadgets:** build a sensor → decision → output gadget on the micro:bit (simulated first, then real), and wire a basic LED + resistor + switch circuit in Tinkercad.
4. **AI literacy:** describe what an AI helper can and cannot do, use a facilitator-led "AI explains my code" session to understand their own work, catch at least one AI mistake, and keep an AI log page for each project.
5. **Process & citizenship:** debug using a written hypothesis → test → fix cycle, give Glow & Grow feedback kindly, credit images and remixes, and keep personal information off public work.

## 4. Tools and kit list (with INR estimates)

### 4.1 Software (all free; under-13 safe modes)
| Tool | URL | Used in | Account policy for Class 6 |
|---|---|---|---|
| Microsoft MakeCode for micro:bit | https://makecode.microbit.org | M1, M6, M7, M8 | **No login.** Projects save in the browser; download `.hex` to the portfolio folder. Do **not** use "Share" (it creates a public link). |
| Plain text editor | Notepad++ (Windows, free) or VS Code; Chromebooks: "Text" app or Caret | M2, M3, M4, M8 | Offline, no account |
| Web browser | Chrome / Edge / Firefox | All | Opening local `.html` files; DevTools from M3 |
| MIT App Inventor | https://ai2.appinventor.mit.edu (or https://code.appinventor.mit.edu "Continue without an account") | M5, M8 | **No personal Google accounts.** Use the anonymous mode (student writes the 4-word *revisit code* in their Maker Journal) or Revonix-managed class accounts. |
| MIT AI2 Companion | Google Play (on school-owned Android devices) | M5, M8 | Installed by facilitator on lab tablets only |
| Tinkercad Circuits | https://www.tinkercad.com (Classes → join with class code + nickname) | M6, M7 | Teacher-managed class; students join with Maker Name nickname, **no email** |
| AI helper (facilitator-only) | Revonix-approved assistant on the facilitator's account, shown on the projector | M2–M10 | **Students never log in.** See §8. |
| W3C Markup Validator | https://validator.w3.org/#validate_by_upload | M2, M3 | Upload file only, no account; page must contain no PII |
| WebAIM Contrast Checker | https://webaim.org/resources/contrastchecker/ | M3 | No account |

### 4.2 Lab and hardware (per batch of 24)
| Item | Ratio | Unit price (₹, 2026, verify) | Batch cost (₹) | Needed from |
|---|---|---|---|---|
| Desktop/laptop/Chromebook with Chrome | 1:1 | (school lab) | — | M1 |
| Android tablet/phone (Android 8+) for AI2 Companion | 1:2 | ~7,000–9,000 (school-owned) | 12 × 8,000 = 96,000 *(or use the emulator on lab PCs)* | M5 |
| BBC micro:bit V2.2 board | 1:2 | ~1,999 | 12 × 1,999 = 23,988 | M6 (1 facilitator demo board in M1) |
| Micro-USB cable + 2×AAA battery holder | 1:2 | ~150 | 1,800 | M6 |
| Crocodile-clip leads (set of 10) | 1:2 | ~100 | 1,200 | M6 |
| LED / buzzer / switch / LDR starter pack | 1:2 | ~150–250 | 2,400 | M6 |
| AAA batteries (2 per board, refill once) | 1:2 | ~30/pair | 720 | M6 |
| Cardboard, tape, craft (enclosures, badges) | shared | ~50/student | 1,200 | M1, M7 |
| Maker Journal (A5, 60 pages, printed) | 1:1 | ~40 | 960 | M1 |
| Headphones (for sound testing) | 1:2 | ~200 | 2,400 | M1, M5 |
| **Indicative per-student hardware cost (shared 1:2)** | | | **~₹1,400–1,600** | |

**Low-cost alternative:** MakeCode simulator + Tinkercad only for all circuit work, plus a facilitator demo micro:bit and one ₹400 LED/breadboard/battery kit per pair. Per-student cost drops to **~₹250–300**. Every lesson in this plan has a simulator path.

**ATL schools:** micro:bit, LEDs, buzzers and croc leads from the Atal Tinkering Lab inventory can be reused; check the ATL kit register in M1.

## 5. Standards mapping summary

| Framework | How Class 6 maps |
|---|---|
| **CBSE CT & AI framework (Classes 6–8, from 2026–27)** | CT strands: decomposition, pattern recognition, abstraction, algorithms, debugging (every month). AI strand: "What is AI / how does it learn", "AI can be wrong", responsible use and ethics (M4 focus; facilitator-led AI sessions M2–M5). *Verify strand names and handbook unit numbers against cbseacademic.nic.in/ct-ai.html before printing school mapping sheets.* |
| **CBSE Skill Modules (Classes 6–8)** | Coding module (web pages, apps); AI module (AI awareness). Revonix projects can be logged as evidence for these 12–15 h modules. |
| **NEP 2020 / NCF-SE 2023** | Vocational Education (Middle Stage, Kaushal Bodh 6): *work with machines and materials* (micro:bit, circuits) and *human services* (apps/sites made for a real user). Art Education (layout, colour), Languages (bilingual flashcard app), Mathematics (coordinates on the LED grid, patterns), Science (temperature, light — M7). |
| **CSTA Level 2** | 2-AP-10 (plan with flowcharts/storyboards), 2-AP-11 (variables), 2-AP-12 (control structures), 2-AP-13 (decompose), 2-AP-15 (seek user feedback), 2-AP-16 (attribute remixed code), 2-AP-17 (systematic testing), 2-AP-19 (documentation/comments), 2-CS-01 (improve device design), 2-CS-02 (hardware + software), 2-CS-03 (troubleshoot), 2-IC-20/21 (impacts, accessibility), 2-IC-23 (public vs private info), 2-NI-05 (protecting information) |

Each month below has its own detailed mapping table.

## 6. The 10-month arc (from Framework §7)

| M | Month | Sessions | Theme | Project / artifact |
|---|---|---|---|---|
| M1 | Apr | 5 | Welcome to Making: safety, consent, "Scratch that leaves the screen" via MakeCode | micro:bit name badge (simulator) |
| M2 | Jul | 8 | My First Web Page: HTML structure, text, images, links | 1-page "About Me" (avatar, no PII) |
| M3 | Aug | 8 | Style It: CSS colours, fonts, boxes; multi-page navigation | 3-page "My World" site |
| M4 | Sep | 6 | Review & Remix (light): unplugged algorithms, code-reading, "AI explains my code" (facilitator-led) | Remix of a classmate's page |
| M5 | Oct | 7 | First Apps: MIT App Inventor screens, buttons, events + **Festival Hack** | Diwali greeting / flashcard app (2 screens) |
| M6 | Nov | 8 | Circuits 101: Tinkercad Circuits (LED, resistor, switch), micro:bit inputs/outputs | Simulated circuits + micro:bit reaction game |
| M7 | Dec | 7 | Gadget & Term 1 Showcase: micro:bit sensors (temperature, light) | "Is my room too hot?" thermometer or plant thirst alarm; Demo Day |
| M8 | Jan | 8 | Maker Capstone: one theme across site + app + gadget | Capstone build |
| M9 | Feb | 7 | Final Showcase + Builder-6 Certification | Demo Day, portfolio |
| M10 | Mar | 4 | Reflect & Level Up: portfolio polish, Class 7 preview (light) | Portfolio + reflection |
| | | **68** | | |

## 7. Badges for the year

| # | Month | Skill Badge | Earned for |
|---|---|---|---|
| 1 | M1 Apr | **Maker Spark** | A working micro:bit name badge (3 inputs → 3 outputs) in the simulator, explained to a peer |
| 2 | M2 Jul | **Tag Tamer** | A valid, hand-written 1-page About Me with list, image + alt text, 2 links, no PII |
| 3 | M3 Aug | **Style Smith** | A 3-page site with one shared stylesheet, nav bar, classes and box-model styling |
| 4 | M4 Sep | **Remix Ranger** | A credited remix of a classmate's page with a 3-change remix plan and code-reading check |
| 5 | M5 Oct | **App Igniter** | A 2-screen App Inventor festival app tested on a device by a real user |
| 6 | M6 Nov | **Circuit Cadet** | Simulated LED/resistor/switch circuits + a micro:bit reaction game (detailed in Part B) |
| 7 | M7 Dec | **Sensor Scout** | A working sensor → output gadget shown at Demo Day (detailed in Part B) |
| 8 | M8 Jan | **Triple Maker** | Capstone linking site + app + gadget on one theme (detailed in Part B) |
| Term | Dec | *Showcase Star* | Term 1 Demo Day presentation |
| Term | Feb | *Capstone Complete* | Capstone + oral walkthrough + live modification |

Certification (Bronze/Silver/Gold) needs ≥75% attendance, ≥6 of these 8 skill badges, a completed capstone and a portfolio (Framework §5). Part B gives the final criteria.

## 8. Assessment summary

- **No percentage marks.** Report card = skills radar (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship) at Emerging / Developing / Proficient / Advanced.
- **Weights:** monthly project 40% · exit tickets & Remember Ring 15% · reflection & portfolio 15% · collaboration & digital citizenship 10% · term capstone & showcase 20%.
- **Monthly project rubric (5 rows):** Function · Concept use · Creativity/Design · Process · **Responsible AI & privacy**. Levels: Beginning / Developing / Proficient / Advanced.
- **Every session ends with an exit ticket**, almost always including a "predict the output" item.
- **Portfolio folder** (one per student, on the lab server or a Revonix-managed drive, named by Maker Name): `.hex` files, HTML/CSS folders, `.aia` files, screenshots, Maker Journal photos (pages only, no faces), AI log pages, reflections.

### Class 6 AI rule and the "AI explains my code" protocol
Class 6 students are mostly under 12. **No student logs into any chatbot. Ever.**
1. The facilitator runs an approved AI assistant on **their own** account, on the projector.
2. Only **pseudonymous code** goes into the prompt (Maker Names, no real names, no photos, no school name). The facilitator reads the snippet aloud before pasting.
3. Standard class prompt (shown on a poster):
   > *"You are a patient coding tutor for 11-year-olds in India. Explain what this code does, line by line, in simple English. Do NOT rewrite or fix it. If there is a mistake, give one hint as a question."*
4. The class **checks the AI**: "Did it get anything wrong? Anything vague?" Students write in their **AI log page**: *What I asked · What AI said · What I already knew · What I learned · One thing AI got wrong or I wasn't sure about.*
5. AI never writes HTML/CSS, blocks or MakeCode for students. All code is hand-made. If AI suggests code, the class discusses it and the student types their own version only if they can explain it.

---

# MONTH 1 — April · Welcome to Making

| | |
|---|---|
| **Month #** | M1 (Kick-off, light) |
| **Calendar** | April |
| **Theme** | Welcome to Making: safety, consent, "Scratch that leaves the screen" via MakeCode |
| **Sessions** | 5 × 70 min |
| **Driving question** | *"How can code I write on a screen make a real object do something?"* |
| **Project** | micro:bit **name badge** in the MakeCode simulator (shows Maker Name, reacts to buttons and shake) |

## 1.1 Learning outcomes
Students will be able to:
1. Explain the Class 6 Maker rules: Maker Name, no PII, safety with electronics, and how AI is used in class.
2. Identify the inputs (buttons A/B, shake, pins) and outputs (5×5 LED grid, speaker) of a micro:bit.
3. Build an event-driven MakeCode program using `on start`, `on button pressed`, `on shake`, `show string`, `show icon`, `show leds` and `pause`.
4. Compare MakeCode blocks with Scratch blocks and say what is the same and what is new.
5. Test their badge systematically against a 3-input checklist and fix one bug.

## 1.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI | CT: algorithms (sequence, events), pattern (LED pixel art), debugging. AI: "How do we use AI responsibly in class?" (rules intro) |
| CSTA | 2-CS-02 (hardware + software), 2-AP-12 (control: events), 2-AP-13 (decompose the badge), 2-AP-17 (test), 2-IC-23 (public vs private info — Maker Name) |
| NCF-SE 2023 | Vocational Ed: work with machines and materials (intro); Mathematics: coordinates (x, y) on a 5×5 grid (links to Ganita Prakash 6 patterns/grids) |
| CBSE Skill module | Coding (Class 6): events and sequences |

## 1.3 Materials and tech
- 1 computer per student, Chrome, https://makecode.microbit.org (no login).
- 1 **facilitator demo micro:bit V2** + USB cable + battery pack (to show the real thing).
- Printed: Maker Journal, Consent Checklist, Safety Rules poster, "5×5 pixel grid" worksheets (6 grids per sheet), Badge Test Checklist.
- Headphones (1:2) for sound.
- **Offline fallback:** MakeCode offline app (Windows, https://makecode.microbit.org/offline-app) pre-installed; if no computers at all, the S3 pixel-art and S1 diagnostic run fully on paper.

## 1.4 Key vocabulary
**input, output, event, simulator, micro:bit, LED, pixel, string, icon, pseudonym (Maker Name), PII (personal identifying information), download (.hex)**
*(Hindi gloss on the wall optional: input = इनपुट/निवेश, output = आउटपुट/निर्गत, event = घटना)*

## 1.5 Session plans

### LB-C6-M1-S1 · Welcome, Makers! (Rules, Maker Name, Diagnostic)
**Objectives** — Students will be able to:
- State the 5 Maker Rules (safety, privacy, kindness, AI, care for kit).
- Create a Maker Name and avatar that reveal no personal information.
- Complete the Builder diagnostic so the facilitator can place them in support/core/stretch.

**Remember Ring (5 min)** *(pulls from Class 5 — Explorer)*
1. *(1 wk equiv., Class 5 M10)* In Scratch, what does a **broadcast** do? *(Sends a message so other sprites can start their scripts.)*
2. *(4 wk equiv.)* What is a **variable**? Give one example from a game. *(A named box that stores a value — score, lives, timer.)*
3. *(12 wk equiv.)* Why might an AI model trained only on photos of red apples fail? *(Biased/limited training data.)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Questions on the board; thumbs up/down; 2 students explain. |
| 5 | Hook | Facilitator holds up a real micro:bit running a scrolling "HELLO MAKERS" + heart. "By the end of April *you* will program one of these. But first — Maker Rules." |
| 12 | Teach: Maker Rules | Poster walk-through: **(1) Safe hands** — only 3V/5V, never plug anything into a wall socket, unplug before changing wires. **(2) Private stays private** — no real name, photo, school, address, phone, birthday on any work. **(3) Kind words** — Glow & Grow only. **(4) AI rule** — "In Class 6 you never log into a chatbot. I run AI on the projector, and it only *explains*; you do the making." **(5) Care for kit** — return every part, report broken things. Facilitator confirms the **consent list** (only students with verified parental consent have work saved to the portfolio; others save locally until consent arrives). |
| 18 | Guided build: Maker Name + Avatar | "Name generator" game: pick 1 word from column A (an animal, colour or Indian food: *Tiger, Neel, Chai, Jalebi, Mango*) + 1 from column B (a tech word: *Pixel, Byte, Coder, Bolt*) + optional number (not your birth year!). Check: "Could a stranger find your house or school from this name?" Draw avatar in Maker Journal (no selfies; a cartoon, an animal, a robot). Facilitator records Maker Name ↔ real name on the **private** register only. |
| 22 | Independent: Diagnostic "Maker Mission" | 3 tiers on paper + optional Scratch: **A.** Put 5 cards in order to make tea (sequence). **B.** "Repeat 4: move 10, turn 90" — what shape? (loop). **C.** Read a Scratch script with `if touching edge then bounce` and a score variable — predict the score after 3 bounces. **D (stretch).** Write a flowchart for "If it is raining take an umbrella, else take a cap." Students also tick a confidence scale (typing, Scratch, English reading). |
| 8 | Share & reflect | 4 volunteers introduce their Maker Name and avatar. Exit ticket. |

**Differentiation:** *Support* — read diagnostic questions aloud; allow drawing answers; pair new joiners with an Explorer graduate. *Stretch* — diagnostic tier D; design a second avatar version for "dark mode".
**Common misconceptions:** "My nickname at home is fine as a Maker Name" (it may identify you — if friends/neighbours know it, choose another). "AI can do my work if I'm stuck" (not in Class 6; it explains, you make).
**Exit ticket:** (1) Write your Maker Name. (2) Circle the things that must NEVER go on your work: *favourite colour · school name · home address · Maker Name · phone number · favourite food.* (3) One Maker Rule in your own words.
**Facilitator notes:** Do not start devices until consent list is checked. Score the diagnostic quickly with the key (A/B/C = core; D = stretch; <2 correct = support) and note groups before S2. Keep the real-name ↔ Maker Name register in the locked facilitator file, never on a wall.

---

### LB-C6-M1-S2 · Scratch That Leaves the Screen (MakeCode first look)
**Objectives** — Students will be able to:
- Navigate the MakeCode editor: toolbox, workspace, simulator, download button.
- Use `on start`, `show string`, `show icon` and `on button A/B pressed` to make the simulator respond.
- Compare 3 MakeCode blocks with their Scratch "cousins".

**Remember Ring (5 min)**
1. *(1 wk)* What is your Maker Name and why do we use it?
2. *(4 wk equiv., Class 5)* In Scratch, which block starts a script when the green flag is clicked? What's the "event"?
3. *(12 wk equiv.)* Name one input and one output of a computer you use at home.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | Mini-whiteboards. |
| 5 | Hook | Projector: Scratch `when green flag clicked → say Hello` next to MakeCode `on start → show string "Hello"`. "Spot the cousins!" Then show the demo micro:bit scrolling the same text. |
| 12 | Teach (Use → Predict/Run) | Tour of the editor. Predict-then-run: facilitator builds `on start → show string "HI"`. "What will happen on the simulator?" Run. Then `on button A pressed → show icon ♥`. Predict: "Will the heart show before I press A?" Click A on the simulator. Introduce **event** = something that happens which starts code. |
| 20 | Guided build (Modify) | Students rebuild it, then modify: change "HI" to their Maker Name; make **B** show a different icon; make **A+B** show a number. Blocks: |
| | | `on start` → `show string "PIXELTIGER"`<br>`on button A pressed` → `show icon (Heart)`<br>`on button B pressed` → `show icon (Happy)`<br>`on button A+B pressed` → `show number 6` |
| 20 | Independent build (Create) | "Mood Machine": A = happy face, B = sad face, A+B = surprised face + `show string "WOW"`. Stretch: add `pause (ms) 500` and `clear screen` between icons. Peek: click the **JavaScript** tab to see the text version: `input.onButtonPressed(Button.A, function () { basic.showIcon(IconNames.Heart) })` — "This is what your blocks say in text. In Class 7 you'll write text like this." |
| 8 | Share & reflect | 3 students demo on the projector. Exit ticket. |

**Differentiation:** *Support* — printed "block cousins" card (Scratch ↔ MakeCode). Pre-made starter with `on start` already placed. *Stretch* — use `show leds` to draw their own 5×5 icon; use `on shake` gesture.
**Common misconceptions:** Putting `show string` inside `forever` and wondering why it never stops (that's a loop — explain like Scratch `forever`). Thinking the simulator is "fake" — it runs exactly the same program the real board will.
**Exit ticket:** Predict: `on start → show string "OK"`; `on button B pressed → show icon (Heart)`. *What do you see before pressing anything? After pressing A? After pressing B?* (OK scrolls; nothing new for A; heart for B.)
**Facilitator notes:** Make sure students open the editor in a **fresh tab** and name the project `MakerName-mood`. Projects save in the browser on that machine only — remind them to sit at the same computer next class or download `.hex`. Do not use the Share button (it makes a public link).

---

### LB-C6-M1-S3 · Pixels, Grids and Loops (+ Digital Citizenship)
**Objectives** — Students will be able to:
- Design 5×5 pixel art on paper and with `show leds`, using (x, y) coordinates.
- Use `forever` and `pause` to make a 2-frame animation.
- Explain why a Maker Name and avatar protect their digital footprint.

**Remember Ring (5 min)**
1. *(1 wk)* What is an **event**? Give a micro:bit example.
2. *(4 wk equiv.)* In Scratch, what does `forever` do? What's its MakeCode cousin?
3. *(12 wk equiv.)* What is a pixel? *(The tiniest dot of a picture on a screen.)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | "Rangoli on 25 dots": show a 5×5 kolam-like dot grid on the board. "The micro:bit screen is a tiny rangoli board." |
| 10 | Teach — Unplugged pixel art | Columns are x (0–4, left→right), rows are y (0–4, top→bottom — different from maths class!). Facilitator calls coordinates; students colour a grid: (2,0)(1,1)(3,1)(0,2)(4,2)... → a diya flame. Then each student draws a 2-frame animation (e.g., flame big/small, mango falling). |
| 15 | Guided build | Translate paper art to `show leds`. Then animate: |
| | | `forever` → `show leds (frame 1)` → `pause 300` → `show leds (frame 2)` → `pause 300`<br>Stretch blocks: `plot x 2 y 0`, `unplot x 2 y 0` |
| 15 | Independent build | Make the 2-frame animation run in the simulator; add `on button A pressed → show string "MakerName"`. |
| 18 | **Digital citizenship micro-lesson: "My Footprint, My Maker Name"** | See §1.7. |
| 2 | Exit ticket | |

**Differentiation:** *Support* — pre-printed coordinate grids with x/y labels; start with a 1-frame image. *Stretch* — 4-frame animation; use `plot`/`unplot` in a `for index from 0 to 4` loop to "draw" a line.
**Common misconceptions:** y counting upward like a maths graph (on micro:bit, y=0 is the **top** row). Forgetting `pause` so frames flash too fast to see.
**Exit ticket:** Which LED lights up for `plot x 4 y 0`? Shade it on the mini-grid. Name one thing you will never put in your digital footprint.
**Facilitator notes:** Put the coordinate poster up permanently — it returns in M6/M7. If simulator is slow on old PCs, turn off "slow-mo" and close other tabs.

---

### LB-C6-M1-S4 · Build the Name Badge (project build + peer check)
**Objectives** — Students will be able to:
- Decompose the name badge into inputs and outputs on a planning table.
- Build a badge program with at least 3 events and one animation.
- Test it with a partner using the Badge Test Checklist and fix one bug.

**Remember Ring (5 min)**
1. *(1 wk)* Where is (0,0) on the micro:bit grid?
2. *(1 wk)* Why do we need `pause` in an animation?
3. *(12 wk equiv.)* What is **decomposition**? *(Breaking a big problem into smaller parts.)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a real conference-style name badge, then the demo micro:bit badge clipped to a lanyard (cardboard holder). Read the project brief (§1.6). |
| 8 | Teach — Plan | Planning table in Maker Journal: **Input → Output**. e.g., *on start → scroll Maker Name*; *A → my avatar icon*; *B → my favourite hobby word (e.g., "CRICKET")*; *shake → surprise animation + sound*. Remind: no PII in strings. |
| 20 | Guided build | Facilitator builds the skeleton live; students follow, then personalise. Sound (V2): `on shake` → `play sound (giggle) until done`; or `play melody (Birthday) …` from Music. |
| 22 | Independent build + mid-point peer check | Swap seats with a partner for 5 minutes. Partner runs the **Badge Test Checklist**: ☐ Name scrolls on start ☐ A works ☐ B works ☐ A+B or shake works ☐ No PII ☐ Animation visible (not too fast). Partner writes 1 Glow + 1 Grow on a sticky note. Swap back and fix. |
| 10 | Share & reflect | "Bug of the day": 2 students explain a bug they found and how they fixed it. Exit ticket. |

**Differentiation:** *Support* — starter file with 3 empty event blocks labelled. *Stretch* — use a **variable** `presses` that counts A presses and shows the count on A+B (Scratch variable cousin); or use `on logo pressed` (V2 touch logo).
**Common misconceptions:** Two `on button A pressed` blocks on one workspace (MakeCode greys one out — only one can exist). Expecting `on start` to run again when you press a button.
**Exit ticket:** Your badge has `on button A pressed → show icon (Duck)` and a second `on button A pressed → show icon (Heart)`. What happens? How do you fix it?
**Facilitator notes:** Debug journal starts today: one line — *Bug → What I thought → What I tried → Did it work?* Students download `.hex` at the end and save to `Portfolio/MakerName/M1/`. Batteries/sound: if the room is noisy, headphones on the computer's audio.

---

### LB-C6-M1-S5 · Badge Showcase, AI Demo and Maker Spark
**Objectives** — Students will be able to:
- Present their badge in 60 seconds: what it does, one bug fixed, one thing they'd add.
- Give and receive Glow & Grow feedback using a gallery walk.
- Describe what happened when the facilitator asked AI to explain a badge program, including one thing to check.

**Remember Ring (5 min)**
1. *(1 wk)* What happens if a program has two identical event blocks?
2. *(1 wk)* What is a **simulator** and why do we use it first?
3. *(4 wk)* One Maker Rule about privacy.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 10 | Polish | Final fixes; download `.hex`; fill the **portfolio card**: Maker Name, project name, inputs, outputs, one bug I fixed. |
| 15 | Hook + "AI explains my code" first demo | Facilitator: "Here's how AI works in our class." Projects **one volunteer's badge** (JavaScript tab, Maker Name only) and uses the standard class prompt (§8 of Overview). Class listens, then: "Was AI right about what button B does? Did it say anything confusing?" Point out: AI may call things by different names or guess wrong if code is unusual. Students write the first **AI log page** together (class version). |
| 25 | Gallery walk (Glow & Grow) | Half the class stays at their screens and presents their simulator badge; half walks with 3 sticky notes each (green = Glow, yellow = Grow). Switch after 12 minutes. |
| 10 | Rubric + badge | Students self-assess on the rubric (§1.6) with a coloured dot; facilitator confirms. **Maker Spark** badge stickers/Open Badge for those meeting criteria. |
| 5 | Reflect + exit ticket | |

**Differentiation:** *Support* — sentence starters for presenting: "My badge… When you press A… I fixed…". *Stretch* — present the JavaScript tab and explain one line.
**Common misconceptions:** "If AI explains it, AI must be right" — always check against what the simulator actually does.
**Exit ticket:** (1) One Glow you received. (2) One thing AI got right and one thing you'd check. (3) What do you want to make on a real micro:bit in November?
**Facilitator notes:** Before the AI demo, read the code aloud and confirm no PII. Use your own approved account; students never type into the AI. Send the parent update (§1.9). Summer: offer optional "Summer Sprint" — the MakeCode "Rock Paper Scissors" tutorial at home (no login).

## 1.6 Monthly project brief: micro:bit Name Badge (simulator)
**Brief:** Design a digital name badge for a Revonix Maker event. When it starts it scrolls your **Maker Name**. It must respond to **at least 3 inputs** (A, B, A+B, shake or logo) with different outputs (icons, your own `show leds` art, an animation, a sound). It must contain **zero personal information**. Save the `.hex` file and a portfolio card.

**Must-haves:** on start + 3 inputs · 1 custom `show leds` design · 1 animation with `pause` · tested with the checklist · `.hex` in portfolio.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Shows name; fewer than 2 inputs work | 2 inputs work; animation too fast or missing | Name + 3 inputs + animation all work as planned | 4+ inputs, or a variable/counter, all reliable |
| **Concept use** (events, LED grid, pause) | Blocks placed but student can't say what triggers them | Explains events with help | Explains each event, uses `show leds` and `pause` correctly | Uses `forever`/`plot`/variable purposefully and explains why |
| **Creativity / Design** | Only built-in icons | One custom design | Custom pixel art + a clear "personality" for the badge | Original multi-frame animation or sound + visual theme |
| **Process** (plan, test, debug) | No plan or test | Plan or checklist done, not both | Plan table, checklist test, one bug logged and fixed | Several bugs logged with hypothesis → test → fix; helped a peer |
| **Responsible AI & privacy** | PII present (real name/school) | No PII but couldn't say why | No PII; Maker Name used; contributes to class AI log | Explains why pseudonyms matter and spots an AI explanation that was vague/wrong |

## 1.7 Digital citizenship micro-lesson (S3, 18 min): "My Footprint, My Maker Name"
1. **(4 min) Footprints in the sand:** Draw a beach with footprints. "Online, every post, photo and name leaves a footprint that's hard to wash away."
2. **(6 min) Detective game:** Show a fictional student's (made-up) profile card: *"Riya S., Class 6B, DPS Sector 12, loves badminton at 6 pm in Sector 12 park, birthday 14 March"*. In pairs, students list what a stranger could figure out (where she'll be, when, her school). Then show the Maker version: *"ShuttleStar, loves badminton, avatar: a shuttlecock with sunglasses"*. What can a stranger figure out now?
3. **(5 min) Sort it:** Cards — *Maker Name, avatar, favourite colour, school name, home city area, mobile number, favourite cricket player, birthday, photo of my face*. Sort into **"OK on my Maker work"** vs **"Keep private"**.
4. **(3 min) Promise:** Each student writes one footprint promise in the Maker Journal.
Link to Builder digital-citizenship strand: *digital footprint*; CSTA 2-IC-23, 2-NI-05.

## 1.8 Skill Badge: **Maker Spark**
Criteria: badge scrolls Maker Name on start; ≥3 working inputs with different outputs; one custom `show leds` design; tested with a partner; no PII; student can explain one event in their own words.

## 1.9 Parent update (send via the school's official channel)
> "This April your child started Revonix Class 6 — *Maker*. They chose a **Maker Name** (a safe nickname used on all their work instead of their real name) and programmed a micro:bit **digital name badge** in a free simulator. Ask them to show you how pressing 'A' or shaking changes the badge — try it at home at makecode.microbit.org, no login needed. In July we start building their first web page, by hand!"

## 1.10 Facilitator tips and troubleshooting
| Problem | Fix |
|---|---|
| Simulator not responding to button clicks | Click directly on the A/B circles; check the program isn't stuck in a `forever` with long pauses; press the simulator's restart ⟳ |
| Project "disappeared" | MakeCode saves in that browser's local storage. Check Home → My Projects on the same PC/browser. Prevention: download `.hex` each session; don't use incognito. |
| A block is greyed out | Duplicate event block, or block floating outside any event. Drag it inside an event or delete duplicates. |
| No sound in simulator | Unmute the simulator speaker icon; check headphones; V2 sound blocks only work with the V2 simulator (default). |
| Student's Maker Name contains PII (e.g., "Aarav2014DPS") | Quietly help them rename; explain why; no public correction. |
| Consent form not returned | Student participates fully, but work stays local and is not photographed or added to the shared portfolio until consent is verified. |
| Old lab PCs too slow | Use the MakeCode offline app; pair students 1:2 for build, 1:1 for exit tickets. |
| Diagnostic shows mixed levels | Seat "maker buddy" pairs; use the stretch column in each plan for advanced students. |

---

# MONTH 2 — July · My First Web Page

| | |
|---|---|
| **Month #** | M2 (Core unit) |
| **Calendar** | July (schools reopen after summer; monsoon) |
| **Theme** | My First Web Page: HTML structure, text, images, links |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How does a browser know what to show — and can I write a page that introduces me without giving away who I am?"* |
| **Project** | 1-page **"About Me"** web page — Maker Name, avatar, no PII — hand-written in HTML |

## 2.1 Learning outcomes
Students will be able to:
1. Write a complete HTML document skeleton (`<!DOCTYPE>`, `html`, `head`, `title`, `body`) from memory and explain what each part is for.
2. Structure content with headings, paragraphs, emphasis and ordered/unordered lists, nested correctly.
3. Add images with meaningful `alt` text using correct relative file paths, and add external and internal links.
4. Validate and debug their page using the W3C validator and a bug journal.
5. Credit images properly and keep personal information off a page meant for others to see.

## 2.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI | CT: abstraction (structure vs content), decomposition (page sections), debugging. AI: "AI explains my code" (S7) — evaluating an AI explanation |
| CSTA | 2-AP-13 (decompose page into sections), 2-AP-17 (test with validator), 2-AP-19 (comments), 2-IC-21 (accessibility — alt text), 2-IC-23 (public/private info), 2-AP-16/2-IC-22 (attribution of images) |
| NCF-SE 2023 | Vocational Ed: human services (a page for an audience); Languages: structured writing, headings ≈ paragraph organisation (English Class 6); Art: layout |
| CBSE Skill module | Coding (Class 6): introduction to web pages |

## 2.3 Materials and tech
- 1 computer per student; **Notepad++** (Windows) or **VS Code** (turn OFF auto-complete / IntelliSense suggestions and Emmet for Class 6 — settings: `"editor.quickSuggestions": false`, `"emmet.showExpandedAbbreviation": "never"`, `"html.autoClosingTags": false`) so students type every tag; Chromebooks: the "Text" app.
- Browser (Chrome/Edge/Firefox).
- **JS Paint** (https://jspaint.app, no login) or MS Paint for avatars.
- **Revonix CC Image Pack — India** (facilitator pre-downloads ~30 images from Wikimedia Commons/Openverse: monuments, food, animals, festivals, rivers) with a `credits.txt` listing title, author, licence. Saved on the lab share.
- Printed: HTML Tag Cheat Card, Wireframe sheet, Page Checklist, Bug Journal page, Credit Line template.
- **Offline fallback:** everything runs offline (editor + browser). Validator step can be replaced by the printed "Closing-Tag Checklist". No-computer fallback: "paper HTML" — students write tags on strips and build a page on chart paper.

## 2.4 Key vocabulary
**HTML, tag, opening/closing tag, element, attribute, nesting, heading, paragraph, list item, image (`img`), `src`, `alt` text, link (`a`, `href`), file path, folder, browser, source code, validator, Creative Commons, credit/attribution**

## 2.5 Session plans

### LB-C6-M2-S1 · What's Inside a Web Page?
**Objectives** — Students will be able to:
- Explain that a web page is a text file of **tags** that a browser reads and displays.
- Type, save and open a minimal HTML file (`index.html`) in a browser.
- Use the edit → save → refresh loop.

**Remember Ring (5 min)**
1. *(1 wk equiv. — last session before summer, M1-S5)* Name the Skill Badge you earned in April and one thing your badge did.
2. *(4 wk)* What is an **input** and an **output**? One example each from the micro:bit.
3. *(12 wk)* What must never go in your Maker work? Name three.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Hook — "The tiffin box" | Show a 3-tier tiffin with labels taped on: *head* (label: whose tiffin, what's inside — not eaten) and *body* (the food you see/eat). "A web page is the same: a **head** with information *about* the page, and a **body** with what you actually see." Then: right-click → **View Page Source** on a simple page (e.g., the facilitator's sample page on the lab share). "This is all a web page really is: text with tags." |
| 12 | Teach (PRIMM: Predict → Run) | Show the starter below on the projector. Students **predict** on mini-whiteboards: "What will the tab say? What will be big? What will be small?" Then facilitator saves and opens it. Explain: tags come in pairs `<p>…</p>`; the `/` closes; the browser hides the tags and shows the content. |
| 20 | Guided build | Students create folder `Portfolio/MakerName/M2/about-me/`, open Notepad++, type the starter **by hand** (no copy-paste), save as `index.html` (Save as type: All files; check it isn't `index.html.txt`), and double-click to open in the browser. |
| 17 | Independent build (Modify) | Change the title and heading to their Maker Name; add two more `<p>` paragraphs (what I like to make; what I want to learn this year). Practise the loop: **edit → Ctrl+S → browser F5**. Stretch: add an `<h2>` and see the size change. |
| 8 | Share & reflect | 3 volunteers show the loop live. Exit ticket. |

**Starter code (typed by hand):**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>PixelTiger's Page</title>
</head>
<body>
  <h1>Hello, I am PixelTiger!</h1>
  <p>I am a Maker in Class 6. I like cricket and drawing robots.</p>
</body>
</html>
```

**Differentiation:** *Support* — a printed copy of the starter beside the keyboard; partner reads tags aloud while the other types. *Stretch* — add `<meta name="description" content="…">` and explain why it doesn't show on the page (it's in the head).
**Common misconceptions:** File saved as `index.html.txt` (turn on "show file extensions"). Thinking the browser "runs" the file like Scratch — it *reads and displays* it. Changing code but forgetting to save, so refresh shows nothing new.
**Exit ticket:** (1) Which part does the visitor see: head or body? (2) Predict: what will the browser tab show for `<title>Mango Maker</title>`? (3) What are the 3 steps of the edit loop?
**Facilitator notes:** Before class, set Windows Explorer to show file extensions on every PC. Disable auto-complete in VS Code (settings in 2.3). Say: *"In Class 6 every tag comes from your fingers. When you can type it, you understand it."*

---

### LB-C6-M2-S2 · Headings, Paragraphs and Lists
**Objectives** — Students will be able to:
- Use `h1`–`h3` to show importance, and `p`, `strong`, `em`, `br` for text.
- Build ordered (`ol`) and unordered (`ul`) lists with `li` items.
- Nest tags correctly ("last opened, first closed").

**Remember Ring (5 min)**
1. *(1 wk)* Where does `<title>` appear — on the page or in the browser tab?
2. *(1 wk)* What does the `/` in `</p>` mean?
3. *(4 wk)* In MakeCode, what's the difference between `on start` and `forever`?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — Newspaper front page | Show a Hindi/English newspaper front page: big headline, smaller sub-headlines, body text, a numbered list of match scores. "Newspapers have a structure. HTML gives your page the same structure." |
| 12 | Teach (PRIMM) | **Predict** the render of the snippet below on paper (draw boxes for each line). **Run** it. **Investigate:** "Why is 'Samosa' bold? What makes the numbers 1, 2, 3 appear — did we type them?" Introduce nesting with the "Russian dolls / steel dabbas inside each other" picture: `<p>I <strong>love</strong> rain</p>` — strong opens and closes *inside* p. |
| 18 | Guided build (Modify) | Add to `index.html`: `<h2>3 Things I Love</h2>` with a `ul`; `<h2>My Morning Routine</h2>` with an `ol` (wake up → brush → chai/milk → school bus). Use `<strong>` once and `<em>` once. |
| 22 | Independent build | "My Snack Ranking": an `ol` of their top 3 snacks of their city/state (vada pav, momos, idli, kachori…) with one `<strong>` reason each. Add an `<h3>` sub-heading. Stretch: a list inside a list (nested `ul` inside an `li`). |
| 8 | Share & reflect | "Nesting check" pair swap: partner looks for crossed tags. Exit ticket. |

**Teach snippet:**
```html
<h2>Monsoon Snacks</h2>
<p>When it rains, I <strong>always</strong> want something hot.</p>
<ol>
  <li>Samosa</li>
  <li>Pakode with <em>green chutney</em></li>
  <li>Masala chai</li>
</ol>
```

**Differentiation:** *Support* — Tag Cheat Card; fill-in-the-blank list template. *Stretch* — nested list; use `<hr>` to separate sections and explain why it has no closing tag.
**Common misconceptions:** Crossed nesting `<p><strong>hi</p></strong>`. Typing the numbers inside `<ol>` items ("1. Samosa" → shows "1. 1. Samosa"). Using `<h1>` everywhere just to make text big (headings show importance, not size — size will be CSS next month).
**Exit ticket:** Find and fix the bug: `<ul><li>Kite<li>Top</ul>` · Predict: how many bullets? Which tag gives numbers instead of bullets?
**Facilitator notes:** Keep a "Wall of Bugs" chart — students add a sticky note each time they find a new kind of bug. You will reuse it in M4 code-reading.

---

### LB-C6-M2-S3 · Pictures on the Page: Images and alt Text
**Objectives** — Students will be able to:
- Insert an image with `<img src="…" alt="…">` using a correct relative path.
- Write `alt` text that describes the image for someone who can't see it.
- Create an avatar image without using a real photo.

**Remember Ring (5 min)**
1. *(1 wk)* What's the difference between `ul` and `ol`?
2. *(1 wk)* Fix the nesting: `<p><em>Hello</p></em>`.
3. *(4 wk)* On the micro:bit grid, where is (0,0)?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a page with a broken image icon. "The browser looked for a picture and couldn't find it. Why?" Then turn on a screen reader (Windows Narrator or Chrome's built-in) for 30 seconds on a page with good alt text vs `alt=""` vs `alt="image1"`. "For a visually impaired visitor, alt text *is* the picture." |
| 12 | Teach | `img` is an **empty element** (no closing tag). Attributes: `src` (where), `alt` (what it shows), `width` (how wide in pixels). **Paths:** draw the folder tree on the board. `about-me/index.html` and `about-me/images/avatar.png` → `src="images/avatar.png"`. Predict: what if the file is `Avatar.PNG` but we type `avatar.png`? (Can break on many servers — keep names lowercase, no spaces.) |
| 20 | Guided build — Avatar | Students draw their avatar in **JS Paint** (or MS Paint): 300×300 canvas, a cartoon/animal/robot from their Maker Journal sketch. No photos of faces. Save as `avatar.png` into `about-me/images/`. Insert: `<img src="images/avatar.png" alt="Cartoon tiger with headphones and a pencil" width="200">` |
| 20 | Independent build | Add a second image: "My favourite place in India" from the **Revonix CC Image Pack** (copy the file into `images/`, rename lowercase e.g. `hampi.jpg`). Write a strong alt text. Stretch: add a `<figure>` with `<figcaption>`. |
| 8 | Share & reflect | Alt-text swap: partner reads only the alt text and guesses the picture. Exit ticket. |

**Differentiation:** *Support* — folder pre-created; path card "same folder → `cat.png` · inside images → `images/cat.png`". *Stretch* — `figure`/`figcaption`; explain the difference between `alt` and `figcaption`.
**Common misconceptions:** Using the full computer path `C:\Users\Lab12\Desktop\avatar.png` (works only on that PC). Backslashes `images\avatar.png`. Writing alt text as "image" or the file name. Searching Google Images and using any picture (next session: copyright).
**Exit ticket:** The page is `about-me/index.html`; the picture is `about-me/images/diya.png`. Write the full `img` tag with good alt text.
**Facilitator notes:** Check the CC pack is copied to each PC (or the lab share) before class. If a student wants a "real photo" avatar, explain gently: "Your avatar is your shield. Real-face photos stay off Maker work."

---

### LB-C6-M2-S4 · Links + "Can I Use This Picture?" (Digital Citizenship)
**Objectives** — Students will be able to:
- Create external links (`<a href="https://…">`) and internal jump links (`href="#id"`).
- Write descriptive link text (not "click here").
- Decide whether an image can be used and write a proper credit line.

**Remember Ring (5 min)**
1. *(1 wk)* Why should alt text describe the image, not just say "picture"?
2. *(1 wk)* Which attribute tells the browser where the image file is?
3. *(4 wk)* What is a pseudonym and why do Makers use one?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 4 | Hook | "The web is a *web* because pages link to each other." Show a spider web drawing with pages as knots. |
| 10 | Teach (Predict → Run) | `<a href="https://www.isro.gov.in">Read about ISRO's missions</a>` — predict what shows. Internal: give `<h2 id="love">3 Things I Love</h2>`, then `<a href="#love">Jump to my favourite things</a>`. Optional: `target="_blank"` opens a new tab. Good vs bad link text. |
| 15 | Guided build | Add one external link to a **safe, educational** site related to their interests (ISRO, Khan Academy, National Geographic Kids, BCCI, a state tourism site — facilitator-approved list), and a "Jump to…" menu at the top with 2 internal links. |
| 13 | Independent build | Add a **Credits** section at the bottom with the credit line for their CC image (from `credits.txt`). |
| 18 | **Digital citizenship micro-lesson: "Can I Use This Picture?"** | See §2.7. |
| 5 | Exit ticket | |

**Differentiation:** *Support* — link template card; facilitator-approved link list printed. *Stretch* — a "Back to top" link in every section; link an image (`<a>` wrapping `<img>`).
**Common misconceptions:** Missing `https://` so the browser looks for a local file. Forgetting the `#` in internal links or putting `#` in the `id` (`id="#love"`). Thinking "if it's on Google, it's free to use".
**Exit ticket:** (1) Fix: `<a href="www.isro.gov.in">click here</a>` (two problems). (2) Can you use a photo from a newspaper website on your page? What can you use instead?
**Facilitator notes:** Pre-check every link on the approved list for ads/pop-ups. Students must not browse freely to find links in this session — they pick from the list.

---

### LB-C6-M2-S5 · Project Launch: Plan and Build "About Me" (Day 1)
**Objectives** — Students will be able to:
- Plan a page with a paper **wireframe** listing every section.
- Audit an example page for PII and fix it.
- Build the full skeleton of their project page.

**Remember Ring (5 min)**
1. *(1 wk)* What's wrong with the link text "click here"?
2. *(1 wk)* What does CC BY mean? *(You can use it if you give credit.)*
3. *(4 wk)* What does `pause (ms) 500` do in MakeCode?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — "Spot the danger" | Project a made-up About Me page: "Hi, I'm **Rohan Mehta**, I study at **St. Mary's School, Pune**, I live near **Koregaon Park**, my number is **98xxxxxxx**". Students list every PII item. Then show the Maker version. |
| 10 | Teach — Read the brief + wireframe | Go through the project brief (§2.6) and must-have checklist. Model a wireframe: boxes for heading, avatar, intro, jump menu, 3 things I love, snack ranking, favourite place + image, link, credits. |
| 15 | Guided build | Students draw their wireframe (5 min) and get a facilitator tick. Then create/clean up `index.html` so it has all sections as headings with placeholder paragraphs ("coming soon"). |
| 28 | Independent build | Fill in sections in order. Facilitator circulates with the "PII radar" (scan each screen for real names, schools, areas). |
| 7 | Share & reflect | Turn and talk: "Which section was hardest to write?" Exit ticket. |

**Differentiation:** *Support* — wireframe with boxes pre-drawn; sentence starters ("As a Maker, I enjoy…"). *Stretch* — add a small **table** "My Week of Hobbies" (`table`, `tr`, `th`, `td`) — model on request.
**Common misconceptions:** "My city is fine to mention with my area name" — keep it to the state or a famous place, never your neighbourhood. Thinking the page must be long to be good (structure and clarity matter more).
**Exit ticket:** List the sections of your page in order. Circle any that are still empty.
**Facilitator notes:** Real projects grow messy here — enforce **indentation** (2 spaces per nesting level) from today. Collect wireframes in the Maker Journal for the portfolio.

---

### LB-C6-M2-S6 · Build Day 2: Comments, Validator, Peer Check
**Objectives** — Students will be able to:
- Add HTML comments to label sections.
- Use the W3C validator to find and fix errors.
- Give a partner structured feedback with the Page Checklist.

**Remember Ring (5 min)**
1. *(1 wk)* Name 3 things that count as PII.
2. *(1 wk)* Write an internal link that jumps to `id="snacks"`.
3. *(4 wk)* What did we use the micro:bit simulator for, and why simulate first?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — Bug Hunt card | Projected page where *everything* after the second paragraph is bold. "One missing character did this. Find it." (Missing `</strong>`.) |
| 10 | Teach | **Comments:** `<!-- ===== MY SNACKS ===== -->` — the browser ignores them; humans (and future-you) need them. **Validator demo:** https://validator.w3.org → *Validate by File Upload* → read the first error, go to the line number, fix, re-check. "Fix the *first* error first — one mistake can cause many messages." |
| 12 | Guided build | Students add a comment above each section and validate their page; fix errors until "No errors or warnings". Log each error in the **Bug Journal**: *Error message → What I think it means → Fix → Fixed?* |
| 23 | Independent build | Continue/finish content. |
| 10 | Mid-point peer check | Swap seats. Partner uses the **Page Checklist**: ☐ Maker Name heading ☐ avatar + alt ☐ list ☐ second image + alt + credit ☐ external link works ☐ jump links work ☐ comments ☐ no PII ☐ validator clean. Writes 1 Glow + 1 Grow. |
| 5 | Exit ticket | |

**Differentiation:** *Support* — facilitator sits with 3–4 students for validator (error messages are in technical English — translate together). *Stretch* — explain to a peer why one missing tag produced 4 validator errors.
**Common misconceptions:** Thinking the browser would show an error if HTML is wrong (browsers silently guess — that's why we validate). Deleting a line the validator complains about instead of fixing it.
**Exit ticket:** Write one validator error you fixed today and what caused it.
**Facilitator notes:** Validator requires internet — offline fallback: the printed **Closing-Tag Checklist** (count opening vs closing tags per section). Before upload, double-check the file has no PII (the validator is a third-party site).

---

### LB-C6-M2-S7 · Polish + "AI Explains My Code" (facilitator-led)
**Objectives** — Students will be able to:
- Improve accessibility: logical heading order, descriptive alt and link text.
- Follow a facilitator-led AI explanation of a classmate's HTML and judge its accuracy.
- Write a personal AI log entry.

**Remember Ring (5 min)**
1. *(1 wk)* Why do we fix the *first* validator error first?
2. *(1 wk)* What does `<!-- … -->` do?
3. *(12 wk)* Name the 5 Maker Rules. (one each, whole class)

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Teach — Accessibility in 3 checks | (1) Headings go h1 → h2 → h3, no skipping. (2) Every image has meaningful alt. (3) Link text says where it goes. Students do the 3 checks on their own page. |
| 20 | **AI explains my code** (projector) | Facilitator picks 3 volunteer snippets (one list section, one image + link section, one with a deliberate small bug the student agreed to keep). Reads each aloud → checks for PII → pastes into the approved AI with the class prompt. **Before** showing the answer, the class predicts what AI will say. **After:** "Thumbs up/down: was it right?" For the buggy one: did AI find the bug? Did it give a hint or just fix it (if it fixed it, discuss: "Why is our rule *hint, don't fix*?"). Second prompt demo: *"Explain what `alt` does and why it matters, in 2 sentences, for a Class 6 student."* |
| 27 | Independent build (Polish) | Students apply anything they learned, finish missing sections, re-validate, and fill their **AI log page**: *What the class asked · What AI said · What I already knew · What I learned · One thing AI got wrong or wasn't sure about.* Stretch: the "My Week" table. |
| 10 | Share & reflect | Quick round: "One thing AI explained well, one thing it didn't." Exit ticket. |

**Differentiation:** *Support* — AI log page with sentence starters. *Stretch* — write a better class prompt (more specific) and the facilitator tries it.
**Common misconceptions:** "AI read my whole computer" — it only saw the snippet the facilitator pasted. "AI is always right about code" — today we saw it can be vague or confidently wrong; we check by running the code.
**Exit ticket:** Predict: if we ask AI "Make my page better", why is that a bad prompt? Rewrite it to be specific.
**Facilitator notes:** Use your approved account only; never let a student type. Never paste a page containing anything that looks like a real name. If the AI produces a full rewritten page, don't show it — say "this is exactly why we ask for explanations only" and re-prompt.

---

### LB-C6-M2-S8 · Gallery Walk, Rubric and the Tag Tamer Badge
**Objectives** — Students will be able to:
- Present their page in 60 seconds (what it shows, one bug fixed, one thing learned).
- Give and use Glow & Grow feedback.
- Self-assess against the rubric and add the project to their portfolio.

**Remember Ring (5 min)**
1. *(1 wk)* What are the 3 accessibility checks?
2. *(4 wk equiv., M2-S2)* What's the difference between `strong` and `h1`?
3. *(12 wk equiv., M1)* What does a `.hex` file do?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 10 | Final check | Last validator run; PII radar self-check; save a screenshot (`aboutme.png`) to the portfolio. |
| 25 | Gallery walk (Glow & Grow) | Half present, half visit (switch at 12 min). Visitors carry a "Gallery Passport" with 3 stamps: *best alt text, cleanest code (View Source!), most creative section*. |
| 12 | Rubric | Self-assess with coloured dots; facilitator conducts 2-min "walk me through it" with ~6 students (rotate through the year): "Point to your `ul`. Change the second item live." |
| 13 | Badge + portfolio + reflection | **Tag Tamer** badge awarded. Reflection in Maker Journal: *I'm proud of… · I struggled with… · Next month I want my page to look…* (preview: CSS!) |
| 5 | Exit ticket | |

**Differentiation:** *Support* — present in Hindi/regional language or with a partner. *Stretch* — present the source code instead of the page.
**Exit ticket:** Write the tags for: a heading, a paragraph, a list with 2 items, an image, a link — from memory.
**Facilitator notes:** Keep the live-modification checks short and friendly — they build the habit for capstone orals. Send the parent update with a **screenshot only** (no files, no links), via the official channel.

## 2.6 Monthly project brief: "About Me" page
**Brief:** Build a one-page web page that introduces *the Maker* — not the private you. A visitor should learn your Maker Name, see your avatar, and discover what you love making, eating and exploring. Every tag is typed by hand.

**Must-haves:** valid skeleton with title · `h1` with Maker Name · avatar image with alt text · intro paragraph · at least one `ul` and one `ol` · a second image (own drawing or CC pack) with alt + credit · one external link (approved list) · a jump menu with ≥2 internal links · comments above sections · credits section · **zero PII** · validator clean.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Page opens but images/links broken | Most parts display; 1–2 broken links or images | All must-haves display and every link/image works | All works + extras (table, figure, back-to-top links) working |
| **Concept use** (tags, nesting, attributes, paths) | Many unclosed/crossed tags | Mostly correct; needs help to explain paths | Correct nesting, relative paths, attributes; can explain each tag | Validator clean on first try; explains empty vs paired elements and relative paths to others |
| **Creativity / Design** | Placeholder content | Some personal content | Clear personality; logical order; good headings | Original avatar + engaging writing + thoughtful structure for a visitor |
| **Process** | No wireframe or bug journal | Wireframe or bug journal | Wireframe, ≥2 bug journal entries, peer check acted on | Detailed bug journal; used comments and indentation consistently; helped peers debug |
| **Responsible AI & privacy** | PII present or image uncredited | No PII; credits incomplete | No PII; image credited; AI log page complete | Also identified something the AI explanation got wrong/vague and explained why we verify |

## 2.7 Digital citizenship micro-lesson (S4, 18 min): "Can I Use This Picture?"
1. **(3 min) Story:** "Kavya drew a beautiful Durga Puja pandal. A website used it without asking and wrote someone else's name under it. How would she feel?" → Every picture, song and video belongs to someone. That's **copyright**.
2. **(5 min) The 4 doors:** Draw 4 doors on the board: **(1) I made it** → use it. **(2) Public domain** → use it. **(3) Creative Commons** → use it *with credit* (and follow the letters: BY = credit, SA = share alike, NC = non-commercial, ND = no changes). **(4) "All rights reserved"/unknown (most Google Images results, newspaper photos, film posters, cricket match photos)** → don't use.
3. **(6 min) Sort game:** Pairs get 6 cards (a selfie you took of your drawing, a Bollywood poster, a Wikimedia Commons photo of Qutub Minar CC BY-SA, a cricket photo from a news site, an Openverse public-domain tiger photo, a friend's drawing). Sort into the 4 doors. Friend's drawing → "Ask first and credit them."
4. **(4 min) Credit line practice:** `Image: "Hampi Stone Chariot" by <author>, CC BY-SA 4.0, via Wikimedia Commons`. Students write the credit for their CC image.
Links: Builder strand *copyright and Creative Commons*; CSTA 2-IC-23, 2-AP-16.

## 2.8 Skill Badge: **Tag Tamer**
Criteria: all must-haves present; validator clean (or closing-tag checklist passed offline); no PII; image credited; student can, from memory, write a paragraph, list, image and link tag and explain one attribute.

## 2.9 Parent update
> "In July your child hand-wrote their first web page in HTML — the language every website is built on. The page uses their **Maker Name** and a drawn avatar, so no personal details appear. They also learned to give credit for images they use and saw how an AI tool, run by the teacher, can explain code (and sometimes get it wrong!). Ask them: *'What does `<li>` mean?'* Next month: colours and fonts with CSS, and a 3-page site."

## 2.10 Facilitator tips and troubleshooting
| Problem | Fix |
|---|---|
| Browser shows the code as text instead of a page | File saved as `.txt`. Re-save with "All files" and `.html` extension; show extensions in Explorer. |
| Image doesn't show (broken icon) | Check: file is in `images/`; spelling and case match exactly; no spaces in the filename; forward slashes; extension `.png` vs `.jpg`. Open the image path directly in the browser to test. |
| Everything after a point is bold/italic/a link | Unclosed `strong`/`em`/`a`. Use the validator or count tags. |
| Edit doesn't appear after refresh | Not saved (Notepad++ shows a red tab icon when unsaved), or editing a different copy of the file. Use File → Open Recent. |
| VS Code auto-completes tags | Apply the settings in 2.3 or switch to Notepad++. Auto-complete hides learning in Class 6. |
| Student wants to copy code from a website | Allowed to *read* any page's source for ideas; must type their own and credit if they copy a pattern. |
| Slow typists fall behind | Allow partner-typing (one reads, one types, swap every 10 min); provide skeleton file for S5 only; typing practice as async. |
| Hindi/regional text shows as boxes/`?` | Ensure `<meta charset="UTF-8">` and save the file as UTF-8 in the editor (Notepad++: Encoding → UTF-8). |

---

# MONTH 3 — August · Style It

| | |
|---|---|
| **Month #** | M3 (Core unit) |
| **Calendar** | August (Independence Day, Raksha Bandhan, Janmashtami, Onam fall in or near this month) |
| **Theme** | Style It: CSS colours, fonts, boxes; multi-page navigation |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How can the same words look completely different — and how do I turn one page into a whole little website?"* |
| **Project** | 3-page **"My World"** site: `index.html` (About the Maker), `hobby.html` (My Hobby), `place.html` (A Place in India I Love), one shared `style.css`, a nav bar on every page |

## 3.1 Learning outcomes
Students will be able to:
1. Explain the difference between HTML (structure/content) and CSS (presentation) and write CSS rules as `selector { property: value; }`.
2. Style text and backgrounds with colours (named, hex), fonts, sizes and alignment, using one external stylesheet linked to several pages.
3. Use the box model (content, padding, border, margin, width) and `class`/`id` selectors to style specific parts of a page.
4. Build a 3-page site with a consistent navigation bar using relative links.
5. Check colour contrast and debug CSS with browser DevTools.

## 3.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI | CT: abstraction (separating style from content), pattern recognition (reusable classes), decomposition (site → pages → sections), debugging. AI: evaluating an AI explanation of CSS (S7) |
| CSTA | 2-AP-13 (decompose site), 2-AP-14 (reusable parts — a shared stylesheet/classes as "procedures" for style), 2-AP-15 (peer feedback), 2-AP-17 (test links/pages), 2-AP-19 (comments in CSS), 2-IC-21 (contrast/accessibility), 2-IC-23 (footprint audit) |
| NCF-SE 2023 | Art Education: colour theory, visual balance; Mathematics: measurement in pixels, nested rectangles (box model); Vocational Ed: human services (a site for a visitor); Social Science: a place in India (geography/heritage) |
| CBSE Skill module | Coding (Class 6): web page styling |

## 3.3 Materials and tech
- Same editor setup as M2 (auto-complete off), browser with **DevTools** (F12 / right-click → Inspect).
- **Revonix CC Image Pack — India** (from M2) + students' own JS Paint drawings.
- WebAIM Contrast Checker (https://webaim.org/resources/contrastchecker/).
- Printed: CSS Cheat Card (20 properties), Colour Palette sheet (5 Indian palettes: *Tricolour, Monsoon Green, Rajasthan Sunset, Kerala Backwaters, Diwali Gold* with hex codes), Box Model diagram, Site Map sheet, Site Checklist.
- Unplugged: steel thali + katoris (or paper cut-outs) for the box model; 3 coloured transparency sheets for the "same page, three looks" hook.
- **Offline fallback:** all editing offline; contrast check via the printed "Safe Pairs" table (pre-checked pairs from the palette sheet).

## 3.4 Key vocabulary
**CSS, rule, selector, property, value, declaration, stylesheet, `link`, hex code, font-family, font-size, padding, border, margin, box model, `class`, `id`, `div`, navigation (nav) bar, relative link, hover, contrast, DevTools**

## 3.5 Session plans

### LB-C6-M3-S1 · Same Words, New Look: First CSS
**Objectives** — Students will be able to:
- Explain that HTML says *what* things are and CSS says *how they look*.
- Write CSS rules inside a `<style>` tag using `color` and `background-color`.
- Use named colours and hex codes.

**Remember Ring (5 min)**
1. *(1 wk)* Which tag adds a picture, and which attribute describes it for a screen reader?
2. *(4 wk, M2-S4)* Write an internal link that jumps to `id="food"`.
3. *(12 wk, M1)* What were the inputs of your micro:bit name badge?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 6 | Hook — "Three outfits" | Show one HTML page with 3 different stylesheets (switch them live): plain, "Tricolour" for Independence Day, and "Monsoon". "The HTML didn't change at all. Only the clothes changed. The clothes are **CSS**." |
| 12 | Teach (PRIMM) | On a copy of their About Me page, add `<style>` in the head. **Predict** what the rule below does, then run. Name the parts: selector, property, value, the `;` and `{ }`. Hex codes: `#FF9933` (saffron), `#FFFFFF`, `#138808` (India green), `#000080` (navy, Ashoka Chakra). "Six characters: 2 for red, 2 for green, 2 for blue." |
| 18 | Guided build | Copy `about-me` folder to `Portfolio/MakerName/M3/my-world/`. Add a style block: body background, `h1` colour, `h2` colour, `p` colour. Change one at a time and refresh. |
| 21 | Independent build (Modify) | Pick a palette from the Colour Palette sheet (or make one) and apply it to `body`, `h1`, `h2`, `li`, `a`. Stretch: `a:hover { color: … }` preview. |
| 8 | Share & reflect | "Palette parade": 5 students show pages and name their palette. Exit ticket. |

**Teach snippet:**
```html
<head>
  <meta charset="UTF-8">
  <title>PixelTiger's World</title>
  <style>
    body {
      background-color: #FFF8E7;
    }
    h1 {
      color: #FF9933;
    }
    h2 {
      color: #138808;
    }
  </style>
</head>
```

**Differentiation:** *Support* — fill-in rule cards (`h1 { color: ____; }`); named colours only. *Stretch* — `rgb(255, 153, 51)` vs hex — same colour?
**Common misconceptions:** Writing CSS in the body. Missing `;` or `}` (everything after breaks). American spelling: it's `color`, not `colour`, in CSS (and `background-color` has a hyphen). Using `#` for named colours (`#red`).
**Exit ticket:** Label the selector, property and value in `p { color: navy; }`. Predict: what colour is the text in `h2 { colour: red; }`? Why? *(Default black — `colour` isn't a CSS word.)*
**Facilitator notes:** Say it often: *"HTML = what it is. CSS = how it looks."* Keep M2 pages untouched — work happens in the new M3 copy.

---

### LB-C6-M3-S2 · Fonts and the External Stylesheet
**Objectives** — Students will be able to:
- Style text with `font-family`, `font-size`, `text-align`, `line-height`.
- Move CSS into a separate `style.css` file and link it with `<link rel="stylesheet">`.
- Explain why one stylesheet for many pages saves work.

**Remember Ring (5 min)**
1. *(1 wk)* What are the 3 parts of a CSS rule?
2. *(1 wk)* What is wrong with `body { background-color: #FFF8E7 }` followed by another rule? *(Nothing — the last `;` is optional; but missing `}` would break it — discuss.)*
3. *(4 wk, M2)* Why must image filenames be lowercase with no spaces?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show a wedding invitation card and a cricket scoreboard: "Which fonts feel celebratory? Which feel sporty?" Fonts have personality. |
| 12 | Teach | Font stacks (web-safe, work offline): `Arial, Helvetica, sans-serif`; `Georgia, serif`; `"Trebuchet MS", sans-serif`; `"Courier New", monospace`. Sizes in `px`. `text-align: center`. Then the **big move**: cut the CSS out of `<style>` into `style.css` in the same folder; add `<link rel="stylesheet" href="style.css">` in the head. Predict: "If I delete the `<link>`, what happens?" Run. |
| 18 | Guided build | Students create `style.css`, move their rules, link it, and add: `body { font-family: Verdana, sans-serif; font-size: 18px; line-height: 1.5; }` and `h1 { text-align: center; font-size: 40px; }`. Add a CSS comment: `/* ===== Headings ===== */`. |
| 22 | Independent build | Choose a heading font and a body font that fit their personality; style `li` and `a`. Stretch: Hindi/regional heading with `lang="hi"` on the element and a font that supports Devanagari (e.g., `Nirmala UI, Mangal, sans-serif`). |
| 8 | Share & reflect | Exit ticket. |

**`style.css` example:**
```css
/* ===== Whole page ===== */
body {
  background-color: #FFF8E7;
  font-family: Verdana, Geneva, sans-serif;
  font-size: 18px;
  line-height: 1.5;
}

/* ===== Headings ===== */
h1 {
  color: #FF9933;
  font-family: Georgia, serif;
  font-size: 40px;
  text-align: center;
}
```

**Differentiation:** *Support* — pre-made empty `style.css` and a printed `<link>` line. *Stretch* — Google Fonts via `<link>` (explain it fetches from Google's server; needs internet; credit not required — OFL licence).
**Common misconceptions:** Putting `<style>` tags inside the `.css` file. Wrong `href` (file is `Style.css` or in another folder). Thinking more fonts = better design (max 2 fonts).
**Exit ticket:** You have `index.html` and `css/style.css`. Write the correct `<link>` tag. *(`href="css/style.css"`)*
**Facilitator notes:** This is the most common "nothing works" moment of the month — check `<link>` spelling (`rel="stylesheet"`, not `stylesheets`). Have students open `style.css` directly in the browser to prove the path works.

---

### LB-C6-M3-S3 · The Thali Box Model
**Objectives** — Students will be able to:
- Name the 4 layers of the box model: content, padding, border, margin.
- Use `padding`, `border`, `margin`, `width` and `border-radius` to make "cards".
- Predict how changing padding vs margin affects layout.

**Remember Ring (5 min)**
1. *(1 wk)* Which tag links a stylesheet, and where does it go?
2. *(1 wk)* Why do we give a font stack (3 fonts) instead of one font?
3. *(4 wk, M2)* What does the W3C validator do?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Hook — Unplugged thali | Hold up a steel thali: **food** = content; **space between food and rim** = padding; **rim** = border; **space between your thali and your neighbour's** = margin. Students label a paper thali diagram. "Every HTML element is a box like this." |
| 10 | Teach (Predict → Run → Investigate) | Wrap the "3 Things I Love" section in `<div class="card">…</div>` (introduce `div` as a box with no meaning of its own). Add the `.card` rule below. Predict: "What happens if padding becomes 0? If margin becomes 60px?" Investigate with DevTools: hover the element, see the coloured box-model diagram. |
| 17 | Guided build | Every section becomes a card. Students change one value at a time and record in the Maker Journal: "When I increased ___, the ___ got bigger." |
| 22 | Independent build | Design their own card style: border style (`solid`, `dashed`, `dotted`), colour, `border-radius`, `width: 80%` + `margin: 20px auto` to centre it. Style the avatar with `border-radius: 50%` (round avatar). |
| 8 | Share & reflect | Exit ticket. |

```css
.card {
  background-color: #FFFFFF;
  border: 3px solid #138808;
  border-radius: 12px;
  padding: 16px;
  margin: 20px auto;
  width: 80%;
}
```

**Differentiation:** *Support* — thali diagram next to the keyboard; "change only padding" mini-task first. *Stretch* — `padding: 10px 20px` (two values — top/bottom vs left/right); `box-shadow: 4px 4px 0 #ccc`.
**Common misconceptions:** Padding and margin are the same (padding is *inside* the border, margin *outside*). Background colour fills the margin (it fills content + padding only). Forgetting the `.` before a class name in CSS.
**Exit ticket:** Draw a box and label content, padding, border, margin. Predict: which property would push two cards further apart?
**Facilitator notes:** Keep the thali on the desk for the rest of the month — point at it during debugging. DevTools box diagram is the "x-ray" — make it a habit.

---

### LB-C6-M3-S4 · Classes, IDs and My Digital Footprint (Digital Citizenship)
**Objectives** — Students will be able to:
- Use `class` (many elements) and `id` (one element) selectors.
- Style a banner/header and a special "highlight" class.
- Audit their own site for anything that adds to a risky digital footprint.

**Remember Ring (5 min)**
1. *(1 wk)* Padding or margin: which is inside the border?
2. *(1 wk)* What does `border-radius: 50%` do to a square image?
3. *(4 wk, M2)* What does CC BY mean and what must you do?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 4 | Hook | "In class, many students wear the same house colour (class), but only one has your roll number (id)." |
| 10 | Teach | `.highlight { … }` used on several elements with `class="highlight"`; `#banner { … }` used once with `id="banner"`. Predict: what if two elements have the same id? (Validator complains; ids must be unique.) |
| 13 | Guided build | Wrap the `h1` + avatar in `<header id="banner">`; style with background colour and padding. Create `.highlight` (e.g., yellow background, bold) and use it on 2 favourite items. |
| 15 | Independent build | Create one more class of their own (e.g., `.fun-fact`, `.snack`) and apply it. |
| 18 | **Digital citizenship micro-lesson: "What would a stranger learn?"** | See §3.7. |
| 5 | Exit ticket | |

**Differentiation:** *Support* — class/id comparison card. *Stretch* — combine: `<p class="card highlight">` — two classes on one element.
**Common misconceptions:** Using `#` for classes or `.` for ids. Thinking class names can have spaces (`class="fun fact"` = two classes). Picking colour-based names like `.red` (if you change the colour later, the name lies — prefer `.highlight`).
**Exit ticket:** Write CSS that makes every element with class `snack` have an orange border, and the element with id `banner` have a navy background.
**Facilitator notes:** The footprint audit is real, not a game — fix any PII found today, privately.

---

### LB-C6-M3-S5 · One Page Becomes a Website: Navigation
**Objectives** — Students will be able to:
- Draw a site map and create 2 new pages sharing one stylesheet.
- Build a nav bar with relative links on every page.
- Style the nav bar so it looks like a menu.

**Remember Ring (5 min)**
1. *(1 wk)* Difference between `class` and `id`?
2. *(1 wk)* Name one thing you removed or kept off your site in the footprint audit.
3. *(4 wk, M2)* Write the `img` tag skeleton from memory.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | A metro map (Delhi/Mumbai/Bengaluru/Kolkata Metro): stations = pages, tracks = links. "A website needs a map so visitors don't get lost." |
| 12 | Teach | **Site map** on the board: Home (`index.html`) ↔ My Hobby (`hobby.html`) ↔ A Place I Love (`place.html`). All in the same folder → links are just the filename. Nav HTML below — the *same* block copied on every page. Read the project brief (§3.6). |
| 20 | Guided build | Students draw their site map, create `hobby.html` and `place.html` (copy the skeleton from `index.html` — the one place copy-paste is allowed: *your own* skeleton), check each has the `<link>` to `style.css`, add the nav to all 3, test every link from every page (3 × 2 = 6 clicks). |
| 22 | Independent build | Style the nav (below). Start content on `hobby.html`: what the hobby is, how they started, 3 tips for beginners (`ol`), an image. |
| 6 | Share & reflect | Exit ticket. |

```html
<nav>
  <a href="index.html">Home</a>
  <a href="hobby.html">My Hobby</a>
  <a href="place.html">A Place I Love</a>
</nav>
```
```css
nav {
  background-color: #000080;
  padding: 12px;
  text-align: center;
}
nav a {
  color: #FFFFFF;
  text-decoration: none;
  margin: 0 12px;
  font-weight: bold;
}
```

**Differentiation:** *Support* — 3 page files pre-created with skeletons (content still written by student). *Stretch* — mark the current page: `<a href="hobby.html" class="current">` + `.current { text-decoration: underline; }`.
**Common misconceptions:** `href="hobby"` (missing `.html`). Creating pages in a different folder from `style.css`. `nav a` (descendant selector) vs `nav, a` (two separate selectors) — predict the difference.
**Exit ticket:** Test card: "From `place.html`, does the Home link work? Yes/No." + Write the nav link to `hobby.html`.
**Facilitator notes:** The 6-click test is today's key habit: every link, from every page. Students tick a 3×3 grid in the Maker Journal.

---

### LB-C6-M3-S6 · Build Day: Hover, DevTools and Mid-Point Peer Check
**Objectives** — Students will be able to:
- Add a `:hover` effect to links/cards.
- Use DevTools to find which CSS rule is (or isn't) applying, and test a change live.
- Use a peer checklist to improve their site.

**Remember Ring (5 min)**
1. *(1 wk)* What's the difference between `nav a` and `nav, a`?
2. *(1 wk)* Why should the nav be the same on every page?
3. *(4 wk, M2-S6)* What is an HTML comment and how do you write one? What about a CSS comment?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — CSS Bug Hunt | Projected: the nav text is invisible. Students guess why. (White text on white background because of a typo in `background-color` → `backround-color`.) |
| 10 | Teach — DevTools | Right-click → Inspect: Elements panel, Styles panel; a struck-through or yellow-warning property = something's wrong; live-edit a value (changes vanish on refresh — "DevTools is a sketchpad, the `.css` file is the notebook"). `:hover` demo: `nav a:hover { background-color: #FF9933; border-radius: 6px; }` |
| 10 | Guided build | Add hover to nav links and cards. Use DevTools to find one value they want to change, try it live, then copy it into `style.css`. |
| 25 | Independent build | Complete `place.html`: name of the place (a monument, hill station, river, market, wildlife park — anywhere in India, not their home address), why they love it, 3 facts (`ul`), an image with alt + credit, an external approved link (state tourism, Wikipedia). |
| 10 | Mid-point peer check | **Site Checklist** swap: ☐ 3 pages ☐ nav on every page, all 6 links work ☐ one shared `style.css` ☐ ≥1 class + 1 id ☐ cards (box model) ☐ hover ☐ images + alt + credits ☐ no PII. 1 Glow + 1 Grow. |
| 5 | Exit ticket | |

**Differentiation:** *Support* — facilitator "DevTools buddy" walkthrough for 3–4 students. *Stretch* — `transition: background-color 0.3s;` for smooth hover.
**Common misconceptions:** Changing CSS in DevTools and expecting it to be saved. Expecting hover to work on phones (no mouse — keep important info visible without hover).
**Exit ticket:** You see `colr: red;` struck through in DevTools. What's the problem and the fix?
**Facilitator notes:** Typos are 80% of CSS bugs this month. Teach students to read property names letter by letter.

---

### LB-C6-M3-S7 · Polish: Contrast, Consistency + "AI Explains My CSS"
**Objectives** — Students will be able to:
- Check text/background colour pairs for readable contrast and fix weak ones.
- Follow and evaluate a facilitator-led AI explanation of CSS.
- Write an AI log entry for the month.

**Remember Ring (5 min)**
1. *(1 wk)* Why do DevTools changes disappear after refresh?
2. *(1 wk)* What does `:hover` do?
3. *(12 wk, M1)* What does `show leds` do on the micro:bit?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Teach — Contrast | Show yellow text on white and light grey on white. "Can your nani read this on a phone in sunlight?" WebAIM checker: aim for **4.5:1** or more for body text. Students test their 2 main colour pairs. |
| 18 | **AI explains my CSS** (projector) | Facilitator takes 2 volunteer `style.css` files (Maker Names only; PII check). Prompt 1 (class prompt): explain each rule. Prompt 2: *"In 3 sentences for a Class 6 student, explain the difference between padding and margin."* — compare with the thali model: did AI's explanation match ours? Prompt 3 (deliberate): paste a rule with a typo (`font-sise`) and ask "What does this rule do?" — does AI notice the typo or pretend it works? Discuss: **AI can be confidently wrong; the browser is the final judge.** |
| 29 | Independent build — Polish | Fix contrast issues; make all 3 pages consistent; add a footer on every page (`<footer>Made by PixelTiger · Class 6 Maker · Revonix Labs · Image credits on each page</footer>`); re-validate HTML; fill the AI log page. |
| 10 | Share & reflect | "What did AI miss or get right?" Exit ticket. |

**Differentiation:** *Support* — "Safe Pairs" contrast table instead of the checker. *Stretch* — validate CSS at https://jigsaw.w3.org/css-validator/ (upload, no account).
**Common misconceptions:** "Bright colours = good design." "If AI says the code is fine, it's fine."
**Exit ticket:** Name one colour pair you changed for contrast. One thing AI said about CSS that you checked yourself.
**Facilitator notes:** Prepare the typo prompt in advance and test it — AIs vary; if it does spot the typo, praise that and ask the class "would it always?"

---

### LB-C6-M3-S8 · "My World" Gallery Walk and Style Smith Badge
**Objectives** — Students will be able to:
- Present their 3-page site, including one CSS rule they're proud of.
- Give and use Glow & Grow feedback.
- Self-assess against the rubric and complete a portfolio entry.

**Remember Ring (5 min)**
1. *(1 wk)* What contrast ratio do we aim for with body text?
2. *(4 wk, M3-S4)* Class or id: which can be used many times?
3. *(4 wk, M2)* Name the 4 doors of "Can I use this picture?"

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 10 | Final check | 6-click nav test; PII radar; screenshots of all 3 pages into the portfolio. |
| 25 | Gallery walk | Half present, half visit; switch at 12 min. Visitors try the nav and hover, and leave Glow & Grow notes. "Gallery Passport" stamps: *best palette, best card design, best 'place I love' page*. |
| 12 | Rubric + walk-me-through | Self-assess with dots. Facilitator mini-orals with ~6 *different* students than M2: "Show me the rule that colours your nav. Change the colour live." |
| 13 | Badge + reflection | **Style Smith** badge. Maker Journal: *Before CSS my page looked… now it… · One rule I'll reuse · One thing I still find tricky.* Preview: "In September, you'll remix a friend's site!" |
| 5 | Exit ticket | |

**Exit ticket:** From memory, write a CSS rule that gives every `.card` a 2px dashed border and 10px padding.
**Facilitator notes:** Ask each student to tick "I'm happy for a classmate to remix my site in September" (Remix Pass). Students who say no are paired with the facilitator's sample site instead.

## 3.6 Monthly project brief: "My World" 3-page site
**Brief:** Turn your About Me page into a small website about your world. Three pages, one look. A visitor should be able to move around easily, read everything comfortably, and learn about your hobby and a place in India you love — while learning nothing private about you.

**Must-haves:** `index.html`, `hobby.html`, `place.html` · one external `style.css` linked on all pages · identical nav on every page (all 6 links work) · ≥5 properties used (colour, background, font, size, padding/border/margin) · ≥1 class and ≥1 id · card styling with box model · hover effect · images with alt + credits · footer · contrast checked · comments in CSS · **zero PII** · AI log page.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | 1–2 pages; broken nav or stylesheet not linked | 3 pages; some links/images broken | 3 pages, all 6 nav links and all images work; CSS applies everywhere | All works + extras (current-page marker, transitions, CSS validator clean) |
| **Concept use** (selectors, box model, external CSS, relative links) | CSS inline/in body; can't name rule parts | Uses external CSS; mixes up padding/margin or class/id | Correct selectors, class vs id, box model; explains each in own words | Uses descendant/multi-class selectors purposefully; explains why a rule did/didn't apply using DevTools |
| **Creativity / Design** | Default look or clashing colours | Some styling; inconsistent pages | Consistent palette and fonts; readable contrast; clear layout | Distinctive, coherent theme (e.g., a festival or regional palette) with strong visual hierarchy |
| **Process** | No site map, no testing | Site map or checklist | Site map, 6-click test, peer feedback acted on, bug journal entries | Systematic testing record, DevTools debugging logged, helped peers |
| **Responsible AI & privacy** | PII present or images uncredited | No PII; credits incomplete; AI log thin | No PII; all credits; footprint audit done; AI log complete | Also explains a moment AI was wrong/vague about CSS and how the browser proved it |

## 3.7 Digital citizenship micro-lesson (S4, 18 min): "What would a stranger learn?"
1. **(3 min) Recall** M1 footprints. "Your site now has 3 pages. More pages = more chances to leak information."
2. **(5 min) Puzzle pieces:** Show 3 harmless-looking facts from a made-up student's site: *"I go to the big pink school near the flyover"*, *"Every Sunday I play at Lodhi Garden at 7"*, *"My dog Bruno is in this photo in front of our gate (house number visible)"*. Alone, each seems fine; together a stranger knows where and when to find them. "Footprints add up."
3. **(8 min) Real audit:** Partners swap seats and read each other's 3 pages (including **View Source** and image filenames — `rohan-sharma-birthday.jpg` leaks a name!). They mark anything that could identify, locate or time-stamp the Maker, using a red sticky note. Owners fix immediately.
4. **(2 min) Rule of thumb:** *"Would I be OK if a stranger read this aloud outside my house?"*
Links: Builder strand *digital footprint*; CSTA 2-IC-23, 2-NI-05.

## 3.8 Skill Badge: **Style Smith**
Criteria: 3 linked pages with one shared external stylesheet; working nav on every page; class + id + box-model card styling + hover; contrast checked; no PII; can explain padding vs margin and class vs id, and change a CSS value live when asked.

## 3.9 Parent update
> "This month your child turned their single page into a 3-page website — Home, My Hobby and a Place in India They Love — and styled it with CSS (colours, fonts and boxes), all typed by hand. They also checked their site for anything a stranger could use to find them, and fixed it. Ask them to explain the 'thali box model'! In September (exam month) we keep it light: reviewing, reading code and remixing a friend's site."

## 3.10 Facilitator tips and troubleshooting
| Problem | Fix |
|---|---|
| CSS not applying at all | Check `<link rel="stylesheet" href="style.css">` is in the head, spelled right; file is `style.css` not `style.css.txt`; same folder. Open `style.css` in the browser to test the path. |
| Only some rules work | A missing `}` or `;` above breaks everything after it. Read the file top-down; DevTools shows which rules loaded. |
| Class style not working | `.` missing in CSS, or `class="Card"` vs `.card` (case-sensitive). |
| Nav works on one page, not others | Nav was edited on one page only. Keep a "master nav" in a comment at the top of `index.html` to copy from. |
| Page looks different on another PC | Font not installed — always use a font stack ending with `serif`/`sans-serif`. |
| Hindi heading shows boxes | UTF-8 meta + file saved as UTF-8 + a Devanagari-capable font in the stack. |
| Student spends whole session picking colours | Time-box: palette chosen in 5 minutes from the palette sheet; changes allowed in polish session only. |
| Independence Day / Raksha Bandhan holiday cancels a session | Merge S6 build into S7; do the peer check at the start of S7; keep S8 showcase intact. |

---

# MONTH 4 — September · Review & Remix (light)

| | |
|---|---|
| **Month #** | M4 (Review and Remix, light — half-yearly exams) |
| **Calendar** | September (half-yearly exams in most CBSE schools; Ganesh Chaturthi / Onam may fall here) |
| **Theme** | Review & Remix: unplugged algorithms, code-reading, "AI explains my code" (facilitator-led) |
| **Sessions** | 6 × 70 min |
| **Driving question** | *"Can I read someone else's code well enough to improve it — and give them credit?"* |
| **Project** | **Remix of a classmate's "My World" page** (one page of their site), with a credited remix plan of 3 changes |

**Light-month rules:** no heavy new concepts; no homework; every session is self-contained so students who miss one for exams lose nothing essential. The only "new" ideas are *how to read code* and *how to remix respectfully*, both built on M1–M3 skills.

## 4.1 Learning outcomes
Students will be able to:
1. Follow and write simple algorithms unplugged (sequence, repeat, decision, sorting by comparing).
2. Read unfamiliar HTML/CSS (and a MakeCode program) and predict what it will show before running it.
3. Find and fix bugs in short snippets using a systematic routine.
4. Explain how the class uses AI to *explain* code, write a specific prompt, and identify when an AI answer is wrong or biased.
5. Remix a classmate's page with permission, credit the original creator, and document 3 changes.

## 4.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI | CT: algorithms (sorting, sequencing), pattern recognition, debugging. AI: "AI can make mistakes", "AI bias", responsible use of AI tools — core AI-literacy month |
| CSTA | 2-AP-10 (algorithms/flowcharts), 2-AP-16 (incorporate existing code with attribution), 2-AP-17 (systematic testing/debugging), 2-AP-19 (documentation — remix comment), 2-IC-20 (impacts of computing — AI), 2-IC-21 (bias), 2-IC-22 (collaboration) |
| NCF-SE 2023 | Mathematics: comparing and ordering numbers, patterns; Languages: reading closely, giving written feedback; Vocational Ed: improving another's work (human services) |
| CBSE Skill module | AI (Class 6): AI awareness and ethics; Coding: reading and debugging |

## 4.3 Materials and tech
- Computers 1:1 (S2, S4–S6); S1 is fully unplugged.
- Students' M3 `my-world` folders (on the lab share) + signed **Remix Passes** (from M3-S8).
- Printed: Human HTML tag cards (large, A4), number cards 1–50 (sorting), **Predict-the-Render cards** (12), **Bug Hunt Pack** (8 snippets), MakeCode reading card, Remix Plan sheet, Remix credit template, AI prompt ladder poster.
- Facilitator: approved AI assistant on the projector (S3).
- **Offline fallback:** S1–S3 can run entirely on paper (AI session becomes "AI said this" — facilitator prints pre-captured AI responses, including a wrong one).

## 4.4 Key vocabulary
**algorithm, sorting, compare and swap, trace, predict, bug, debug, code-reading, remix, attribution/credit, permission, prompt, AI bias, training data, verify**

## 4.5 Session plans

### LB-C6-M4-S1 · Unplugged Algorithms: Human HTML and Sorting Ladoos
**Objectives** — Students will be able to:
- Act out an HTML page structure as a "human page" and explain nesting.
- Sort a list by repeated compare-and-swap and describe the algorithm in steps.
- Connect unplugged algorithms to code they have written.

**Remember Ring (8 min — extended "mega ring" for exam month)**
1. *(1 wk, M3-S8)* Write a CSS rule that centres all `h1` text.
2. *(4 wk, M3-S3)* Label the 4 layers of the box model on the thali drawing.
3. *(12 wk, M1)* What does `on button A+B pressed` do in MakeCode? Why can't you have two `on button A pressed` blocks?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 8 | Mega Remember Ring | In teams of 4, quiz-show style; 1 point per correct explanation (not just answer). |
| 5 | Hook | "Today, *you* are the code." |
| 20 | Unplugged 1 — Human HTML | Volunteers hold big tag cards: `<html>`, `<head>`, `<title>`, `<body>`, `<h1>`, `<p>`, `<ul>`, `<li>` ×3, and their closing partners. Class arranges them in a line in the correct order, then physically shows nesting: `<body>` and `</body>` stretch their arms around everyone inside. Bug round: facilitator secretly swaps two cards (crossed nesting) — class spots it. |
| 22 | Unplugged 2 — Sorting Ladoos | 6 students each get a hidden number card (the "ladoo weight", 1–50) and stand in a line. Rule: *Only compare two neighbours at a time; if the left one is heavier, swap. Walk left to right. Repeat until no swaps happen.* Class counts the number of comparisons. Then pairs write the algorithm as numbered steps in the Maker Journal (or a flowchart with a decision diamond). Stretch: "How many passes do 6 cards need at most?" |
| 10 | Debrief | Where did we see *repeat until*, *if*, *sequence*? (MakeCode `forever`, Scratch `repeat until`, HTML order.) "An algorithm is a recipe a computer could follow without asking questions." |
| 5 | Exit ticket | |

**Differentiation:** *Support* — sort 4 cards; flowchart template with blanks. *Stretch* — invent a faster sorting rule and test it with the class; compare counts.
**Common misconceptions:** "Algorithms only exist on computers." "Sorting means looking at all cards at once" (a computer only compares two at a time).
**Exit ticket:** Write the steps (max 5) to sort 4 numbers: 9, 3, 7, 1. How many swaps did you need?
**Facilitator notes:** Great session for exam-tired students — keep it physical and loud(ish). Photograph the Maker Journal flowcharts (pages only, no faces) for portfolios.

---

### LB-C6-M4-S2 · Code Detective: Reading and Bug Hunting
**Objectives** — Students will be able to:
- Use the "trace routine" (read top-down, point to each line, say what it does) to predict output.
- Find and fix bugs in short HTML/CSS snippets and one MakeCode program.
- Record bugs in a structured way.

**Remember Ring (5 min)**
1. *(1 wk)* What is an algorithm? Give one from last session.
2. *(4 wk, M3-S5)* Write the nav link to `place.html`.
3. *(12 wk, M2-S3)* What's wrong with `src="C:\Users\Lab12\Desktop\cat.png"`?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | A real-world bug story: "In 1947, engineers found an actual moth stuck inside the Harvard Mark II computer — they taped it into the logbook as the 'first actual bug'." |
| 10 | Teach — The trace routine | 1. Read top to bottom. 2. Point at each line and say what it does. 3. Draw what you expect (boxes, colours). 4. Run and compare. 5. If different → that's where the bug is. Model on the snippet below. |
| 20 | Guided — Predict-the-Render cards | Pairs get 6 cards; each shows code on the front; they sketch the result, then flip to check. Example card: |
| 20 | Independent — Bug Hunt Pack | 8 snippets, each with exactly one bug, increasing difficulty: missing `>`, crossed nesting, `scr` instead of `src`, `colour:`, missing `.` before class, missing `}`, wrong `href` path, a MakeCode program where `pause` is missing so the animation looks like one frame. Students fix on paper, then check by typing the fixed version (computer). Log 3 in the Bug Journal. |
| 10 | Share & reflect | "Hardest bug" vote; one student explains how they found it. Exit ticket. |

**Example Predict-the-Render card:**
```html
<style>
  .box { border: 4px dotted green; padding: 20px; }
  p { color: blue; }
</style>
<p class="box">Ganpati Bappa Morya!</p>
<p>Modak count: <strong>21</strong></p>
```
*(Answer: first paragraph blue text inside a dotted green box with padding; second paragraph blue with "21" bold.)*

**Differentiation:** *Support* — bugs 1–4 only, with a hint word on each card. *Stretch* — write a new bug card for a classmate (with answer key on the back).
**Common misconceptions:** "Reading code is slower than just running it" (reading lets you predict, which is how you debug). Fixing more than one thing at a time and not knowing which fix worked.
**Exit ticket:** Predict: `h2 { color: red } h2 { color: green; }` — what colour are `h2`s? *(Green — the later rule wins.)*
**Facilitator notes:** Answer key for all 8 bugs is in the facilitator pack. Keep the Wall of Bugs from M2 visible; add new types.

---

### LB-C6-M4-S3 · AI Explains My Code + "Is AI Always Right?" (Digital Citizenship)
**Objectives** — Students will be able to:
- Climb the Class 6 prompt ladder: be specific, give context, ask for explanation not answers.
- Compare an AI explanation with their own reading of the code and spot errors.
- Explain, with an example, that AI can be wrong or biased because of its training data.

**Remember Ring (5 min)**
1. *(1 wk)* What are the 5 steps of the trace routine?
2. *(4 wk, M3-S7)* What did AI get wrong (or right) about CSS last month?
3. *(12 wk, Explorer/M1)* What is training data?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Projector: facilitator asks AI a simple question that tends to go wrong (e.g., "How many letter 'a's are in 'Kanyakumari'?" or a trick maths word problem) — tested in advance. "Did it get it right? How sure did it *sound*?" |
| 12 | Teach — Prompt ladder (Class 6) | Poster: **Rung 1 — Be specific** ("Explain line 3" > "Explain this"). **Rung 2 — Give context** ("I'm in Class 6, this is HTML for my hobby page"). **Rung 3 — Ask for explanation, not answers** ("Don't fix it, give me a hint as a question"). In pairs, students rewrite 3 bad prompts: *"make my website"*, *"fix this"*, *"what's CSS"*. |
| 25 | AI explains my code (projector) | Class votes for 2 of their improved prompts. Facilitator runs them on 2 Bug Hunt snippets from S2 (no PII). For each: **(a)** students predict the AI's answer, **(b)** run, **(c)** compare with the answer key: correct? too long? did it fix instead of hint? Then one student's real (pseudonymous, Remix-Pass-holder) page section: "AI, what does each CSS rule do?" — class marks each sentence ✓ / ✗ / ? on mini-whiteboards. Students fill the AI log page. |
| 18 | **Digital citizenship micro-lesson: "Is AI Always Right? (AI bias)"** | See §4.7. |
| 5 | Exit ticket | |

**Differentiation:** *Support* — prompt ladder with sentence frames. *Stretch* — design a prompt that makes the AI explain in Hindi/regional language; class judges whether the translation is accurate.
**Common misconceptions:** "AI knows everything because it read the internet." "If it sounds confident it must be correct." "AI is neutral."
**Exit ticket:** Rewrite this prompt using all 3 rungs: *"fix my code"*. Name one reason AI might give a wrong answer.
**Facilitator notes:** Test every hook/demo prompt the day before — AI behaviour changes. Never paste student pages without the PII check and the student's permission. Keep screenshots of AI outputs (no student names) for the offline fallback and for M8 reflection.

---

### LB-C6-M4-S4 · Remix Kick-off: Read, Credit, Plan
**Objectives** — Students will be able to:
- Explain what a respectful remix is (permission, credit, kindness, owner's original untouched).
- Read a classmate's page and annotate it with comments showing what each part does.
- Write a Remix Plan with 3 specific, testable changes.

**Remember Ring (5 min)**
1. *(1 wk)* Name the 3 rungs of the prompt ladder.
2. *(1 wk)* Why can AI be biased?
3. *(4 wk, M3-S4)* What's the difference between a class and an id?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Show Scratch's "Remix" button and the "Thanks to…" credit line (familiar from Explorer). "Coders everywhere build on each other's work — and always give credit." |
| 10 | Teach — Remix rules + brief | **The 4 Remix Rules:** (1) Only remix work with a **Remix Pass** (owner said yes). (2) **Work on a copy** — the owner's original is never touched. (3) **Credit** at the top (HTML comment) and in the footer. (4) **Kind changes** — improve or reimagine; never mock. Read the project brief (§4.6). Remix credit comment: |
| 15 | Guided — Code-reading check | Facilitator assigns pairs (A remixes B's page, B remixes C's — a ring, so nobody remixes their own partner's in a "fight"). Each student copies the original `my-world` folder into `Portfolio/MakerName/M4/remix-of-OWNERNAME/`. They read **one page** with the trace routine and add 5 comments above key parts: `<!-- I think this makes the nav bar navy -->`. Facilitator checks 2 comments per student = **code-reading check** (rubric evidence). |
| 30 | Independent — Remix Plan + start | Remix Plan sheet: 3 changes, each with *What I'll change · Why it helps a visitor · How I'll test it*. Examples: new festival theme palette; turn the facts list into cards; add a "Did you know?" box with a class; improve alt texts; add a table; make the nav show the current page. Facilitator approves the plan; students begin. |
| 5 | Share & exit | |

**Remix credit comment (top of the remixed file):**
```html
<!--
  REMIX of "A Place I Love" by ShuttleStar (Revonix Class 6, Sept)
  Remixed by PixelTiger with permission (Remix Pass #14)
  My 3 changes: 1) Monsoon colour theme  2) Facts as cards  3) Better alt text
-->
```
And in the footer: `<footer>Original by ShuttleStar · Remixed by PixelTiger</footer>`

**Differentiation:** *Support* — remix the facilitator's sample site (clean, well-commented) instead of a classmate's; plan menu with 8 ready-made change ideas. *Stretch* — one of the 3 changes must use a property not yet taught (look it up on MDN, e.g., `letter-spacing`, `text-transform`) — reading documentation is a Maker skill.
**Common misconceptions:** "Remix = copy" (a remix changes something meaningful and credits). "Changing colours only is 3 changes" (at least one change must be structural — HTML — and one stylistic — CSS).
**Exit ticket:** Write your 3 planned changes in one line each. Where will your credit appear (2 places)?
**Facilitator notes:** Prepare the remix ring list in advance; avoid pairing students who've had conflicts. Students without a Remix Pass (or whose site is incomplete) are not remixed — use the sample site.

---

### LB-C6-M4-S5 · Remix Build + Owner Check
**Objectives** — Students will be able to:
- Carry out their 3 planned changes and test each one.
- Show the original owner the remix and use their feedback.
- Log each change and bug in the Bug Journal.

**Remember Ring (5 min)**
1. *(1 wk)* The 4 Remix Rules.
2. *(4 wk, M3-S6)* How do you find which CSS rule is applying, using DevTools?
3. *(12 wk, M2-S4)* What makes good link text?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — 5-line mini-challenge | "Make any `p` look like a sticky note in 5 CSS lines or fewer." Two quick shares. (Warm-up, not graded.) |
| 40 | Independent build | Carry out changes 1–3; after each, test (refresh, 6-click nav test if nav touched, validator if HTML changed) and tick the plan. Facilitator circulates with "trace it" questions: "Point to the line that makes this happen." |
| 12 | Owner check | Each remixer shows the **original owner** (from the ring) the remix: owner gives 1 Glow + 1 Grow and checks credits are correct. Remixer notes one thing to adjust. |
| 8 | Share & exit | Exit ticket; save files. |

**Differentiation:** *Support* — complete 2 changes + one partially; facilitator co-plans. *Stretch* — a 4th change: make the remix page accessible to a keyboard user (tab through links; is the focus visible? add `a:focus` style).
**Common misconceptions:** Editing the original folder by mistake (check the folder name in the editor's title bar). Breaking the stylesheet link while restyling.
**Exit ticket:** Which change was hardest and how did you test it?
**Facilitator notes:** Owner feedback must be kind — model "I like how you…" and "Maybe try…". If an owner is upset by a remix, revisit Rule 4 privately; the remixer adjusts.

---

### LB-C6-M4-S6 · Remix Showcase and the Remix Ranger Badge
**Objectives** — Students will be able to:
- Present original vs remix side-by-side and explain each change.
- Assess their remix with the rubric.
- Reflect on what reading someone else's code taught them.

**Remember Ring (5 min)**
1. *(1 wk)* Where do credits go in a remix?
2. *(4 wk, M4-S1)* Describe the compare-and-swap sorting algorithm.
3. *(12 wk, M2)* From memory, write the HTML skeleton (5 tags).

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Final check | Credits in 2 places; plan ticked; screenshot of original + remix side by side for the portfolio. |
| 27 | Side-by-side showcase | Two browser windows (original left, remix right). Remixer presents in 90 seconds: "The original had… I changed… because… I tested by…". Original owner stands beside them and says one thing they liked. Rotate in groups of 6 (4 stations). |
| 12 | Rubric + code-reading oral | Self-assess with dots; facilitator mini-orals with ~6 students: "Point to a line *the owner* wrote and tell me what it does." |
| 13 | Badge + half-year reflection | **Remix Ranger** badge. Half-year reflection page: *Badges so far · My best artifact · A skill I'm better at · A goal for Term 1 Showcase in December.* |
| 5 | Exit ticket | |

**Exit ticket:** What's one thing you learned from reading your classmate's code that you'll use in your own projects?
**Facilitator notes:** Update each student's skills radar draft (half-year) — this feeds the term report. Send the parent update.

## 4.6 Monthly project brief: Remix of a classmate's page
**Brief:** Choose (or get assigned) one page from a classmate's "My World" site. With their Remix Pass, make a copy and improve or reimagine it with **3 planned changes** — at least one in HTML and one in CSS. Credit the original creator in two places. Show the owner and use their feedback.

**Must-haves:** Remix Pass · copy in your own M4 folder (original untouched) · 5 code-reading comments · Remix Plan with 3 changes (what/why/test) · credit comment + footer credit · owner check done · validator clean · no PII added · AI log page (from S3).

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Remix broken (stylesheet/links/images) | Works but 1 change incomplete or broke something | All 3 changes work; nav, images, links still work | 4+ changes, or an accessibility improvement, all tested |
| **Concept use** (code-reading, HTML + CSS) | Can't explain the owner's code | Explains some of the owner's code with help | 5 accurate comments; explains owner's and own code | Explains why the owner's code works and uses a newly looked-up property correctly |
| **Creativity / Design** | Cosmetic only | One meaningful change | Remix clearly improves the page for a visitor | Fresh reimagining (e.g., new theme) that still respects the original's content |
| **Process** | No plan | Plan without tests | Plan with what/why/test; owner feedback acted on; bug journal | Systematic testing record; helped another remixer debug |
| **Responsible AI & privacy** | No credit, or remixed without permission | Credit in one place only | Credit in both places; permission; no PII; AI log complete with one AI error spotted | Also explains how AI can be biased and why we verify AI explanations, with an example |

## 4.7 Digital citizenship micro-lesson (S3, 18 min): "Is AI Always Right?"
1. **(3 min) Recall the hook** — AI sounded sure but was wrong. "AI predicts likely words. It doesn't *check* facts."
2. **(6 min) Bias game (unplugged):** "Imagine an AI that learned what 'breakfast' is only from photos of toast, eggs and cereal." Ask: what would it say about idli-sambar, poha, paratha, puttu? (*"Not breakfast"* or "unknown".) → The AI isn't mean; its **training data** was narrow. Second example: an AI that learned "doctor" from pictures of only men — what does it assume? Discuss who could be treated unfairly.
3. **(6 min) Three checks before trusting AI** (poster): **(1) Run it** — does the code really do what AI said? **(2) Cross-check** — a book, MDN, or the teacher. **(3) Ask "Who might this be unfair to?"**
4. **(3 min) Journal:** "One time I'll double-check AI is…"
Links: Builder strand *AI bias basics*; CBSE CT&AI AI-ethics strand; CSTA 2-IC-20, 2-IC-21.

## 4.8 Skill Badge: **Remix Ranger**
Criteria: remix completed with permission and credit in 2 places; 3 planned changes (≥1 HTML, ≥1 CSS) working; passes the code-reading check (5 accurate comments + 1 oral explanation of a line written by the owner); owner feedback recorded.

## 4.9 Parent update
> "During exam month we kept Revonix light. Your child practised algorithms without computers (they sorted 'ladoos' like a computer does!), became a 'code detective' finding bugs, and remixed a classmate's web page with permission and credit — just like real coders share and build on each other's work. They also learned that AI can sound confident and still be wrong, and how to check. Ask them: *'What are the 3 checks before trusting AI?'* In October: their first phone app, with a Festival Hack!"

## 4.10 Facilitator tips and troubleshooting
| Problem | Fix |
|---|---|
| Many students absent for exams | Every session stands alone. Missed S4? Give the Remix Plan sheet + the sample site; they catch up in S5. Missed S1/S2? Bug Hunt pack as an optional take-home. |
| A student's site is too broken to remix | Use the facilitator sample site; the broken site's owner gets a 1:1 "rescue" with the Bug Hunt routine. |
| Owner wants to withdraw permission | Respect it. Remixer switches to the sample site and keeps their plan. |
| Remixer edited the original folder | Restore from the lab-share backup (take one before S4!). |
| AI demo gives a perfect answer, no error to spot | Use the pre-captured "wrong answer" screenshot from the facilitator pack; discuss "it was right *this time*". |
| Unplugged session too noisy | Run Human HTML in two groups of 12 with a "tag captain" each; sorting at desks with cards instead of standing. |
| Students exhausted from exams | Shorten build, extend the mini-challenges and the Remember Ring quiz-show — still counts for exit-ticket evidence. |

---

# MONTH 5 — October · First Apps + Festival Hack

| | |
|---|---|
| **Month #** | M5 (Core unit + Festival Hack; short month) |
| **Calendar** | October (Navratri, Durga Puja, Dussehra; Diwali in late Oct/early Nov depending on the year — Diwali 2026 is 8 Nov) |
| **Theme** | First Apps: MIT App Inventor screens, buttons, events + **Festival Hack** |
| **Sessions** | 7 × 70 min |
| **Driving question** | *"Can I build an app that someone in my family would actually enjoy using this festival season?"* |
| **Project** | **Festival Hack app (2 screens):** Option A — *Festival Greeting app*; Option B — *Festival Word Flashcards* (regional language ↔ English) |

## 5.1 Learning outcomes
Students will be able to:
1. Use the App Inventor **Designer** (components, properties) and **Blocks** editor, and explain how this is "Scratch that leaves the screen".
2. Program event handlers (`when Button.Click`) that change labels, images and play sounds, and test them live on an Android device with the AI2 Companion.
3. Use `random integer` and `if / else if / else` to make an app respond differently (Magic-8-Ball style).
4. Build a 2-screen app with `open another screen` and `close screen`.
5. Design for a real user (a grandparent, a younger cousin), test with them (or a stand-in), and improve the app; recognise fake festival forwards and scams.

## 5.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI | CT: events, conditionals, decomposition into screens, debugging on a device; abstraction (component properties). AI: "AI explains my blocks" (S6); misinformation and AI-generated fakes (S3) |
| CSTA | 2-AP-10 (storyboard as plan), 2-AP-11 (local variable), 2-AP-12 (events + conditionals), 2-AP-13 (decompose into screens), 2-AP-15 (user feedback), 2-AP-17 (test on device), 2-AP-18 (pair roles), 2-AP-19 (block comments), 2-IC-20 (impact — misinformation), 2-IC-21 (design for different users — large buttons for elders) |
| NCF-SE 2023 | Vocational Ed: human services (an app for a family member); Languages: bilingual/regional vocabulary (R1/R2 languages); Art: festival visual design; Social Science: festivals of India |
| CBSE Skill module | Coding (Class 6): introduction to app building |

## 5.3 Materials and tech
- 1 computer per student; **MIT App Inventor** — https://code.appinventor.mit.edu → *Continue Without An Account* (student writes the **revisit code** in the Maker Journal **and** the facilitator keeps a copy in the private register) or Revonix-managed class accounts. **No personal Google accounts.**
- **Android devices with MIT AI2 Companion** (school-owned), 1 per 2 students, on the same Wi-Fi as the PCs. Fallbacks: USB connection, or the **aiStarter emulator** on lab PCs (install in advance; slow on old PCs).
- **Revonix Festival Media Pack:** CC0/CC BY images and sounds (diya, rangoli, bells, dhol, conch, rain, applause — no firecracker sounds; we promote green festivals) with `credits.txt`; students may use their own JS Paint drawings and their own recorded voice (no names spoken).
- Printed: App Inventor Block Cheat Card, Storyboard sheet (2 screens), User Persona cards, App Test Checklist, Festival Hack brief.
- Headphones 1:2.
- **Offline fallback:** if Wi-Fi/App Inventor is down — "paper prototype" session (draw screens on index cards, a partner "plays" the app by swapping cards when buttons are tapped) + block-sequencing card sort. Resume on screen next session.

## 5.4 Key vocabulary
**app, component, property, Designer, Blocks, event handler, Button, Label, Image, Sound/Player, TextToSpeech, Companion, screen, `open another screen`, `close screen`, random integer, if / else, local variable, user, storyboard, `.aia` file, misinformation, scam**

## 5.5 Session plans

### LB-C6-M5-S1 · Hello, App Inventor! (Designer, Blocks, Companion)
**Objectives** — Students will be able to:
- Identify the Designer and Blocks views and add Button, Label and Image components.
- Write their first event handler and test it live on a phone/tablet.
- Compare App Inventor blocks with Scratch and MakeCode blocks.

**Remember Ring (5 min)**
1. *(1 wk, M4-S6)* What are the two places you credit an original creator in a remix?
2. *(4 wk, M4-S3)* Name the 3 checks before trusting AI.
3. *(12 wk, M2-S3)* What makes good alt text?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | Facilitator's tablet runs a tiny app: tap a diya → it "lights" (image changes) and a bell rings. "You've made things on a screen (Scratch), on a gadget (micro:bit), and on the web. Today: on a phone." |
| 15 | Teach — Tour + connect (Use) | Start a project `MakerName_HelloApp`. **Designer:** Palette → drag a Button and a Label onto Screen1; Properties panel (Text, FontSize, BackgroundColor). **Blocks:** click Button1 → `when Button1.Click`; click Label1 → `set Label1.Text to`; Text drawer → `" "`. Cousin chart: Scratch `when this sprite clicked` ↔ MakeCode `on button A pressed` ↔ App Inventor `when Button1.Click`. **Connect:** Connect → AI Companion → scan QR / type 6-character code on the device. |
| 20 | Guided build | Everyone builds and tests on a device: |
| | | `when Button1.Click`<br>&nbsp;&nbsp;`set Label1.Text to "Shubh Navratri from PixelTiger!"`<br>&nbsp;&nbsp;`set Label1.TextColor to (orange)` |
| 17 | Independent build (Modify) | Add a second button "Reset" that sets the label back to "Tap the button!". Change Screen1 properties: `Title` to the Maker Name's app name, `BackgroundColor`, `AlignHorizontal: Center`. Stretch: add an Image component with a diya picture from the Media Pack (Media → Upload File → set Image1.Picture). |
| 8 | Share & reflect | 3 device demos under the document camera. Exit ticket. |

**Differentiation:** *Support* — step-by-step card with screenshots; pair with a "device captain" who handles connection. *Stretch* — `set Button1.Visible to false` after clicking, and Reset makes it visible again.
**Common misconceptions:** Thinking the app is "installed" on the phone (Companion shows it live; it disappears when disconnected). Changing the component name vs its Text property (`Button1` is the name blocks use; "Tap me" is what users see). Renaming later breaks nothing — App Inventor updates blocks — but **rename early** (`GreetButton`, `MessageLabel`) for readable code.
**Exit ticket:** Predict: `when ResetButton.Click → set MessageLabel.Text to "Hello"` — what happens when the *other* button is tapped? Draw the 3 matching "cousin" blocks (Scratch, MakeCode, App Inventor).
**Facilitator notes:** Test Companion connection on the lab Wi-Fi before the month starts — many school networks isolate devices (see 5.10). Make sure every student records their **revisit code** (anonymous mode) — without it, the project is lost.

---

### LB-C6-M5-S2 · Pictures, Sounds and "Ask the Diya" (random + if/else)
**Objectives** — Students will be able to:
- Upload media and use Image and Sound components in event handlers.
- Use `random integer from 1 to 3` stored in a local variable, and `if / else if / else` to choose a response.
- Test all branches of a conditional systematically.

**Remember Ring (5 min)**
1. *(1 wk)* What's the difference between a component's *name* and its *Text*?
2. *(4 wk, M4-S1)* What is an algorithm? Give the sorting one in 1 sentence.
3. *(12 wk, M1)* What did `show icon` do on the micro:bit, and which event triggered it on your badge?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook | "Magic 8-Ball" (MIT Teaching Module 1) festival style: facilitator asks the tablet "Will it rain on Dussehra?" and taps **Ask the Diya**: a random answer appears with a bell. |
| 12 | Teach (Predict → Run → Investigate) | Show the blocks below. **Predict:** "If `answer` is 2, what shows?" **Run** 6 times; class tallies results. **Investigate:** "Why don't we see the same answer each time? Could we get answer 4?" Link to Scratch `pick random 1 to 3` and Class 5 if/else. |
| 20 | Guided build | New project `MakerName_AskTheDiya`: Designer — Image (diya), Button `AskButton`, Label `AnswerLabel`, Sound `BellSound` (Source: bell.mp3 from Media Pack). Build blocks as below. |
| 20 | Independent build (Modify) | Change the 3 answers to their own funny, kind festival answers; add a 4th answer (change random range to 1–4 and add an `else if`); change the image when an answer appears (`set DiyaImage.Picture to "diya_lit.png"`). Test checklist: *Did I see every answer at least once?* (tap until all 4 appear; tick each). |
| 8 | Share & reflect | Exit ticket. |

**Blocks — Ask the Diya:**
```
when AskButton.Click
  call BellSound.Play
  initialize local answer to ( random integer from 1 to 3 )
  in:
    if answer = 1
      then set AnswerLabel.Text to "Yes! Light a diya for it."
    else if answer = 2
      then set AnswerLabel.Text to "Ask again after the rangoli dries."
    else
      set AnswerLabel.Text to "Not now. Eat a laddoo and try later!"
```
*(Use the mutator ⚙ on the `if` block to add `else if` and `else`. The `=` block is in the Math drawer.)*

**Differentiation:** *Support* — starter `.aia` with Designer already done; student builds blocks only. *Stretch* — `when DiyaPhone.Shaking` (AccelerometerSensor) triggers the same answer — "shake the diya", like `on shake` on the micro:bit.
**Common misconceptions:** Putting `random integer` inside each `if` test (generates a new number each time → odd results). Using the Text `compare` block instead of Math `=` (works but confusing — use Math). Sounds don't play because the file wasn't uploaded under Media or the device volume is off.
**Exit ticket:** The range is 1 to 3 but there are 4 answers in the blocks. Which answer can never appear? How do you fix it?
**Facilitator notes:** This is the *only* random/conditional build before the Hack — make sure everyone completes it (it's a building block for both Hack options). Keep sounds short (≤5 s) — large files slow Companion loading.

---

### LB-C6-M5-S3 · Two Screens + "Festival Forwards" (Digital Citizenship)
**Objectives** — Students will be able to:
- Add a second screen and navigate with `open another screen` and `close screen`.
- Use TextToSpeech to speak a word.
- Spot fake festival messages, scam offers and AI-generated fakes, and decide what to do.

**Remember Ring (5 min)**
1. *(1 wk)* Why should `random integer` be stored in a variable *before* the `if` tests?
2. *(4 wk, M4-S4)* What are the 4 Remix Rules?
3. *(12 wk, M2-S4)* What does CC BY-SA ask you to do?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 4 | Hook | "Real apps have many screens — think of a train-ticket app: search screen, results screen, booking screen." |
| 10 | Teach | Add Screen → `Screen2`. Each screen has its own Designer and Blocks. Navigation blocks below. Predict: "If Screen2 has no Back button, how does the user return?" (Android back button closes it — but elders may not know; always add a Back button.) TextToSpeech: `call TextToSpeech1.Speak message "Shubh Deepavali"`; `Language` property `hi` for Hindi, `ta`, `bn`, `mr` etc. (depends on device voices — test!). |
| 15 | Guided build | In `Ask the Diya`: Screen1 gets a `StartButton` → opens Screen2; move the Ask feature to Screen2 or build a simple "About this app" Screen2 with a Back button. Add TextToSpeech that speaks the answer: `call TextToSpeech1.Speak message AnswerLabel.Text`. |
| 13 | Independent build | Test both directions of navigation 3 times; try TextToSpeech in English and one Indian language. Stretch: different background colour and a festival image per screen. |
| 18 | **Digital citizenship micro-lesson: "Festival Forwards"** | See §5.7. |
| 5 | Exit ticket | |

**Navigation blocks:**
```
(Screen1)
when StartButton.Click
  open another screen  screenName "Screen2"

(Screen2)
when BackButton.Click
  close screen
```

**Differentiation:** *Support* — navigation blocks card; build Screen2 with only a label + Back button. *Stretch* — a third screen (credits screen) reachable from Screen2.
**Common misconceptions:** Typing the screen name with a different case or a space (`"screen2"` fails). Using `open another screen "Screen1"` to go back (stacks screens — use `close screen`). Expecting a block on Screen1 to control a component on Screen2 (each screen's blocks only see their own components).
**Exit ticket:** Write the block to go from Screen1 to `FlashScreen`, and the block to go back. Name one sign a festival message might be fake.
**Facilitator notes:** Companion sometimes needs a reconnect after adding a screen — switch screens in the top bar and wait. TextToSpeech voices vary by device; install Google Text-to-Speech language packs on lab tablets beforehand.

---

### LB-C6-M5-S4 · Festival Hack Launch: User, Storyboard, Start
**Objectives** — Students will be able to:
- Choose a real user and write what they need from a festival app.
- Storyboard 2 screens with every component and event labelled.
- Start building Screen1 in pairs with clear roles.

**Remember Ring (5 min)**
1. *(1 wk)* Which block goes back to the previous screen?
2. *(1 wk)* Name one way to check a festival forward before sharing it.
3. *(4 wk, M4-S2)* What are the 5 steps of the trace routine?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 7 | Hook — Festival Hack! | Announce the Hack with energy (dhol sound from the Media Pack!). Read the brief (§5.6). Two options on the board with example storyboards. |
| 10 | Teach — Design for a user | "Who is it for?" Persona cards: *Nani (68, reads Bengali, small text is hard), cousin Chotu (6, loves sounds, can't read much English), new classmate from Kerala (learning Hindi)*. Students pick a persona or a real family member (no names — "my nani"). Design rules: big buttons (FontSize ≥ 20), high contrast, few words, sound feedback. |
| 15 | Guided — Storyboard | Pairs (or solo) choose **A** (Greeting) or **B** (Flashcards) and any festival they celebrate (Diwali, Dussehra, Durga Puja, Chhath, Gurpurab, Karthigai Deepam, or another). Storyboard sheet: Screen1 and Screen2 boxes; list every component (with names like `WishButton`) and every event ("when `WishButton` tapped → Screen2 opens + bell"). Facilitator approves. **Pair roles:** *Designer* (components, media) and *Blocks Builder*; swap every 15 minutes. |
| 28 | Independent build | Build Screen1 Designer + its blocks; test on the device. |
| 5 | Share & exit | |

**Example storyboards:**
- **A — Festival Greeting:** *Screen1:* festival title, a drawn rangoli image, `OpenWishButton` ("Open my wish 🎁") + bell. *Screen2:* the greeting (Label), `LightDiyaButton` (image changes unlit → lit + TextToSpeech speaks the wish), `AskDiyaButton` (random blessing from S2), `BackButton`.
- **B — Festival Word Flashcards:** *Screen1:* "Learn 5 Diwali words in Tamil" + `StartButton`. *Screen2:* 5 card buttons showing words (e.g., *Deepam*, *Kolam*, *Inippu*, *Pattasu*, *Vazhthukkal*); tapping a card sets `MeaningLabel.Text` to the English meaning and speaks the word with TextToSpeech (`Language = ta`); `BackButton`. (Any language: Hindi, Marathi, Bengali, Telugu, Punjabi, Kannada, Odia…)

**Differentiation:** *Support* — Option A with the Ask-the-Diya project reused as Screen2. *Stretch* — Option B with a "Quiz me" button that picks a random card number and asks the user to say the meaning.
**Common misconceptions:** "More screens = better app" (2 good screens beat 5 half-done ones). Designing for themselves instead of their user ("Would Nani understand this button?").
**Exit ticket:** Who is your user and one design decision you made for them?
**Facilitator notes:** Check regional-language spellings with students' language teachers or families (homework-friendly, optional). Remind: no real names of family members in the app ("Nani", "Chotu" are fine; full names aren't).

---

### LB-C6-M5-S5 · Hack Build Day 1 + Mid-Point Check
**Objectives** — Students will be able to:
- Complete both screens' Designer and core blocks.
- Add comments to blocks explaining what they do.
- Use peer feedback from a mid-point check to fix one problem.

**Remember Ring (5 min)**
1. *(1 wk)* What are the 2 pair roles, and when do you swap?
2. *(1 wk)* Name 2 design rules for elderly users.
3. *(4 wk, M4-S5)* Why test after *each* change instead of at the end?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 5 | Hook — 2-minute feature demo | Block comments: right-click a block → *Add Comment* → "Plays the bell and opens the wish screen" (cousin of HTML `<!-- -->`). And `Collapse Block` to keep the workspace tidy. |
| 5 | Teach | Today's goal on the board: *both screens working end-to-end by the peer check*. |
| 35 | Independent build | Pairs build Screen2 per storyboard. Facilitator circulates with "trace it" questions ("Tap this — which block runs?"). |
| 12 | Mid-point peer check | Another pair tests the app on the device using the **App Test Checklist**: ☐ every button does something ☐ both directions of navigation ☐ sounds play ☐ text big enough for the user ☐ no PII (no real names/photos) ☐ media credited (Credits label or screen) ☐ at least 2 block comments. 1 Glow + 1 Grow. |
| 8 | Fix + exit ticket | Fix the top Grow item; exit ticket. |

**Differentiation:** *Support* — facilitator "block doctor" table for 10 minutes; reduce Option B to 3 cards. *Stretch* — `HorizontalArrangement` to place cards in rows; `Clock` component for an auto-advancing slideshow greeting (preview of Class 7 timers).
**Common misconceptions:** Blocks floating outside an event handler (they never run — App Inventor shows a warning ⚠ count at the bottom). Duplicate event handlers (red ✖ error).
**Exit ticket:** Your warning counter shows ⚠ 2. What are the two most likely causes?
**Facilitator notes:** Save regularly happens automatically, but students should **Projects → Export selected project (.aia)** at the end of each session to the portfolio folder (backup + portfolio evidence).

---

### LB-C6-M5-S6 · Hack Build Day 2: User Test + "AI Explains My Blocks"
**Objectives** — Students will be able to:
- Run a user test with a persona stand-in and record what to change.
- Follow and evaluate a facilitator-led AI explanation of App Inventor blocks.
- Finish, polish and export their app.

**Remember Ring (5 min)**
1. *(1 wk)* How do you add a comment to a block?
2. *(4 wk, M4-S3)* The 3 prompt-ladder rungs.
3. *(12 wk, M3-S3)* Padding or margin: which is outside the border?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 15 | **AI explains my blocks** (projector) | Facilitator takes 2 volunteer apps: right-click workspace → *Download Blocks as Image* (PNG) or reads the blocks aloud as text (PII check first). Class prompt adapted: *"These are MIT App Inventor blocks from a Class 6 festival app. Explain what happens when each button is tapped, in simple English. Don't add new blocks. If something might not work, ask me a question as a hint."* Class compares with what the device actually does: ✓ / ✗ / ?. Then: *"Suggest one way to make this app easier for a 68-year-old grandmother."* — class discusses whether the suggestion is good and who decides (the maker!). Students note in their AI log. |
| 15 | User test | Pairs swap with another pair who **role-play the persona** (from the persona card: e.g., "You're Nani — hold the tablet far away, tap slowly, ask 'what does this do?'"). Testers use a "Think aloud" sheet: *What did you try? What confused you? What did you like?* Makers only watch and write — no helping! Optionally, students test at home with the real family member during the holidays (record notes, not videos). |
| 25 | Independent build — Fix and polish | Make 1–2 improvements from the user test (e.g., bigger FontSize, clearer button text, slower speech `SpeechRate`). Add a Credits label/screen. **Export `.aia`** to `Portfolio/MakerName/M5/`. Take 2 screenshots on the device. |
| 10 | Share & reflect | "One change I made because of my user." Exit ticket. |

**Differentiation:** *Support* — persona testers given 3 fixed tasks. *Stretch* — Build → *Android App (.apk)* via QR for the facilitator to install on a lab tablet for the Mela (no installation on personal phones in class).
**Common misconceptions:** "My user did it wrong" (if a user is confused, the design needs fixing). Treating AI's suggestion as an instruction (it's an idea; the maker and the user decide).
**Exit ticket:** What did your user do that surprised you? What did AI explain correctly, and what did it miss?
**Facilitator notes:** Only you handle the AI; the block image must contain no real names (check labels/text). APK building requires the build server — test the day before; it can be slow before Diwali when everyone uses it.

---

### LB-C6-M5-S7 · Festival Mela Showcase + App Igniter Badge
**Objectives** — Students will be able to:
- Demonstrate their app to visitors and explain one event handler.
- Give and use Glow & Grow feedback.
- Self-assess using the rubric and plan ahead for the gadget and capstone months.

**Remember Ring (5 min)**
1. *(1 wk)* Why must makers stay quiet during a user test?
2. *(4 wk, M5-S2)* What do `random integer` and `if/else` do in Ask the Diya?
3. *(12 wk, M2/M3)* Name one HTML tag and one CSS property you'll use in the capstone.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring | |
| 8 | Final check | `.aia` exported; credits present; devices charged and connected. |
| 27 | **Festival Mela** (gallery walk) | Classroom set up as a mela: each pair's tablet is a "stall" with a paper banner (Maker Names + app name). Half present, half visit; switch at 13 min. Visitors (optionally a junior class or a few teachers) leave Glow & Grow diyas (paper diya cut-outs: Glow on the flame, Grow on the base). |
| 12 | Rubric + walk-me-through | Self-assess with dots. Facilitator mini-orals (~6 students not yet seen this term): "Tap this button. Show me the block that runs. Change the text it shows — live." |
| 13 | Badge + reflection + capstone seed | **App Igniter** badge. Reflection: *My user · What I changed for them · Proudest block.* **Capstone seed card:** "One problem at home, school or in my area that a website + app + gadget could help with" (e.g., "my plants die when we travel", "classroom gets too hot", "younger kids forget water breaks"). Collected for M8. |
| 5 | Exit ticket | |

**Exit ticket:** Name the 3 places you've made code this year (badge, site, app). Which "leaves the screen" the most? What do you want to build with real micro:bits next month?
**Facilitator notes:** If students celebrate different festivals, display all — the Mela is about diversity. Send the parent update; if APKs were built, share **instructions to view at the Demo Day**, not files.

## 5.6 Monthly project brief: Festival Hack app (2 screens)
**Brief:** Festival season is here! Build a 2-screen app for a real person in your life — someone older, younger, or learning a new language — that makes the festival more fun or meaningful. Option **A — Festival Greeting** (a greeting that plays sound, changes images, speaks the wish and gives a random blessing) or Option **B — Festival Word Flashcards** (5 festival words in an Indian language with meanings and spoken pronunciation).

**Must-haves:** 2 screens with working navigation both ways · ≥3 buttons with event handlers · ≥1 image and ≥1 sound (or TextToSpeech) · Option A: `random integer` + `if/else` · Option B: ≥5 working cards · design choices for the user (font size, contrast, simple words) · ≥2 block comments · Credits label/screen · user test notes + 1 change made · `.aia` exported · **no PII** · AI log page.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | One screen works; navigation broken | Both screens; 1–2 buttons or media don't work | All must-haves work reliably on a device | Extras work too (3rd screen, shake, Clock slideshow, quiz mode, APK on a tablet) |
| **Concept use** (components, events, screens, conditionals) | Can't explain which block runs when | Explains events with help; confuses name vs Text | Explains every event handler, navigation and (A) random + if/else or (B) TextToSpeech language | Explains why `random` is stored in a variable / why `close screen` is used; tidy, well-named, commented blocks |
| **Creativity / Design** | Default look; tiny text | Some festival styling; not tuned to user | Clear festival theme; design fits the chosen user | Delightful, culturally rich design (own drawings, regional language, thoughtful sound) that clearly serves the user |
| **Process** (storyboard, pair roles, testing) | No storyboard | Storyboard; no user test | Storyboard, role swaps, peer check + user test with ≥1 change made | Detailed user-test notes, several iterations, debugging logged, helped another pair |
| **Responsible AI & privacy** | Real names/photos in app; media uncredited | No PII; credits incomplete | No PII; all media credited; AI log complete; explains why AI suggestions are ideas, not instructions | Also spots an AI explanation error about blocks and links it to the "3 checks"; identifies a fake festival forward in the DC activity |

## 5.7 Digital citizenship micro-lesson (S3, 18 min): "Festival Forwards"
1. **(3 min) Hook:** "During festivals, family WhatsApp groups explode with messages. Some are lovely. Some are fake. Some are traps."
2. **(7 min) Real or fake?** (made-up examples on cards, no real brands): *(a)* "BigMart is giving FREE Diwali gift hampers to the first 500 people! Click bit.ly/xyz and enter your mother's phone number"; *(b)* A video of a famous cricketer wishing your *school* by name (likely an **AI deepfake**); *(c)* "Forward this to 10 people or bad luck this Dussehra"; *(d)* A photo of a "glowing" temple that looks too perfect (AI-generated or edited); *(e)* The school's official notice of holiday dates on the school's letterhead from the class teacher. Pairs sort: **Real / Fake / Not sure**. Discuss clues: too-good-to-be-true offers, urgency, asking for numbers/OTPs, strange links, weird hands/text in AI images, unknown sender.
3. **(5 min) STOP-CHECK-ASK:** **STOP** before you tap or forward. **CHECK** the source — who sent it first? Is it on the official website? **ASK** a trusted adult. Never share OTPs, passwords, addresses or phone numbers — even for "free gifts". Passwords tip: a strong password is a long phrase (e.g., *"Mango-Kite-Rangoli-42"*), never your name or birthday, never shared.
4. **(3 min) Family promise:** Students write one tip to teach a family member this festival (connects to their app user!).
Links: Builder strand *spotting fake news and deepfakes; passwords*; CSTA 2-IC-20, 2-NI-05.

## 5.8 Skill Badge: **App Igniter**
Criteria: 2-screen app working on a device with navigation both ways; ≥3 event handlers incl. media; (A) random + if/else or (B) 5 TextToSpeech flashcards; user test done and ≥1 change made from it; credits; no PII; `.aia` in portfolio; can explain and live-modify one event handler.

## 5.9 Parent update
> "This October your child built their first real phone app in MIT App Inventor — a 2-screen festival app designed for someone in your family (a greeting, or flashcards in an Indian language). They tested it with a 'user', improved it, and showed it at our class Festival Mela. They also learned how to spot fake festival forwards and scam 'free gift' links — ask them about **STOP-CHECK-ASK**! In November they start building real circuits and programming micro:bit boards."

## 5.10 Facilitator tips and troubleshooting
| Problem | Fix |
|---|---|
| Companion won't connect ("waiting to connect") | PC and device must be on the **same network**, and the network must allow device-to-device traffic (many school Wi-Fis isolate clients). Ask IT for a lab SSID without client isolation, use a mobile hotspot from the facilitator phone (PC + tablets on it), connect via **USB** (aiStarter + USB debugging), or use the **emulator**. Also: Connect → Reset Connection, then retry. |
| Companion version mismatch message | Update MIT AI2 Companion from Play Store on all lab devices before the month. |
| Student lost their project (anonymous mode) | Needs the revisit code — check the Maker Journal and the facilitator's private register. Prevention: export `.aia` each session. |
| Sound doesn't play | Media uploaded? `Sound.Source` set? Device volume/mute? File too large? Try `Player` for longer audio. |
| TextToSpeech says Hindi words in an English accent | Set `Language` (e.g., `hi`, `ta`) and `Country` (`IND`); install the language voice in device settings → Text-to-speech. Write words in native script for better pronunciation. |
| Image too big / app slow | Resize images to ≤ 500 px wide in JS Paint before uploading; keep total media under ~5 MB. |
| Screen2 blocks "don't see" Screen1 components | Each screen is separate — rebuild the needed component on that screen or pass info via `open another screen with start value` (stretch only). |
| Festival holidays cancel a session | Merge S5 and S6 (skip the AI demo or do it in S7's first 10 min); always keep the Mela — it's the badge evidence. |
| Some students don't celebrate the listed festivals | Any festival or celebration is welcome (Eid, Christmas, Onam, Bihu, Pongal, a family birthday tradition) — the Hack is about designing for a user. |

---

# HAND-OFF TO MONTH 6 (for the Months 6–10 writer and facilitators)

**Where students are at the end of October (M5):**
- **Identity & privacy:** every student has a **Maker Name**, an avatar (`avatar.png`), a Maker Journal (plans, bug journal, AI log pages) and a portfolio folder `Portfolio/MakerName/M1…M5/`. Real-name ↔ Maker Name register and App Inventor revisit codes are in the facilitator's private file.
- **Badges earned so far (max 5 of 8):** Maker Spark (M1), Tag Tamer (M2), Style Smith (M3), Remix Ranger (M4), App Igniter (M5). Remaining year badges named in the Class Overview: **Circuit Cadet (M6), Sensor Scout (M7), Triple Maker (M8)**; term badges *Showcase Star* (Dec) and *Capstone Complete* (Feb).
- **Portfolio artifacts:** micro:bit name badge `.hex`; About Me page; 3-page "My World" site; remix page; Festival Hack `.aia` + screenshots; 5 reflections; AI log pages for M1–M5.

**Skills secured (can build on directly):**
- *MakeCode:* `on start`, `on button A/B/A+B`, `on shake`, `show string/icon/number/leds`, `pause`, `forever`, `plot/unplot`, (x, y) grid with y=0 at top. Variables only as a stretch in M1-S4 — **re-teach variables** before the M6 reaction game.
- *Web:* hand-written HTML (skeleton, headings, lists, img/alt/paths, links, comments, nav) and CSS (external stylesheet, colours/hex, fonts, box model, class/id, hover, contrast). Ready to be the "documentation site" strand of the M8 capstone.
- *App Inventor:* Designer/Blocks, Button/Label/Image/Sound/TextToSpeech, event handlers, `random integer`, `if/else if/else`, local variables, 2 screens, block comments, `.aia` export, Companion testing.
- *Process:* trace routine, Bug Journal (hypothesis → test → fix), storyboards/wireframes, peer checklists, user testing with personas, Glow & Grow, Remix Rules and credit lines.
- *AI literacy (Class 6 rule kept):* students have **never logged into an AI tool**; they know the prompt ladder (specific / context / explain-not-answer), the **3 checks before trusting AI** (run it, cross-check, who might it be unfair to?), and have seen AI be wrong. Keep the facilitator-led "AI explains my code" format for MakeCode/Tinkercad in M6–M7.
- *Digital citizenship covered:* digital footprint (M1, M3), copyright & Creative Commons (M2), AI bias / "Is AI always right?" (M4), fake news, deepfakes, scams and passwords (M5). **Not yet covered (suggested for M6–M10):** cyberbullying & kind online communities, screen-time/wellbeing, consent for photos/videos at Demo Day, electronics safety deep-dive.

**Not yet taught (M6 starts here):** real electronics of any kind; Tinkercad Circuits; circuits, current, resistors, LEDs' polarity, switches; micro:bit pins and external components; sensors (temperature, light); `if` blocks and variables in MakeCode (used in App Inventor and Scratch, so they will transfer quickly — use the cousin chart).

**Logistics to prepare before M6-S1:**
1. **Tinkercad class** created with nickname join (Maker Names), no student emails — test the class code.
2. **micro:bit kits** (1:2) counted, labelled, batteries in; crocodile leads, LEDs, buzzers sorted into pair trays; ATL inventory checked.
3. **Photo consent list** re-checked before any gadget photos/videos (hands and gadgets only, no faces, unless opt-in).
4. **Diwali (8 Nov 2026)** and post-Diwali breaks may hit the first week of November — the M6 plan should allow S1/S2 to be merged.
5. **Capstone seed cards** (collected in M5-S7) are in the facilitator folder for the M8 theme ("one theme across site + app + gadget"). Students' M3 site and M5 app are the natural templates for the capstone site and app.
6. Continue the **Remember Ring**: M6-S1's 4-week question can come from M5-S2 (random + if/else) and its 12-week question from M3 (box model) or M2 (img/alt), keeping the 1/4/12-week spacing.

*End of Part A. Continue with `months-06-10.md`.*
