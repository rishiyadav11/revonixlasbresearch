# Class 7: Coder. Programs That Remember and Decide

*Revonix Labs Curriculum 2.0, Builder Level. Part A: Class Overview + Months 1–5 (April, July, August, September, October).*
*Follows `curriculum/00-framework.md` (v1, October 2026). Months 6–10 and the Year-End section are in `months-06-10.md`.*

---

## Class Overview

### Year identity

**Class 7 = "Coder."** In Class 6 (*Maker*) students built things they could see and touch: hand-written HTML/CSS pages, a 2-screen App Inventor app and a micro:bit gadget. In Class 7 the big idea is **programs that remember and decide**. Students cross from blocks to text in all three strands at once:

| Strand | Class 6 (Maker) gave them | Class 7 (Coder) adds |
|---|---|---|
| Web | Static 3-page HTML/CSS site | **JavaScript**: variables, events, the DOM, conditionals, arrays, loops, functions |
| Apps | App Inventor screens, buttons, events | App Inventor **with data**: lists, TinyDB, apps that remember between launches |
| Hardware | micro:bit sensors in MakeCode | **Arduino Uno**: Wokwi first, blocks → C++, sensors, servo, LCD |
| AI | Facilitator-led "AI explains my code" | **"Write it, then ask AI"** with a moderated helper; mandatory AI log; image classifier in the capstone |

The unifying thread is **data**: the quiz keeps a score, the recipe site renders an array, the budget app saves a list, the Arduino logs readings, the classifier learns from examples.

**Class motto (put it on the wall):** *"I write it. I test it. Then I ask AI. And I can explain every line."*

### Prior-knowledge assumptions (from Class 6 Maker)

Students arriving from Revonix Class 6 can:
- write an HTML page with headings, paragraphs, images (with `alt`), links and lists, and style it with CSS colours, fonts and the box model;
- link 3 pages with a navigation bar;
- build a 2-screen App Inventor app with buttons, labels, images and sounds, using event blocks (`when Button.Click`);
- build a micro:bit sensor → output gadget in MakeCode and explain input / process / output;
- explain why we use pseudonyms and avatars on public work, and why AI is "not always right".

**New joiners (no Class 6):** give them the **Bridge Pack** in Month 1: a 1-page HTML/CSS cheat sheet, the "My World" starter page to remix, and a 20-minute App Inventor "Hello Purr" walkthrough as homework. Pair each new joiner with a Class 6 graduate ("code buddy") for April. The M1 diagnostic (S1) tells you who needs it.

### Year goals / exit capabilities

By the end of Class 7 a student can:
1. **Write a ~50-line JavaScript program** that uses variables, events, the DOM, if/else, arrays, loops and a function with parameters, and explain every line.
2. **Build an App Inventor app that saves data** (lists + TinyDB) so it remembers after being closed.
3. **Build an Arduino circuit that measures and reacts** (sensor → decision → output), moving from blocks to C++.
4. **Test and debug systematically**: trace tables, reading error messages, console.log, a debug journal with hypothesis → test → fix.
5. **Use AI as a pair programmer, honestly**: write first, ask with a structured prompt (role + task + constraints + example), keep an AI log, and reject wrong AI answers.
6. **Explain fairness and privacy issues** in code and AI: biased data, biased defaults, scams, copyright and attribution.

### Tools & kit list (with INR estimates)

| Item | Used in | Ratio | Cost (INR, 2026 retail, volatile) | Notes / offline fallback |
|---|---|---|---|---|
| Laptop/desktop with Chrome or Edge | All year | 1:1 | School asset (refurbished ~₹15,000–20,000 if bought) | Chromebooks work for everything except Arduino upload (use Wokwi) |
| Code editor: **VS Code** (offline) | M1–M4, M8 | 1:1 | Free | Notepad++ or the browser's own DevTools console also work |
| **Revonix Playground** (teacher-managed online editor, no student login) | M1–M4 | 1:1 | Included in programme | Fallback: **JSFiddle** (works without login; do not create accounts) or local files opened in Chrome |
| **MIT App Inventor** (ai2.appinventor.mit.edu) | M5, M8 | 1:1 | Free | Sign in with the school's Workspace for Education account, or use App Inventor's no-account "revisit code" option. Keep the codes in the facilitator's register, not on the wall |
| **MIT AI2 Companion** on Android test devices | M5, M8 | 1:3 | Budget Android tablet ~₹7,000–10,000 (school-owned) | Emulator (aiStarter) on lab PCs; students' home phones only as optional homework with parent consent |
| **Arduino Uno-compatible (CH340)** + USB cable | M6–M8 | 1:2–1:3 | ~₹350–900 + ~₹100 | **Wokwi** (wokwi.com) and **Tinkercad Circuits** in the browser first, always |
| Breadboard + 40 jumper wires | M6–M8 | 1:2–1:3 | ~₹120–200 | |
| Component assortment (LEDs, 220 Ω/10 kΩ resistors, push buttons, buzzer, LDR, 10 kΩ potentiometer) | M6–M7 | 1:2–1:3 | ~₹150–250 | |
| HC-SR04 ultrasonic, DHT11, SG90 servo | M7–M8 | 1:2–1:3 | ~₹60–150 each; servo ~₹100–150 | |
| 16×2 I2C LCD | M7 | 1:2–1:3 | ~₹180–250 | |
| **Class 7 Arduino kit total** | M6–M8 | shared | **~₹1,500–1,800 per kit = ~₹600–900 per student at 1:2–1:3** | ATL schools: reuse the ATL Arduino kit |
| **Teachable Machine** (teachablemachine.withgoogle.com) | M8 | 1:1 | Free, no login needed | Objects only; no faces or classmates |
| **AI helper**: Revonix-moderated helper, or Gemini via the school's Workspace for Education | M1 S4 onward | 1:1 | Included / free with the school's Workspace | Only after parental consent is on file (see AI rules below) |
| Printed **Coder Notebook** (AI log + debug journal + trace tables) | All year | 1 each | ~₹40–60 | Digital copy in the portfolio folder |
| Projector + speakers; 2 USB pen drives per batch for backups | All year | per room | School asset; ~₹300 per drive | |

**Indicative per-student year cost beyond school assets:** about ₹700–1,000 (shared Arduino kit + notebook), plus a share of 1:3 Android test devices if the school has none.

### AI rules for Class 7: "Write it, then ask AI"

Class 7 students are mostly 12 years old. Under the DPDP Act 2023 and Rules (Nov 2025) every one of them is a child, so **verifiable parental consent must be on file before any student uses an AI tool**.

| Rule | What it means in class |
|---|---|
| **Approved tools only** | The **Revonix-moderated helper** (no stored personal data, logs reviewed by Revonix) **or Gemini via the school's Google Workspace for Education** (admin-controlled). No personal ChatGPT, Copilot, Claude.ai or Gemini consumer accounts. |
| **Write it first** | Every task starts with the student's own attempt, saved and visible. AI is opened only after "Attempt 1" exists. |
| **No AI at Predict** | In PRIMM, Predict is always pen-and-paper or verbal. AI is allowed at **Investigate** ("explain this line") and **Modify** ("suggest one change, don't write it all"). At **Make**, AI may review, not author. |
| **AI as pair programmer, not ghost-writer** | The helper explains errors and suggests **one fix at a time**. Students do not paste whole projects and ask for "the answer". |
| **Class 7 prompt formula** | **Role + Task + Constraints + Example**. *"You are a patient coding tutor. Explain why my button does nothing. Use 2 sentences. Don't write the fixed code. Here is my code: …"* |
| **Mandatory AI log** | Every AI use gets a row (see template below). It is assessed as the **Responsible AI use** rubric criterion in every project. |
| **Never type personal data into AI** | No full names, school name, phone, address, photos of people, passwords. Use your coder name. |
| **Explain-every-line check** | Any line the facilitator points to, the student must explain. If they can't, the line comes out or gets rewritten together. |

**AI log template (one row per AI use, kept in the Coder Notebook and the portfolio):**

| Date / Lesson ID | What I wrote first (Attempt 1) | My prompt (role + task + constraints + example) | What the AI said (short) | What I kept | What I changed or rejected, and why | Can I explain it now? (Y / Not yet) |
|---|---|---|---|---|---|---|

### Standards mapping summary

| Framework | Class 7 coverage |
|---|---|
| **CBSE CT&AI framework (2026–27, Classes 6–8)** | Computational thinking (decomposition, pattern recognition, abstraction, algorithms) in every unit; data (collect, store, represent) in M3, M5, M8; foundational AI concepts (learning from examples, training data, bias) in M4 and M8; responsible AI in every month via the AI log. *(Map strand names to the published handbook at cbseacademic.nic.in/ct-ai.html before sending to schools.)* |
| **CBSE skill modules (Classes 6–8)** | Supports the *Coding* and *Artificial Intelligence* skill modules; Revonix projects can be submitted as their practical evidence. |
| **NEP 2020 / NCF-SE 2023** | Coding in the Middle Stage; project-based learning; Vocational Education (Kaushal Bodh): apps and websites as *work in human services*, Arduino gadgets as *work with machines and materials*. The Arduino sprint fits the 10-day bagless period. |
| **CSTA Level 2** | 2-AP-10 (flowcharts/pseudocode), 2-AP-11 (variables), 2-AP-12 (control structures), 2-AP-13 (decomposition), 2-AP-14 (procedures with parameters), 2-AP-15 (user feedback), 2-AP-16 (attribution of reused code), 2-AP-17 (systematic testing), 2-AP-18 (team roles), 2-AP-19 (documentation), 2-DA-07/08/09 (data representation, collection, models), 2-CS-02/03 (hardware + software, troubleshooting), 2-NI-05 (cybersecurity), 2-IC-20/21/23 (impacts, bias and accessibility, trade-offs). |
| **ATL (AIM)** | Arduino module (M6–M7) and AIoT preview (M8) are ATL-kit compatible. |

### The 10-month arc (from framework §7)

| M | Month | Theme | Project / artifact | Sessions |
|---|---|---|---|---|
| M1 | Apr | Kick-off: refresh HTML/CSS, the "Write it, then ask AI" rules, AI log | JS console fortune teller | 5 |
| M2 | Jul | JavaScript Basics: variables, events, the DOM (PRIMM) | Interactive quiz page | 8 |
| M3 | Aug | Logic & Data in JS: conditionals, arrays, loops, functions | Recipe scaler or monsoon-safety checklist site | 8 |
| M4 | Sep | Review & Remix (light): code-reading drills, debugging, AI bias | Bug-hunt challenge pack | 6 |
| M5 | Oct | Apps that Remember: App Inventor lists + TinyDB + **Festival Hack** | Pocket expense tracker / festival budget app | 7 |
| M6 | Nov | Arduino Uno: Wokwi first, then hardware; digital/analog I/O; blocks → C++ | Traffic light + button/potentiometer projects | 8 |
| M7 | Dec | Sensors that React + Term 1 Showcase: ultrasonic, LDR, servo, LCD | Parking sensor or smart dustbin lid; Demo Day | 7 |
| M8 | Jan | Data Capstone: AI image classifier (Teachable Machine) in an app, or a sensor data logger | Capstone build | 8 |
| M9 | Feb | Final Showcase + Builder-7 Certification | Demo Day | 7 |
| M10 | Mar | Reflect & Level Up (light) | Portfolio + Class 8 preview | 4 |
| | | | **Total** | **68** |

### Badges for the year

Eight monthly **Skill Badges** (a student needs ≥6 of 8 for the Builder-7 certificate), plus the two term badges.

| # | Month | Skill Badge | Earned for |
|---|---|---|---|
| 1 | Apr | **Console Cadet** | A working console fortune teller + first complete AI log row |
| 2 | Jul | **DOM Dynamo** | An interactive quiz page that reacts to clicks and input |
| 3 | Aug | **Logic Weaver** | A recipe scaler or monsoon checklist site using if/else, an array, a loop and a function |
| 4 | Sep | **Bug Hunter** | A bug-hunt pack (3 planted bugs + answer key) and 5 bugs fixed with a debug journal |
| 5 | Oct | **Memory Keeper** | A festival budget app that saves data with TinyDB |
| 6 | Nov | **Circuit Coder** | Traffic light + input project on Arduino, written in C++ |
| 7 | Dec | **Sensor Scout** | A sensor-reacts gadget (parking sensor / smart dustbin lid) |
| 8 | Jan | **Data Detective** | A capstone that collects or learns from data (classifier app or data logger) |
| Term | Dec | *Showcase Star* | Presented at Term 1 Demo Day |
| Term | Feb | *Capstone Complete* | Capstone finished, oral walkthrough + live modification passed |

### Assessment summary

No percentage marks. Report cards show the **skills radar** (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship) at **Emerging / Developing / Proficient / Advanced**.

| Component | Weight | Class 7 specifics |
|---|---|---|
| Monthly project | 40% | Rubric criteria: **Function, Concept use, Creativity/Design, Process, Responsible AI use** (4 levels: Beginning / Developing / Proficient / Advanced) |
| Exit tickets / Remember Ring quizzes | 15% | Every exit ticket includes a "predict the output" item answered without AI |
| Reflection and portfolio entry | 15% | Portfolio folder per student: code files, .aia/.apk, screenshots, AI log, debug journal |
| Collaboration and digital citizenship | 10% | Pair-programming roles, Glow & Grow quality, micro-lesson tasks |
| Term capstone and showcase | 20% | Dec Demo Day and Jan–Feb capstone; 5-minute "walk me through it" + live modification |

**Lesson ID convention:** `LB-C7-M[month]-S[session]` (L = lesson, B = Builder level, C7 = Class 7).

**Every session is 70 minutes.** Standard Builder split: about 20% instruction/demo, 30% guided build, 35% independent build, 15% share/reflect. Every session opens with a 5-minute **Remember Ring** (questions from about 1, 4 and 12 weeks back; across the summer break "4 weeks back" means "last teaching month").

---

## Month 1: April. Kick-off: Hello, Coder!

| | |
|---|---|
| **Month #** | M1 (Kick-off, light) |
| **Calendar month** | April |
| **Theme** | Refresh HTML/CSS, meet the JavaScript console, learn the "Write it, then ask AI" rules and the AI log |
| **Sessions** | 5 × 70 min |
| **Driving question** | *"How do I make a computer talk back to me, and how do I use AI without letting it think for me?"* |
| **Project** | JS console fortune teller |

### Month learning outcomes
Students will be able to:
1. Rebuild a short HTML/CSS page from memory and inspect any page with browser DevTools.
2. Run JavaScript statements in the console using `console.log`, strings, numbers and `prompt`.
3. Use (and modify) a ready-made random-pick line to build a fortune teller.
4. State the five Class 7 AI rules and write one complete AI log row using the role + task + constraints + example prompt formula.
5. Explain what personal data must never go into an AI tool or onto a public page.

### Standards mapping
| Standard | How |
|---|---|
| CBSE CT&AI | Algorithms (sequence of statements); responsible AI use (AI rules, AI log) |
| CBSE skill modules | Coding (Classes 6–8): first text-based programs |
| NEP / NCF-SE 2023 | Coding in the Middle Stage; values: honesty in using AI help |
| CSTA | 2-AP-11 (variables, intro), 2-AP-16 (attribution: AI log), 2-AP-19 (comments), 2-IC-23 (public vs private information) |

### Materials & tech
- Lab PCs/laptops 1:1 with Chrome; VS Code or the Revonix Playground.
- Starter files (on the Revonix drive / pen drive): `coder-card-starter.html`, `fortune-starter.js`, `diagnostic.pdf`.
- Printed **Coder Notebook**; sticky notes (two colours for Glow & Grow).
- AI helper switched **off** until S4, and only for students whose consent form is on file.
- **Offline fallback:** everything this month runs in a local HTML file + Chrome DevTools console with no internet.

### Key vocabulary
JavaScript · console · statement · string · number · variable (preview) · `console.log` · DevTools · AI log · prompt (two meanings: the JS `prompt()` box and an AI prompt) · pseudonym / coder name

### Session plans

#### LB-C7-M1-S1: Welcome to Coder
**Objectives:** Students will be able to (1) describe what they will build in Class 7; (2) agree the class norms and safety rules; (3) complete a diagnostic showing what they remember from Class 6.

**Remember Ring (Class 6 recall):**
1. (12 wk) Which HTML tag makes the biggest heading? *(`<h1>`)*
2. (12 wk) In App Inventor, which block runs when a button is pressed? *(`when Button1.Click`)*
3. (12 wk) Name one input and one output on a micro:bit. *(e.g. button A; LED display)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | The 3 questions on the board; students answer on mini-whiteboards; quick show-me. |
| 5–15 | Hook | Facilitator demos three finished Class 7 artifacts (a quiz page, a budget app on a tablet, a Wokwi parking sensor). Ask: *"What do all three do that your Class 6 page couldn't?"* Lead them to: **they remember and decide.** |
| 15–25 | Teach | Year map poster (10 months, 8 badges). Class norms co-written (5 max). Safety: lab rules, pseudonyms on public work, consent forms (collect/check list). Each student picks a **coder name** (e.g. "PixelTiger"), never their real name. |
| 25–50 | Diagnostic (independent) | 25-min **no-AI diagnostic**, 3 parts: (A) read a short HTML/CSS snippet and draw what it shows; (B) put 6 jumbled steps of a chai-making algorithm in order and spot the missing step; (C) predict what a micro:bit block program does. New joiners do part A + B only. |
| 50–62 | Guided setup | Create portfolio folders `C7-<codername>/` with sub-folders `web/`, `apps/`, `hardware/`, `ai-log/`. Open Coder Notebook; fill page 1 "My coder profile" (coder name, what I'm proud of from Class 6, one thing I want to build). |
| 62–70 | Share & reflect | Pair share: "One thing I'm excited to build." Exit ticket. |

**Differentiation:** *Support:* new joiners get a code buddy and the Bridge Pack; diagnostic part C optional. *Stretch:* diagnostic bonus question: "Write the HTML for a link to `https://revonix.in` that says Visit".

**Common misconceptions:** "Coding class = typing fast." Stress: reading and predicting code matters more than typing. "AI will do it for us in Class 7." Not until you've written it yourself (rule preview).

**Exit ticket:** "Write your coder name and one rule from our class norms in your own words."

**Facilitator notes:** Do not collect real names on any shared or public file; the register mapping coder name → student stays with the facilitator. Mark diagnostics before S2 into three groups (Ready / Refresh / Bridge) to plan pairs. Chase missing consent forms: no AI use from S4 without one (those students use the facilitator-projected helper instead).

---

#### LB-C7-M1-S2: HTML/CSS Refresh and the DevTools X-Ray
**Objectives:** Students will be able to (1) rebuild a "Coder Card" page with HTML structure and CSS styling; (2) use DevTools Inspect to read and live-edit any page's HTML/CSS.

**Remember Ring:**
1. (1 wk) What is your coder name, and why don't we use real names on public work?
2. (4 wk, Class 6 M10) What does `<img src="cat.png" alt="A sleeping cat">` do, and who is the `alt` text for?
3. (12 wk) Which CSS property changes the background colour? *(`background-color`)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Mini-whiteboards. |
| 5–10 | Hook | Facilitator opens a news site, presses F12, changes the headline to "Class 7 Wins Cricket World Cup" live. Gasps. *"Did I hack the site?"* (No: you only changed your own copy in your browser. Refresh = gone.) |
| 10–22 | Teach (PRIMM on HTML/CSS) | **Predict:** project the snippet below; students sketch what it will look like (no running). **Run:** open it. **Investigate:** "Which line makes the corners round? What happens if you delete `display: inline-block`?" |
| 22–42 | Guided build (Modify) | Students open `coder-card-starter.html` and modify: their coder name, 3 skills, a favourite colour scheme, an avatar emoji or drawn avatar image (no photos). Facilitator circulates with the "tag check": every opening tag has a closing tag. |
| 42–60 | Independent (DevTools X-ray) | Inspect challenge cards: (1) find the font of a Revonix demo page; (2) change its button colour live; (3) find one image with no `alt` text. Record answers in Notebook. |
| 60–70 | Share & reflect | 3 volunteers show their card. Exit ticket. |

```html
<!-- coder-card-starter.html (shown at Predict) -->
<div class="card">
  <h2>PixelTiger</h2>
  <p>Class 7 Coder from Nagpur</p>
  <ul>
    <li>HTML</li>
    <li>App Inventor</li>
    <li>micro:bit</li>
  </ul>
</div>
<style>
  .card { display: inline-block; padding: 16px; border-radius: 12px;
          background-color: #fff3e0; border: 2px solid #ff9800; }
  .card h2 { color: #e65100; font-family: Verdana, sans-serif; }
</style>
```

**Differentiation:** *Support:* a fill-in-the-blanks version of the card with tags already placed. *Stretch:* add a hover effect (`.card:hover { transform: scale(1.05); }`) and explain what `:hover` means.

**Common misconceptions:** "Editing in DevTools changes the real website." It only changes your browser's copy. "CSS order doesn't matter." Later rules override earlier ones for the same selector.

**Exit ticket:** "What tool did we use to see a page's code, and what happens to your changes when you refresh?"

**Facilitator notes:** Save the Coder Card in `web/coder-card.html`: it becomes the M1 project's home page. If the lab blocks F12, use right-click → Inspect, or the Revonix Playground's built-in inspector.

---

#### LB-C7-M1-S3: Meet JavaScript in the Console
**Objectives:** Students will be able to (1) run JavaScript statements in the console; (2) tell strings and numbers apart and predict `+` results; (3) use `prompt()` to get input and `console.log` to show output.

**Remember Ring:**
1. (1 wk) What does F12 / Inspect show you?
2. (4 wk, Class 6) In App Inventor, where did you keep a number that changes, like a score? *(a global variable)*
3. (12 wk) Give the 3 parts of "input → process → output" for a micro:bit thermometer.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator types `console.log("Namaste, Class 7!")` then `2 + 2` then `"2" + "2"` in the console. Pause before the last one: *"Predict!"* |
| 10–25 | Teach: PRIMM | **Predict (paper, no AI, no running):** each student writes predicted output for the 6 lines below. **Run:** type them in. **Investigate:** "Why is line 3 different from line 2? What are the quote marks telling JavaScript?" Introduce *string* vs *number*. |
| 25–45 | Guided build (Modify) | Pairs (driver/navigator, swap every 5 min) modify the snippet: change the greeting, compute their age in days (`12 * 365`), compute how many samosas ₹100 buys at ₹15 each (`100 / 15` → 6.67, discuss `Math.floor`). |
| 45–62 | Independent (Make) | "Console calculator": use `prompt` to ask for a number of chapatis and print how many each of 4 family members gets. Hint: `Number(prompt(...))`. |
| 62–70 | Share & reflect | One surprising result each. Exit ticket. |

```js
// Predict first! Write the output of each line in your Notebook.
console.log("Hello, Coder");      // 1
console.log(5 + 3);               // 2
console.log("5" + "3");           // 3
console.log("Score: " + 10);      // 4
console.log(10 / 4);              // 5
console.log(Math.floor(10 / 4));  // 6
```
*Answers: Hello, Coder · 8 · 53 · Score: 10 · 2.5 · 2*

```js
// Make: console chapati divider
const chapatis = Number(prompt("How many chapatis are there?"));
console.log("Each of 4 people gets " + Math.floor(chapatis / 4) + " chapatis");
console.log("Left over for the dog: " + (chapatis % 4));
```

**Differentiation:** *Support:* a printed "console cheat card" with the 6 lines and a blank prediction column. *Stretch:* explain `%` (remainder) and use it to say whether a number of students can be split into equal teams of 3.

**Common misconceptions:** `"5" + "3"` is 8 (no: strings join). `prompt()` gives a number (no: always a string, hence `Number()`). Forgetting brackets: `"... " + chapatis % 4` works here but `"Total " + 2 + 3` gives "Total 23".

**Exit ticket (predict, no running):** What does `console.log("7" + 3)` show? What does `console.log(7 + 3)` show?

**Facilitator notes:** Some school browsers block `prompt()` inside the Playground preview; use the DevTools console directly. Say this script line often: *"Predict with your brain, run with the computer, investigate with your partner."* No AI this session.

---

#### LB-C7-M1-S4: Write It, Then Ask AI (+ Digital Citizenship: My Data, My Coder Name)
**Objectives:** Students will be able to (1) state the Class 7 AI rules; (2) write a role + task + constraints + example prompt; (3) complete an AI log row; (4) name personal data that must never go into an AI tool.

**Remember Ring:**
1. (1 wk) Predict: `console.log("10" + 5)`. *(105)*
2. (4 wk, Class 6) Class 6 rule: who drove the AI helper, and why? *(the facilitator; we're too young for our own accounts)*
3. (12 wk) What is one way an AI can be wrong? *(made-up facts, biased examples, outdated info)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | Facilitator shows two AI answers to "Write me a fortune-teller program": one perfect-looking, one with a hidden bug. *"If you didn't write it, could you spot the bug?"* |
| 8–23 | **Digital citizenship micro-lesson (15 min): "My Data, My Coder Name"** | See micro-lesson box below. |
| 23–33 | Teach | The 5 AI rules (poster). PRIMM + AI map: **Predict = no AI**, Investigate = "explain this line", Modify = "suggest one change", Make = review only. Prompt formula **Role + Task + Constraints + Example**. Model one live: *"You are a patient coding tutor for a Class 7 student. Explain what `Math.random()` does. Use 2 short sentences and one example. Do not write a full program."* |
| 33–48 | Guided build | Students write **Attempt 1** of a "lucky number" program themselves (below). Then, consented students open the helper and ask *one* question about a line they don't fully understand, using the formula. Non-consented students submit their prompt on a sticky note; facilitator runs 3 of them on the projector. |
| 48–60 | Independent | Fill AI log row #1 (template on the Overview page). Peer check: partner reads your log and asks "What did you change?" |
| 60–70 | Share & reflect | Two students read their prompts aloud; class rates them on the 4 parts. Exit ticket. |

```js
// Attempt 1: lucky number (written by the student BEFORE any AI use)
const luckyNumber = Math.floor(Math.random() * 10) + 1;
console.log("Your lucky number today is " + luckyNumber);
```

> **Micro-lesson: My Data, My Coder Name (15 min)**
> 1. *Sort it (5 min):* cards with data items (first name, coder name, school name, favourite colour, home address, mobile number, Aadhaar number, photo of your face, your code, your fortune-teller jokes). Pairs sort into **"OK to type into AI / put on a public page"** vs **"Never"**.
> 2. *Why (5 min):* AI tools and websites can store what you type. Under India's DPDP law you are a "child", so companies need your parent's consent to handle your data; but the safest data is data you never share. A fake "free gaming coins" AI chatbot that asks for your UPI ID or OTP is a scam, every time.
> 3. *Pledge (5 min):* each student writes their personal "never list" on the inside cover of the Coder Notebook and signs the AI pledge: *"I write it first. I don't share private data. I log every AI use. I can explain every line."*

**Differentiation:** *Support:* prompt-builder card with four blanks (Role / Task / Constraints / Example). *Stretch:* write two prompts for the same question and compare which answer is more useful, and why.

**Common misconceptions:** "Asking AI is cheating." It's not, if you write first, log it and can explain the result. "The AI remembers me, so it's my friend." It's a tool; don't share personal things. "If AI wrote it, it's correct." Test everything.

**Exit ticket:** Write one complete prompt (all 4 parts) asking the AI to explain `Math.floor`. Underline the constraint.

**Facilitator notes:** Check the consent list before the session and seat non-consented students together near the projector so the "projected helper" route is smooth and non-stigmatising. If the moderated helper is down, run the whole AI step on the projector. Keep a printed sample of a good and a weak AI log row on the wall for the year.

---

#### LB-C7-M1-S5: Fortune Teller Build and Mini Gallery Walk
**Objectives:** Students will be able to (1) build a console fortune teller by modifying the random-pick pattern; (2) give Glow & Grow feedback; (3) self-assess with the M1 rubric.

**Remember Ring:**
1. (1 wk) Say the 4 parts of the Class 7 prompt formula.
2. (1 wk) At which PRIMM step is AI never allowed? *(Predict)*
3. (12 wk) What does `alt` text do for a screen-reader user?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator runs the finished fortune teller with a funny fortune ("You will find the missing semicolon"). |
| 10–20 | Teach: PRIMM | **Predict:** "What will appear if fortunes has 4 items and pick is 2?" (Count from 0!) **Run** `fortune-starter.js`. **Investigate:** "What is `fortunes.length`? Why `Math.floor`? What if we add a 5th fortune: does any other line need to change?" (No: that's the power of `.length`.) Arrays are previewed only; we go deep in August. |
| 20–45 | Guided → independent build | Modify: their own 6+ fortunes (Indian flavour: cricket, exams, monsoon, food), a greeting with their coder name, a lucky colour pick from a second list. Optional: show the fortune on their Coder Card page (stretch). Ask AI once (Modify step) for a review: *"You are a code reviewer. Find one thing I could make clearer. Don't rewrite my code."* Log it. |
| 45–60 | Mini gallery walk | Half the class stands by screens, half rotates (swap at 7 min). Visitors leave a Glow (green sticky) and a Grow (yellow sticky). |
| 60–65 | Rubric self-check | Students tick their level per criterion on the rubric sheet; save `fortune.js` + AI log in portfolio. |
| 65–70 | Badge & close | **Console Cadet** badges awarded to those meeting the criteria; preview July: "Next we make web pages that react." |

```js
// fortune-starter.js : Revonix Console Fortune Teller
const coderName = prompt("What is your coder name?");
const fortunes = [
  "Your next bug will take only 2 minutes to fix.",
  "A hot samosa is in your near future.",
  "You will teach someone a new trick this week.",
  "Your code will run on the first try... maybe."
];
const pick = Math.floor(Math.random() * fortunes.length);
console.log("Namaste, " + coderName + "!");
console.log("Your fortune: " + fortunes[pick]);
```

**Differentiation:** *Support:* starter with 4 fortunes already present; student changes text only and adds 2. *Stretch:* make the page version: a button that shows a new fortune in a `<p>` (give them `document.getElementById("out").textContent = ...` as a single "Use" line; it's July's big topic).

**Common misconceptions:** First item is `fortunes[1]` (no: index starts at 0). Forgetting commas between strings in the list → `SyntaxError`. Using curly “smart quotes” pasted from a word processor → error.

**Exit ticket:** "If `fortunes` has 6 items, what is the biggest number `pick` can be?" *(5)*

**Facilitator notes:** Keep this session light and celebratory; it's the last session before summer. Send the **Summer Sprint** optional link (not assessed). Photograph screens, not faces, for the portfolio (photo opt-in only).

---

### Month 1 project brief: Console Fortune Teller
**Brief:** Build a JavaScript program that greets the user by coder name and gives a random fortune (and optionally a lucky number and colour). At least 6 original fortunes, family-friendly, with a comment at the top saying who wrote it (coder name) and what it does.
**Deliverables:** `fortune.js` (or `fortune.html`), screenshot of a run, AI log row(s).

**Rubric**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Program doesn't run or always shows the same fortune | Runs with help; one error left | Runs; greets by name; random fortune every time | Also handles an empty name (e.g. "Namaste, Coder!") or adds a second random list |
| **Concept use** | Can't say what `console.log` does | Explains strings vs numbers | Explains `prompt`, `console.log`, why `.length` is used | Explains `Math.random`/`Math.floor` step by step with an example number |
| **Creativity / Design** | Copied starter fortunes | 3–5 own fortunes | 6+ original, Indian-context, kind fortunes | Adds a theme (cricket oracle, exam guru) with consistent style |
| **Process** | No saved attempts | Saved final only | Saved attempt + comment header; used Glow & Grow | Changed something because of peer feedback and noted it |
| **Responsible AI use** | Used AI without a log, or before writing | Log row incomplete | Complete AI log row; wrote first; can explain the AI's suggestion | Rejected or improved an AI suggestion and explained why |

### Digital citizenship micro-lesson
"My Data, My Coder Name" (15 min) in **LB-C7-M1-S4** (see box above).

### Skill Badge: Console Cadet
Awarded when the student (1) has a working fortune teller with ≥6 own fortunes, (2) has ≥1 complete AI log row, (3) correctly answers the S5 exit ticket or explains `fortunes[pick]` orally.

### Parent update (send home after S5)
> Namaste! This April your child began Class 7 "Coder" at Revonix Labs. They wrote their first JavaScript program, a fortune teller that runs in the browser console, and learnt our rule "Write it, then ask AI": they write code first, then use an approved AI helper only to explain or review, and record every use in an AI log. Ask them to show you their fortune teller and explain one line. Over the summer there is an optional, unassessed online Summer Sprint; if you haven't returned the AI-use consent form, please do so before July.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| `prompt` box doesn't appear | Run in the DevTools console of a normal tab, not inside a sandboxed preview; check pop-up blocking. |
| `Uncaught SyntaxError: Invalid or unexpected token` | Smart quotes from Word/WhatsApp. Retype quotes in the editor. |
| `ReferenceError: coderName is not defined` | Spelling or capitals differ (`codername` vs `coderName`). JavaScript is case-sensitive. |
| Console shows old output | Clear the console (Ctrl+L) and reload the page. |
| Student has no consent form | They use the facilitator-projected helper; never a personal account. |
| Mixed ability (Class 6 grads + new joiners) | Code-buddy pairs; Bridge Pack homework; diagnostic groups. |
| Lab has no internet | All M1 work runs offline in Chrome; AI step becomes "write your prompt now, run it next session". |

---

## Month 2: July. JavaScript Basics: Pages That Talk Back

| | |
|---|---|
| **Month #** | M2 (Core unit) |
| **Calendar month** | July |
| **Theme** | Variables, events and the DOM, taught through PRIMM |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How can a web page notice what I do and answer back?"* |
| **Project** | Interactive quiz page (e.g. "Know Your India" or a subject quiz for juniors) |

### Month learning outcomes
Students will be able to:
1. Declare and update variables with `let` and `const`, and predict the result of string/number operations.
2. Select page elements with `document.getElementById` and change their text and style.
3. Attach click handlers with `addEventListener` and read user input with `.value`.
4. Use a first `if/else` (as a "Use" pattern) to check a quiz answer and keep a score.
5. Ask the AI helper to review (not write) their code and log what they kept or rejected.

### Standards mapping
| Standard | How |
|---|---|
| CBSE CT&AI | Algorithms and sequencing; abstraction (element ids as names); events as input → process → output |
| CBSE skill modules | Coding: event-driven programming in a text language |
| NEP / NCF-SE 2023 | Project-based learning; quiz built for a real audience (juniors) |
| CSTA | 2-AP-11 (variables), 2-AP-12 (control: events, first conditional), 2-AP-15 (peer feedback), 2-AP-17 (testing the quiz), 2-AP-19 (comments), 2-NI-05 (passwords & 2FA micro-lesson) |

### Materials & tech
- Laptops 1:1; VS Code or Revonix Playground; Chrome DevTools.
- Starter files: `variables-predict.js`, `dom-starter.html`, `laddoo-counter.html`, `chai-calc.html`, `quiz-starter.html`, `quiz-style.css`.
- AI helper (consented students) from S3, at Investigate/Modify only.
- Coder Notebook pages: trace table, AI log, debug journal.
- **Offline fallback:** all files run locally; the helper step can be done on the projector in a later session.

### Key vocabulary
variable · `let` / `const` · value · string · number · concatenation · template literal · DOM (Document Object Model) · element · id · `getElementById` · `textContent` · event · event listener · handler (function) · `.value` · `Number()` · `if / else` (preview) · score

### Session plans

#### LB-C7-M2-S1: Boxes With Labels (Variables)
**Objectives:** Students will be able to (1) explain a variable as a labelled box whose value can change; (2) use `let` and `const` correctly; (3) predict output when a variable is updated.

**Remember Ring:**
1. (last session, April) Predict: `console.log("4" + 4)`. *(44)*
2. (last month) What does `Math.floor(7.9)` give? *(7)*
3. (12 wk) What are the four parts of the Class 7 prompt formula?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Welcome back after summer; quick show-me boards. |
| 5–12 | Hook (unplugged) | Three shoeboxes labelled `city`, `rainDays`, `pi`. A student puts a card "Pune" in `city` and "12" in `rainDays`. Facilitator: "It rained again!", takes 12 out and puts 13 in. Then tries to change `pi`: the box is taped shut (`const`). |
| 12–27 | Teach: PRIMM | **Predict (paper, no AI):** the snippet below. **Run** in the console. **Investigate** with a partner: "Why does line 5 print 13? What happens if you write `const rainDays` instead of `let`? What if `rainDays = "12"` (with quotes) and then you add 1?" |
| 27–47 | Guided build (Modify) | Pairs change the program to describe their own city: temperature, number of school days, a `const` for the school's founding year. Compute "years since founding". Swap driver/navigator every 5 min. |
| 47–63 | Independent (Make) | "Pocket money tracker" in the console: `let pocketMoney = 200;` then subtract 3 purchases (chai ₹15, notebook ₹40, bus ₹20), printing the balance after each with a clear message. |
| 63–70 | Share & reflect | Two trace tables shown on the visualiser. Exit ticket. |

```js
// variables-predict.js : predict each console line first
let city = "Pune";
let rainDays = 12;
console.log(city + " had " + rainDays + " rainy days");
rainDays = rainDays + 1;
console.log(rainDays);
const pi = 3.14;
console.log(`Pi is about ${pi}`);
// pi = 3; // try uncommenting this. What happens?
```
*Answers: "Pune had 12 rainy days" · 13 · "Pi is about 3.14" · uncommented line → `TypeError: Assignment to constant variable.`*

**Differentiation:** *Support:* trace table pre-drawn with columns `city | rainDays | output`. *Stretch:* swap two variables' values using a third variable (`temp`), then explain why you need it.

**Common misconceptions:** `rainDays = rainDays + 1` looks "wrong in maths": in code `=` means "put into the box", not "equals". Thinking `const` only means "a fixed number": it means you can't re-point that label. Using a variable before `let` → `ReferenceError`.

**Exit ticket (no running):** `let x = 5; x = x * 2; x = x - 3; console.log(x);` What prints? *(7)*

**Facilitator notes:** The shoebox demo is worth the 7 minutes; refer back to "the boxes" all month. Re-read the AI rules poster quickly (summer forgetting). No AI this session.

---

#### LB-C7-M2-S2: Reaching Into the Page (the DOM)
**Objectives:** Students will be able to (1) describe the DOM as a family tree of page elements; (2) use `document.getElementById` and `textContent` to change text; (3) change a style with `.style`.

**Remember Ring:**
1. (1 wk) What's the difference between `let` and `const`?
2. (last month) What does DevTools Inspect show you? *(the page's live HTML/CSS)*
3. (12 wk, Class 6) What does the `id` attribute do in HTML? *(gives one element a unique name)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator's page says "Hello". After 2 seconds the heading becomes "Namaste, Coders!" and turns teal. *"No one touched the HTML file. Who changed it?"* |
| 10–25 | Teach: DOM tree + PRIMM | Draw the DOM tree of `dom-starter.html` on the board (html → body → h1, p). **Predict** what the page will show after the script runs. **Run.** **Investigate:** "What if the id in JS is `Greeting` (capital G)? What if the `<script>` moves into `<head>`?" (null → error: the element doesn't exist yet). |
| 25–45 | Guided build (Modify) | Add a `<p id="motto">` and a `<span id="city">`; change both from JS; change colour and font size (`style.fontSize = "24px"`). |
| 45–62 | Independent (Make) | "Mood board": 3 elements whose text and colours are set by JS variables at the top (`const mood = "excited"; const colour = "orange";`). Change only the variables to restyle the whole page. |
| 62–70 | Share & reflect | Exit ticket. |

```html
<!-- dom-starter.html -->
<h1 id="greeting">Hello</h1>
<p id="info">This page belongs to a Class 7 coder.</p>
<script>
  const heading = document.getElementById("greeting");
  heading.textContent = "Namaste, Coders!";
  heading.style.color = "teal";
  document.getElementById("info").textContent = "JavaScript changed me!";
</script>
```

**Differentiation:** *Support:* printed DOM tree with ids filled in; students match each JS line to a tree node. *Stretch:* use `document.querySelector(".className")` and explain how it differs from `getElementById`.

**Common misconceptions:** JS edits the `.html` file (no: it edits the page in memory; refresh reloads and re-runs). `style.font-size` (no: hyphenated CSS names become camelCase, `fontSize`). Script placed before the element → `Cannot set properties of null`.

**Exit ticket:** Write the one line that changes the text of `<h2 id="score">` to "Score: 0".

**Facilitator notes:** Teach "read the red error, find the line number" now; it saves hours later. Keep `<script>` at the end of `<body>` all month to avoid `defer` confusion.

---

#### LB-C7-M2-S3: When I Click… (Events)
**Objectives:** Students will be able to (1) attach a click listener to a button; (2) update a variable and the page inside a handler; (3) use the AI helper at the Investigate step and log it.

**Remember Ring:**
1. (1 wk) What does `textContent` change?
2. (last month) What does `Math.random()` give you? *(a decimal from 0 up to, but not including, 1)*
3. (12 wk, Class 6) In App Inventor, what kind of block is `when Button1.Click`? *(an event block)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Laddoo counter": every click adds one laddoo eaten. Facilitator clicks 5 times. *"How does the page know?"* Link to App Inventor's event blocks: same idea, now in text. |
| 10–25 | Teach: PRIMM | **Predict (no AI):** "After 3 clicks, what does the page say?" **Run.** **Investigate:** first in pairs, then consented students ask the helper: *"You are a tutor for a Class 7 student. Explain what `addEventListener` does in this code in 3 sentences. Don't change my code."* Log it. |
| 25–45 | Guided build (Modify) | Add a "Reset" button that sets laddoos back to 0. Add a fun message: "Laddoos eaten: 3 (Mummy is watching!)". |
| 45–62 | Independent (Make) | "Cricket scoreboard": buttons for +1, +4, +6 and Wicket; shows runs and wickets. |
| 62–70 | Share & reflect | Two scoreboards demoed. Exit ticket. |

```html
<!-- laddoo-counter.html -->
<button id="eatBtn">Eat a laddoo</button>
<p id="count">Laddoos eaten: 0</p>
<script>
  let laddoos = 0;
  const btn = document.getElementById("eatBtn");
  const out = document.getElementById("count");

  btn.addEventListener("click", function () {
    laddoos = laddoos + 1;
    out.textContent = "Laddoos eaten: " + laddoos;
  });
</script>
```

**Differentiation:** *Support:* scoreboard starter with the +1 button already wired; copy the pattern for +4 and +6. *Stretch:* add a "balls bowled" counter and show overs as `Math.floor(balls / 6) + "." + (balls % 6)`.

**Common misconceptions:** Putting `let laddoos = 0;` inside the handler, so it resets every click (a great Investigate question). Writing `addEventListener("click", update())` with brackets, which runs it once immediately instead of on click. Using `"onclick"` as the event name instead of `"click"`.

**Exit ticket (predict):** If `let laddoos = 0;` moves inside the function, what will the page show after 5 clicks? *(Laddoos eaten: 1)*

**Facilitator notes:** First live AI use this month: students write the prompt in the Notebook first, then type it. Read AI responses over shoulders; if the helper wrote full code, model rejecting it ("Thanks, but I asked for an explanation"). Non-consented students: projected helper.

---

#### LB-C7-M2-S4: Reading Input (+ Digital Citizenship: Strong Passwords & 2FA)
**Objectives:** Students will be able to (1) read text from an input box with `.value`; (2) convert it with `Number()`; (3) build a template-literal message; (4) explain what makes a strong password and why 2FA helps.

**Remember Ring:**
1. (1 wk) Why doesn't `let count = 0` go inside the click function?
2. (last month) What is a coder name and where do we use it?
3. (12 wk) Predict: `console.log(10 % 3)`. *(1)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | Facilitator's "chai calculator": type 3 cups → "3 cups cost ₹36". Then a version that adds a ₹10 delivery fee the wrong way shows "₹3610". *"What went wrong?"* |
| 8–23 | **Digital citizenship micro-lesson (15 min): "Passwords & 2FA"** | See box below. |
| 23–33 | Teach: PRIMM | **Predict:** what shows for input 2? **Run**, **Investigate:** remove `Number()` and multiply (still works: why?). Then add the delivery fee with `+ 10` without `Number()` (string join bug → "2410"). |
| 33–48 | Guided build (Modify) | Add a second input for price per cup; show the total in a template literal. Handle empty input with a given Use pattern: `if (cups <= 0) { ... "Please enter a number of cups" ... }`. |
| 48–63 | Independent (Make) | Choose one: auto-rickshaw fare calculator (₹30 for the first 1.5 km + ₹15 per km after; formula hint given), or "plant water planner" (litres per week for 5 pots). |
| 63–70 | Share & reflect | Exit ticket. |

```html
<!-- chai-calc.html -->
<input id="cups" type="number" placeholder="How many cups?">
<button id="calcBtn">Calculate</button>
<p id="result"></p>
<script>
  const price = 12;
  document.getElementById("calcBtn").addEventListener("click", function () {
    const cups = Number(document.getElementById("cups").value);
    const total = cups * price;
    document.getElementById("result").textContent = `${cups} cups cost ₹${total}`;
  });
</script>
```

> **Micro-lesson: Strong Passwords & 2FA (15 min)**
> 1. *Password Ladder (5 min):* rank 6 passwords from weakest to strongest: `123456`, `rohan2013`, `Rohan@2013`, `mumbai`, `Tr0ub4dor`, `purple-tiffin-kite-42`. Reveal: long passphrases of random words beat short "clever" ones; never use your name, birthday or city.
> 2. *2FA explained (5 min):* 2FA = something you know (password) + something you have (an OTP on a parent's phone). **Never share an OTP with anyone, even someone claiming to be from the bank, the school or a game company.**
> 3. *Code link (5 min):* students write (pseudocode only) a "password strength checker" rule list: length ≥ 12? has a number? isn't your name? They'll build it in August with if/else. Rule: never type a real password into any practice program.

**Differentiation:** *Support:* fill-the-gap template literal `${___} cups cost ₹${___}` inside backticks. *Stretch:* add a `<select>` for chai type (cutting ₹8, masala ₹15) and read its `.value`.

**Common misconceptions:** `.value` returns a number for `type="number"` inputs (no: it's still a string). Template literals need backticks, not quotes. `NaN` is "an error" (it's a value meaning "Not a Number").

**Exit ticket:** What does `"5" * 2` give? What does `"5" + 2` give? Why are they different? *(10; "52"; `*` converts to a number, `+` joins strings)*

**Facilitator notes:** The ₹ symbol needs a UTF-8 file; add `<meta charset="UTF-8">` in the head if it shows as junk. The auto-fare formula shows who can decompose; don't give the answer too fast.

---

#### LB-C7-M2-S5: Quiz Design and the First "If"
**Objectives:** Students will be able to (1) plan a 5-question quiz for a real audience; (2) use an `if/else` pattern to check an answer and update a score; (3) find and fix a double-scoring bug.

**Remember Ring:**
1. (1 wk) Why do we wrap `.value` in `Number()`?
2. (1 wk) What does 2FA add to a password?
3. (last month) What does the AI log column "What I changed or rejected" record?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook / brief | Project brief: build a 5-question interactive quiz for Class 4 students (topics: Indian states & capitals, monsoon facts, a school subject, cricket, local history). Who is it for? What should a 9-year-old feel? |
| 12–22 | Plan (unplugged) | Paper storyboard: questions, answers, feedback messages, score display. Decompose "What happens when the user clicks Check?" into numbered steps. |
| 22–35 | Teach: PRIMM | **Predict** the quiz-starter for input "jaipur" and "Jaipur " (with a space). **Run.** **Investigate:** "What do `.trim()` and `.toLowerCase()` do? Click Check 3 times with the right answer: what happens to the score?" (Bug: score 3!) |
| 35–50 | Guided build (Modify) | Fix the double-scoring bug by disabling the button after checking (`q1Btn.disabled = true;`). Add question 2 by copying the pattern and changing ids. |
| 50–64 | Independent (Make) | Start own quiz file from the storyboard: at least 2 questions working. |
| 64–70 | Share & reflect | Exit ticket. |

```html
<!-- quiz-starter.html : question 1 -->
<p>Q1. What is the capital of Rajasthan?</p>
<input id="q1" placeholder="Type your answer">
<button id="q1Btn">Check</button>
<p id="q1Feedback"></p>
<h3 id="score">Score: 0</h3>
<script>
  let score = 0;
  const q1Btn = document.getElementById("q1Btn");
  q1Btn.addEventListener("click", function () {
    const answer = document.getElementById("q1").value.trim().toLowerCase();
    if (answer === "jaipur") {
      score = score + 1;
      document.getElementById("q1Feedback").textContent = "Correct! Well done.";
    } else {
      document.getElementById("q1Feedback").textContent = "Not quite. It's Jaipur.";
    }
    document.getElementById("score").textContent = "Score: " + score;
    // q1Btn.disabled = true;   // Modify step: what does this fix?
  });
</script>
```

**Differentiation:** *Support:* quiz template with 5 question blocks and ids pre-written; student edits text and answers. *Stretch:* accept two correct spellings (`"bengaluru"` or `"bangalore"`) using `||` (a preview of August).

**Common misconceptions:** `=` vs `===` inside `if` (assigns instead of compares). Thinking "Jaipur" and "jaipur" are equal to the computer. Copying question blocks but forgetting to change every id → the Q2 button updates Q1's feedback.

**Exit ticket (predict):** Input is `"  JAIPUR "`. After `.trim().toLowerCase()`, what is `answer`? Is it marked correct? *("jaipur"; yes)*

**Facilitator notes:** This `if` is a *Use* pattern; promise "In August you'll become masters of if." Keep storyboards for the portfolio (process evidence). No AI at storyboarding: ideas must be the students' own.

---

#### LB-C7-M2-S6: Build Sprint: Multiple Choice, Style and Peer Test
**Objectives:** Students will be able to (1) build multiple-choice questions with buttons; (2) change appearance with `classList.add`; (3) run a mid-point peer test.

**Remember Ring:**
1. (1 wk) What does `.trim()` remove?
2. (1 wk) Why did the score go up 3 times, and how did we fix it?
3. (last month) In the console, what do `"7" + 3` and `7 + 3` give? *("73", 10)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator's MCQ: clicking the right option turns it green, a wrong one turns red. *"Colour is feedback. How did JS paint it?"* |
| 10–22 | Teach: PRIMM | **Predict** what happens on clicking option B. **Run.** **Investigate:** "Where is the green defined: JS or CSS? How is `classList.add` different from `style.backgroundColor`?" Keeping looks in CSS is cleaner. |
| 22–40 | Guided build (Modify) | Add one MCQ to own quiz using the pattern; add `.correct` / `.wrong` CSS. |
| 40–55 | Independent build | Complete questions 3–5 (mix of typed and MCQ). |
| 55–65 | **Mid-point peer test** | Partner plays the quiz and fills a "tester card": Did every button work? Any typos? Could you cheat the score? One Glow, one Grow. |
| 65–70 | Reflect | Students write one fix from the tester card into the debug journal. Exit ticket. |

```html
<p>Q3. Which river is called the "Sorrow of Bihar"?</p>
<button class="opt" id="q3a">Ganga</button>
<button class="opt" id="q3b">Kosi</button>
<button class="opt" id="q3c">Yamuna</button>
<style>
  .correct { background-color: #c8f7c5; }
  .wrong   { background-color: #ffcdd2; }
</style>
<script>
  // uses the `score` variable and #score element from Q1
  document.getElementById("q3b").addEventListener("click", function () {
    this.classList.add("correct");
    score = score + 1;
    document.getElementById("score").textContent = "Score: " + score;
  });
  document.getElementById("q3a").addEventListener("click", function () {
    this.classList.add("wrong");
  });
  document.getElementById("q3c").addEventListener("click", function () {
    this.classList.add("wrong");
  });
</script>
```

**Differentiation:** *Support:* a facilitator-chosen "quiz buddy"; 3 questions minimum is acceptable. *Stretch:* disable all three options after any click so the score can't be farmed; notice how much copying there is and write in the Notebook: "How could I avoid repeating myself?" (sets up functions in August).

**Common misconceptions:** `this` always means the page (here it means the clicked button). Adding a class with a dot: `classList.add(".correct")` (no dot needed). Not noticing that clicking Kosi 5 times gives 5 points: that's the stretch bug.

**Exit ticket:** Name one bug your tester found and how you will fix it.

**Facilitator notes:** The "could you cheat the score?" question builds a testing mindset (2-AP-17). Expect lots of id mismatches; teach "check the console first".

---

#### LB-C7-M2-S7: Polish, Test and Ask AI for a Review
**Objectives:** Students will be able to (1) test their quiz against a checklist; (2) request and evaluate an AI code review using the prompt formula; (3) add comments explaining their code.

**Remember Ring:**
1. (1 wk) What's the difference between `classList.add("correct")` and `style.backgroundColor = "green"`?
2. (4 wk) Where should a `<script>` go so the elements already exist? *(end of body)*
3. (12 wk) Name one piece of data you never type into an AI.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator shows an AI review that says "Your code is perfect!" on a quiz with an obvious bug. *"Is the AI always right?"* |
| 10–20 | Teach | Testing checklist (below). Model a good review prompt: *"You are a friendly code reviewer for a Class 7 student. Here is my quiz code. List up to 3 problems, most important first. Explain each in one sentence. Do not rewrite the code."* |
| 20–40 | Guided | Run the checklist and fix issues. Then consented students ask the helper for a review (others: facilitator projects 3 anonymised reviews). For each AI point: Agree / Disagree / Not sure, with a reason. Log it. |
| 40–60 | Independent | Fix accepted points; add comments (`// checks Q3 and adds to score`); add a final "Your result" message using a given Use pattern (`if (score >= 4) { ... } else { ... }`). |
| 60–70 | Share & reflect | Pairs swap for the "explain any line" challenge: partner points at 3 lines, owner explains. Exit ticket. |

**Testing checklist:** every button responds · score can't increase twice for one question · typed answers work with capitals and spaces · no console errors · readable at phone width (DevTools device mode) · every image has `alt` text · no personal data on the page.

**Differentiation:** *Support:* facilitator runs a small-group review with 3–4 students instead of the AI step. *Stretch:* add a "Try again" button that resets the score and all feedback.

**Common misconceptions:** "If AI found no bugs, there are none." "Comments slow the program down" (the computer ignores them). "AI review means AI fixes it."

**Exit ticket:** Write one AI suggestion you **rejected or changed**, and why. (If none, write one you accepted and explain the line.)

**Facilitator notes:** Spot-check 5 AI logs for honesty; praise good rejections loudly. Files saved in `web/quiz/`.

---

#### LB-C7-M2-S8: Quiz Showcase, Gallery Walk and Badge
**Objectives:** Students will be able to (1) present their quiz and explain one piece of code; (2) give and receive Glow & Grow feedback; (3) self-assess against the rubric.

**Remember Ring:**
1. (1 wk) Name 3 items on our testing checklist.
2. (4 wk) Predict: `let a = 2; a = a + 3; console.log("a is " + a)`. *(a is 5)*
3. (12 wk) What does `fortunes.length` tell you?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–15 | Prep | Final save; open quiz full-screen; write a 3-line "maker's note" card (who it's for, favourite feature, one thing I'd add). |
| 15–40 | Gallery walk | Half-and-half rotation. Visitors play each quiz and leave Glow (green) + Grow (yellow) stickies. If possible invite 4–6 Class 4 students for 10 minutes as real testers. |
| 40–50 | Explain-a-line check | Facilitator visits each student: "Explain this line" (1 minute each); recorded on the rubric. |
| 50–60 | Self-assessment + portfolio | Rubric self-assessment; portfolio entry: screenshot, code, AI log, tester card, one Glow and one Grow. |
| 60–66 | Badges | **DOM Dynamo** awarded. |
| 66–70 | Reflect | "What's one thing your page can't do yet that you wish it could?" Collect answers ("handle lots of questions without copy-paste", "decide more things") → August. |

**Differentiation:** *Support:* feedback sentence starters ("I liked how…", "It would be even better if…"). *Stretch:* add a timer or progress bar before the walk.

**Common misconceptions:** Feedback = only praise. Model a useful, kind Grow.

**Exit ticket:** The reflection question above.

**Facilitator notes:** Junior testers make this memorable; arrange with the school a week ahead. No photos of students without opt-in; photograph screens.

---

### Month 2 project brief: Interactive Quiz Page
**Brief:** Build a 5-question quiz web page for a younger audience. It must use variables, at least one click event, typed input for at least one question, DOM updates, a score that can't be farmed, and a final message. Include comments and a header comment (coder name, date, purpose).
**Deliverables:** `quiz.html` (+ CSS), storyboard photo, tester card, AI log rows.

**Rubric**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Fewer than 3 questions work | 3–4 work; score has bugs | 5 questions work; score correct and can't be farmed | Also reset/try-again or progress display; no console errors |
| **Concept use** | Can't explain variables or events | Explains variables or events, not both | Explains `let`, `getElementById`, `addEventListener`, `.value` in own words | Explains why `let score` sits outside the handler and why `Number()`/`.trim()` are needed |
| **Creativity / Design** | Plain, hard to read | Some styling | Clear, readable, colour feedback, suits the audience | Designed for juniors: big buttons, friendly feedback, accessible contrast |
| **Process** | No storyboard or tests | Storyboard or tester card | Storyboard + tester card + at least one recorded fix | Several test→fix cycles in debug journal; acted on junior testers' feedback |
| **Responsible AI use** | AI used without a log, or code not explainable | Log incomplete | Complete log; review prompt follows the formula; can explain every line | Rejected or modified AI suggestions with clear reasons |

### Digital citizenship micro-lesson
"Strong Passwords & 2FA" (15 min) in **LB-C7-M2-S4** (see box above).

### Skill Badge: DOM Dynamo
Awarded when the quiz reaches **Proficient** on Function and Concept use, the student passes the explain-a-line check, and has at least one complete AI log row for the project.

### Parent update (send home after S8)
> This month your child learnt JavaScript basics: variables, buttons that respond to clicks, and pages that change themselves. They built an interactive quiz for younger students and tested it with real users. They also learnt why long passphrases and two-factor authentication matter; please remind them never to share an OTP with anyone. Ask them to play their quiz with you and explain how the score is kept.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| `Cannot read properties of null (reading 'addEventListener')` | The id in JS doesn't match the HTML, or the script runs before the element exists. Check spelling/case; move the script to the end of body. |
| Button does nothing, no error | Handler attached to the wrong element, or `addEventListener("click", fn())` with brackets. |
| Score shows `01` or `011` | Score became a string, or a value was read from `.value` without `Number()`. |
| `₹` shows as `â‚¹` | Add `<meta charset="UTF-8">`; save the file as UTF-8. |
| Page doesn't update after editing | Save, then hard-refresh (Ctrl+Shift+R). |
| AI helper writes the whole quiz | Re-teach the constraint "Don't write the code"; student logs it as rejected. Report repeat issues to Revonix (moderated helper settings). |
| Copy-paste chaos with ids | Use a naming pattern (`q1`, `q1Btn`, `q1Feedback`) and find-and-replace per copy. |

---

## Month 3: August. Logic & Data in JavaScript: Pages That Decide

| | |
|---|---|
| **Month #** | M3 (Core unit) |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How can a page make decisions and handle a whole list of things without me copy-pasting?"* |
| **Project** | Monsoon-Safety Checklist site **or** Recipe Scaler (student's choice) |

### Month learning outcomes
1. Write `if / else if / else` with comparison and logical operators (`===`, `<`, `&&`, `||`, `!`) to make a page decide.
2. Store a list in an array, read it by index and `.length`, and use `push`.
3. Use a `for` loop to build page content from an array, and wrap repeated logic in a function with a parameter and a return value.

### Standards mapping
- **CBSE CT&AI:** conditional logic, iteration, decomposition into functions, data as lists.
- **CSTA:** 2-AP-12 (control structures), 2-AP-13 (decomposition into functions), 2-AP-14 (abstraction via parameters), 2-AP-10 (algorithms with lists), 2-AP-17 (testing).

### Materials & tech
Laptops 1:1; VS Code or Revonix Playground; starter files `decide-starter.html`, `array-starter.js`, `checklist-starter.html`, `scaler-starter.html`; printed trace tables; AI helper at Investigate/Modify only. Offline: all files run locally. No cost beyond the Coder Notebook.

### Key vocabulary
condition · boolean · comparison operator · `===` · `&&` / `||` / `!` · `else if` · array · index · `.length` · `push` · loop · `for` · iteration · function · parameter · argument · `return`

### Digital citizenship micro-lesson (S3, 12 min): "Is This Safety Tip True?"
Show a forwarded monsoon WhatsApp message ("drink this to avoid dengue"). Students check it with the 3-question test: Who made it? Can I find it on a second trusted source (NDMA, health ministry, school nurse)? What do they want me to do or share? Rule for the checklist site: every safety item must cite a trusted source in a comment.

### Skill Badge: **Logic Weaver**
Awarded for a site that uses an `if/else`, an array, a `for` loop and a function, all explained by the student, plus one complete AI log row.

### Parent update (send home after S8)
> This month your child learnt how a web page makes decisions and handles lists, using conditions, arrays, loops and functions. They built either a monsoon-safety checklist or a recipe scaler. Ask them to scale a family recipe for 6 people and explain what the code does. We also practised checking whether a forwarded "health tip" is true before sharing it.

### Facilitator tips & troubleshooting
- `=` used instead of `===` in a condition: the condition always runs. Read it aloud as "is equal to".
- Off-by-one in loops (`i <= arr.length` gives `undefined`): trace the last iteration on paper.
- Function runs but shows nothing: it computes but has no `return`, or the returned value is never put on the page.

### Session plans
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-M3-S1 | Write an `if/else` that compares values | 0-5 Remember Ring; 5-15 Predict: `if (rain > 50) {...}` traced on paper; 15-25 Run `decide-starter` and Investigate with DevTools; 25-40 Modify: umbrella advisor (`rain`, `temp`); 40-60 Make: "Can we play outside?" page reading a number input; 60-66 AI review of the code (review, don't write); 66-70 log + exit | *Support:* sentence frame "If ___ then ___ otherwise ___". *Stretch:* nested decision | Write the condition: "marks are 90 or more". |
| LB-C7-M3-S2 | Combine conditions with `else if`, `&&`, `||` | 0-5 RR; 5-15 Predict grade-band code; 15-25 Run + Investigate (does order matter?); 25-40 Modify: add a "Distinction" band; 40-60 Make: monsoon alert level (green/yellow/orange/red) from rainfall + river level; 60-66 swap and break each other's thresholds; 66-70 exit | *Support:* truth-table card. *Stretch:* use `!`. | Does `rain > 50 && wind > 40` need both? Explain. |
| LB-C7-M3-S3 | Store and read a list in an array | 0-5 RR; 5-17 Predict `items[1]`, `items.length`; 17-27 Run + Investigate (index starts at 0); 27-42 Modify: `push` a new item; 42-54 Digital citizenship "Is This Safety Tip True?"; 54-66 Make: `emergencyKit` array of 8 items printed to the console; 66-70 exit | *Support:* index-box drawing. *Stretch:* `pop`, `includes`. | What is `kit[0]` and `kit.length` for a 5-item array? |
| LB-C7-M3-S4 | Use a `for` loop to put a whole list on the page | 0-5 RR; 5-15 Predict loop output; 15-25 Run + Investigate (what changes each time?); 25-40 Modify: count down from 5, then list kit items as `<li>`; 40-62 Make: checklist page with a checkbox per item built by a loop (`createElement`, `appendChild`); 62-66 AI review; 66-70 exit | *Support:* partially filled loop. *Stretch:* running total of weights. | Why is `i < arr.length` safer than `i < 8`? |
| LB-C7-M3-S5 | Wrap logic in functions with parameters and `return` | 0-5 RR; 5-15 Predict `scale(2, 3)`; 15-25 Run + Investigate; 25-40 Modify: `scaleRecipe(qty, people)` returns a number; 40-60 Make: use it in a loop over an ingredients array; 60-66 AI review; 66-70 exit | *Support:* function-machine diagram (in/out). *Stretch:* default parameter. | Name the parameter and the returned value in your function. |
| LB-C7-M3-S6 | Plan and start the project | 0-5 RR; 5-20 Choose project; storyboard + "inputs / decisions / lists / functions" table; 20-60 Build sprint: core array + loop on the page; 60-66 Stand-up + peer check; 66-70 exit | *Support:* starter file. *Stretch:* "reset" button. | One thing working, one thing blocked. |
| LB-C7-M3-S7 | Add decisions, test, and ask AI to review | 0-5 RR; 5-45 Build: decision logic and a function; 45-58 Test with 3 cases (normal, edge, silly) in a table; 58-66 Ask AI to review (review formula); log kept/rejected; 66-70 exit | *Support:* test-case card. *Stretch:* validation for empty input. | Which test case broke your code first? |
| LB-C7-M3-S8 | Show, explain and reflect | 0-5 RR; 5-15 final save + maker's note; 15-40 gallery walk with Glow/Grow; 40-50 explain-a-line check; 50-60 self-assessment + portfolio entry; 60-66 award **Logic Weaver**; 66-70 reflection ("What data would you like to keep after refresh?" feeds Month 5) | *Support:* feedback starters. *Stretch:* add a feature before the walk. | The reflection question. |

### Month 3 project brief: Monsoon-Safety Checklist or Recipe Scaler
**Brief:** Build a site for a real user (family, neighbours or juniors). It must hold its items in an array, display them with a loop, make at least one decision with `if/else if/else`, and use at least one function with a parameter and a return. Include a header comment, comments on tricky lines, and a source comment for any safety fact.
**Deliverables:** HTML/JS files, storyboard, test-case table, AI log rows.

### Month 3 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Runs partly; no list or no decision | List or decision works, not both | Array + loop + decision + function all work | Handles bad input; no console errors |
| **Concept use** | Can't explain array or loop | Explains one | Explains index, loop, parameter, return in own words | Explains and fixes a deliberately introduced off-by-one |
| **Design** | Hard to read | Some styling | Clear, readable, fits the user | Accessible (contrast, big text, regional-language labels) |
| **Process** | No tests | Few tests | Storyboard + 3-case test table + one fix | Test table drives several recorded fixes |
| **Responsible AI use** | No log or can't explain code | Partial log | Complete log; review prompt follows the formula | Rejects or edits AI advice with reasons; sources safety facts independently |

---

## Month 4: September. Review & Remix: Reading, Debugging and Spotting Bias

| | |
|---|---|
| **Month #** | M4 (Light unit) |
| **Sessions** | 6 × 70 min |
| **Driving question** | *"How do good coders read other people's code, find what's broken, and know when an answer can't be trusted?"* |
| **Project** | Bug-Hunt Challenge Pack (3 planted bugs + answer key) |

### Month learning outcomes
1. Read unfamiliar JavaScript, trace it on paper and predict its output.
2. Find and fix syntax, runtime and logic bugs using the console, `console.log` and a debug journal.
3. Spot a biased or wrong AI answer and describe how to check it.

### Standards mapping
- **CBSE CT&AI:** debugging, testing, ethical use of AI, bias in data.
- **CSTA:** 2-AP-17 (systematic testing), 2-AP-18 (debugging), 2-AP-19 (documentation), 2-IC-20 and 2-IC-23 (bias, equity and impact of computing).

### Materials & tech
Laptops 1:1; `bug-drill-1..5.js` starter bugs (facilitator-prepared); students' own Month 2-3 work; printed debug journal; AI helper (S4). Offline: all drills are local files. No extra cost.

### Key vocabulary
bug · syntax error · runtime error · logic error · trace table · `console.log` · rubber-duck debugging · remix · attribution · bias · stereotype

### Digital citizenship micro-lesson (S4, 20 min): "Can the AI Be Unfair?"
Ask the helper to describe a doctor, a nurse and a coder. Compare answers across the class. Discuss where the pattern came from (training data). Three habits: ask for more than one example, check with a trusted person, and write "not sure" in your log when an answer feels off.

### Skill Badge: **Bug Hunter**
Awarded for a pack with 3 planted bugs plus answer key, and 5 bugs fixed with a debug journal (symptom, guess, test, fix).

### Parent update (send home after S6)
> This month your child practised reading other people's code and finding bugs, a skill real programmers use daily. They built a "bug-hunt" challenge for classmates and discussed why an AI answer can be unfair or wrong. Ask them to describe one bug they found and how they proved it was fixed.

### Facilitator tips & troubleshooting
- Students "fix" by rewriting everything: require a one-line symptom and one test before touching code.
- Planted bug too obvious or impossible: use the 3-level ladder (typo / wrong variable / wrong logic).
- Students skip the journal: it is part of the badge; give 5 minutes at the end of every session.

### Session plans
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-M4-S1 | Read and trace unfamiliar code | 0-5 Remember Ring; 5-20 Code-reading drill: 6 short snippets on cards, predict first, then trace; 20-40 Trace table for a nested loop and a function; 40-60 Remix: take a classmate's Month 3 page, add one feature with an attribution comment; 60-66 compare predictions; 66-70 exit | *Support:* annotated snippet. *Stretch:* snippet with a callback. | Predict this output and show your trace. |
| LB-C7-M4-S2 | Use the 4-step debug routine | 0-5 RR; 5-15 Demo: Read the error, Reproduce, Isolate (`console.log`), Fix and retest; 15-45 Hunt bugs in `bug-drill-1..3` (syntax, runtime); 45-60 Rubber-duck pairs; debug journal rows; 60-66 AI helper only to explain an error message; 66-70 exit | *Support:* error-message decoder card. *Stretch:* find a bug without the error. | Write the 4 steps in order. |
| LB-C7-M4-S3 | Find logic bugs | 0-5 RR; 5-15 Logic bug demo (`>` vs `>=`, wrong variable); 15-45 Drills 4-5: code runs but gives the wrong answer; use test cases; 45-60 Plant 3 bugs in a copy of own code, one of each kind; 60-66 plan the answer key; 66-70 exit | *Support:* bug-type checklist. *Stretch:* a bug that shows up for one input only. | Why is a logic bug harder than a syntax error? |
| LB-C7-M4-S4 | Question AI answers and check for bias | 0-5 RR; 5-25 Digital citizenship: "Can the AI Be Unfair?"; 25-40 Give the helper your buggy code and ask for a review; mark what it got right, wrong, or missed; 40-60 AI-vs-human: compare helper's fix with your own, test both; 60-66 log kept/changed/rejected; 66-70 exit | *Support:* judge-the-answer card. *Stretch:* write a better prompt and compare. | Name one way you can check an AI answer. |
| LB-C7-M4-S5 | Build the Bug-Hunt Pack | 0-5 RR; 5-15 Pack spec (3 bugs, hints in 3 levels, answer key); 15-55 Build and test: the pack must run with bugs and with the answer key applied; 55-66 swap packs; solver notes the first thing they tried; 66-70 exit | *Support:* pack template. *Stretch:* add a scoring sheet. | Which hint level did your partner need? |
| LB-C7-M4-S6 | Share, fix and celebrate | 0-5 RR; 5-35 Bug-hunt swap-meet, 3 rounds of 10 min; 35-50 Authors fix pack issues found by solvers; 50-60 Self-assessment + portfolio entry; 60-66 award **Bug Hunter**; 66-70 reflect ("What bug taught me most?") and preview App Inventor | *Support:* hint ladder. *Stretch:* run a "hint-free" round. | The reflection question. |

### Month 4 project brief: Bug-Hunt Challenge Pack
**Brief:** Make a small program (from your own work) with 3 planted bugs of different kinds, 3-level hints and an answer key. Another student must find the bugs. Keep a debug journal with at least 5 of your own real bugs fixed this month.
**Deliverables:** pack files, answer key, debug journal, AI log rows.

### Month 4 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Pack doesn't run | Runs; bugs unclear | 3 clear bugs; fixed version works | Bugs span all 3 kinds; solver can't find them from errors alone |
| **Concept use** | Can't name bug types | Names types | Explains each bug and why it happens | Predicts which bug a beginner will miss and why |
| **Design** | No hints or key | Key only | 3-level hints + key + short instructions | Instructions friendly enough for a junior to follow |
| **Process** | No journal | Journal under 3 rows | 5 journal rows with symptom, test, fix | Journal shows changed hypotheses, not just fixes |
| **Responsible AI use** | AI fix pasted without test | Log partial | Tests AI fixes; log complete | Finds and documents an AI mistake or bias |

---

## Month 5: October. Apps That Remember: Lists, TinyDB and Festival Hack

| | |
|---|---|
| **Month #** | M5 (Core unit) |
| **Sessions** | 7 × 70 min |
| **Driving question** | *"How can an app keep my data after I close it?"* |
| **Project** | Pocket Expense Tracker / Festival Budget App (**Festival Hack**) |

### Month learning outcomes
1. Build an App Inventor app with variables, lists and event blocks, linking each to its JavaScript idea.
2. Save and load data with TinyDB, and explain why saved data has tags.
3. Plan, build and test a festival budget app with a real user, with an AI log.

### Standards mapping
- **CBSE CT&AI:** data storage, lists, apps as input-process-output; project-based learning.
- **CSTA:** 2-AP-11 (variables and lists), 2-AP-12 (events and control), 2-AP-17 (testing), 2-DA-08 (collecting and storing data), 2-NI-04 (security and privacy).

### Materials & tech
MIT App Inventor via school Workspace account; AI2 Companion on school Android tablets (1:3, ~₹7,000-10,000 each, school-owned) or emulator; starter `.aia` files `list-starter`, `tinydb-starter`, `budget-starter`; planning cards. Offline fallback: paper-block "Human App Inventor" and facilitator demo on the projector.

### Key vocabulary
block · screen · component · property · event · variable · list · index · `TinyDB` · tag · value · persistence · `Screen.Initialize`

### Digital citizenship micro-lesson (S4, 15 min): "Money Apps and Permissions"
Look at a mock permission screen and a fake "festival cashback" message. Class rules: apps ask for the least access they need; never share an OTP, UPI PIN or card details; a prize that asks for money first is a scam. Their expense app stores numbers only, with no names, contacts or real bank details.

### Skill Badge: **Memory Keeper**
Awarded for a festival budget app that adds items to a list, shows a total, saves with TinyDB, and still shows the data after closing and reopening the app.

### Parent update (send home after S7)
> This month your child built a phone app with MIT App Inventor that remembers things, a small festival budget tracker. They learnt how apps store data and why we never share OTPs or UPI PINs. Ask them to show you the app and explain why the numbers are still there after closing it. Please use small or pretend numbers; no real bank details should go into the app.

### Facilitator tips & troubleshooting
- Data vanishes on reopen: `TinyDB.GetValue` missing in `Screen.Initialize`, or the tag doesn't match exactly (spelling and case).
- List shows as one line: `ListView.Elements` was set to text, not a list.
- Total is wrong: text joined instead of added, or the amount box is empty; check `is number?` before adding.

### Session plans
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-M5-S1 | Connect blocks to the JS ideas | 0-5 Remember Ring; 5-20 Tour: Designer vs Blocks; 20-35 Predict/Run: "Diya Counter" button + label, compared with JS `addEventListener`; 35-55 Make: counter with variable `count`; 55-66 table "block <-> JS line"; 66-70 exit | *Support:* labelled screenshot. *Stretch:* reset button. | Match `when Button.Click` to its JavaScript. |
| LB-C7-M5-S2 | Use lists | 0-5 RR; 5-15 Predict list-block results; 15-30 Run `list-starter`; 30-50 Make: "Add item" to a list shown in a ListView; 50-60 total with a `for each item` block; 60-66 AI review of a block screenshot; 66-70 exit | *Support:* block cheat sheet. *Stretch:* delete an item. | What is the index of the first item? |
| LB-C7-M5-S3 | Save and load with TinyDB | 0-5 RR; 5-15 Predict: close and reopen the counter app (is data lost?); 15-30 Run `tinydb-starter`; 30-55 Make: `StoreValue` on change, `GetValue` in `Initialize`; 55-66 test close/reopen; log; 66-70 exit | *Support:* two-column "Store / Get" card. *Stretch:* use a second tag. | Why do we need a tag? |
| LB-C7-M5-S4 | Plan the Festival Hack | 0-5 RR; 5-20 Digital citizenship: "Money Apps and Permissions"; 20-35 Hack brief: pick a festival (Diwali, Eid, Onam, Pongal, Christmas...) and a user; 35-55 paper prototype of 3 screens; 55-66 plan table: inputs, list, total, saved data; 66-70 exit | *Support:* template with three boxes. *Stretch:* category budgets. | Write the one thing your user needs. |
| LB-C7-M5-S5 | Build sprint 1 | 0-5 RR; 5-55 Build core: add item, amount, list, total; 55-66 peer test: a classmate enters 3 items in your app; 66-70 exit | *Support:* partly built app. *Stretch:* category dropdown. | What did your tester find? |
| LB-C7-M5-S6 | Build sprint 2: save, test, polish | 0-5 RR; 5-35 Add TinyDB save/load; 35-50 Test table (add, close, reopen, empty input, large number); 50-62 Polish: colours, labels, regional-language option; 62-66 AI review; 66-70 exit | *Support:* test checklist. *Stretch:* "budget left" warning. | Which test failed first? |
| LB-C7-M5-S7 | Festival Hack showcase | 0-5 RR; 5-15 Set up stations; 15-40 Hack fair: users try apps and leave Glow/Grow; 40-50 explain-a-block check; 50-60 self-assessment + portfolio; 60-66 award **Memory Keeper**; 66-70 reflect ("What else should an app remember?") | *Support:* feedback starters. *Stretch:* demo to a Class 4 visitor. | The reflection question. |

### Month 5 project brief: Festival Budget App
**Brief:** Build an app for a real user who needs to plan festival spending. It must add items with amounts to a list, show a total, save with TinyDB, and reload data on open. Test it with at least two users and keep a test table. No real bank, UPI or personal details in the app.
**Deliverables:** `.aia` file, screenshots of 3 screens, test table, AI log rows.

### Month 5 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Adds items only | List and total work; no saving | List, total and TinyDB save/load all work | Also delete/edit, category totals, or budget warning |
| **Concept use** | Can't explain variable or list | Explains one | Explains list, tag and `Initialize` in own words | Explains persistence vs session memory and compares with JS variables |
| **Design** | Unclear screen | Readable | Clear for the named user; consistent labels | Tested and adapted with a real user; regional language or large text |
| **Process** | No tests | One test | Test table with at least 5 cases and one fix | Two users' feedback acted on |
| **Responsible AI use** | AI builds blocks unexplained | Log partial | Log complete; can explain every block | Rejects an unsafe or off-brief AI suggestion with reasons |

### Hand-off to Month 6
Next month moves from screens to wires. Students use the same ideas (inputs, decisions, saved values) on an Arduino, first in Wokwi, then on real hardware (see `months-06-10.md`). Ask students to bring their reflection: "What would you want a device to remember?"

---
