# Class 8: Shipper. Months 1–5 (April–October)

*Revonix Labs Curriculum 2.0 · Builder level · Agent A file (Class Overview + Months 1–5). Months 6–10 and the Year-End section are in `months-06-10.md`.*

> **Motto for the year:** "If it isn't live, it isn't shipped."
> Class 8 students stop making things only for the facilitator. Everything they build this year has a real URL, a real installable app, or a real gadget that someone else uses.

---

# CLASS OVERVIEW

## 1. Year identity

| | |
|---|---|
| **Level / class** | Builder · Class 8 · *Shipper* |
| **Big idea** | Products other people use: **publish, connect, iterate** |
| **Typical age** | 13–14 (some students turn 13 during the year; see the age check in §5) |
| **Cadence** | 2 × 70-minute sessions per week · 68 sessions · ~80 contact hours |
| **Batch** | ≤24 in-school, ≤10 online · 1 laptop/desktop per student · hardware kits 1 per 2 students (1 per student for the capstone if budget allows) |
| **Time split per session** | Instruction/demo ~20% · Guided build ~30% · Independent/team build ~35% · Share/reflect ~15% |
| **Signature output** | A public portfolio website (pseudonymous) holding three artefacts: a live website, a cloud-connected app, and an ESP32 IoT gadget, joined in one integrated capstone |

**The three strands, one year:**
- **Web:** Git/GitHub → GitHub Pages → responsive, accessible portfolio with JavaScript interactions.
- **Apps:** MIT App Inventor with **cloud data** (CloudDB; Firebase as a stretch) → user-tested community app shared as an APK/QR.
- **IoT:** **ESP32** (Wi-Fi) in **Wokwi** first, then on hardware → sensors, a phone-friendly web dashboard, and (Months 6–8) ESP32 ↔ app ↔ website integration.

## 2. Prior-knowledge assumptions (Class 7 *Coder* completed)

Students arriving from Revonix Class 7 can:
- Write HTML pages with headings, lists, images, links and basic CSS (colours, fonts, box model, simple flexbox).
- Write ~50-line JavaScript programs: variables, `addEventListener`, `querySelector`, `if/else`, arrays, `for` loops, functions; they have used PRIMM.
- Build App Inventor apps with **lists and TinyDB** (e.g., their pocket expense tracker).
- Wire an **Arduino Uno** (Wokwi first, then hardware) with LEDs, buttons, potentiometer, LDR, ultrasonic sensor, servo and LCD, and read/modify simple C++ (`setup()`, `loop()`, `digitalWrite`, `analogRead`, `Serial.println`).
- Keep an **AI log** and follow "Write it, then ask AI" with a moderated helper.

**New joiners (no Class 7):** give the *Shipper Bridge Pack* in April (4 × 20-minute async tasks: HTML/CSS refresher on freeCodeCamp, 3 JS PRIMM cards, App Inventor "TinyDB to-do" walkthrough, Wokwi Uno blink + button). Pair each new joiner with a "ship buddy" for Months 1–2. The M1-S1 diagnostic shows who needs it.

## 3. Year goals and exit capabilities

By the end of Class 8 a Shipper can:
1. **Publish** a multi-page, responsive, accessible website on GitHub Pages and manage it with commits, history and Issues.
2. **Build and user-test** a multi-screen App Inventor app that stores shared data in the cloud, and share it as an APK/QR.
3. **Prototype an IoT gadget** with an ESP32: read sensors, connect to Wi-Fi, serve a small web dashboard and control outputs, simulated in Wokwi before touching hardware.
4. **Integrate** gadget + app + website into one solution to a real school/home problem (capstone, Months 6–9).
5. **Use AI tools directly and responsibly**: write first, prompt with role/task/constraints, verify with tests and checklists, compare two AI answers, spot hallucinations, log every use, and annotate every AI-assisted line.
6. **Explain and modify their own work live** in a 2-minute recorded demo and a 5-minute "walk me through it".
7. **Protect themselves and their users**: pseudonyms, no PII in public sites, apps or AI prompts, strong passwords, IoT guest networks, credit and licence sources, and recognise deepfakes and misinformation.

## 4. Tools and kit list (INR estimates, 2025–26 retail; verify before ordering)

### 4.1 Software (all free)

| Tool | URL | Used in | Notes |
|---|---|---|---|
| GitHub (accounts 13+) + GitHub Pages | https://github.com · https://pages.github.com | M1–M10 | Pseudonymous usernames. Under-13 fallback: Revonix organisation repo (see §5). |
| github.dev web editor | press `.` on any repo | M1–M10 | Browser-only VS Code; ideal for school labs where installs are blocked |
| VS Code + Live Server extension (optional) | https://code.visualstudio.com | M2 onward | For centres with install rights |
| GitHub Desktop (optional) | https://desktop.github.com | M1-S4 stretch | Avoids typing tokens in a terminal |
| MDN Web Docs | https://developer.mozilla.org | All web | The reference students learn to read |
| Flexbox Froggy / Grid Garden | https://flexboxfroggy.com · https://cssgridgarden.com | M2 | Warm-up games |
| WebAIM Contrast Checker; Chrome Lighthouse | https://webaim.org/resources/contrastchecker | M2, M4 | Accessibility audits |
| MIT App Inventor 2 + AI2 Companion | https://ai2.appinventor.mit.edu | M3, M6–M8 | CloudDB component; Firebase (experimental) as stretch |
| Wokwi (ESP32 simulator) | https://wokwi.com | M5–M8 | Free tier; ESP32 + Wi-Fi + DHT22 + NeoPixel parts |
| Arduino IDE 2 + "esp32 by Espressif Systems" board package | https://www.arduino.cc/en/software | M5–M8 | Board: *ESP32 Dev Module* |
| CP210x / CH340 USB drivers | vendor sites | M5 | Pre-install on every lab machine |
| Approved AI assistant (supervised) | see §5 | All | ChatGPT (13+, parental permission) or Gemini via school Workspace for Education; Copilot (13–17 with guardian agreement). **Never Claude.ai consumer (18+).** |
| QR code generator (no-login) | any offline generator / Chrome "Create QR code" | M1, M3 | Share live URLs and APKs |

### 4.2 Hardware kit (Class 8, shared 1:2; reuses Class 7 parts)

| Item | Qty per kit | Approx. ₹ each | Kit ₹ |
|---|---|---|---|
| ESP32 DevKit V1 (30-pin, CP2102 or CH340) | 1 | 300–450 | 400 |
| Micro-USB **data** cable (1 m) | 1 | 80–120 | 100 |
| Half-size breadboards ×2 (ESP32 is too wide for one) | 2 | 70 | 140 |
| Jumper wires (M-M, M-F, 40 each) | 1 set | 120 | 120 |
| DHT11 temperature/humidity module | 1 | 80–110 | 90 |
| MQ-135 air-quality module (relative readings only) | 1 | 150–200 | 180 |
| 10 kΩ + 20 kΩ resistors (voltage divider for MQ-135), 220 Ω × 10 | set | 30 | 30 |
| WS2812B NeoPixel stick/strip, 8 LEDs (5 V) | 1 | 100–150 | 120 |
| 0.96" OLED I2C (SSD1306) | 1 | 180–250 | 220 |
| LDR, LEDs, push buttons, buzzer, potentiometer | set | reuse Class 7 | 0–150 |
| 5 V relay module (low-voltage loads only; used M6+) | 1 | 70–100 | 80 |
| Capacitive soil-moisture sensor (used M6+) | 1 | 80–120 | 100 |
| Storage box + labels | 1 | 60 | 60 |
| **Kit total** | | | **≈ ₹1,500–1,800 per kit** (≈ ₹750–900 per student at 1:2) |

**Shared lab items (per centre/batch of 24):**

| Item | ₹ | Notes |
|---|---|---|
| Dedicated travel Wi-Fi router (2.4 GHz) as "Revonix IoT guest network" | 1,200–1,800 | School Wi-Fi often has captive portals/client isolation that ESP32s cannot join |
| Spare ESP32s (×3) and data cables (×5) | 1,800 | Breakages and charge-only cables |
| Digital multimeters (×4) | 1,600 | Continuity and 3.3 V/5 V checks |
| Temperature-controlled soldering stations (×3), safety glasses (×12), fume fan, silicone mats | 9,000–12,000 | **Used from Month 7 only, supervised 1:4** |
| Android test phones/tablets (×4) with AI2 Companion | reuse school devices | For students without a phone at home; App Inventor emulator as fallback |
| USB power banks (×6) for untethered demos | 3,000 | No loose Li-ion cells |

**Per-student annual consumables + kit share:** ≈ ₹1,000–1,400 (in line with research brief §5.1). **ATL schools:** most of this kit (ESP32/NodeMCU, DHT11, breadboards) already exists in the Atal Tinkering Lab; audit it in April.

## 5. Class 8 safety, privacy and AI rules (binding for every session)

**Consent pack (collected before M1-S2):** verifiable parental consent (DPDP Act 2023 + Rules, Nov 2025) covering (a) a pseudonymous GitHub account (13+), (b) supervised use of the named AI assistant (13+), (c) publishing pseudonymous work publicly, (d) photo/video opt-in (default: no faces, hands and gadgets only), (e) App Inventor test data stored on MIT's CloudDB server (no PII).

**Age check:** GitHub and ChatGPT require 13+. Any student under 13 on the session date uses the **Class 7 mode**: the Revonix-moderated AI helper (or Gemini via school Workspace) and a folder in the **Revonix organisation repo** (`revonix-shippers-<batch>/<pseudonym>/`, published at `https://<revonix-org>.github.io/revonix-shippers-<batch>/<pseudonym>/`), with the facilitator merging their commits. They move to their own account on their 13th birthday with consent.

**AI rules for Shippers ("Supervised direct use"):**
1. **Write it, then ask AI.** You write a first attempt (code, CSS, blocks, plan) before any prompt. No AI at the *Predict* step of PRIMM.
2. **AI only during sessions or approved homework, on the approved tool, with the facilitator able to see screens.**
3. **Mandatory AI log** (one per project, kept as `ai-log.md` in the repo from Month 1): Date · Tool · Exact prompt · What came back (1 line) · What I kept · What I changed and why · How I verified it.
4. **Annotate every AI-assisted line or block** with a tag pointing at the log entry:
   - HTML: `<!-- AI#3: layout idea from AI, I changed the colours -->`
   - CSS: `/* AI#4: grid line suggested by AI; tested at 360px & 1280px */`
   - JS / C++: `// AI#5: AI fixed my missing bracket; I rewrote the loop myself`
   - App Inventor: right-click block → *Add Comment* → "AI#6 …"
5. **No PII in prompts:** no real name, school name, address, phone, photos of people, or classmates' details. Paste code, not personal data.
6. **You must be able to explain every line.** Any annotated line can be picked for an oral check. "AI wrote it" is never an explanation.

**Publishing rules:** public sites use a pseudonym and an avatar (e.g., *PixelPanda*, *CodeKoel*); no school name, city locality, uniform, face, or contact details. **Contact/feedback forms store no PII:** no name, email or phone fields; messages go to a Revonix-managed form with email collection switched off, or the form is a front-end demo only. Repos are public, so **nothing secret is ever committed** (Wi-Fi passwords, tokens); Git history remembers deleted lines.

**Electronics safety:** 3.3 V/5 V only via USB; no mains (230 V) wiring ever; relays switch only LED strips or low-voltage fans; no loose Li-ion cells; peer short-circuit check before plugging in; unplug before rewiring; soldering only from Month 7, supervised. IoT devices join only the Revonix guest network or their own access point; no default passwords; no cameras pointed at people.

## 6. Standards mapping summary

| Framework | How Class 8 maps |
|---|---|
| **CBSE CT & AI framework (2026–27, Classes 6–8)** | CT: decomposition, abstraction, algorithms, debugging (all projects). AI: foundational concepts, evaluating AI output, AI ethics, misinformation/deepfakes (M1, M4, monthly AI logs). *Map rubric lines to the official strand names in the CBSE student/teacher handbooks (cbseacademic.nic.in/ct-ai.html) when the school requests a mapping sheet.* |
| **CBSE skill modules (Classes 6–8)** | Coding (web, App Inventor), Artificial Intelligence, Data Science (sensor data, user-testing data) |
| **NEP 2020 / NCF-SE 2023** | Vocational Education, Middle Stage: *work with machines and materials* (ESP32 gadgets), *work in human services* (community app, accessible websites); project-based learning; 10-day bagless period suits a gadget sprint |
| **CSTA Level 2** | 2-NI-04/05 (networks, cybersecurity, IoT security), 2-CS-02/03 (hardware + software data projects, troubleshooting), 2-AP-13…19 (decompose, variables, control, procedures, iterate with user feedback, test, document), 2-DA-07/08 (represent and collect data), 2-IC-20/21/22/23 (impacts, bias/accessibility, collaboration, licensing) |
| **ATL curriculum (AIM)** | Physical Computing (IoT) module; AIoT integration; Arduino-family boards |

## 7. The 10-month arc (from Framework §7)

| M | Month | Theme | Project / artifact | Sessions |
|---|---|---|---|---|
| M1 | Apr | Kick-off: Git/GitHub basics, publish to GitHub Pages, supervised AI rules | First live page | 5 |
| M2 | Jul | Portfolio Site: responsive CSS (flexbox/grid), accessibility, JS interactivity | Live personal portfolio v1 | 8 |
| M3 | Aug | Cloud Apps: App Inventor + CloudDB/Firebase, user testing with 5 people | Community app (lost-and-found / tiffin-swap) | 8 |
| M4 | Sep | Review & Remix (light): prompt literacy, deepfakes and misinformation, code review | Peer code-review exchange | 6 |
| M5 | Oct | IoT with ESP32: Wi-Fi, sensors, simple web dashboard (Wokwi → hardware) + **Festival Hack** | Smart festival lights / air-quality reader | 7 |
| M6 | Nov | Connect Everything: ESP32 ↔ app ↔ website; capstone problem definition | Integration prototype + problem statement | 8 |
| M7 | Dec | Term 1 Showcase + capstone design (soldering intro, supervised) | Demo Day; capstone design doc | 7 |
| M8 | Jan | Integrated Capstone: "Solve one problem at my school/home" | Gadget + app + site build | 8 |
| M9 | Feb | Final Demo Day + Builder Level Certificate | Recorded 2-min demo | 7 |
| M10 | Mar | Portfolio polish, Creator-level preview (light) | Public portfolio with 3 artifacts | 4 |
| | | | **Total** | **68** |

## 8. Badges for the year

| # | Month | Skill Badge | Earned for |
|---|---|---|---|
| 1 | M1 Apr | **First Push** | A live GitHub Pages page with ≥5 meaningful commits, a README and a started AI log |
| 2 | M2 Jul | **Responsive Ranger** | Portfolio v1 live; works at 360 px and 1280 px; Lighthouse Accessibility ≥90; one annotated JS feature |
| 3 | M3 Aug | **Cloud Connector** | Community app sharing data through CloudDB, tested with 5 users, one change made from findings |
| 4 | M4 Sep | **Code Critic** | Gave 3 useful code reviews as GitHub Issues and closed 2 Issues on own repo with linked commits |
| 5 | M5 Oct | **IoT Igniter** | ESP32 gadget reads a sensor and serves a working web dashboard/control page on hardware |
| 6 | M6 Nov | **Integrator** *(criteria set in months-06-10)* | ESP32 ↔ app ↔ website prototype |
| 7 | M7 Dec | **Blueprint & Solder** *(criteria set in months-06-10)* | Capstone design doc + supervised soldering task |
| 8 | M8 Jan | **Ship It** *(criteria set in months-06-10)* | Integrated capstone build |
| Term | Dec / Feb | **Showcase Star** / **Capstone Complete** | Framework term badges |

Builder Level Certificate (Feb): ≥75% attendance, ≥6 of 8 skill badges, completed capstone, public portfolio. Bronze / Silver / Gold as per Framework §5.

## 9. Assessment summary

- **No percentage marks.** Report cards show the skills radar (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship) as Emerging / Developing / Proficient / Advanced.
- **Weights:** Monthly project 40% · Exit tickets / Remember Ring 15% · Reflection + portfolio entry 15% · Collaboration + digital citizenship 10% · Term capstone + showcase 20%.
- **Monthly project rubric (5 criteria, 4 levels):** Function · Concept use · Creativity/Design · Process · **Responsible AI use** (AI log complete, AI lines annotated, can explain each one).
- **AI-resilient checks:** every monthly project ends with a 2-minute "walk me through it" and one live modification (e.g., "make the grid three columns on tablets", "change the dashboard refresh to 5 seconds").
- **Portfolio:** in Class 8 the portfolio *is* the student's GitHub Pages site. Every month adds a page or a project card.

## 10. How to read the session plans

- **Lesson ID:** `L[level]-C[class]-M[month]-S[session]` with level **B** (Builder), e.g. `LB-C8-M3-S5`.
- **Remember Ring:** each session opens with 3 spaced-review questions tagged **[1 wk]**, **[~4 wk]** and **[~12 wk]** (pulling from Class 7 content in the early months). Expected answers are in brackets.
- **Flow tables** use running clock times and always end at **70 min**.
- Code shown is the *teaching version*: short, correct and meant to be typed by students, not pasted.

---

# MONTH 1 · APRIL · "Hello, Internet"

| | |
|---|---|
| **Month #** | M1 (Kick-off, light) |
| **Theme** | Git/GitHub basics, publish to GitHub Pages, supervised AI rules |
| **Sessions** | 5 |
| **Driving question** | *What does it take to put something on the internet that anyone in the world can open, and to do it safely?* |
| **Artifact** | **First live page** at `https://<pseudonym>.github.io` with a README and an AI log |

### Learning outcomes
Students will be able to:
1. Explain repository, commit, history and "local vs remote" using an unplugged model and GitHub's web interface.
2. Create a repository, make commits with clear messages, and publish a hand-written page with GitHub Pages.
3. Apply the Class 8 AI rules: write first, prompt the approved tool, record an AI log entry and annotate AI-assisted lines.
4. Check a public page against the Shipper privacy checklist (pseudonym, no PII, nothing secret in history).

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI | Algorithms/sequence (commit workflow), AI ethics and responsible use (AI rules, AI log) |
| CBSE skill module | Coding (Class 8): web publishing |
| NEP / NCF-SE 2023 | Human services: publishing for an audience; digital citizenship |
| CSTA | 2-AP-19 (document programs: README, commit messages), 2-AP-18 (collaboration tools), 2-IC-20 (computing impacts: permanence of public data), 2-NI-05 (protecting accounts) |

### Materials & tech
- 1 laptop/desktop per student; Chrome or Edge; projector.
- GitHub accounts (pseudonymous; created at home with a parent after S1, or Revonix org repo for under-13s).
- github.dev (browser editor); optional GitHub Desktop.
- Approved AI assistant (consent on file), facilitator screen-share for the first demo.
- Printables: consent pack, *Shipper Passport* (pseudonym, avatar, rules signed), AI log template, unplugged "commit cards" (index cards + a box labelled *Repository*).
- **Offline fallback:** if GitHub is blocked on the school network, students build in a local folder with Notepad++/VS Code; the facilitator publishes via a phone hotspot, or uses Netlify Drop (drag-and-drop a folder) from the Revonix account. The Git concepts are taught unplugged with commit cards.

### Key vocabulary
Repository (repo) · Commit · Commit message · History / log · Push · Remote vs local · GitHub Pages · Deploy · URL / domain · README · Markdown · Pseudonym · AI log · Annotation

---

### LB-C8-M1-S1 · Welcome, Shipper (consent, diagnostic, the shipping mindset)
*Week 1 · Hook & Learn*

**Objectives:** Students will be able to (1) state the Class 8 safety, privacy and AI rules in their own words; (2) demonstrate Class 7 skills in a 4-station diagnostic; (3) choose a safe pseudonym and avatar plan.

**Remember Ring (Class 7 recap):**
1. [~12 wk] What does `document.querySelector('#score')` return? *(The first element with id `score`.)*
2. [~12 wk] In App Inventor, what is the difference between a global variable and TinyDB? *(Variable is lost when the app closes; TinyDB keeps data on the phone.)*
3. [~12 wk] On an Arduino Uno, `analogRead(A0)` gives numbers from __ to __. *(0 to 1023.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | 3 questions on the board; thumbs-up/sideways/down self-rating. |
| 5–12 | Hook | Facilitator opens a phone, types a short URL of a page they made last night (e.g., `revonix-demo.github.io/hello`), and asks a student in the back row to open it on the classroom tablet. "That page now exists for 5 billion people. This year *you* do that, every month." Show 3 past-student artefacts: a live site, an app QR, an ESP32 lamp. |
| 12–24 | Teach | The Shipper Rules (slide + *Shipper Passport*): consent pack, age check, pseudonym rules, AI rules 1–6, electronics rules. Students read the AI log template and annotation examples aloud in pairs. |
| 24–49 | Diagnostic stations (4 × 6 min + 1 min rotate) | **A. HTML/CSS:** fix 3 bugs in a 15-line page (missing `</a>`, wrong selector `.Title` vs `.title`, image path). **B. JS PRIMM:** predict the output of a loop that totals an array of festival prices. **C. App Inventor:** on paper, put 6 jumbled blocks of a TinyDB save button in order. **D. Hardware:** in Wokwi, change the Uno blink sketch to blink pin 8 twice as fast. Students self-record results on the diagnostic card. |
| 49–62 | Independent | **Pseudonym & avatar design.** Rules: not your real name or nickname used at school; no birth year; no school; 6–20 characters; lowercase + hyphen is fine (e.g., `codekoel-rvx`). Draw or plan an avatar (no photo). Check the pseudonym isn't taken (search github.com/<name>). Fill the *Shipper Passport*. |
| 62–70 | Share & reflect | 4 students read out their pseudonym; class checks it against the rules. Exit ticket. Consent pack goes home. |

**Differentiation:** *Support:* diagnostic cards have a hint flap; new joiners get the Shipper Bridge Pack and a ship buddy. *Stretch:* finish all 4 stations, then write one extra "trap" bug for station A for next year's batch.

**Common misconceptions:** "A pseudonym means I can say anything." (No: the same kindness and honesty rules apply; pseudonyms protect privacy, not misbehaviour.) "AI use is cheating." (In Class 8 it is allowed and taught; hiding it is the problem.)

**Exit ticket:** (1) Write your pseudonym and one reason it is safe. (2) Which of these can go on your public site: your favourite cricket team, your school name, your avatar, your phone number? (3) Rule 4 says annotate AI lines. Write an example comment for a CSS line.

**Facilitator notes:** Diagnostic results decide pairing for M1 and seat the new joiners next to strong ship buddies. Check ages from the register: list every student under 13 for org-repo mode. Ask parents to create the GitHub account *with* the student using a parent or school Workspace email, the pseudonym as username, and to turn on two-factor authentication if possible. Do **not** collect students' passwords. Script line: *"In this room, AI is a tool you're allowed to use and expected to explain."*

---

### LB-C8-M1-S2 · Git without a computer, then GitHub with one
*Week 1 · Hook & Learn*

**Objectives:** Students will be able to (1) model commits and history using commit cards; (2) create a repository named `<pseudonym>.github.io` with a README; (3) write commit messages in the "verb + what" style.

**Remember Ring:**
1. [1 wk] Name two things that must never appear on your public site. *(Any two: real full name, school, phone, address, face photo, passwords.)*
2. [~4 wk / Class 7] What is the difference between an HTML element and an attribute? *(Element = tag + content, e.g. `<img>`; attribute = extra info inside the tag, e.g. `src`.)*
3. [~12 wk] Why do we test a circuit in Wokwi before building it? *(No damage risk, faster debugging, no kit needed.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | "Your group project file is called `final_final_REALLY_final_v3.docx`. Who has done this?" Git is the grown-up fix: every saved version has a label, a time and an author. |
| 10–25 | Teach (unplugged) | **Commit cards.** Groups of 4 build a 3-line "recipe page" (Maggi recipe!) on index cards. After each change they "commit": copy the whole page onto a new card, write a message ("Add ingredients list"), time and initials, then drop it in the *Repository* box. Facilitator asks: "Show me the page as it was 2 commits ago." "Who removed the masala?" Then: "The box in your room is *local*; a box in the school library everyone can see is the *remote* (GitHub)." |
| 25–45 | Guided build | On screen together: sign in to GitHub → **New repository** → name exactly `<pseudonym>.github.io` → Public → tick *Add a README* → Create. Edit README with the pencil icon in Markdown: `# Hi, I'm CodeKoel 👋` / `I'm learning to ship websites, apps and gadgets.` → **Commit changes** with message `Update README with intro`. Open the **History** (clock icon) and click a commit to see the green/red diff. |
| 45–62 | Independent | Make 3 more commits to the README, each with a clear message: add a "Things I like" list (no PII), add a "This year I want to build…" line, fix a typo. Then compare messages with a partner against the rule: *start with a verb, say what, ≤50 characters.* |
| 62–70 | Share & reflect | Two students show their history on the projector; class rates each message 👍/👎. Exit ticket. |

**Example good vs bad commit messages:**
| 👎 | 👍 |
|---|---|
| `update` | `Add favourite games list to README` |
| `asdf` | `Fix spelling of Bengaluru` |
| `changes done!!!` | `Remove birth year from intro` |

**Differentiation:** *Support:* printed click-path with screenshots; ship buddy drives the first commit while the student narrates. *Stretch:* use Markdown table and a link in the README; read GitHub's "Basic writing and formatting syntax" page and use 2 new features.

**Common misconceptions:** "Commit = save." (Close, but a commit is a labelled snapshot in history; you can go back to it.) "If I delete a line in a later commit, it's gone." (It is still in history, which matters for the privacy lesson in S4.) "The repo name can be anything for Pages." (For a user site it must be exactly `<username>.github.io`.)

**Exit ticket:** (1) Put in order: *edit file → write message → commit → see it in history*. (2) Rewrite `stuff` as a good commit message for adding a photo credit. (3) Predict: if you delete your README's second line and commit, can a visitor still find that line? How?

**Facilitator notes:** Students without accounts (consent pending, under-13) work in the org repo in pairs or keep doing commit cards. Pre-create the org repo with one folder per pseudonym. If the lab's GitHub login is slow, start the unplugged activity first so nobody waits. Emoji in README is fine; the Markdown `#` must have a space after it.

---

### LB-C8-M1-S3 · Go live: GitHub Pages + your first AI log entry
*Week 2 · Practice & Modify*

**Objectives:** Students will be able to (1) write an `index.html` by hand and publish it with GitHub Pages; (2) use the approved AI assistant under supervision to *improve* (not write) their page; (3) record an AI log entry and annotate the AI-assisted lines.

**Remember Ring:**
1. [1 wk] What must a GitHub Pages user-site repo be called? *(`<username>.github.io`.)*
2. [~4 wk / Class 7] What does `<meta name="viewport" content="width=device-width, initial-scale=1">` do? *(Makes the page fit phone screens instead of a zoomed-out desktop view.)*
3. [~12 wk] PRIMM: at which step is AI *not* allowed? *(Predict.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Show a 404 page from `username.github.io`. "Pages needs one file to know what to show. Which one?" (*index.html*). |
| 10–22 | Teach | Live-code `index.html` (below) in the repo with **Add file → Create new file**. Then **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save.** Wait 1–3 minutes; refresh the Actions tab or the Pages panel until it shows "Your site is live at…". |
| 22–42 | Guided build | Students create their own `index.html` *by hand* using the starter structure, then enable Pages. While it deploys, they create `ai-log.md` from the template. |
| 42–60 | Independent: supervised AI | **Write it, then ask AI.** Each student writes one CSS rule themselves first, then sends one prompt to the approved assistant: *"You are a web design tutor. Here is my HTML and CSS [paste]. Suggest ONE improvement to readability on a phone. Explain why in two sentences. Don't rewrite my whole page."* They decide whether to keep it, type it in themselves, annotate it and log it. |
| 60–70 | Share & reflect | Swap live URLs with a partner via a QR code (Chrome → Share → Create QR code) and open on the classroom tablet. Exit ticket. |

**Starter `index.html` (students type it):**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CodeKoel ships things</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }
    h1 { color: #b4400a; }
    /* AI#1: AI suggested line-height for readability; I chose 1.6 after trying 1.4 */
  </style>
</head>
<body>
  <h1>Hello, internet! I'm CodeKoel.</h1>
  <p>I'm in Class 8 at Revonix Labs. This year I'll ship a website, an app and a gadget.</p>
  <h2>Things I like</h2>
  <ul>
    <li>Building circuits</li>
    <li>Badminton</li>
    <li>Mango season</li>
  </ul>
</body>
</html>
```

**`ai-log.md` template:**
```markdown
# AI Log: CodeKoel
| # | Date | Tool | My exact prompt | What came back (1 line) | What I kept | What I changed & why | How I checked it |
|---|------|------|-----------------|-------------------------|-------------|----------------------|------------------|
| 1 | 2026-04-09 | ChatGPT (supervised) | "You are a web design tutor..." | Suggested line-height 1.5–1.7 | line-height | Tried 1.4 and 1.6, kept 1.6 | Checked on phone in device mode |
```

**Differentiation:** *Support:* starter file with blanks (`<title>____</title>`), and a 5-step Pages checklist card. *Stretch:* add a second page `about.html` and link both ways; check the link works on the live site, not just in the editor.

**Common misconceptions:** "The site updates the instant I commit." (Pages rebuilds; allow 1–5 minutes and hard-refresh with Ctrl+Shift+R.) "`Index.html` works too." (Names are case-sensitive on the web server; use lowercase.) "The AI's suggestion is automatically better." (Test it; you can reject it, and say why in the log.)

**Exit ticket:** (1) Paste your live URL. (2) Your page shows 404 five minutes after enabling Pages. Name two things to check. *(File named `index.html` in root; Pages source set to main/root; repo name.)* (3) Copy your AI log row #1.

**Facilitator notes:** Supervise the AI step with screens visible (walk the room; a seating plan with screens facing the facilitator helps). Under-13 students use the moderated helper for the same prompt. If deployment is stuck, check the repo is Public and the **Actions** tab for a failed "pages build and deployment" run. Note to say: *"Your first entry in the AI log is as important as your first line of HTML."*

---

### LB-C8-M1-S4 · Edit like a developer + Digital citizenship: "Git never forgets"
*Week 2 · Practice & Modify · includes the 20-min digital citizenship micro-lesson*

**Objectives:** Students will be able to (1) edit multiple files in github.dev and commit them together; (2) read a diff and revert a bad change; (3) explain why public repos and Git history make privacy mistakes permanent, and run the Shipper privacy checklist.

**Remember Ring:**
1. [1 wk] Your Pages site shows the old version after a commit. What two things do you do? *(Wait 1–5 min; hard refresh.)*
2. [~4 wk / Class 7] What does `<a href="about.html">` need to work on the live site? *(`about.html` must exist in the same folder, with exactly that name.)*
3. [~12 wk] Which AI-log column proves you didn't blindly trust the AI? *("How I checked it" / "What I changed and why".)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–25 | **Digital citizenship micro-lesson (20 min): "Git never forgets"** | See box below. |
| 25–35 | Teach | Press `.` on the repo to open **github.dev**. Show the Explorer, editing two files, the Source Control panel (staging = choosing which changes go in the snapshot), one commit for two files ("Add about page and nav links"). Then open a commit on github.com and read the diff (red = removed, green = added). Demo **revert**: make a deliberate bad commit (delete the `<ul>`), then restore by copying from the previous version in History and committing "Restore things-I-like list". |
| 35–55 | Guided build | Students add `about.html` and a `<nav>` on both pages (Home · About · AI Log), commit together in github.dev, read their own diff, then practise a revert of a planted mistake. |
| 55–65 | Independent | Run the **Shipper privacy checklist** on your own repo (below), including History. Fix anything found and note it in a commit message. |
| 65–70 | Share & reflect | One-word share: "What surprised you about Git history?" Exit ticket. |

**Digital citizenship micro-lesson: "Git never forgets" (20 min)**
1. *(4 min)* Story: "Riya (fictional) put her phone number on her site, then deleted it next day. A week later she got messages." Ask: how? (History is public; search engines and archive sites may have copied it.)
2. *(6 min)* Live demo on the facilitator's practice repo: commit a fake phone number `98XXX-00000`, delete it, then open History and show it is still there. Same for a fake Wi-Fi password `wifi_pass = "Sharma@123"`.
3. *(5 min)* Footprint sort: pairs sort 12 cards into *OK public / Never public / Ask first*: pseudonym, avatar, favourite food, school name, birthday, city, house photo, project screenshots, Wi-Fi password, a classmate's photo, your voice in a demo video, your AI log.
4. *(5 min)* What to do if you leak something: tell the facilitator *immediately*; don't panic-delete. The facilitator can help delete and re-create the repo (the simplest fix for beginners), change the leaked password, and ask search engines to remove it. **Never** try to "hide" it alone.

**Shipper privacy checklist (print and paste in notebook):**
- [ ] Username and site show only my pseudonym and avatar
- [ ] No school name, uniform, locality, phone, email, birthday, face
- [ ] No passwords, tokens or Wi-Fi details in *any* file or commit
- [ ] Images are mine or credited (more in Month 2)
- [ ] I checked History, not just the current files

**Differentiation:** *Support:* github.dev click-path card; partner reads the diff aloud. *Stretch:* install GitHub Desktop (if allowed) and clone, edit locally, commit and **push**, then explain the difference between commit and push. Or, facilitator-led: watch a demo of `git log --oneline` and `git diff` in a terminal.

**Common misconceptions:** "Deleting the file deletes it from GitHub." (Only from the latest version.) "A private repo is fine for Pages." (Free accounts publish Pages from public repos; assume anything in the repo is public.) "Revert means undo-button magic." (A revert is a *new* commit that puts things back; history keeps both.)

**Exit ticket:** (1) In a diff, what does a red line starting with `-` mean? (2) You accidentally committed your mother's phone number. What are your first two steps? *(Tell the facilitator; don't try to hide it yourself.)* (3) One item from the footprint sort you placed in "Ask first", and why.

**Facilitator notes:** Prepare the practice repo with the fake leak beforehand. Use clearly fake numbers. If a real leak is found during the checklist, handle it privately and calmly: delete the repo, re-create it, re-commit the safe files, and inform the parent through the normal channel. github.dev needs no install and works on Chromebooks.

---

### LB-C8-M1-S5 · Ship Day: First Live Page gallery
*Week 3 · Polish & Showcase*

**Objectives:** Students will be able to (1) polish and ship their first live page meeting the project brief; (2) give and receive Glow & Grow feedback on live URLs; (3) explain one AI-assisted line from their page.

**Remember Ring:**
1. [1 wk] What is staging in github.dev's Source Control panel? *(Choosing which changes go into the next commit.)*
2. [~4 wk] Why is "deleted" not the same as "gone" in Git? *(History keeps old versions.)*
3. [~12 wk / Class 7] Write the CSS selector for all `<li>` inside a `<nav>`. *(`nav li`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Read the project brief and rubric aloud; show a "Proficient" sample page. |
| 10–15 | Teach | 5-minute polish checklist: title tag, nav works on live site, README links to live URL, AI log updated, privacy checklist done, ≥5 meaningful commits. |
| 15–40 | Independent build | Final polish and commits. Facilitator runs 2-minute "walk me through it" checks while students work: student opens one annotated line and explains it; facilitator asks one live modification ("make the heading colour green" / "add a third nav link"). |
| 40–60 | Gallery walk | Live URLs on a class QR wall (QR codes printed or on the class tablet). Each student visits 3 sites and leaves Glow & Grow sticky notes: *Glow: one thing that works well; Grow: one specific suggestion.* |
| 60–66 | Assessment | Students self-assess on the rubric; facilitator confirms. **First Push** badges awarded. |
| 66–70 | Reflect | Portfolio entry (3 sentences in README: what I shipped, what I learned, what I'll add in July). |

**Differentiation:** *Support:* checklist ticked with a ship buddy. *Stretch:* add a favicon (emoji favicon via SVG) and a custom 404 page `404.html`.

**Common misconceptions:** "More commits = better." (Meaningful commits with clear messages matter, not count.) "It works in the editor preview, so it works live." (Always test the live URL.)

**Exit ticket:** (1) Glow & Grow you received that you will act on. (2) Explain in one line what `git commit` records. (3) Rate your confidence 1–5 on: repo, commit, Pages, AI log.

**Facilitator notes:** Keep a class sheet of pseudonym → live URL (stored in Revonix systems only, not public). Summer Sprint (optional, not counted): "Add one page about a hobby" with 2 commits a week. Before May: confirm all consents and ages for July.

---

### Month 1 Project Brief: "Hello, Internet": First Live Page
**Brief:** Publish a 2-page pseudonymous site (Home + About, plus AI Log) on GitHub Pages that introduces your Shipper identity and what you want to build this year.
**Must have:** live URL; `index.html` + `about.html` with working nav; hand-written HTML/CSS; README with live link; `ai-log.md` with ≥1 entry; ≥5 meaningful commits; privacy checklist passed.
**Could have:** custom 404, favicon, Markdown table in README.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Page not live or broken links | Live, but nav or second page broken | Live; both pages and nav work on the live URL | Plus custom 404/favicon; works well on phone and laptop |
| **Concept use** (Git/Pages) | Files uploaded without meaningful commits | Some commits; vague messages | ≥5 commits with "verb + what" messages; can read a diff | Reverts a change correctly; explains commit vs push |
| **Creativity / Design** | Default unstyled page | Some styling; hard to read on phone | Readable on phone; consistent colours; personality shows | Distinct visual identity (avatar, palette) with clean layout |
| **Process** | No checklist or reflection | Checklist partly done | Privacy checklist done incl. History; README reflection | Helped a peer debug; acted on a Glow & Grow |
| **Responsible AI use** | AI used but not logged | Logged, not annotated | Logged and annotated; explains the AI line | Logged a rejected AI suggestion with a reason; verified on device |

### Digital citizenship micro-lesson
"Git never forgets": public repos, digital footprint and what to do after a leak (S4, 20 min).

### Skill Badge: **First Push**
Criteria: live GitHub Pages site; ≥5 meaningful commits; README + AI log; privacy checklist passed; explains one annotated line in a walk-through.

### Parent update (April)
> This month your child became a *Shipper*: they published their first live web page using GitHub, under a pseudonym (no real name, school or photos). They learned how professional developers save versions of their work and why anything public stays public. Ask them to show you their live page and their "AI log", where they record exactly how they used AI and what they changed. Please return the consent form if you haven't, and over the summer encourage one small update to the site each week.

### Facilitator tips & troubleshooting (Month 1)
| Problem | Fix |
|---|---|
| GitHub blocked on school network | Ask IT to allow `github.com`, `*.github.io`, `github.dev`, `*.githubusercontent.com`; meanwhile use hotspot or Netlify Drop from the Revonix account |
| Student can't receive verification email | Parent's email or school Workspace account; never the facilitator's |
| Pages 404 | Repo name exact? Public? `index.html` lowercase in root? Pages source main/(root)? Check Actions tab for failed build |
| Old version showing | Wait 1–5 min; Ctrl+Shift+R; open in incognito |
| Images broken live, fine locally | Case-sensitive path (`Images/Avatar.PNG` ≠ `images/avatar.png`); no spaces in file names |
| Student under 13 | Org-repo mode + moderated AI helper; no personal GitHub account |
| AI suggestions dominate the page | Enforce "write first": the student's version must exist in History before the AI commit |
| Real PII leak found | Calmly delete and re-create repo; inform parent via normal channel; log incident per Revonix DPDP procedure |

---

# MONTH 2 · JULY · "Portfolio Site v1"

| | |
|---|---|
| **Month #** | M2 (Core unit) |
| **Theme** | Portfolio Site: responsive CSS (flexbox/grid), accessibility, JS interactivity |
| **Sessions** | 8 |
| **Driving question** | *How do I build a site that looks good and works for everyone, on a ₹8,000 phone, a school desktop, or a screen reader?* |
| **Artifact** | **Live personal portfolio v1** (Home, Projects, About, AI Log, Contact/Feedback) on GitHub Pages |

### Learning outcomes
Students will be able to:
1. Structure a multi-page site with semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`).
2. Lay out components with **flexbox** (one direction) and **grid** (two directions) and make them responsive with mobile-first media queries.
3. Audit and fix accessibility: alt text, heading order, colour contrast, keyboard focus, form labels (Lighthouse Accessibility ≥90).
4. Add JavaScript interactivity (theme toggle with `localStorage`, mobile menu, project filter) and annotate AI-assisted lines.
5. Credit and licence images and code they did not make.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI | Decomposition (site map → components), abstraction (reusable CSS classes), pattern recognition (layout patterns), evaluating AI output |
| CBSE skill module | Coding (Class 8): web design and development |
| NEP / NCF-SE 2023 | Human services: designing for diverse users incl. persons with disabilities (inclusive design) |
| CSTA | 2-AP-13 (decompose), 2-AP-16 (incorporate existing code with attribution), 2-AP-17 (systematic testing at breakpoints), 2-AP-19 (document), 2-IC-21 (accessibility and usability), 2-IC-23 (licensing) |

### Materials & tech
- 1 device per student; Chrome DevTools (device toolbar, Lighthouse); github.dev or VS Code + Live Server.
- Flexbox Froggy, Grid Garden, WebAIM Contrast Checker, MDN.
- Free image sources with clear licences: Unsplash, Pexels, Wikimedia Commons (CC), Openverse; icon sets: Lucide/Heroicons (MIT); fonts: Google Fonts (OFL).
- A cheap Android phone (or DevTools at 360 × 740) for real-device testing.
- Printables: A3 wireframe sheets (phone + laptop frames), accessibility checklist, Glow & Grow cards.
- **Offline fallback:** students build locally (any editor + browser); push when the network returns. Lighthouse runs offline on local files via Live Server.

### Key vocabulary
Semantic HTML · Wireframe · Flexbox (main axis, cross axis, `gap`, `justify-content`, `align-items`, `flex-wrap`) · Grid (`grid-template-columns`, `fr`, `repeat`, `minmax`, `auto-fit`) · Responsive · Breakpoint · Media query · Mobile-first · `rem` · Accessibility (a11y) · Alt text · Contrast ratio · Focus · `aria-label` · Licence / attribution (CC BY, MIT) · `localStorage` · `data-` attribute

---

### LB-C8-M2-S1 · What makes a portfolio work? Wireframes + semantic skeleton
*Week 1 · Hook & Learn*

**Objectives:** Students will be able to (1) critique two portfolio sites against a "first 5 seconds" checklist; (2) draw a mobile and laptop wireframe with a site map; (3) build the semantic HTML skeleton for all pages.

**Remember Ring:**
1. [1 wk / last session: April] What does Pages need to show your homepage? *(`index.html` in the publishing folder.)*
2. [~4 wk / April] Why does Git "never forget"? *(Every commit snapshot stays in public history.)*
3. [~12 wk / Class 7] What does `display: flex` do to a parent's children? *(Lays them out in a row by default.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–6 | Warm-up / Remember Ring | Plus a 1-minute "summer show-and-tell": who updated their site? |
| 6–12 | Hook | Show two (anonymised) portfolio pages on a phone: one cluttered, one clean. "You have 5 seconds. Who is this person, what do they make, where do I click?" Vote. |
| 12–24 | Teach | **Site map** (Home · Projects · About · AI Log · Contact) and **wireframe** conventions (boxes + labels, no colours yet). Mobile-first: draw the phone version first, one column. Then the semantic skeleton (below): why `<nav>` and `<main>` help screen readers and search engines. |
| 24–44 | Guided build | Students draw wireframes (phone + laptop) on A3, then type the skeleton into `index.html` (replacing April's page; old one stays in History). Commit: `Add semantic skeleton for portfolio`. |
| 44–62 | Independent | Create `projects.html`, `about.html`, `contact.html` using the same skeleton; fill real text for Home (hero line + 3 project teasers: April page, Class 7 quiz, Class 7 Arduino project). |
| 62–70 | Share & reflect | Pairs swap wireframes and give one Glow & Grow. Exit ticket. |

**Semantic skeleton:**
```html
<body>
  <header class="site-header">
    <a href="index.html" class="logo">CodeKoel</a>
    <nav aria-label="Main">
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="projects.html">Projects</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="ai-log.html">AI Log</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section class="hero">
      <h1>I build websites, apps and gadgets.</h1>
      <p>Class 8 Shipper at Revonix Labs.</p>
    </section>
    <section class="projects">
      <h2>Projects</h2>
      <!-- project cards go here -->
    </section>
  </main>
  <footer><p>© 2026 CodeKoel · Images credited on the About page</p></footer>
</body>
```

**Differentiation:** *Support:* pre-drawn wireframe template with labelled boxes; skeleton file with comments. *Stretch:* move shared CSS to `styles.css` linked from every page and explain why that is better (one change, all pages).

**Common misconceptions:** "`<div>` and `<section>` are the same." (They look the same; `section`/`nav`/`main` carry meaning for assistive tech.) "Design the laptop version first and squeeze it." (Mobile-first is easier: add columns as space grows.)

**Exit ticket:** (1) Which tag wraps the page's unique content: `<header>`, `<main>` or `<footer>`? (2) Sketch your phone wireframe's top 3 boxes. (3) Why is `aria-label="Main"` on the nav useful?

**Facilitator notes:** ~2 months since April; expect forgotten logins. Have parents' reset routine ready (password reset to the parent's email). Remind: April page stays in History, so nothing is lost by replacing it.

---

### LB-C8-M2-S2 · Flexbox: header, nav and cards in a row
*Week 1 · Hook & Learn (PRIMM)*

**Objectives:** Students will be able to (1) predict how `justify-content`, `align-items`, `gap` and `flex-wrap` change a layout; (2) build a flexbox header and nav; (3) build a wrapping row of project cards.

**Remember Ring:**
1. [1 wk] Name 3 semantic tags and what each is for.
2. [~4 wk / April] Write a good commit message for adding a nav bar. *(e.g. `Add flexbox nav to header`.)*
3. [~12 wk / Class 7] What is the box model order from inside out? *(Content, padding, border, margin.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–12 | Hook | Flexbox Froggy levels 1–6 race (pairs). |
| 12–24 | Teach (PRIMM) | **Predict** on paper: draw what the header looks like with the CSS below. **Run** in github.dev/Live Server. **Investigate**: change `space-between` → `center`; remove `gap`; remove `flex-wrap` and shrink to 360 px. Name main axis vs cross axis. |
| 24–44 | Guided build | Style the header and nav with flexbox; build 3 project cards in a `.card-row` that wraps. |
| 44–62 | Independent | Style cards (padding, border-radius, shadow); use `flex: 1 1 15rem` so cards grow and wrap. Commit twice with clear messages. |
| 62–70 | Share & reflect | Show at 360 px and 1280 px in DevTools. Exit ticket. |

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; }
.site-header {
  display: flex;
  justify-content: space-between;   /* main axis: push logo left, nav right */
  align-items: center;              /* cross axis: vertically centred */
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem;
  background: #1d3557;
}
.site-header a { color: #fff; text-decoration: none; }
.nav-links { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }

.card-row { display: flex; flex-wrap: wrap; gap: 1.5rem; }
.card { flex: 1 1 15rem; padding: 1rem; border-radius: 0.75rem; box-shadow: 0 2px 8px rgb(0 0 0 / 0.15); }
```

**Differentiation:** *Support:* annotated cheat-card "Flexbox in 6 properties"; facilitator-made card HTML ready to paste-and-style. *Stretch:* make the logo and nav stack vertically on phones using `flex-direction: column` inside a media query (preview of S4).

**Common misconceptions:** "`justify-content` always means horizontal." (It follows the *main axis*; with `flex-direction: column` it is vertical.) "Put `display:flex` on the cards to line them up." (Flex goes on the *parent*.) "Margins between cards are best." (`gap` is cleaner and doesn't add outer space.)

**Exit ticket:** Predict: `.box { display:flex; justify-content:center; align-items:flex-end; height:200px; }` with one child. Where does the child sit? *(Bottom centre.)* (2) Which property lets cards drop to the next line? (3) What does `flex: 1 1 15rem` mean in plain words?

**Facilitator notes:** Keep Flexbox Froggy to 7 minutes; it is a hook, not the lesson. Many students skip `box-sizing: border-box`; show the overflow it causes at 360 px.

---

### LB-C8-M2-S3 · CSS Grid gallery + Digital citizenship: "Whose image is it?"
*Week 2 · Practice & Modify · includes the 15-min digital citizenship micro-lesson*

**Objectives:** Students will be able to (1) build a responsive project gallery with `grid-template-columns: repeat(auto-fit, minmax(...))`; (2) choose flexbox vs grid for a layout; (3) find, use and credit licensed images and code.

**Remember Ring:**
1. [1 wk] Flex goes on the parent or the child? *(Parent.)*
2. [~4 wk / April] What does a red `-` line mean in a diff? *(A removed line.)*
3. [~12 wk / Class 7] What does `for (let i = 0; i < 3; i++)` run? *(The loop body 3 times, i = 0, 1, 2.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Show a gallery that has 3 columns on a laptop, 2 on a tablet and 1 on a phone, with **no media query**. "One line of CSS does this." |
| 10–20 | Teach (PRIMM) | Predict/run the grid below; investigate by changing `minmax(220px, 1fr)` to `minmax(400px, 1fr)` and resizing. Rule of thumb: **flex for a row or column of things; grid for rows *and* columns.** |
| 20–35 | **Digital citizenship (15 min): "Whose image is it?"** | See box. |
| 35–55 | Guided build | Convert `projects.html` to a grid of 6 cards (title, image with alt text, one-line description, tags). Add a credits section on About. |
| 55–65 | Independent | Grid Garden levels 1–10 for early finishers; others style cards and fix image sizes (`img { max-width: 100%; height: auto; }`). |
| 65–70 | Share & reflect | Exit ticket. |

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}
.gallery img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 0.5rem; }
```

**Digital citizenship micro-lesson: "Whose image is it?" (15 min)**
1. *(3 min)* Scenario: a student uses a famous cricketer's photo from Google Images as their hero image. Is that OK? (No: "found on Google" ≠ free to use; and it implies an endorsement.)
2. *(5 min)* Licence ladder card: **Your own work** → **Public domain / CC0** → **CC BY** (credit needed) → **CC BY-NC** (credit, no commercial use) → **All rights reserved** (don't use). Code has licences too: MIT = use with the licence notice.
3. *(4 min)* Pairs find one image on Openverse/Unsplash for their site and write the credit line: `Photo: "Monsoon street" by A. Photographer, Unsplash licence` or `"Kolam" by User, CC BY-SA 4.0, via Wikimedia Commons`.
4. *(3 min)* AI images: if you generate an image with AI, say so in the credit ("Image generated with [tool], prompt in AI log #7"). Never generate images of real people.

**Differentiation:** *Support:* gallery HTML with 6 card shells. *Stretch:* use `grid-template-areas` for the Home page layout (hero / about / projects) and change it at a breakpoint.

**Common misconceptions:** "Grid replaces flexbox." (They work together: grid for the gallery, flex inside each card.) "`1fr` means 1 pixel or 1 frame." (One *fraction* of the leftover space.) "If I credit it, I can use anything." (Not if it's all rights reserved.)

**Exit ticket:** (1) How many columns does `repeat(3, 1fr)` give at 360 px? *(3, squashed; hence `auto-fit` + `minmax`.)* (2) Write a credit line for an image you used. (3) Flex or grid: a row of 5 social icons? A 3×3 photo wall?

**Facilitator notes:** Some school networks block Unsplash; keep a folder of pre-downloaded CC0 images with a credits file. Watch for huge image files (5 MB phone photos); show how to resize with any free tool to ≤300 KB.

---

### LB-C8-M2-S4 · Responsive: mobile-first media queries and real-phone testing
*Week 2 · Practice & Modify*

**Objectives:** Students will be able to (1) write mobile-first media queries with `min-width` breakpoints; (2) use `rem` and `clamp()` for readable type; (3) test at 360, 768 and 1280 px and on a real phone, and log bugs.

**Remember Ring:**
1. [1 wk] What does `auto-fit` + `minmax(220px, 1fr)` do as the screen shrinks? *(Fewer, wider columns automatically.)*
2. [~4 wk / April] Your live site still shows an old version. Two fixes? *(Wait; hard refresh.)*
3. [~12 wk / Class 7] What does `addEventListener('click', show)` do? *(Runs `show` each time the element is clicked.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Facilitator opens 3 students' sites on a real budget Android phone via the projector camera. Find the bugs together: tiny text, nav overflowing, image wider than screen. |
| 10–22 | Teach | Mobile-first pattern (below); `rem` vs `px`; `clamp()` for headings; DevTools device toolbar; the "3 widths + 1 phone" test routine. |
| 22–42 | Guided build | Add the viewport meta (check every page), base phone styles, and a `min-width: 48rem` (768 px) breakpoint that switches the nav to a row and the hero to two columns. |
| 42–62 | Independent | **Bug bash.** Test every page at 360/768/1280 + phone; log each bug in a "Responsive bug log" table in README (page · width · bug · fix · commit). Fix at least 3. |
| 62–70 | Share & reflect | Best bug-and-fix story from 2 students. Exit ticket. |

```css
/* Mobile first: base styles are for phones */
h1 { font-size: clamp(1.75rem, 5vw, 3rem); }
.hero { display: grid; gap: 1rem; padding: 1.5rem 1rem; }
.nav-links { flex-direction: column; }

/* Tablets and up */
@media (min-width: 48rem) {
  .nav-links { flex-direction: row; }
  .hero { grid-template-columns: 2fr 1fr; align-items: center; }
}

/* Laptops and up */
@media (min-width: 75rem) {
  main { max-width: 70rem; margin-inline: auto; }
}
```

**Differentiation:** *Support:* "media query sandwich" card (base → `@media (min-width…) { … }`), and a pre-made bug log table. *Stretch:* add a hamburger-menu layout (HTML/CSS only today; JS in S6).

**Common misconceptions:** "Media queries go at the top." (Later rules win when equally specific; put them after base styles.) "`max-width` and `min-width` are interchangeable." (Mobile-first uses `min-width`.) "DevTools is the same as a phone." (Close, but real phones show font, touch-target and data-speed issues.)

**Exit ticket:** Predict the nav direction at 500 px and at 900 px with the code above. *(Column; row.)* (2) One bug you fixed and its commit message. (3) Why `rem` instead of `px` for font sizes? *(Respects the user's browser font setting.)*

**Facilitator notes:** Missing viewport meta is the #1 cause of "my site looks tiny on phones". Touch targets: buttons/links ≥44 px tall. A ₹8,000 Android phone is the realistic Indian test device; use one.

---

### LB-C8-M2-S5 · Accessibility audit: build for everyone
*Week 3 · Create*

**Objectives:** Students will be able to (1) explain how screen-reader, low-vision and keyboard-only users experience a site; (2) run Lighthouse and WebAIM contrast checks and fix issues; (3) write useful alt text.

**Remember Ring:**
1. [1 wk] Write a media query for screens 768 px and wider. *(`@media (min-width: 48rem) {…}`.)*
2. [~4 wk] What licence lets you use an image if you credit the creator? *(CC BY.)*
3. [~12 wk / Class 7] What is an array index of the first item? *(0.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–15 | Hook | **Empathy stations (2 min each):** (a) navigate a site using only Tab/Enter; (b) turn on Android TalkBack or Windows Narrator for one page; (c) read a light-grey-on-white page through blurred "cataract" glasses (cling film over cheap glasses); (d) read the page at 200% zoom. Mention: India has millions of people with visual disabilities; good sites include them. |
| 15–25 | Teach | Accessibility checklist: one `h1`, headings in order; alt text that says what matters (decorative images `alt=""`); contrast ≥4.5:1 for body text; visible `:focus-visible` outline; links that make sense alone ("View tiffin app", not "click here"); `lang="en"` (or `hi`) on `<html>`; labels on form fields. |
| 25–45 | Guided build | Run Lighthouse (DevTools → Lighthouse → Accessibility, Mobile) on Home. Fix issues together, rerun, compare scores. |
| 45–62 | Independent | Audit every other page; fix to score ≥90; add a `:focus-visible` style; rewrite 3 alt texts. Commit `Fix contrast and alt text (Lighthouse 78 → 95)`. |
| 62–70 | Share & reflect | Score board (before → after). Exit ticket. |

```css
a:focus-visible, button:focus-visible { outline: 3px solid #f4a261; outline-offset: 3px; }
```
**Alt text practice:** for a photo of a breadboard project: ❌ `alt="image"` ❌ `alt="photo of my project photo"` ✅ `alt="ESP32 on a breadboard with a DHT11 sensor and a green LED lit"`.

**Differentiation:** *Support:* checklist with tick boxes; partner reads Lighthouse items aloud. *Stretch:* add a "Skip to main content" link and test with a keyboard; add a Hindi/regional-language summary on About with `lang="hi"` on that paragraph.

**Common misconceptions:** "Lighthouse 100 = fully accessible." (Automated tools catch ~1/3 of issues; human testing matters.) "Alt text should start with 'image of'." (Screen readers already say "image".) "Removing focus outlines looks cleaner." (Keyboard users get lost; style it, don't remove it.)

**Exit ticket:** (1) Write alt text for your avatar. (2) Your grey `#999` text on white fails contrast. What do you change? (3) Name one thing Lighthouse can't check.

**Facilitator notes:** Treat empathy stations respectfully: no jokes about disability. Lighthouse needs a Chromium browser; on low-RAM PCs run it on one page at a time.

---

### LB-C8-M2-S6 · JavaScript interactivity: theme toggle, menu, project filter (supervised AI)
*Week 3 · Create (PRIMM + "Write it, then ask AI")*

**Objectives:** Students will be able to (1) write a theme toggle that remembers the choice with `localStorage`; (2) build a project filter with `data-` attributes; (3) use AI to *review* their own JS, then annotate and log it.

**Remember Ring:**
1. [1 wk] What contrast ratio does body text need? *(At least 4.5:1.)*
2. [~4 wk] What does `flex-wrap: wrap` do? *(Lets items move to the next line.)*
3. [~12 wk / April] Rule 4 of Shipper AI rules? *(Annotate every AI-assisted line.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Toggle the facilitator's site to dark mode, reload, and it stays dark. "How does the page remember? There's no server." |
| 10–22 | Teach (PRIMM) | Predict what the theme code does line by line; run; investigate `localStorage` in DevTools → Application. Then the filter code: why `[hidden]` needs a CSS rule when cards use `display: grid`/`flex`. |
| 22–40 | Guided build | Type the theme toggle (below) into `script.js`, linked with `<script src="script.js" defer></script>` on every page; add `.dark` styles. |
| 40–60 | Independent: write it, then ask AI | Choose **one**: project filter or mobile menu. Write it yourself first (commit it, even if broken). Then prompt: *"You are a code reviewer for a 13-year-old. Here is my JS [paste]. List up to 3 problems (bugs, accessibility, readability). Don't rewrite the code. For each, give a hint."* Fix, annotate `// AI#n`, log. |
| 60–70 | Share & reflect | Demo 3 features; one student reads their AI log entry. Exit ticket. |

```js
// Theme toggle: remembers the choice
const toggle = document.querySelector('#theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  toggle.setAttribute('aria-pressed', isDark);
});
```
```html
<button id="theme-toggle" aria-pressed="false">🌙 Dark mode</button>
```
```js
// Project filter: <button data-filter="app">Apps</button>  <article class="card" data-tags="app iot">
const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.card');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const tag = btn.dataset.filter;
    cards.forEach(card => {
      const tags = card.dataset.tags.split(' ');
      card.hidden = tag !== 'all' && !tags.includes(tag);
    });
  });
});
```
```css
.dark { background: #121212; color: #eee; }
[hidden] { display: none !important; }  /* otherwise display:grid on .card wins */
```

**Differentiation:** *Support:* filter code with 3 blanks (`querySelectorAll`, `dataset`, `hidden`); facilitator-provided card markup with tags. *Stretch:* load project cards from `projects.json` with `fetch()` and build them with a loop (note: `fetch` fails on `file://`; use Live Server or the live site).

**Common misconceptions:** "`localStorage` saves to the server / other people see my theme." (It is only in this browser on this device.) "`<script>` in `<head>` without `defer` works the same." (The script runs before the button exists → `null` error.) "The AI review found nothing, so the code is perfect." (Test it yourself: every filter button, keyboard, reload.)

**Exit ticket:** Predict: after clicking the toggle twice and reloading, is the page dark or light? *(Light.)* (2) Error: `Cannot read properties of null (reading 'addEventListener')`. Likely cause? *(Wrong id or script runs before the HTML; add `defer`.)* (3) Paste one annotated AI line.

**Facilitator notes:** Supervise AI sessions: screens visible, approved tool only, under-13s on the moderated helper. Check that the student's own first attempt exists in History before the AI-assisted commit; this is the evidence for "write it, then ask AI".

---

### LB-C8-M2-S7 · Contact form with no PII, AI Log page, mid-point peer check
*Week 4 · Create → Polish*

**Objectives:** Students will be able to (1) build an accessible feedback form that collects no personal data; (2) publish their AI log as a page; (3) run a structured peer check and plan fixes.

**Remember Ring:**
1. [1 wk] Where is `localStorage` data stored? *(In that browser on that device only.)*
2. [~4 wk] What does `object-fit: cover` do? *(Fills the box, cropping the image without stretching.)*
3. [~12 wk / Class 7] In App Inventor, which event runs when a button is pressed? *(`when Button1.Click`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | "A stranger fills in your contact form with their phone number. Now *you* hold a child's or an adult's personal data. What are you responsible for?" Rule: **our forms ask for no PII.** |
| 10–20 | Teach | Form anatomy: `<label for>`, `<select>`, `<textarea>`, `required`, `maxlength`, button. Two Revonix-approved options: **(A)** front-end demo: JS shows "Thanks! (This demo doesn't send anything.)"; **(B)** embed the Revonix-managed Google Form (email collection OFF, no name/phone questions) via its link. |
| 20–40 | Guided build | Build `contact.html` (below) with option A; add a privacy note under the form. Convert `ai-log.md` content into `ai-log.html` (or link to the Markdown file on GitHub). |
| 40–60 | Peer check (mid-point) | Pairs use the **peer check card**: 360 px test, keyboard-only test, Lighthouse score, 3 links tested on live site, one annotated AI line explained. Partner writes 2 Grows as a numbered list. |
| 60–70 | Plan & reflect | Each student writes a 3-item fix list for S8 in README. Exit ticket. |

```html
<form id="feedback" aria-describedby="privacy-note">
  <label for="project">Which project did you look at?</label>
  <select id="project" required>
    <option value="">Choose one</option>
    <option>Portfolio site</option>
    <option>Class 7 quiz</option>
  </select>
  <label for="msg">Your feedback (please don't include names or contact details)</label>
  <textarea id="msg" maxlength="300" required></textarea>
  <button type="submit">Send feedback</button>
  <p id="privacy-note">This form does not ask for or store your name, email or phone number.</p>
  <p id="thanks" role="status"></p>
</form>
```
```js
document.querySelector('#feedback').addEventListener('submit', (e) => {
  e.preventDefault();   // stop the page reloading
  document.querySelector('#thanks').textContent = 'Thanks! (Demo form: nothing was sent.)';
  e.target.reset();
});
```

**Differentiation:** *Support:* form template with labels done. *Stretch:* client-side check that warns if the message contains something like a 10-digit phone number (`/\d{10}/.test(text)`) and blocks sending.

**Common misconceptions:** "Placeholder text is the same as a label." (Placeholders vanish and are skipped by some screen readers.) "An email field is harmless." (An email is PII; we don't collect it.) "`required` is security." (It's convenience; anything in the browser can be bypassed.)

**Exit ticket:** (1) Why `e.preventDefault()`? (2) Name two PII fields we never add. (3) Your top Grow from the peer check and your planned fix.

**Facilitator notes:** If using option B, only the Revonix account owns the form; students never manage form responses. Moderate any responses before sharing with students.

---

### LB-C8-M2-S8 · Ship Day: Portfolio v1 gallery walk and assessment
*Week 4 · Polish & Showcase*

**Objectives:** Students will be able to (1) ship portfolio v1 meeting the brief; (2) give specific Glow & Grow feedback; (3) defend design and AI choices in a 2-minute walk-through with a live modification.

**Remember Ring:**
1. [1 wk] Why do we not collect email addresses in our forms? *(It's PII; we'd be responsible for protecting it.)*
2. [~4 wk] Flex or grid for a two-dimensional photo wall? *(Grid.)*
3. [~12 wk / April] What is the difference between commit and push? *(Commit records a snapshot locally; push sends commits to the remote.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–25 | Final polish | Work through S7 fix list; final commits; update README with live link and reflection. Facilitator does walk-throughs: student explains one AI line + live modification (e.g., "make the gallery 2 columns on tablets", "change the dark theme background"). |
| 25–50 | Gallery walk | QR wall of live sites; each student reviews 3 sites on phones/tablets with the Glow & Grow card (one on design, one on accessibility). |
| 50–62 | Assessment | Self-assess with rubric; facilitator confirms; **Responsive Ranger** badges. |
| 62–70 | Reflect | Portfolio entry: "Projects" card for Portfolio v1 with screenshot, 3-line story, AI-use summary. |

**Differentiation:** *Support:* walk-through prompts card ("This part does…, I changed…, AI helped with…"). *Stretch:* add Open Graph meta (`og:title`, `og:image` = avatar) so the link previews nicely when shared, and test with a link-preview tool.

**Common misconceptions:** "Feedback = compliments." (A good Grow names *where* and *how*: "On Projects at 360 px, the third card's text overflows; try `overflow-wrap: anywhere`.")

**Exit ticket:** (1) One Grow you'll fix in August. (2) Lighthouse Accessibility score now. (3) One thing you'd tell a Class 7 student about responsive design.

**Facilitator notes:** Walk-throughs take ~2 min each; start them in the polish block and continue during the gallery walk with a co-facilitator. Record outcomes on the class tracker.

---

### Month 2 Project Brief: Live Personal Portfolio v1
**Brief:** Your portfolio is your shop window for the year. Publish a responsive, accessible, pseudonymous portfolio that showcases what you've built so far and will grow every month.
**Must have:** 5 pages (Home, Projects, About, AI Log, Contact) with shared nav and `styles.css`; flexbox header/nav; grid project gallery (≥4 cards incl. April page and Class 7 work); mobile-first media query; works at 360/768/1280 px; Lighthouse Accessibility ≥90 on Home; one JS feature (theme toggle required, plus filter or menu); no-PII feedback form; image/code credits; AI log page; ≥15 meaningful commits.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Pages missing or broken on live site | All pages live; layout breaks at one width or JS errors | All pages work at 360/768/1280 px and on a real phone; JS feature works after reload | Plus second JS feature or `fetch` of `projects.json`; no console errors |
| **Concept use** (semantic HTML, flex, grid, media queries, a11y) | Mostly `div`s; fixed widths | Some semantic tags; flex or grid used, not both | Semantic structure; flex and grid used appropriately; mobile-first query; a11y score ≥90 | Explains flex vs grid choices; skip link, keyboard-tested, `clamp()`/`rem` throughout |
| **Creativity / Design** | Unstyled or cluttered | Consistent in places; weak hierarchy | Clear hierarchy, consistent palette and type, personality via avatar/content | Distinctive, polished identity; thoughtful micro-details (focus styles, hover states, dark theme) |
| **Process** | No bug log or peer check | Bug log started; few fixes | Bug log with ≥3 fixes; peer check done; acted on feedback; clear commits | Helped peers; commit history tells the story of the build |
| **Responsible AI use** | AI used without log/annotations | Logged but vague; annotations missing | Own attempt committed before AI; entries complete; AI lines annotated and explained | Compared/rejected AI suggestions with reasons; credited AI-generated media; verified with tests |

### Digital citizenship micro-lesson
"Whose image is it?": copyright, Creative Commons, code licences, AI-generated images (S3, 15 min).

### Skill Badge: **Responsive Ranger**
Criteria: portfolio v1 live; works at 360 px and 1280 px and on a real phone; Lighthouse Accessibility ≥90; one annotated JS feature explained in a walk-through; credits page complete.

### Parent update (July)
> In July your child built and published their personal portfolio website. It adapts to phones and laptops and was tested for people who use screen readers or keyboards. They also learned about copyright and how to credit images properly. Ask them to show you the site on your phone and switch it to dark mode. Their "AI log" page shows exactly where AI helped and what they changed themselves. Next month: building a community app that shares data through the cloud.

### Facilitator tips & troubleshooting (Month 2)
| Problem | Fix |
|---|---|
| CSS changes don't show | Hard refresh; check `<link rel="stylesheet" href="styles.css">` path and spelling; check for a missing `}` above |
| Site tiny on phones | Missing viewport meta on that page |
| Horizontal scroll at 360 px | Find the culprit with DevTools (fixed `width: 600px`, big images, long URLs); add `img { max-width: 100% }`, `overflow-wrap: anywhere` |
| Filter hides nothing | `[hidden] { display: none !important; }` missing; or `data-tags` typo |
| JS `null` errors | `defer` on script tag; id spelled the same in HTML and JS |
| Lighthouse won't run | Use Chrome/Edge; close other tabs; run in incognito to avoid extension noise |
| Student copies a full AI-generated site | Revert to own History; redo with "write first"; discuss calmly; rubric Responsible AI = Beginning for this cycle |
| Logins forgotten after summer | Password reset to the parent's email; set up a password manager or written note kept at home (never in the repo) |

---

# MONTH 3 · AUGUST · "Cloud Apps for My Community"

| | |
|---|---|
| **Month #** | M3 (Core unit) |
| **Theme** | Cloud Apps: App Inventor + CloudDB (Firebase stretch), user testing with 5 people |
| **Sessions** | 8 |
| **Driving question** | *How can one app let many people share information instantly, and how do I know it actually helps them?* |
| **Artifact** | **Community app**: school lost-and-found board *or* tiffin-swap board (or an approved alternative such as a bus-stop "is it here yet?" board), shared as APK/QR, tested with 5 people |

### Learning outcomes
Students will be able to:
1. Explain the difference between local storage (TinyDB) and shared cloud storage (CloudDB) and when to use each.
2. Store, read and react to shared data with CloudDB blocks (`StoreValue`, `GetValue`, `GotValue`, `AppendValueToList`, `DataChanged`).
3. Design a simple data model (tags, lists of dictionaries) for a community app with no PII.
4. Run a 5-person usability test, record findings without names, and make at least one evidence-based change.
5. Add basic moderation and safety features (word filter, report button, "no contact details" rule).

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI | Decomposition, data representation, algorithms with events; evaluating a solution with users |
| CBSE skill modules | Coding (Class 8) app development; Data Science (Class 8): collecting and interpreting user-test data |
| NEP / NCF-SE 2023 | Work in human services: a tool for the school community; empathy and user research |
| CSTA | 2-AP-11 (variables/data), 2-AP-13 (decompose), 2-AP-15 (iterate with user feedback), 2-AP-17 (test), 2-DA-07/08 (represent and collect data), 2-NI-05 (security: account and data protection), 2-IC-22 (collaborate with users) |

### Materials & tech
- Laptops with MIT App Inventor 2 (https://ai2.appinventor.mit.edu); Android phones/tablets with **MIT AI2 Companion** on the same network (or USB), or the **aiStarter emulator** as fallback. iPhones: the iOS Companion supports most components; test CloudDB early.
- CloudDB component (Storage drawer; in older builds, Experimental). Uses MIT's default Redis server with an auto-filled token. **Set a unique `ProjectID` per team** (e.g., `rvx-b3-lostfound-team4`) so teams don't overwrite each other.
- Firebase DB (Experimental drawer) for stretch only.
- Printables: persona card, paper-prototype phone frames, usability test script, findings sheet, consent line for testers ("Is it OK if I watch you try my app? I won't write your name.").
- **Offline fallback:** if Companion can't connect over school Wi-Fi, use USB + aiStarter, or build the APK (Build → Android App (.apk)) and install via QR on the facilitator's hotspot. CloudDB needs internet; offline teams build the UI and logic with TinyDB, then swap the component when online (same block shapes for Store/Get).

### Key vocabulary
Cloud database · CloudDB · Tag / value · ProjectID · Token · Asynchronous (GotValue event) · `DataChanged` · List · Dictionary · Data model · Persona · Paper prototype · Usability test · Think-aloud · Finding · Iteration · Moderation · APK

---

### LB-C8-M3-S1 · The notice board in the corridor: why cloud data?
*Week 1 · Hook & Learn*

**Objectives:** Students will be able to (1) contrast TinyDB (notebook in your bag) with CloudDB (notice board in the corridor); (2) build a shared "class counter" that updates on every phone; (3) choose a community problem for the month.

**Remember Ring:**
1. [1 wk / July] What does `localStorage` remember, and for whom? *(Values in that browser on that device only.)*
2. [~4 wk / July] Why does our feedback form collect no email? *(Email is PII; collecting it makes us responsible for it.)*
3. [~12 wk / Class 7] Which TinyDB block saves data? *(`call TinyDB1.StoreValue tag valueToStore`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–12 | Hook (unplugged) | Two students each have a notebook (TinyDB) and write "Lost: blue water bottle". Nobody else can see it. Then one writes it on a sheet taped to the board (CloudDB): everyone sees it. "Your Class 7 expense tracker was a notebook. This month's app is a notice board." |
| 12–22 | Teach | Live demo: two phones run the facilitator's **Shared Counter** app. Tap on phone A; phone B updates. Show the blocks (below), stressing that `GetValue` **asks**, and the answer arrives later in `GotValue` (asynchronous, like sending a WhatsApp and waiting for the reply). |
| 22–42 | Guided build | Students build Shared Counter with their **team ProjectID**: Label, Button, CloudDB. Test on 2 devices. |
| 42–60 | Independent: problem choice | Teams of 2–3 choose: **lost-and-found** (school), **tiffin-swap board** (swap/share tiffin items at lunch), or propose one (bus-stop board, library book swap, class doubt board). Fill a 1-page problem card: who has the problem, how they solve it today, what the app would do in one sentence. |
| 60–70 | Share & reflect | 30-second pitches; facilitator approves topics. Exit ticket. |

**Shared Counter blocks (App Inventor):**
```
when Screen1.Initialize
    call CloudDB1.GetValue  tag "taps"  valueIfTagNotThere 0

when CloudDB1.GotValue (tag, value)
    if  tag = "taps"
        set LabelCount.Text to value

when ButtonTap.Click
    set LabelCount.Text to  LabelCount.Text + 1
    call CloudDB1.StoreValue  tag "taps"  valueToStore LabelCount.Text

when CloudDB1.DataChanged (tag, value)
    if  tag = "taps"
        set LabelCount.Text to value
```

**Differentiation:** *Support:* starter .aia with components placed; block-by-block card. *Stretch:* add a "Reset" button that only works if a 4-digit teacher PIN is entered (and discuss why a PIN in the app's code is not real security).

**Common misconceptions:** "`GetValue` gives me the value right away." (It doesn't return anything; the value arrives in `GotValue`.) "CloudDB is private to me." (Anyone with the same ProjectID + token reads and writes the same data; so never store PII.) "If it works on one phone, it's shared." (Test on two devices.)

**Exit ticket:** (1) TinyDB or CloudDB: a personal high score? A class lost-and-found? (2) Why is the value read in `GotValue`, not right after `GetValue`? (3) Your team's problem in one sentence.

**Facilitator notes:** Pre-test CloudDB on the school network the day before (some firewalls block the Redis port). The MIT default server is meant for learning; data may be cleared, so teams should keep a test-data list. Seat teams so two devices per team are available (one can be the emulator).

---

### LB-C8-M3-S2 · Lists in the cloud: posting and showing items
*Week 1 · Hook & Learn (PRIMM with blocks)*

**Objectives:** Students will be able to (1) store a list of dictionaries in CloudDB with `AppendValueToList`; (2) display items in a ListView; (3) design their data model on paper.

**Remember Ring:**
1. [1 wk] What event fires when another phone changes a CloudDB tag? *(`DataChanged`.)*
2. [~4 wk / July] Write a CSS grid for cards at least 220 px wide. *(`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`.)*
3. [~12 wk / Class 7] In App Inventor, which block adds an item to the end of a list? *(`add items to list`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Show the class lost-and-found app with 5 items. "What does each item need to *know*?" Class lists fields: what, where found, when, status. |
| 10–22 | Teach (PRIMM) | **Predict** what the ListView shows after posting 2 items (blocks below). **Run**. **Investigate:** what is a dictionary? (keys → values, like a contact card). Why one tag `lf_items` holding a list, instead of one tag per item? |
| 22–42 | Guided build | Teams build the **Post** screen section: TextBoxes (What, Where), ListPicker (Today/Yesterday/This week), Post button → `AppendValueToList`; **Board** ListView refreshed in `GotValue`/`DataChanged`. |
| 42–60 | Independent | Data model sheet: tag names, fields, allowed values, what is *never* stored (names, phone numbers, class-section, photos of people). Tiffin-swap teams: `ts_offers` with item, veg/non-veg/Jain, lunch break 1/2, status. Add a **"No names or phone numbers"** hint on every TextBox. |
| 60–70 | Share & reflect | Swap phones with another team and post a test item to *their* board (if ProjectIDs differ, it won't show: discuss why). Exit ticket. |

```
when ButtonPost.Click
    if  is empty TextBoxWhat.Text  or  is empty TextBoxWhere.Text
        call Notifier1.ShowAlert "Please fill in what and where"
    else
        call CloudDB1.AppendValueToList  tag "lf_items"
            itemToAdd  make a dictionary
                "what"   → TextBoxWhat.Text
                "where"  → TextBoxWhere.Text
                "when"   → ListPickerWhen.Selection
                "status" → "unclaimed"
        set TextBoxWhat.Text to ""
        set TextBoxWhere.Text to ""

when CloudDB1.GotValue (tag, value)          // also call the same procedure from DataChanged
    if tag = "lf_items"
        call showBoard  items ← value

to showBoard (items)
    initialize local rows to create empty list
    for each item in items
        add items to list rows
            join  (get value for key "what" in item)  " @ "  (get value for key "where" in item)
                  "  [" (get value for key "status" in item) "]"
    set ListViewBoard.Elements to rows
```

**Differentiation:** *Support:* starter .aia with `showBoard` procedure provided; students build only the Post button. *Stretch:* sort or filter the board ("show unclaimed only") with an `if` inside the loop.

**Common misconceptions:** "A dictionary is a list." (A list is ordered by position; a dictionary is looked up by key.) "Each phone keeps its own copy of the list." (The list lives on the server; phones read it.) "Empty text box is fine." (Validate input; empty posts clutter the board.)

**Exit ticket:** (1) Draw one item as a dictionary. (2) Predict the ListView text for `{"what":"geometry box","where":"Lab 2","status":"unclaimed"}`. (3) One field you deliberately did **not** include, and why.

**Facilitator notes:** If teams see a "tag doesn't exist" error the first time, set `valueIfTagNotThere` to `create empty list`. Keep the `when` field to choices (not free text) to reduce accidental PII.

---

### LB-C8-M3-S3 · Updating shared data + Digital citizenship: passwords, accounts and safe community spaces
*Week 2 · Practice & Modify · includes the 20-min digital citizenship micro-lesson*

**Objectives:** Students will be able to (1) mark an item as claimed by reading, changing and re-storing the list; (2) explain what happens when two people update at the same moment; (3) create strong passphrases and enable account protection; plan moderation for their app.

**Remember Ring:**
1. [1 wk] Which block adds one item to a CloudDB list? *(`AppendValueToList`.)*
2. [~4 wk / July] What does `e.preventDefault()` stop in a form? *(The page reloading/submitting.)*
3. [~12 wk / April] What must never be committed to a public repo? *(Passwords, tokens, Wi-Fi details, PII.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–25 | **Digital citizenship micro-lesson (20 min)** | See box. |
| 25–35 | Teach | **Claim flow:** user taps an item in ListView → confirm → get the list → `replace list item` at that index with status "claimed" → `StoreValue` the whole list. Demo the **race**: two phones claim different items at the same second; one change can vanish. Fix for our scale: re-`GetValue` just before changing; keep updates small; teach that real apps use transactions (Creator level). |
| 35–55 | Guided build | Build the claim flow with a Notifier confirm (`ShowChooseDialog`: "Mark as claimed?" Yes/No). |
| 55–65 | Independent | Add a **word filter**: a list of blocked words (and any 10-digit number) checked before posting; if found, show "Please keep it kind and don't share contact details". |
| 65–70 | Share & reflect | Exit ticket. |

```
when ListViewBoard.AfterPicking
    set global pickedIndex to ListViewBoard.SelectionIndex
    call Notifier1.ShowChooseDialog "Mark this item as claimed?" "Claim" "Yes" "No" cancelable false

when Notifier1.AfterChoosing (choice)
    if choice = "Yes"
        set global action to "claim"
        call CloudDB1.GetValue tag "lf_items" valueIfTagNotThere create empty list

// inside GotValue, when tag = "lf_items" and global action = "claim":
    set local item to select list item  list value  index global pickedIndex
    call set value for key "status" in dictionary item to "claimed"
    call CloudDB1.StoreValue tag "lf_items" valueToStore value
    set global action to ""
```
*(Dictionaries are changed in place, so storing `value` stores the updated list.)*

**Digital citizenship micro-lesson: "Lock your doors, keep the corridor kind" (20 min)**
1. *(5 min) Passphrases.* Which is stronger: `Sharma@123` or `mango-kite-river-tabla`? Show crack-time estimates (length beats symbols). Rules: different password per account, passphrase of 4+ random words, turn on two-factor authentication for GitHub, never share passwords with friends (even best friends), store them at home with a parent or a password manager.
2. *(5 min) Phishing in Indian context.* Spot the fake: "GitHub: your account will be deleted, verify at github-security-help.in"; "Free Free Fire diamonds, log in with Google". Check the domain, don't click, tell an adult.
3. *(10 min) Safe community spaces.* Your app is a public notice board. What could go wrong? (Mean posts, fake items, someone posting a classmate's name or phone.) Teams add 3 rules to their app's **Community Rules** screen and pick 2 safety features: word filter, report button (adds item index to `lf_reports` for the facilitator), facilitator "clear" PIN screen, posting limit.

**Differentiation:** *Support:* claim-flow blocks as a jigsaw (print, cut, assemble, then build). *Stretch:* "Undo claim" within 1 minute using the Clock component; or store a `postedAt` timestamp (`Clock.SystemTime`) and hide items older than 7 days.

**Common misconceptions:** "`SelectionIndex` starts at 0." (In App Inventor lists start at **1**, unlike JavaScript arrays.) "A filter catches everything." (Filters are a first line; humans still moderate.) "Long password with my name is strong." (Personal info is guessable.)

**Exit ticket:** (1) Lists in App Inventor start at index __ ; in JS at __ . *(1; 0.)* (2) Make a 4-word passphrase pattern (don't write your real one!). (3) One safety feature your app will have and why.

**Facilitator notes:** Never ask students to reveal a real password, even to "check strength". Use the fake examples. The race-condition demo works best with two volunteers tapping on "three, two, one".

---

### LB-C8-M3-S4 · Design for real people: personas, paper prototypes, screens
*Week 2 · Practice & Modify*

**Objectives:** Students will be able to (1) write a persona and 3 user tasks; (2) paper-prototype and peer-test the main flow; (3) restructure the app into clear screens or arrangements.

**Remember Ring:**
1. [1 wk] Why can a change disappear when two phones update the list at the same time? *(Both read the old list; the last store overwrites the other.)*
2. [~4 wk / July] Name two accessibility checks from your portfolio. *(Contrast, alt text, labels, focus, headings.)*
3. [~12 wk / Class 7] What does `Screen.Initialize` do? *(Runs once when the screen opens.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Show an app where the Post button is tiny, grey and at the bottom. Who struggles? (A Class 3 child, a hurried teacher, a peon/support staff member who reads Hindi better than English.) |
| 10–20 | Teach | **Persona card** (name made up, age, role, phone skill, language, goal, frustration). **3 core tasks** (e.g., "Post a found pencil box", "Find whether a lost water bottle was handed in", "Mark it claimed"). App Inventor design: one screen with `VerticalArrangement`s shown/hidden (simpler data) vs multiple screens (cleaner, but CloudDB component per screen). |
| 20–40 | Guided build (paper) | Draw 3–4 phone screens on paper frames. **Paper test** with another team: one person "is the computer" and swaps paper screens as the tester taps with a finger. Note where they hesitate. |
| 40–62 | Independent | Rebuild the UI: Home (two big buttons: "I found something" / "I lost something"), Post, Board, Rules. Touch targets ≥48 dp; font 16+; high contrast; optional Hindi/regional labels. |
| 62–70 | Share & reflect | One paper-test surprise from each team. Exit ticket. |

**Differentiation:** *Support:* persona template with examples; screen templates. *Stretch:* bilingual toggle (English/Hindi or local language) storing the choice in **TinyDB** (personal setting, so local, not cloud: link this back to S1).

**Common misconceptions:** "I'm the user." (You know how it works; testers don't.) "More features = better." (Do 3 tasks really well.)

**Exit ticket:** (1) Your persona's main frustration. (2) One change you made after the paper test. (3) Which storage for a language preference, TinyDB or CloudDB, and why?

**Facilitator notes:** Paper testing feels silly to 13-year-olds for 2 minutes and then gets competitive; model it energetically. If using multiple screens, remind teams each screen needs its own CloudDB component with the **same ProjectID and token**.

---

### LB-C8-M3-S5 · Build sprint + mid-point peer check (supervised AI debugging)
*Week 3 · Create*

**Objectives:** Students will be able to (1) complete the 3 core tasks in a working app; (2) debug using Do It, comments and a debug journal; (3) use AI to explain a block-logic bug from a screenshot or description and log it.

**Remember Ring:**
1. [1 wk] What are the 3 core tasks of your app?
2. [~4 wk / July] What does `[hidden] { display: none !important; }` fix? *(Elements with a display rule ignoring the hidden attribute.)*
3. [~12 wk / April] Write a good commit message for "added claim button". *(`Add claim button to board screen`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Debug detective: facilitator shows a board that duplicates every item twice. Why? (Both `GotValue` and `DataChanged` append to the ListView instead of rebuilding it.) |
| 10–18 | Teach | Debug toolkit: right-click → **Do It** on a block (with Companion connected) to see a value; temporary Label for showing `value`; disable blocks; the debug journal line *"I think… I tested… I found… I changed…"*. AI prompt pattern for blocks: *"I'm using MIT App Inventor. Here's what my blocks do in words: [describe]. Expected X, got Y. Ask me 2 questions to find the bug before suggesting a fix."* |
| 18–55 | Independent / team build | Build sprint on the 3 core tasks. At 35 min: **mid-point peer check** (5 min per team pair): can the other team do all 3 tasks without help? |
| 55–64 | Fix | Act on the peer check's top issue. |
| 64–70 | Share & reflect | Each team: "One bug we killed". Exit ticket. |

**Differentiation:** *Support:* facilitator's "known-good" blocks for showBoard and Post shown on request (students rebuild, not copy-paste). *Stretch:* add a search box (filter items whose "what" contains the text) using `contains text`.

**Common misconceptions:** "The Companion shows the latest code." (Sometimes needs a reconnect: Connect → Reset Connection.) "AI can see my blocks." (It can't; describe them accurately or export a PNG of the block; check that the blocks it suggests really exist in App Inventor. AI tools often invent blocks.)

**Exit ticket:** (1) One debug-journal line from today. (2) Did AI suggest any block that doesn't exist? Which? (3) % of core tasks working: 0/1/2/3.

**Facilitator notes:** Export .aia backups at the end (Projects → Export selected project) and push to a `community-app/` folder in the GitHub repo. This is also their version history for apps.

---

### LB-C8-M3-S6 · User testing with 5 people
*Week 3 · Create*

**Objectives:** Students will be able to (1) run a think-aloud usability test with a script; (2) record observations as findings without collecting testers' names; (3) summarise findings into a prioritised fix list.

**Remember Ring:**
1. [1 wk] What does the **Do It** option show you? *(The current value of a block on the connected device.)*
2. [~4 wk / July] In a mobile-first media query, do you use `min-width` or `max-width`? *(`min-width`.)*
3. [~12 wk / Class 7] What is a sensor "reading"? *(A value measured at a moment, e.g. 512 from `analogRead`.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Video/role-play: a bad tester session (developer keeps helping: "No, click THERE!"). What went wrong? |
| 10–20 | Teach | **Test script:** consent line → "Please think aloud" → 3 tasks read from a card → **don't help, don't explain** (say "What would you try?") → 2 questions at the end ("What was confusing?" "Would you use this? Why?"). Findings sheet columns: Tester # (T1–T5, no names) · Task · Completed? Y/N · Time · Where they got stuck · Quote (no identifying details). |
| 20–60 | Testing rounds | Each team tests with **5 people**: 2 from another team in the room, 1 facilitator/staff member, and 2 from outside the class (a junior class at break or family at home, as homework if timetabling doesn't allow). Rotate roles: facilitator, note-taker, observer. |
| 60–70 | Synthesis | Sticky-note **affinity sort** of problems → top 3 fixes ranked by "how many testers hit it × how bad". Exit ticket. |

**Differentiation:** *Support:* script card read word for word; pre-printed findings sheet. *Stretch:* compute task success rate and average time; make a simple bar chart (Google Sheets) for the portfolio.

**Common misconceptions:** "If they failed, the tester is wrong." (The design is wrong.) "5 people isn't enough." (Small tests find most of the big problems; test again after fixing.)

**Exit ticket:** (1) Success rate for your hardest task (e.g., 3/5). (2) Your #1 fix. (3) Why don't we write testers' names?

**Facilitator notes:** Arrange with the school a 20-minute slot with a junior class or staff room. Testers outside Revonix don't sign consent forms, so **no photos, no recordings, no names**; observation notes only. Remind testers not to post real personal items with contact details during tests.

---

### LB-C8-M3-S7 · Iterate, moderate, package: APK + QR
*Week 4 · Polish*

**Objectives:** Students will be able to (1) implement the top fixes from user testing and record before/after; (2) finalise moderation features; (3) build an APK, share it via QR, and document the app on the portfolio site.

**Remember Ring:**
1. [1 wk] What are the columns of a findings sheet? *(Tester #, task, completed, time, stuck point, quote.)*
2. [~4 wk / July] How do you credit a CC BY image? *(Title, creator, source, licence.)*
3. [~12 wk / April] Where should a Wi-Fi password never be? *(In any file or commit in a public repo.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Hook | Show a before/after: "3 of 5 couldn't find Post → after moving it, 5 of 5 did." That sentence goes on your portfolio. |
| 10–18 | Teach | Packaging: Screen1 properties (AppName, Icon, VersionName "1.0", Sizing Responsive), **Build → Android App (.apk)** → QR/download link (valid ~2 hours). Explain Android's "install unknown apps" warning: install only from your facilitator's QR, and why that warning exists. Portfolio card: problem, persona, 3 tasks, test results, before/after, screenshots (no real data), AI-use summary. |
| 18–50 | Independent / team build | Implement fixes; finish rules screen and word filter; add an About screen ("Made by CodeKoel & PixelPanda for Revonix Labs. Don't post names or contact details."); build APK; install on 2 phones and retest the hardest task. |
| 50–64 | Portfolio | Add the project card to `projects.html`; upload `.aia` to the repo; write `community-app/README.md` with test summary. |
| 64–70 | Share & reflect | Exit ticket. |

**Differentiation:** *Support:* portfolio card template with prompts. *Stretch:* rebuild the board using **FirebaseDB** (Experimental) with the default MIT Firebase URL, and write a 5-line comparison of CloudDB vs Firebase in README.

**Common misconceptions:** "An APK is the same as being on the Play Store." (It's a file you share; the Play Store needs an adult developer account and review.) "Retesting isn't needed after a fix." (Fixes can break other tasks; retest the hardest task.)

**Exit ticket:** (1) Before/after numbers for your #1 fix. (2) Why does Android warn about installing unknown apps? (3) Paste the link to your app's portfolio card.

**Facilitator notes:** Don't let students publish the APK link publicly (QR codes expire anyway); share APKs only within the batch and with families. Clear CloudDB test data with `ClearTag` after showcase if teams typed anything inappropriate.

---

### LB-C8-M3-S8 · Ship Day: Community App showcase and assessment
*Week 4 · Showcase*

**Objectives:** Students will be able to (1) demo their app live to visitors (juniors/staff where possible); (2) explain their data model and one AI-assisted block; (3) reflect on what user testing changed.

**Remember Ring:**
1. [1 wk] What is valid for ~2 hours after you build an APK? *(The QR/download link.)*
2. [~4 wk] What fires on phone B when phone A stores a new value? *(`CloudDB.DataChanged`.)*
3. [~12 wk / April] What does a Glow & Grow need to be useful? *(Specific: where + how.)*

| Clock | Segment | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | |
| 5–10 | Setup | Phones charged, apps installed, demo data loaded (fake items only). |
| 10–40 | Showcase (app fair) | Half the teams demo while the other half and invited visitors try apps (15 + 15 min swap). Visitors leave Glow & Grow cards. |
| 40–58 | Walk-throughs & assessment | 3-minute team walk-through: data model on paper, one AI-assisted block explained, live modification (e.g., "add a 'Library' option to Where", "change claimed items to grey"). Rubric scoring. |
| 58–64 | Badges | **Cloud Connector** awarded. |
| 64–70 | Reflect | Individual portfolio reflection: "Testing changed my app by…". Exit ticket. |

**Differentiation:** *Support:* demo script card. *Stretch:* present to the school's principal/ATL in-charge as a proposal to actually use the app (with Revonix moderation).

**Common misconceptions:** "Team grade = same for everyone." (Each student explains their own part; Process and Responsible AI are individual.)

**Exit ticket:** (1) What I built personally in the team. (2) One thing I'd change if 500 students used it. (3) Confidence 1–5 on CloudDB.

**Facilitator notes:** Inviting juniors builds the "shipper" identity; keep visitor groups small. Only fake data during the fair.

---

### Month 3 Project Brief: Community Cloud App
**Brief:** In teams of 2–3, build an App Inventor app that helps your school community share information through CloudDB: a lost-and-found board, a tiffin-swap board or an approved alternative.
**Must have:** 3 core tasks working on 2+ devices (post, view live board, update status); CloudDB with a unique ProjectID; input validation; word filter and Community Rules screen; no PII fields anywhere; 5-person usability test with findings sheet; ≥1 change made from evidence and retested; APK; portfolio card + `.aia` in the repo; AI log entries.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Core tasks don't work across devices | 2 of 3 tasks work; occasional duplication/crashes | All 3 tasks work live across 2+ devices; validated input | Plus search/filter or auto-expiry; handles empty board and errors (`CloudDBError`) |
| **Concept use** (cloud data, events, lists/dictionaries) | Can't explain where data lives | Explains Store/Get; data model unclear | Clear data model (tags, dictionaries); explains `GotValue` vs `DataChanged`; index-from-1 handled | Explains race conditions and their mitigation; compares TinyDB/CloudDB/Firebase choices |
| **Creativity / Design** | Hard to use; tiny controls | Usable but cluttered | Clear screens from persona; large touch targets; contrast; rules screen | Bilingual or particularly inclusive design; polished icon/branding |
| **Process** (user testing, iteration) | Fewer than 3 testers or no notes | 5 testers, notes thin; fixes not linked to evidence | 5-person test with findings; top fix implemented and retested with numbers | Second test round; findings chart; evidence-based priority list |
| **Responsible AI use** | AI used without log | Logged; can't explain AI-assisted blocks | Log complete; blocks commented "AI#n"; verifies AI-suggested blocks exist | Documents a hallucinated block caught and fixed; compares two AI suggestions |

### Digital citizenship micro-lesson
"Lock your doors, keep the corridor kind": passphrases, 2FA, phishing, and moderation in community spaces (S3, 20 min).

### Skill Badge: **Cloud Connector**
Criteria: community app shares data via CloudDB across 2+ devices; tested with 5 people; one evidence-based change retested; no PII collected; student explains the data model and one AI-assisted block.

### Parent update (August)
> In August your child's team built a phone app for their school community, such as a lost-and-found or tiffin-swap board, where many phones share the same live data through the cloud. They tested it with five real people, watched where they got stuck, and improved it. They also learned how to make strong passphrases and spot fake login messages. Ask them to show you the app and tell you what changed after testing. Please help them use a different passphrase for each account and keep it at home, not in their notebook.

### Facilitator tips & troubleshooting (Month 3)
| Problem | Fix |
|---|---|
| CloudDB never returns data | Internet/firewall blocking; test on mobile hotspot; check `CloudDBError` message with a Notifier |
| Teams see each other's items | Same ProjectID; give each team a unique one and the same token across screens |
| Board items duplicate | Rebuild the ListView from the full list each time; don't append to `Elements` |
| "Select list item: index too large" | App Inventor indexes start at 1; check `SelectionIndex` and that the list was refreshed before claiming |
| Companion won't connect | Same Wi-Fi network? School Wi-Fi isolates clients: use USB + aiStarter or build the APK |
| iPhone-only students | iOS Companion works for most of this unit; test CloudDB early; pair with an Android device for APK testing |
| Inappropriate posts during testing | `ClearTag`; review word filter; restate rules; follow the Revonix behaviour policy |
| AI suggests non-existent blocks | Great teaching moment: log it as a hallucination and search the App Inventor docs |

---

# MONTH 4 · SEPTEMBER · "Review & Remix"

## Month 4 — September: Review & Remix (light month)
**Sessions:** 6 × 70 min · **Artifact:** Peer code-review exchange (GitHub Issues + closed fixes)
**Driving question:** *How do I give feedback that makes someone else's code better, and how do I tell when a screen, a clip or an AI answer is lying to me?*

- **Outcomes:** (1) Write a specific, kind, actionable code review as a GitHub Issue; (2) write and refine structured prompts (role, task, context, format, check) and spot AI hallucinations; (3) recognise deepfakes and misinformation with a 4-step check (Stop, Source, Search, Sleep on it).
- **Standards:** CBSE CT&AI (Class 8: evaluating solutions, responsible AI); CSTA 2-AP-13 (decompose/refactor), 2-AP-15 (feedback on others' solutions), 2-AP-19 (document code), 2-IC-23 (impact of computing).
- **Materials (INR):** laptops + GitHub (free); printed review cards and red/green sticky dots (~₹150 per batch); optional printed "real or fake?" image set from CC0 sources (~₹100).
- **Vocabulary:** code review, Issue, pull request, refactor, prompt, hallucination, deepfake, misinformation, provenance.
- **Digital-citizenship micro-lesson (S4, 20 min), "Seen it, shared it?":** Students test five clips/images (teacher-made or CC0 synthetic examples) with the 4-step check, then draft a "pause before you share" rule for their family chat. Deepfake harm (including fake images of classmates) is treated as bullying; reporting route = trusted adult, then cybercrime.gov.in / helpline 1930 with a parent.
- **Skill Badge: Code Critic** (badge 4 of 8): 3 useful reviews given as GitHub Issues (specific line, why, suggestion) and 2 Issues on own repo closed with linked commits.
- **Parent update (September):** *This was a lighter "review" month. Your child gave and received feedback on classmates' portfolio code the way professional developers do, practised writing clear prompts for AI tools (and catching when AI is wrong), and learned to spot fake videos and images. Ask them: "What was the best feedback you got, and what did you change?" Please remind them to double-check forwarded videos before sharing.*
- **Troubleshooting:** (1) Reviews are vague ("looks good") -> require the three-part card: Glow (specific), Grow (line + why), Question. (2) Students can't open Issues on a peer repo -> check the repo is public and Issues are enabled (Settings > Features); fall back to a `REVIEW.md` pull request. (3) AI answers differ per run -> that is the lesson; log both and compare.

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C8-M4-S1 | Read someone else's code and say what it does | 0-5 Remember Ring (git add/commit/push; flexbox vs grid; CloudDB tag). 5-12 Hook: a 20-line page with 5 planted problems; find them in pairs. 12-22 Teach: reading code top-down (structure, names, comments, repeated bits). 22-55 Pairs trace a peer's `style.css` and list "what I think each part does" on a review card. 55-65 Swap and check understanding. 65-70 Exit. | *Support:* labelled sample file. *Stretch:* explain a peer's JS function one sentence per line. | Name two things that make code easy to read. |
| LB-C8-M4-S2 | Write a Glow / Grow / Question review | 0-5 Remember Ring. 5-12 Hook: two reviews of one bug ("bad code" vs a specific one); vote which helps. 12-22 Teach: kind, specific, actionable; Issue template (title, file, line, suggestion). 22-55 Each student writes 3 Issues on assigned peers' repos (alt text, heading order, contrast, unused CSS, README gap). 55-65 Read received Issues; label *fix now / later / disagree* with a reason. 65-70 Exit. | *Support:* sentence starters. *Stretch:* link the exact line permalink. | Rewrite "your nav is ugly" as a useful Issue. |
| LB-C8-M4-S3 | Fix Issues with linked commits (refactor) | 0-5 Remember Ring. 5-12 Hook: a messy repeated CSS block shrinking to variables. 12-22 Teach: `Fixes #3` in a commit message closes the Issue; refactor = same behaviour, cleaner code; CSS custom properties. 22-58 Close 2 Issues with linked commits; re-run Lighthouse to show no regression. 58-65 Reviewer confirms the fix. 65-70 Exit. | *Support:* guided fix list. *Stretch:* merge repeated JS into one function. | Which commit message closes an Issue, and why does it help later readers? |
| LB-C8-M4-S4 | Evaluate truth: deepfakes and misinformation | 0-5 Remember Ring. 5-10 Hook: two images, one synthetic; show of hands. 10-30 Micro-lesson (4-step check, reverse image search, source and date, artefacts). 30-55 Station rotation, 6 examples (true/false/unclear), evidence card for each. 55-65 Draft the family-chat "pause before you share" rule. 65-70 Exit. | *Support:* checklist card. *Stretch:* explain why detection tools can also be wrong. | Two clues and one thing you will do before sharing. |
| LB-C8-M4-S5 | Prompt literacy with supervised AI | 0-5 Remember Ring. 5-12 Hook: same question vague vs structured; compare. 12-20 Teach: prompt frame (role, task, context, format, check); "Write it, then ask AI"; no PII. 20-50 Ask AI to explain a bug from a peer Issue and propose two fixes; verify in code; log in `ai-log.md` (tool, prompt, answer, kept/changed, how verified). 50-62 Hallucination hunt: find one wrong claim using official docs. 62-70 Exit. | *Support:* prompt template. *Stretch:* ask AI to critique its own answer, then judge it. | One thing AI got wrong or vague; how did you check? |
| LB-C8-M4-S6 | Ship Day: review exchange and remix | 0-5 Remember Ring. 5-20 Gallery of before/after commits (one per student). 20-50 Remix round: fork a peer-approved repo, add one credited feature (licence kept, credit in README). 50-62 Retro: best Issue, hardest fix, one habit to keep. 62-70 Badge award, exit. | *Support:* remix menu (add a section, theme, footer). *Stretch:* open a pull request back to the original. | One review habit for the capstone. |

### Month 4 Project Brief: Peer Code-Review Exchange
Each student gives 3 useful Issues to different peers, closes 2 Issues on their own repo with linked commits, and remixes one peer repo with proper credit. Keep an AI log with at least 2 entries. Evidence: Issue links, commit links, README credit line, prompt log.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Fixes break the page | Fixes work; Issues not linked | 2 Issues closed with linked commits; page still works | Plus regression check (Lighthouse/screenshots) |
| **Concept use** | Cannot explain Issue/commit link | Explains Issue vs commit | Explains refactor and why review matters | Opens a pull request; explains a merge conflict |
| **Design** | Reviews vague | Some specific comments | Specific Glow/Grow/Question with a suggestion | Reviews prioritised and kind; teaches the reader |
| **Process** | Issues unanswered | Issues triaged late | Triage labels with reasons; fixes timely | Peer re-review after fix |
| **Responsible AI use** | No log or unchecked output | Log present; unverified | Log complete; verification method stated | Documents a caught hallucination, checked from a primary source |

---

# MONTH 5 · OCTOBER · "IoT with ESP32 + Festival Hack"

## Month 5 — October: IoT with ESP32 and Festival Hack
**Sessions:** 7 × 70 min · **Artifact:** Smart festival lights or air-quality reader with a web dashboard (Wokwi first, then hardware)
**Driving question:** *How can a tiny board sense the world, join Wi-Fi and serve a page that anyone on the network can open, and what would make it a good gadget for a festival?*

- **Outcomes:** (1) Program an ESP32 (Arduino C++) to read a sensor and control an LED/relay; (2) connect it to the Revonix IoT router and serve a small web dashboard (HTML + JSON route); (3) test in Wokwi first, then on hardware, and debug with Serial Monitor and a checklist.
- **Standards:** CBSE CT&AI (Class 8: sensors, networks, programming); CSTA 2-CS-02 (hardware/software), 2-NI-04 (networks), 2-AP-12 (control structures), 2-AP-17 (testing/debugging).
- **Materials (INR, per pair):** ESP32 DevKit ~₹450-550; DHT11/DHT22 ~₹80-250 or MQ-135 air-quality module ~₹180; LDR or PIR ~₹40-90; LEDs + 220 ohm resistors ~₹30; 5 V relay module ~₹70; breadboard + jumpers ~₹150; micro-USB cable + power bank (reuse). Wokwi free; Arduino IDE or PlatformIO free.
- **Vocabulary:** microcontroller, GPIO, Wi-Fi station mode, IP address, HTTP route, JSON, polling, pull-up, debounce, Serial Monitor.
- **Safety note (hardware):** 3.3 V / 5 V via USB or power bank only; no mains; relay switches only a 5 V LED strip/USB fan on its own supply; peer short-circuit check before power-on; no loose Li-ion cells; MQ-135 heats up, so do not touch it. Festival lights are LEDs only, no diyas, no mains string lights.
- **Digital-citizenship micro-lesson (S5, 15 min), "Smart but secret":** Wi-Fi credentials and keys never go in a public repo; use `secrets.h` listed in `.gitignore`; change default passwords; a gadget should send only sensor numbers, never names, photos or voice. Students scan a sample repo for a leaked key and practise the "rotate it, then remove it" response.
- **Skill Badge: IoT Igniter** (badge 5 of 8): ESP32 reads a sensor and serves a working web dashboard/control page on real hardware, with a pin map and `secrets.h` kept out of Git.
- **Parent update (October):** *This month your child programmed a small ESP32 board to read a sensor and show the reading on a web page, first in a simulator and then with real parts. The Festival Hack team challenge asks for a safe, low-voltage gadget such as a rangoli LED controller or an air-quality reader. Please do not supply mains lights or batteries; the school kit is USB-powered. Ask them to show you the dashboard on their phone.*
- **Troubleshooting:** (1) Upload fails -> hold BOOT while "Connecting..." appears; try another USB cable (charge-only cables are common). (2) Won't join Wi-Fi -> ESP32 supports 2.4 GHz only; check SSID and password in `secrets.h`; use the Revonix IoT guest router, not school Wi-Fi. (3) Sensor reads `nan`/0 -> check pin, power and the 2 s read interval; test the same sketch in Wokwi to separate wiring from code.

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C8-M5-S1 | Blink and read in Wokwi | 0-5 Remember Ring (Issue closing; prompt frame; 4-step check). 5-12 Hook: a Wokwi ESP32 blinks on screen; "no hardware yet?" 12-22 Teach: setup()/loop(), `pinMode`, `digitalWrite`, `delay`, `Serial.println`. 22-55 Wokwi: blink 2 LEDs, then read a potentiometer and print it; add `if` to light an LED above a threshold. 55-65 Pairs explain their sketch. 65-70 Exit. | *Support:* starter sketch. *Stretch:* use `millis()` instead of `delay`. | What does `loop()` do and when? |
| LB-C8-M5-S2 | Read a real sensor | 0-5 Remember Ring. 5-10 Hook: breathe on the DHT sensor; the number jumps. 10-20 Teach: libraries, `analogRead` (0-4095), voltage divider for LDR, pin map. 20-55 Hardware: wire sensor, peer short-circuit check, upload, print readings every 2 s; log min/max. 55-65 Pin map drawn into `README.md`. 65-70 Exit. | *Support:* wiring card. *Stretch:* average 5 readings to smooth noise. | Why average readings? |
| LB-C8-M5-S3 | Join Wi-Fi and serve a page | 0-5 Remember Ring. 5-12 Hook: type the ESP32's IP into a phone; "hello from my board". 12-22 Teach: `WiFi.begin`, IP, `WebServer`, `server.on("/", handler)`, `server.send(200,"text/html",...)`. 22-55 Serve a page showing the live reading; test from two phones. 55-65 Commit code with `secrets.h` ignored. 65-70 Exit. | *Support:* sketch with TODO gaps. *Stretch:* add `/data` JSON route (`{"temp":29.1}`). | Why must the phone be on the same network? |
| LB-C8-M5-S4 | Dashboard that updates itself | 0-5 Remember Ring. 5-12 Hook: a page that needs reload vs one that refreshes. 12-22 Teach: `fetch('/data')` every 3 s in a tiny script; `textContent`; colour by threshold. 22-58 Build dashboard: big number, status colour, timestamp since boot; add one control (LED/relay button via `/led?on=1`). 58-65 Test on phone. 65-70 Exit. | *Support:* page template. *Stretch:* line of last 20 readings as an SVG sparkline. | What does `fetch` ask the ESP32 for? |
| LB-C8-M5-S5 | Secrets, debugging and supervised AI | 0-5 Remember Ring. 5-20 Micro-lesson "Smart but secret" (leaked-key hunt, `.gitignore`). 20-50 Debug lab: 4 planted faults (wrong pin, missing `server.handleClient()`, 5 GHz SSID, `delay` blocking); use checklist, then ask AI for hints; log and verify. 50-65 Update README troubleshooting table. 65-70 Exit. | *Support:* fault hints on cards. *Stretch:* add a watchdog message when Wi-Fi drops and reconnects. | The first three checks when a board will not connect. |
| LB-C8-M5-S6 | Festival Hack sprint | 0-5 Remember Ring. 5-12 Briefing: teams of 3 choose Smart Festival Lights (LED pattern by time/light/button) or Air-Quality Reader (reading + good/ok/poor); rules, low voltage only, 40-min build. 12-52 Build with sprint checkpoints at 25 and 40 min (works / looks / explained). 52-65 Test on hardware, fix, write 3-line pitch. 65-70 Exit. | *Support:* choose-from components list. *Stretch:* add a second sensor or a mode button. | What is working, what is next? |
| LB-C8-M5-S7 | Festival Hack demo and badge | 0-5 Remember Ring. 5-45 Team demos (2 min each + 1 min questions): pin map, live dashboard on a visitor's phone, one failure and its fix. 45-60 Scoring by rubric + peer Glow & Grow cards. 60-65 **IoT Igniter** badge award. 65-70 Exit and hand-off. | *Support:* demo script. *Stretch:* one-line "how this could help at home". | One thing I would change before Diwali night. |

### Month 5 Project Brief: Smart Festival Lights / Air-Quality Reader
In teams of 3, build an ESP32 gadget that reads at least one sensor and serves a self-updating web dashboard on the Revonix IoT router. Needs: wiring diagram + pin map, `secrets.h` out of Git, README with troubleshooting, tested in Wokwi and on hardware, AI log entries, and a 2-minute live demo.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Board does not run | Reads sensor; page unreliable | Reads sensor, serves live dashboard, one control works | Plus second sensor/mode; recovers from Wi-Fi loss |
| **Concept use** | Cannot explain GPIO/IP | Explains pins; unclear on routes | Explains Wi-Fi, route, JSON and `fetch` | Explains polling cost and blocking `delay` |
| **Design** | Dashboard unreadable | Readable; crowded | Clear number, colour status, mobile layout | Considers festival context, accessibility, safety |
| **Process** | No testing notes | Tested on hardware only | Wokwi then hardware; planted-fault checklist used | Test log with fixes and sensor calibration |
| **Responsible AI use** | No log | Log; not verified | Log complete; code annotated `// AI#n` and verified | Spots and corrects an unsafe or wrong AI suggestion |

**Hand-off to Month 6:** Your gadget serves a page only on the local network. In November you will send the same reading to a cloud database so an App Inventor app and a GitHub Pages site can both show it, and you will start choosing the problem for your capstone. Keep your ESP32, sensor, pin map and README safe.

---
