# Class 4: Game Builders, Part A (Class Overview + Months 1–5)

*Revonix Labs Explorer Level, Class 4 (ages 9–10). Follows `curriculum/00-framework.md` (v1, October 2026). Part B (Months 6–10 + Year-End) lives in `months-06-10.md`.*

---

## Class Overview

### Year identity

> **"I can make things people play, and I know machines learn from data."**

Class 3 children were *Story Explorers*: they made things people **watch**. Class 4 children become *Game Builders*: they make things people **play**. The year's single new big idea is **interactivity that reacts**. A game has to *keep checking* what is happening (forever loops), *decide* what to do (conditionals), *notice* the world (sensing) and *remember* (a score variable). The AI strand in Month 8 completes the identity: some programs follow rules we write, and some learn their rules from examples.

| | |
|---|---|
| Level | Explorer (Classes 3–5) |
| Age | 9–10 years |
| Sessions | 68 × 50 min (2 per week), standard calendar (framework §2.1) |
| Contact hours | ~57 h |
| Batch | ≤20 in school with 2 adults; ≤8 online |
| Devices | 1 laptop/desktop per 2 students (pair programming with role swaps) |
| Unplugged : plugged | **30 : 70** (unplugged hook in most sessions, ~10–15 min; the rest on Scratch) |
| Lesson ID format | `LE-C4-M[month]-S[session]` (LE = Level Explorer). Example: `LE-C4-M3-S5` |

### Prior-knowledge assumptions (from Class 3 Story Explorers)

Students who completed Class 3 can:
- Open Scratch (Teacher Account or offline Scratch Desktop), pick sprites and backdrops, and save a project.
- Use Motion (`move`, `turn`, `glide`, `go to`), Looks (`say`, `think`, `switch costume`, `next costume`, `switch backdrop`), Sound (`start sound`, `play sound until done`) and Events (`when green flag clicked`, `when this sprite clicked`, `when [key] pressed`).
- Use `wait` for timing and `repeat (n)` for a simple loop (their Diwali card and dance party).
- Decompose a story into 2–3 scenes and storyboard it.
- Explain, in plain words, that AI "learns from examples" and that we never share secrets with apps.

**New joiners** (no Class 3) get the **Catch-Up Pack**: three 20-minute home or lab cards (Sprite & Backdrop, Events, Repeat) and a buddy from Class 3 in Month 1. The Month 1 diagnostic (S2) tells the facilitator who needs it.

**What Class 4 does NOT assume:** forever loops, conditionals, coordinates, variables, Pen, debugging routines, remixing etiquette. All are taught this year.

### Year goals / exit capabilities

By the end of Class 4 a student can:
1. **Build a playable game** with a goal, rules, a challenge and feedback (score, sound, win message). *(CT: algorithmic thinking; CSTA 1B-AP-10)*
2. **Use the x-y grid** to place and move sprites precisely, and explain a position as "(x, y)". *(NCERT Maps and Locations; CSTA 1B-AP-10)*
3. **Use forever loops and `if` / `if-else`** with sensing blocks (`touching`, `touching colour`, `key pressed`) to make sprites react. *(CBSE CT: algorithmic thinking; AI4K12 Big Idea 2)*
4. **Create and use a variable** (score, timer, lives-lite) and explain what it stores. *(CSTA 1B-AP-09)*
5. **Debug with a routine** (the Bug Hunter B-U-G routine) rather than by guessing, and help a friend debug without touching their mouse. *(CSTA 1B-AP-15)*
6. **Remix responsibly**: change someone else's project, credit them, and explain what they changed. *(CSTA 1B-AP-12)*
7. **Draw geometric patterns with Pen** using `repeat` and `turn`, linking turns to angles and symmetry. *(NCERT Angles as Turns, Symmetry)*
8. **Train, test and improve a simple machine-learning model** (objects, not faces) and explain how bad data makes AI unfair. *(AI4K12 Big Ideas 3 and 5; taught in Part B, M8)*
9. **Explain their own game** in a 2-minute "walk me through it" and make a small live change.

### Tools & kit list (with INR estimates)

| Item | Use | Ratio | Approx. cost (INR) |
|---|---|---|---|
| Laptops/desktops (school lab) with Chrome/Edge | Scratch | 1 per 2 students | School-provided |
| **Scratch 3** online via **Scratch Teacher Account** (scratch.mit.edu/educators) | Core platform | 1 class account, student logins created by teacher | Free |
| **Scratch Desktop (offline app)** (scratch.mit.edu/download) | Offline fallback; no data leaves the device | Installed on every lab machine | Free |
| Scratch extensions: **Pen**, Music, Text-to-Speech, Translate | M5 Pen; M7 TTS/Translate (Part B) | — | Free |
| Code.org **AI for Oceans** (no login), **Teachable Machine** (no login) | M8 AI strand (Part B) | 1 per pair | Free |
| Wired USB mouse | Small hands find touchpads hard; dragging blocks needs a mouse | 1 per device | ₹250 × 10 = ₹2,500 |
| Over-ear headphones (child size, volume-limited) | Sound in games without classroom noise | 1 per device (optional) | ₹350 × 10 = ₹3,500 |
| Revonix **Unplugged Kit, Class 4** (printed): x-y floor grid mat (2 m × 2 m vinyl), grid worksheets, if-then cards, bug-hunt cards, dot-grid kolam sheets, protractor-turn cards, role badges (Driver/Navigator) | Unplugged hooks | 1 kit per batch | ₹1,800 per batch (printing + vinyl) |
| Masking tape (2 rolls), chalk, 2 large foam dice, 30 paper cups, a soft ball | Floor grids, games | 1 set per batch | ₹400 |
| A3 design notebooks ("Game Designer's Notebook", 24 pages) | Planning, storyboards, reflections | 1 per student | ₹60 × 20 = ₹1,200 |
| Badge stickers (8 designs) + printed badge card | Skill badges | 1 card per student + 8 stickers | ₹25 per student |
| Projector or large screen + speakers | Demos, gallery walks | 1 per room | School-provided |
| Pen drive (16 GB) | Moving .sb3 files when the internet is down | 1 per facilitator | ₹400 |

**Typical per-batch consumables for the year: ~₹4,500 (excluding devices).**

**Offline fallback (all year):** every project runs in Scratch Desktop. Starter files (`.sb3`) are copied by pen drive. Student work is saved as `Firstname-Rollno-ProjectName.sb3` in a class folder on the lab machine and collected at month end.

### Safety, privacy and AI rules for Class 4

- **Verifiable parental consent** (DPDP Act 2023 + Rules 2025) collected at enrolment, *before* Month 1 Session 1. Photo/video opt-in is separate.
- **Scratch Teacher Accounts only.** Usernames are `rvx-[school code]-[first name]-[number]` (e.g. `rvx-dps7-aarav-12`). No surnames, no photos of children as sprites, no school name in project titles.
- Shared Scratch studios are **class-private** where possible; public sharing only with parental opt-in. No comments are enabled on student projects.
- **No chatbot accounts. No generative AI used by students.** Generative AI appears only as a teacher-run demo on the projector, and not at all in Months 1–5. Teachable Machine (Part B) uses **objects, not faces**, and nothing is saved to Drive.
- Webcam and microphone stay off in Months 1–5.
- Screen-time hygiene: every session has at least one "screens down" moment (unplugged hook or share circle). Laptop lids down when the facilitator says "Freeze, lids, eyes".

### Standards mapping summary

| Framework | How Class 4 maps |
|---|---|
| **CBSE CT&AI curriculum 2026–27 (Preparatory Stage)** | All four strands: **Algorithmic thinking** (grid movement, forever/if, debugging), **Pattern recognition** (kolam/rangoli, repeat-turn, game rules), **Decomposition** (breaking a game into sprites and scripts), **Abstract thinking** (coordinates, symmetry, turns, variables as "boxes"). Revonix time can count toward the school's ~50 h CT allocation. |
| **NCERT Maths (Class 4 *Maths Mela*, 2025 edition; plus Class 5 links)** | Maps and locations / grids (M2, M6), Angles as turns and symmetry (M5), Data handling (M3 score tables, M8 data), Measurement and time (M6 timers). *Facilitators: confirm chapter numbers in the school's current edition; chapter titles have changed with the 2025 textbooks.* |
| **NCERT TWAU (Class 4)** | Food and fruits (M3 mangoes), Our surroundings and maps (M2, M6), Festivals and art (M5 kolam), Water/waste and recycling (M8), Our country/states (M7 quiz). |
| **NEP 2020 / NCF-SE 2023** | Preparatory Stage: play-, toy- and activity-based learning; art-integrated (kolam/rangoli); mother-tongue use (M10 talking storybook); 360° Holistic Progress Card. |
| **CSTA K-12 (Level 1B)** | 1B-AP-09 (variables), 1B-AP-10 (sequences, events, loops, conditionals), 1B-AP-11 (decompose), 1B-AP-12 (remix with credit), 1B-AP-13 (iterate with users), 1B-AP-15 (test and debug), 1B-AP-16 (collaborative roles), 1B-AP-17 (explain choices), 1B-CS-03 (troubleshoot), 1B-IC-21 (public vs private information), 1B-NI-05 (protecting personal information). *Numbering follows the 2017 standards; check against the 2025 revision before publishing.* |
| **AI4K12 Five Big Ideas** | 1 Perception (sensing blocks as "sprite senses"), 2 Representation & Reasoning (if-then rules, decision making), 3 Learning (M8 train-test-improve), 4 Natural Interaction (M7 TTS/Translate), 5 Societal Impact (M8 bias, digital citizenship all year). |
| **ISTE Students** | Computational Thinker, Creative Communicator, Digital Citizen (priority); Innovative Designer (game design). |

### The 10-month arc (from framework §7)

| M | Month | Sessions | Theme | Project / artifact | Skill Badge |
|---|---|---|---|---|---|
| M1 | Apr | 5 | Kick-off: from stories to games, what makes a game fun, Scratch refresh | Click-the-sprite mini game | **Game Spark** |
| M2 | Jul | 8 | Coordinates & Control: x-y grid (link to NCERT Maps), arrow-key movement, forever loops | Move-the-character game | **Grid Navigator** |
| M3 | Aug | 8 | If This, Then That: conditionals, touching/colour sensing, score variable | "Catch the Falling Mangoes" | **If-Then Thinker** |
| M4 | Sep | 6 | Review & Remix + Bug Hunter (light): debugging routines, remixing others' projects | Debugged remix | **Bug Hunter** |
| M5 | Oct | 7 | Pen Art + **Festival Hack**: repeat + turn, angles (NCERT "Angles as Turns"), symmetry | Kolam/rangoli pattern generator | **Kolam Coder** |
| M6 | Nov | 8 | Mazes & Maps: walls, levels-lite, timers | Maze game on an Indian city map | **Maze Maker** |
| M7 | Dec | 7 | Quiz Master + Term 1 Showcase: ask/answer, if-else, Text-to-Speech, Translate | Solar System / Indian states quiz; arcade showcase | **Quiz Master** (+ term badge *Showcase Star*) |
| M8 | Jan | 8 | Machines that Learn: AI for Oceans, Teachable Machine (objects only, not faces), train-test-improve, bias from bad data | "Recycle sorter" AI demo + reflection | **AI Trainer** |
| M9 | Feb | 7 | Game Jam Capstone + Explorer-4 Certification | Original game; Revonix Expo arcade | (term badge *Capstone Complete*) |
| M10 | Mar | 4 | Reflect & Level Up (light): talking storybook in Hindi/regional language, Class 5 preview | Portfolio | — |
| | | **68** | | | |

### Skill badges for the year (8)

These names are fixed for the whole year so both plan files stay consistent. Each badge is a physical sticker on the student's badge card plus a line in their private portfolio. **There is no public leaderboard.**

| # | Badge | Month | Earned when the student… |
|---|---|---|---|
| 1 | **Game Spark** | M1 Apr | builds a working click-the-sprite game with a goal, a rule and feedback, and names the 4 parts of a fun game (goal, rules, challenge, feedback) |
| 2 | **Grid Navigator** | M2 Jul | places sprites using (x, y), controls a character with arrow keys inside a forever loop, and reads a position off the stage |
| 3 | **If-Then Thinker** | M3 Aug | uses at least two `if` blocks with sensing and a working score variable in "Catch the Falling Mangoes" |
| 4 | **Bug Hunter** | M4 Sep | fixes 3 of the 5 Bug Hunt Pack bugs using the B-U-G routine and submits a credited, debugged remix |
| 5 | **Kolam Coder** | M5 Oct | makes a Pen pattern with nested repeat + turn, explains the turn angle (360 ÷ sides), and shows symmetry |
| 6 | **Maze Maker** | M6 Nov | builds a maze with wall collision and a timer (defined in Part B) |
| 7 | **Quiz Master** | M7 Dec | builds a quiz using ask/answer and if-else (defined in Part B) |
| 8 | **AI Trainer** | M8 Jan | trains, tests and improves an object classifier and explains one way data can make it unfair (defined in Part B) |

Term badges (framework §5): **Showcase Star** (December) and **Capstone Complete** (February). Explorer-4 certificate needs ≥75% attendance, ≥6 of 8 skill badges, a completed capstone and a portfolio.

### Assessment summary

- **No percentage marks.** Report cards show the **skills radar** (CT, Coding, Making/Hardware, AI, Design, Communication, Entrepreneurship) rated **Emerging / Developing / Proficient / Advanced**. For Class 4 the radar mostly uses CT, Coding, Design, Communication and (from M8) AI.
- **Weights (framework §5):** monthly project rubric 40% · exit tickets / Remember Ring 15% · reflection and portfolio entry 15% · collaboration and digital citizenship 10% · term capstone and showcase 20%.
- **Monthly project rubric** always has the same four criteria: **Function** (does it work and can someone play it?), **Concept use** (the month's blocks/ideas), **Creativity/Design** (is it fun, original, Indian-context, clear to a player?), **Process** (planning, testing, debugging, pair work, reflection). Levels: **Beginning / Developing / Proficient / Advanced**.
- **Exit tickets** are 1–3 quick items on a half-slip or a thumbs/fingers vote. Record ✔ / ~ / ✘ in the Teacher Observation Journal (mirrors CBSE's TOJ).
- **Portfolio entry each month:** the `.sb3` file, a 30–60 s screen recording (facilitator records, no faces or voices without opt-in), and a one-line reflection: *"I am proud of… Next time I will…"*
- **"Walk me through it"** (2 minutes) at the end of each project month, building toward the capstone's 5-minute oral and live modification.
- **Gallery walk with Glow & Grow** in the last session of every month: each visitor leaves one *Glow* (what works) and one *Grow* (one idea) on sticky notes.

### Standard 50-minute session shape (Class 4)

| Segment | Typical minutes | Framework split |
|---|---|---|
| Remember Ring (spaced review: ~1 week, ~4 weeks, ~12 weeks back) | 5 | |
| Hook (story, unplugged game or demo) | 5 | Instruction/demo ~20% |
| Teach / Use (predict → run → investigate) | 5–10 | |
| Guided build (Modify) | 13–17 | ~35% |
| Independent / pair build (Create) | 12–15 | ~30% |
| Share & reflect (+ exit ticket) | 5–8 | ~15% |

Pair-programming rule for the year: **Driver** has the mouse, **Navigator** reads the plan and spots bugs. Swap at the facilitator's "Switch!" signal (every ~10 minutes, a bell or a clap pattern). Role badges hang on lanyards.

---

## Month 1 (April): Kick-off: From Stories to Games

| | |
|---|---|
| Month # | M1 |
| Calendar month | April |
| Theme | From stories to games, what makes a game fun, Scratch refresh |
| Sessions | **5** (light kick-off month) |
| Driving question | **"What turns a story into a game?"** |
| Project | **Click-the-sprite mini game** ("Catch the Mosquito", "Tap the Laddoo" or the student's own) |
| Badge | **Game Spark** |

### Month learning outcomes
Students will be able to:
1. Explain the difference between a story (people watch) and a game (people play and make choices).
2. Name the four parts of a fun game: **goal, rules, challenge, feedback**.
3. Use `when this sprite clicked`, `go to random position`, `wait`, `repeat`/`forever` and sounds to make a sprite that jumps around and reacts when clicked.
4. Follow Revonix lab safety, device and privacy rules (private info stays private; usernames without surnames).
5. Playtest a friend's game and give one Glow and one Grow.

### Standards mapping

| Framework | Mapping |
|---|---|
| CBSE CT&AI | Algorithmic thinking (sequencing game steps); Decomposition (goal/rules/challenge/feedback); Pattern recognition (finding the pattern in games children already play) |
| NCERT | Maths: Class 4 *Maths Mela* opening chapters on number and patterns (random numbers as "the computer rolls a dice"); TWAU: games we play (family and community) |
| NEP / NCF-SE | Play-based learning; Indian traditional games (*kho-kho*, *chor-police*, *pithu/lagori*) as entry points |
| CSTA 1B | 1B-AP-10 (events, loops), 1B-AP-13 (iterate with user feedback), 1B-AP-17 (explain choices), 1B-IC-21 (public vs private info) |
| AI4K12 | Big Idea 5 Societal Impact (light: games and apps around us; private information) |

### Materials & tech
- Scratch 3 via Teacher Account (scratch.mit.edu); Scratch Desktop installed as fallback.
- Starter file `M1-ClickGame-Starter.sb3` (one sprite, a backdrop, no code) and solution `M1-ClickGame-Solution.sb3` on the pen drive.
- Printed: **Game Anatomy card** (Goal / Rules / Challenge / Feedback with icons), **Class 3 Skill Check** sheet, **Lab Promise** poster, sticky notes (2 colours), Driver/Navigator lanyards.
- A soft ball, 10 paper cups, a coin (for the S1 unplugged games).
- Badge card + Game Spark sticker.
- Consent register (verify every child has parental consent on file before first login).

### Key vocabulary
| Term | Child-friendly meaning | Hindi gloss (optional) |
|---|---|---|
| Game | Something you play where you make choices to reach a goal | खेल |
| Goal | What the player is trying to do | लक्ष्य |
| Rule | What you can and cannot do | नियम |
| Feedback | How the game tells you how you are doing (sound, score, message) | प्रतिक्रिया |
| Random | Not planned; like rolling a dice | अनियमित / कोई भी |
| Player | The person playing your game | खिलाड़ी |
| Playtest | Letting someone play your game to find what to improve | परखना |

---

### Session plans

#### LE-C4-M1-S1 · Stories vs Games: What makes a game fun?

**Objectives:** Students will be able to (1) sort activities into "stories" and "games", (2) identify goal, rules, challenge and feedback in a familiar game, (3) state the Revonix Lab Promise.

**Remember Ring (from Class 3):**
1. *(~1 week: Class 3 M10 portfolio)* What was your favourite project in Class 3? Show me one block you used in it with your hands (e.g. the "say" shape).
2. *(~4 weeks: Class 3 M9 capstone)* What does the `repeat (10)` block do?
3. *(~12 weeks: Class 3 M8 AI)* True or false: "AI learns from examples." What is one secret we never tell an app?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Circle on the floor. Three questions, quick hands-up and "turn and tell your partner". |
| 5–10 | Hook | Facilitator tells a 1-minute story: "Raju walked to the mango tree. He picked a mango. He went home." Ask: "Was that fun to *play*?" Then: "Now *you* are Raju. You have 10 seconds to pick as many paper-cup 'mangoes' as you can, but if I say 'Monkey!' you freeze." Two volunteers play. Ask: "What changed? Why was the second one exciting?" |
| 10–20 | Teach (unplugged) | **Game Anatomy.** Show the Game Anatomy card. Play 2 quick rounds of a known game (*Chor-Police* hand version or "Paper cup toss": throw the ball into cups, 3 tries). After each, the class fills in on the board: Goal? Rules? Challenge (what makes it hard)? Feedback (how do you know you're winning)? Then "Story or Game?" sort: facilitator calls out *a cartoon on TV, Ludo, a Panchatantra book, cricket, Snakes & Ladders, a birthday video, Kho-kho*; children stand on the "Story" side or the "Game" side of the room. Key line: **"In a story, the maker decides everything. In a game, the player makes choices."** |
| 20–33 | Guided (unplugged design) | In pairs, children open their Game Designer's Notebook and **invent a 1-minute classroom game** using only a ball, cups or a coin. They fill in the 4 boxes. Facilitator circulates with prompts: "What stops it being too easy? How does the player know they scored?" |
| 33–45 | Independent (pairs) + Lab Promise | 4 pairs demo their game in 60 seconds each; the class names its goal/rules/challenge/feedback. Then the **Lab Promise** (5 lines, read aloud together and signed in notebooks): 1. I handle devices gently, with clean dry hands. 2. I keep my private info private (full name, school, address, phone, photo). 3. I use only my Revonix username. 4. I am kind to other makers. 5. When I'm stuck I try, then ask 3 friends, then ask the facilitator. |
| 45–50 | Share & reflect | Exit ticket + preview: "Next time we wake up our Scratch skills and you'll get your game-maker login." |

**Differentiation:** *Support:* give pairs a half-filled anatomy card (goal already written) and a picture-word bank. *Stretch:* "Add a second rule that makes your game fairer for younger children."

**Common misconceptions:** "A game must have a winner and loser" (single-player games have goals too); "Anything with a screen is a game" (a cartoon has no player choice); "Feedback means a prize" (it can be a sound, a score, a smile).

**Exit ticket:** Slip: "Name one game you love. Write its goal and one rule." + thumbs: "I can tell a story from a game."

**Facilitator notes:** No devices today; this protects the first session for relationships and the Lab Promise. Check the consent register before S2; any child without consent does S2 on the offline Scratch Desktop, unsaved, until consent arrives. Keep the paper-cup game short and safe (no running). Note children who are quiet in the pair task for later pairing.

---

#### LE-C4-M1-S2 · Scratch Refresh + Skill Check (diagnostic)

**Objectives:** Students will be able to (1) log in safely with a Revonix username, (2) show which Class 3 Scratch skills they remember (diagnostic), (3) make a sprite move, talk and play a sound when the green flag is clicked.

**Remember Ring:**
1. *(1 week)* Name the four parts of a fun game.
2. *(4 weeks, Class 3)* Which block makes a sprite speak in a speech bubble?
3. *(12 weeks, Class 3)* What is a "backdrop"? Point to where you would change it.

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Quick-fire with mini whiteboards (or fingers 1–4 for multiple choice). |
| 5–10 | Hook + safe login | Show the login card: each child's username `rvx-[school]-[name]-[no.]` and a picture password hint. Script: "This username has no surname and no school name. Why?" (private info). Children log in; facilitator and co-facilitator support. Offline machines open Scratch Desktop. |
| 10–15 | Teach (Use) | Projector: open the starter. Ask "Predict: what will this do?" for a 3-block script: `when green flag clicked` → `say [Namaste!] for (2) seconds` → `play sound (Meow) until done`. Run it. Recap the block categories by colour: Motion (blue), Looks (purple), Sound (pink), Events (yellow), Control (orange). |
| 15–35 | Guided build: **Class 3 Skill Check** | Pairs work through 5 checkpoint cards, ticking each when done (the facilitator walks round and signs). **C1** Pick a sprite and a backdrop of an Indian place (e.g. "Taj Mahal"-style backdrop from the library, or paint one). **C2** On green flag, sprite says hello for 2 s. **C3** Sprite glides to another spot (`glide (1) secs to (random position)`). **C4** Sprite plays a sound and changes costume. **C5** Use `repeat (10)` with `next costume` + `wait (0.2)` to make it dance. Each card has a picture of the target blocks. |
| 35–43 | Independent | "Wake-up remix": add any one thing you remember from Class 3 (a second sprite, a key press, a backdrop switch). Swap Driver/Navigator at 39'. |
| 43–50 | Share & reflect | Two pairs show their remix. Save as `Firstname-Rollno-SkillCheck`. Exit ticket. |

**Differentiation:** *Support:* new joiners pair with a Class 3 alumnus and use the **Catch-Up Pack** card 1; they aim for C1–C3. *Stretch:* fast finishers try card C6: "Make the sprite move when the space key is pressed."

**Common misconceptions:** Dragging a block near a script but not snapping it in (look for the white "shadow"); thinking you must click each block, not the green flag; deleting the only sprite.

**Exit ticket:** Facilitator records checkpoint ticks (C1–C5) in the Observation Journal: this is the **diagnostic**. Students self-rate: 🙂 "I remember a lot" / 😐 "Some" / 🙁 "I need help".

**Facilitator notes:** Use the diagnostic to pair children for the month: mix a confident child with a less confident one, and keep two new joiners apart. Write usernames on cards, not on the board. If Wi-Fi fails, everyone moves to Scratch Desktop; nothing in M1 needs the internet. Say: "Scratch is made by people at MIT. It is free and it's a real tool used by millions of children."

---

#### LE-C4-M1-S3 · Jumping Sprites: Random positions and forever

**Objectives:** Students will be able to (1) use `go to (random position)` to move a sprite somewhere unpredictable, (2) use `forever` to keep the sprite jumping, (3) explain the difference between `repeat (10)` and `forever`.

**Remember Ring:**
1. *(1 week)* Which colour are the Events blocks? Name one.
2. *(4 weeks, Class 3)* What does `wait (1) seconds` do in a script?
3. *(12 weeks, Class 3)* Show with your hand how many times `repeat (4)` runs the blocks inside it.

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Pairs answer on fingers, one asks, one answers. |
| 5–12 | Hook (unplugged): "The Jumping Frog" | One child is the "Frog". The facilitator rolls two foam dice and calls the number; the Frog hops to that numbered paper square on the floor (squares 2–12). Class predicts: "Can you guess where the frog goes next?" (No! That is **random**.) Then: "How long should the frog keep jumping?" A child says "10 times" → that's `repeat (10)`. Another says "Until the game ends" → that's `forever`. |
| 12–20 | Teach (Use → Investigate) | Projector: script A `when flag clicked` → `repeat (10)` { `go to (random position)`, `wait (1)` }. Script B: same with `forever`. Predict, run, compare. "Which one would be better for a game? Why?" Show the red **stop sign** to stop a forever loop. |
| 20–35 | Guided build (Modify) | Every pair: choose a sprite (Frog, or paint a mosquito/firefly). Build Script B. Then modify: (a) change `wait (1)` to `wait (0.5)`; what happens? (b) add `start sound (pop)` inside the loop; (c) add `switch costume to [next]` so it animates. Navigator checks against the card. |
| 35–45 | Independent | "Make it yours": choose a backdrop (a pond, a kitchen, a cricket ground), make the speed feel right ("not too fast, not too slow"). Facilitator asks each pair: "What number makes it fun? Why?" |
| 45–50 | Share & reflect | Quick look at 3 projects on the projector. Exit ticket. Save. |

**Differentiation:** *Support:* half-built file with the `forever` loop already placed. *Stretch:* make the sprite get a little smaller each jump (`change size by (-2)`) and reset size on the green flag.

**Common misconceptions:** "`forever` breaks the computer" (it runs until you press stop); putting `wait` outside the loop so the sprite teleports wildly; "random means the same place every time".

**Exit ticket:** "Draw what `forever` looks like. When would you use `forever` instead of `repeat (10)`?"

**Facilitator notes:** This is the first appearance of `forever`, the Class 4 workhorse block. Name it as "the game heartbeat: it keeps checking". If machines are slow, keep wait times ≥0.3 s. Collect 3 good speed examples to show in S4.

---

#### LE-C4-M1-S4 · Click-the-Sprite: Making it a game

**Objectives:** Students will be able to (1) use `when this sprite clicked` to react to a player, (2) add feedback (sound, costume or "say"), (3) apply goal/rules/challenge/feedback to their own click game.

**Remember Ring:**
1. *(1 week)* What does `go to (random position)` do?
2. *(4 weeks)* What is the difference between a story and a game?
3. *(12 weeks, Class 3)* Which block makes something happen when you press a key?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Mini whiteboards. |
| 5–10 | Hook | Play the facilitator's demo **"Catch the Mosquito"**: a mosquito jumps around a bedroom; clicking it plays a "slap" sound, shows "Gotcha!" and changes to a squashed costume for a moment. Ask: "What's the goal? the rules? the challenge? the feedback?" |
| 10–17 | Teach (Use) | Build the click script live, asking children to call out each block: `when this sprite clicked` → `start sound (Clap)` → `say [Gotcha!] for (0.5) seconds` → `go to (random position)`. Point out: there are now **two scripts on one sprite** running at the same time (the forever jumper from S3 and the click reactor). "A game is lots of little scripts working together." |
| 17–32 | Guided build (Modify) | Pairs open their S3 project and add the click script. Modify challenges (cards): **M1** change the feedback sound; **M2** make the sprite switch to a "caught" costume then back; **M3** make the challenge harder by shortening `wait`. Swap roles at 25'. |
| 32–45 | Independent (Create) | **Design moment**: in the notebook, each pair fills in their own game card: *Name, Goal, Rules, Challenge, Feedback*. Ideas wall: *Tap the Laddoo before the cat eats it*, *Catch the Firefly*, *Pop the Diwali balloon*, *Swat the Mosquito (dengue awareness)*, *Click the Cricket Ball*. Start building their own version (new sprite/backdrop + both scripts). |
| 45–50 | Share & reflect | 2 pairs read their game card aloud; class guesses the challenge. Exit ticket. Save as `Firstname-Rollno-ClickGame-v1`. |

**Differentiation:** *Support:* starter file with the jumping script done; they add only the click script. *Stretch:* add a second sprite that must **not** be clicked (e.g. a friendly bee) that says "Ouch, not me!" Optional teaser for very fast pairs: "Can you show how many you've caught?" (they may peek at Variables; the full score lesson is in M3).

**Common misconceptions:** Putting `when this sprite clicked` *inside* the forever loop (hat blocks only go on top); expecting the click script to work without clicking the green flag first; clicking the sprite in the Sprite list instead of on the stage.

**Exit ticket:** "Two scripts on one sprite: can they run at the same time? Yes / No. Write one word that is the *feedback* in your game."

**Facilitator notes:** Emphasise **events start scripts**. If mosquitoes feel unkind, offer non-violent alternatives (catch, collect, tap). Check projects are saved; S5 is showcase day. Plan the gallery-walk layout: laptops arranged in a U, games open in full-screen mode.

---

#### LE-C4-M1-S5 · Playtest Party + Game Spark badge

**Objectives:** Students will be able to (1) finish and polish a click-the-sprite game, (2) playtest others' games and give one Glow and one Grow, (3) reflect on what made their game fun.

**Remember Ring:**
1. *(1 week)* What is the "hat" block that reacts when a player clicks a sprite?
2. *(4 weeks)* What is one line of our Lab Promise?
3. *(12 weeks, Class 3)* What is one thing that is "private information"?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Quick round. |
| 5–8 | Hook | "Today you are game designers *and* testers. Real game companies, even Indian studios making phone games, test their games with real players before launch." |
| 8–20 | Digital citizenship micro-lesson (see below, 12 min of the 15–20 min lesson; rest is woven into the gallery walk) | **"Kind Players, Safe Players."** |
| 20–30 | Guided polish | Polish checklist on the board: ☐ Title on the backdrop (no surname) ☐ Green flag starts it ☐ Clicking gives feedback ☐ Speed feels fair ☐ Instructions: sprite `say`s "Click me if you can!" at the start. Pairs fix two items. |
| 30–43 | Gallery walk (Glow & Grow) | Half the class stays as "game hosts", half walk and play (5 min), then swap. Visitors leave a yellow sticky (*Glow*: "I liked…") and a green sticky (*Grow*: "Maybe try…"). Facilitators conduct 1-minute "walk me through it" chats with 5–6 pairs (rest in S1 of M2 if needed). |
| 43–50 | Share & reflect | Each child writes the portfolio line: "I am proud of… Next time I will…". Award **Game Spark** stickers to those meeting criteria. Exit ticket. |

**Differentiation:** *Support:* hosts can use a sentence card to explain their game ("The goal is… You click… When you…"). *Stretch:* add a start screen backdrop and a second level of speed after 10 seconds (using `wait (10)` then a faster loop; a preview of timers).

**Common misconceptions:** "A Grow means my game is bad" (every real game gets Grows); "More sprites = better game" (fun comes from a clear challenge).

**Exit ticket:** "Write one Grow you received and how you could fix it." (This feeds the M2 S1 warm-up.)

**Facilitator notes:** Record a 30-second screen capture of each game for the portfolio (no faces or voices). Collect `.sb3` files to the class folder. Send the parent update. Children who were absent get the badge in M2 S1 after a 5-minute check.

---

### Monthly project brief: Click-the-sprite mini game

**Brief:** "Make a 1-minute game where a character jumps around the screen and the player tries to click it. Your game must have a **goal**, a **rule**, a **challenge** and **feedback**. Use an Indian setting or character if you like (a laddoo, a firefly in a village at night, a cricket ball at Eden Gardens)."

**Must-haves:** green-flag start; a `forever` jumping script with `go to (random position)` and `wait`; a `when this sprite clicked` script with feedback; an instruction message.
**Nice-to-haves:** costume change on click; a second "don't click me" sprite; a start screen.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Sprite moves or reacts, but not both; game can't be played | Sprite jumps and reacts, but speed makes it unplayable or it needs fixing to start | Starts on green flag, jumps forever, reacts to clicks; a friend can play it without help | Plays smoothly, with instructions and an extra feature (second sprite, start screen) that works |
| **Concept use** (events, forever, random) | Uses one event block only | Uses `forever` *or* `when this sprite clicked` correctly | Uses `forever`, `go to random position`, `wait` and `when this sprite clicked` correctly together | Explains why `forever` is better than `repeat` here and tunes `wait` for fairness |
| **Creativity / Design** | Default sprite and backdrop, no theme | Own sprite *or* backdrop | Clear theme (sprite + backdrop + sound match) and the 4 game parts are visible | Original idea with personality (costumes, sounds, message) that players enjoyed |
| **Process** | Notebook game card empty | Card partly filled; little role swapping | Game card complete; swapped Driver/Navigator; acted on one Grow | Tested with 2+ players and made two improvements from feedback; helped another pair |

### Digital citizenship micro-lesson (S5, ~15 min): "Kind Players, Safe Players"

1. **Story (3 min):** "Meera made a game and shared it in class. Someone wrote 'This is the worst game ever.' Another wrote, 'I liked the sound! Maybe make it a bit slower.' Which comment helps Meera? How did the first one make her feel?"
2. **Sort (5 min):** Cards: *"Your game is boring." / "I liked the firefly glow!" / "What's your home address? I'll come and play." / "Can you make the cat bigger?" / "Tell me your password so I can fix your game."* Children sort into **Kind & Safe**, **Unkind**, **Unsafe (private info)**. Discuss why asking for an address or a password is unsafe, even from someone who seems friendly.
3. **Rule card (2 min):** "Glow first, Grow second, never ask for or share private info."
4. **Applied in the gallery walk (5 min):** stickies must follow the rule; facilitator reads 3 great examples aloud.

### Skill Badge: **Game Spark**
Awarded when the student (with their pair): ✔ builds a working click-the-sprite game that starts on the green flag; ✔ uses `forever` and `when this sprite clicked`; ✔ names the four game parts in their own game; ✔ gives at least one kind Glow and one useful Grow in the gallery walk.

### Parent update (send via school diary/app)
> This month in Revonix *Game Builders*, your child moved from making stories to making **games**. They learnt that every fun game has a goal, rules, a challenge and feedback, and they built a "click-the-sprite" game in Scratch where a character jumps around and the player tries to catch it. Ask your child to explain the "forever" block and to name the four parts of their game. Your child's username has no surname or school name, and their projects stay private to the class.

### Facilitator tips & troubleshooting
- **Login problems:** keep printed username cards; reset passwords from the Teacher Account dashboard ("Class → Students → Reset password"). If the Teacher Account is not yet approved by Scratch (can take a day), run all of M1 on Scratch Desktop.
- **Sprite vanished:** usually dragged off-stage or hidden. Click `show`, or `go to x: (0) y: (0)` (a teaser for M2).
- **Forever loop won't stop:** red stop sign; in Desktop, pressing the green flag again restarts everything.
- **Clicking does nothing:** green flag not pressed, click script on the wrong sprite (check the sprite thumbnail highlighted), or the sprite is behind another sprite (`go to [front] layer`).
- **No sound:** check headphones/volume; Scratch Desktop sometimes needs one click on the stage before sound plays.
- **Mixed-ability pairs struggling:** enforce "Navigator reads, Driver drags" and the Switch! signal; never let one child hold the mouse all period.
- **Timing risk:** S2 diagnostic can run long; the Skill Check cards can be finished as the S3 warm-up.


---

## Month 2 (July): Coordinates & Control

| | |
|---|---|
| Month # | M2 |
| Calendar month | July (school reopens after summer) |
| Theme | Coordinates & Control: the x-y grid (link to NCERT Maps), arrow-key movement, forever loops |
| Sessions | **8** (full month) |
| Driving question | **"How does the computer know *where* everything is, and how can a player move a character there?"** |
| Project | **Move-the-character game**: "Dabbawala Dash" (deliver tiffins to 3 addresses on a Mumbai street map) or the student's own version |
| Badge | **Grid Navigator** |

### Month learning outcomes
Students will be able to:
1. Describe any point on the Scratch stage as (x, y), knowing the centre is (0, 0), x runs from −240 to 240 and y from −180 to 180.
2. Place and move sprites precisely with `go to x: y:`, `glide to x: y:`, `change x by` and `change y by`.
3. Control a character with the arrow keys, first with key events and then with a `forever` loop that keeps checking the keys.
4. Explain why games need a `forever` loop (the game "heartbeat").
5. Build and playtest a move-the-character game with a clear start position and goal.

### Standards mapping

| Framework | Mapping |
|---|---|
| CBSE CT&AI | Algorithmic thinking (grid movement, multi-step routes); Abstract thinking (a position becomes two numbers); Pattern recognition (positive/negative directions) |
| NCERT Maths | Class 4 *Maths Mela*: maps, directions and grids (reading a location on a grid); bridges to Class 5 "Maps and Locations". Negative numbers appear informally as "left of 0 / below 0" on a number line |
| NCERT TWAU | Our surroundings: reading a neighbourhood map, landmarks, directions; Mumbai's dabbawalas as a community-helper system |
| NEP / NCF-SE | Experiential learning (body-on-grid); Maths + TWAU integration |
| CSTA 1B | 1B-AP-10 (events, loops), 1B-AP-11 (decompose movement into up/down/left/right), 1B-AP-15 (test and debug), 1B-AP-16 (pair roles), 1B-IC-21 (public vs private info) |
| AI4K12 | Big Idea 2 Representation & Reasoning: computers represent the world as numbers (a position is stored as x and y); delivery robots and map apps use coordinates too |

### Materials & tech
- Scratch 3 (Teacher Account) / Scratch Desktop.
- Starter files: `M2-XYGrid.sb3` (the **Xy-grid** backdrop from the Scratch library + Cat), `M2-IndiaMap-Grid.sb3` (simplified India outline with 6 monument sprites piled in the centre), `M2-DabbawalaDash-Starter.sb3` (Mumbai street backdrop, Dabbawala sprite, 3 building sprites, no code), solution `M2-DabbawalaDash-Solution.sb3`.
- Unplugged: **2 m × 2 m floor grid** from −4 to +4 on each axis (vinyl mat, or masking tape/chalk), x-axis in red tape, y-axis in blue; 6 monument cards (Taj Mahal, Gateway of India, Charminar, Victoria Memorial, Meenakshi Temple, Golden Temple); coordinate cards; A4 grid worksheets; Playtest Cards.
- Driver/Navigator lanyards, sticky notes, Grid Navigator stickers.

### Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Coordinate | A pair of numbers (x, y) that tells exactly where something is | निर्देशांक |
| x | How far left or right (left of centre is negative) | — |
| y | How far up or down (below centre is negative) | — |
| Origin | The centre point (0, 0) | मूल बिंदु |
| Stage | The Scratch screen: 480 steps wide, 360 tall | मंच |
| Forever loop | A loop that keeps going until the game stops: the game's heartbeat | हमेशा |
| Control | How the player moves the character | नियंत्रण |

---

### Session plans

#### LE-C4-M2-S1 · Human Coordinates: The floor grid

**Objectives:** Students will be able to (1) find a point on a floor grid from an (x, y) pair, (2) explain that x is left/right and y is up/down, (3) describe a classmate's position using coordinates.

**Remember Ring:**
1. *(last session, April)* What are the four parts of a fun game?
2. *(April)* What does `go to (random position)` do?
3. *(Class 3, long ago)* Which way does a sprite face when it points in direction 90?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Welcome back after summer. Ask: "Who remembers the Grow they got on their April game?" |
| 5–10 | Hook | "A delivery agent is coming to your house. You say, 'It's near the big tree.' Will they find it?" Discuss addresses, PIN codes and map pins. "Computers need *exact* places. Today we learn the computer's secret address system." |
| 10–20 | Teach (unplugged, floor grid) | Show the centre (0, 0) where the red x-line and blue y-line cross. Chant with actions: **"x goes across (arms out), y goes up to the sky (arms up)."** Facilitator stands at (3, 0), (0, 2), (−2, 0); the class shouts the coordinates. Negatives are "the left side of zero" and "below zero" (like −2 °C in Leh in winter). **Always x first: "walk along the corridor, then climb the stairs."** |
| 20–35 | Guided (unplugged): "Monument Hunt" | Monument cards on grid points. A child draws a coordinate card, e.g. (−3, 2), walks there and names the monument (Golden Temple). Then reverse: "Where is the Charminar?" Class: "(2, −1)!" Pairs take turns: one gives coordinates, one walks. |
| 35–45 | Independent (paper) | Worksheet "Dabbawala's Day": plot 4 points (home, station, office, school), write their coordinates, draw the route. Challenge: "What coordinate is exactly halfway between (−4, 0) and (4, 0)?" |
| 45–50 | Share & reflect | Exit ticket. Teaser: "The Scratch stage has the same grid, but it is 480 steps wide!" |

**Differentiation:** *Support:* worksheet with only positive numbers (one quadrant) and a finger-tracing strip. *Stretch:* "Give me a coordinate where x and y are both negative. Which corner of the room is that?"

**Common misconceptions:** Reading y first (fix with the chant); thinking (2, 3) and (3, 2) are the same place (walk both); treating negative numbers as impossible.

**Exit ticket:** Half-slip with a small grid: "Mark (2, −1). Write the coordinates of the star." (star printed at (−3, 2)).

**Facilitator notes:** Leave the grid taped down for S3's warm-up if the room allows. Children who forgot logins over summer get login cards before S2. Tell the school's Maths teacher this links to the maps/grids chapter.

---

#### LE-C4-M2-S2 · The Scratch Stage is a Grid

**Objectives:** Students will be able to (1) read the mouse and sprite x, y positions in Scratch, (2) use `go to x: () y: ()` to place sprites exactly, (3) state the edges of the stage (±240, ±180).

**Remember Ring:**
1. *(last session)* Which number comes first in a coordinate?
2. *(April)* What does the `forever` block do?
3. *(Class 3)* How do you add a backdrop from the library?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Mini whiteboards. |
| 5–10 | Hook | Projector: open `M2-XYGrid.sb3`. Move the mouse; the x and y numbers below the stage change. "It's our floor grid, but bigger! Who can put the mouse on (200, 150)?" |
| 10–17 | Teach (Use → Investigate) | Show the sprite info panel (x, y boxes). Drag the cat; watch the numbers. Predict `go to x: (0) y: (0)`, run. Then `go to x: (-240) y: (0)`: "Why is the cat half off the screen?" (Its centre is on the edge.) Board: **left −240, right 240, top 180, bottom −180**. |
| 17–32 | Guided build: "Place the Monuments" | Open `M2-IndiaMap-Grid.sb3`. A card gives each monument's approximate coordinates (Golden Temple (−60, 130), Taj Mahal (−20, 60), Victoria Memorial (90, 30), Gateway of India (−120, −30), Charminar (−40, −60), Meenakshi Temple (−50, −140)). Each monument gets `when green flag clicked` → `go to x: () y: ()`. Click the flag: every monument jumps to its city. Navigator reads, Driver types. |
| 32–44 | Independent | "Add your own place": a sprite for your city or a place you visited (Hawa Mahal, Kaziranga, Marine Drive). Find its coordinates by hovering the mouse, then add `say [I am Hawa Mahal in Jaipur!] for (2) secs`. Switch roles at 38'. |
| 44–50 | Share & reflect | Two pairs share. Exit ticket. Save as `Firstname-Rollno-MonumentMap`. |

**Differentiation:** *Support:* starter with 3 monuments already placed. *Stretch:* "Make the Taj Mahal glide to Agra from (0, 0) instead of jumping." (preview of S3).

**Common misconceptions:** Typing x into the y box; dropping the minus sign; thinking dragging a sprite on the stage "saves" its start (only `go to` under the green flag guarantees it).

**Exit ticket:** "Where is the centre of the Scratch stage? What is the x of the right edge?"

**Facilitator notes:** Say clearly that the map is simplified ("roughly where"). Teach the **reset habit** now: every game sprite starts with `go to x: y:` under the green flag. This prevents most M2 bugs. Put it on the class Tricks Wall.

---

#### LE-C4-M2-S3 · Routes: glide, change x, change y

**Objectives:** Students will be able to (1) use `glide (1) secs to x: () y: ()` for a route, (2) use `change x by` and `change y by` to move step by step, (3) predict where a sprite ends after a sequence of changes.

**Remember Ring:**
1. *(last session)* What are the x values of the left and right edges?
2. *(1 week)* What is (0, 0) called?
3. *(April)* What does "random" mean?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook (unplugged): "Auto-rickshaw driver" | A child starts at (0, 0) on the floor grid. Facilitator calls **"change x by 2!"**, **"change y by −1!"**, **"change x by −3!"** The class predicts the final spot before the child walks: (−1, −1). |
| 10–17 | Teach (Predict → Run → Investigate) | On screen: `go to x: (0) y: (0)`, `change x by (100)`, `change y by (50)`, `change x by (-150)`. **Predict** the end on whiteboards, **Run**, **Investigate**: "If we swap two lines, do we end in the same place?" (yes, but by a different path). Show `glide (2) secs to x: (100) y: (100)` for smooth travel. |
| 17–32 | Guided build: "Auto Route" | Town-map backdrop (home, market, temple, school). Auto sprite: `when green flag clicked` → `go to x: (-200) y: (-140)` → `glide (2) secs to x: (-200) y: (50)` → `say [Market!] for (1) secs` → `glide (2) secs to x: (120) y: (50)` → `say [School!] for (1) secs` → … Pairs complete the 4-stop route on the route card. |
| 32–44 | Independent | Own route: home → 3 places of your choice, a horn sound at each stop. Add `set rotation style [left-right]` and `point in direction` so the auto faces the way it drives. |
| 44–50 | Share & reflect | Exit ticket; save. |

**Differentiation:** *Support:* route card with coordinates pre-written and block colours shown. *Stretch:* "Drive a perfect rectangle using only `change x` and `change y`. Spot the pattern and use `repeat`."

**Common misconceptions:** "`change x by 50` = `go to x: 50`" (change *adds* to where you are; go to *jumps* to an exact spot); glide time too short (looks like a jump); sprite flips upside down when facing left (rotation style fix).

**Exit ticket:** "A sprite is at (10, 10). It does `change x by (20)` then `change y by (-30)`. Where is it now?" (Answer: (30, −20).)

**Facilitator notes:** "Change vs go to" is today's key idea; if many slips are wrong, act it out again with two children at the start of S4.

---

#### LE-C4-M2-S4 · Arrow-Key Control (+ digital citizenship)

**Objectives:** Students will be able to (1) move a character with four arrow keys using `when [key] pressed`, (2) choose a sensible step size, (3) sort information into public and private (micro-lesson).

**Remember Ring:**
1. *(last session)* Difference between `change x by 50` and `go to x: 50`?
2. *(1 week)* Which way is negative y?
3. *(April)* Which block reacts when the player clicks a sprite?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–23 | **Digital citizenship micro-lesson (18 min): "Public or Private?"** | See the micro-lesson section below. Screens down. |
| 23–28 | Teach (Use) | "A game needs the player in control." Demo 4 scripts: `when [right arrow] key pressed` → `point in direction (90)` → `change x by (10)`; left → `point in direction (-90)`, `change x by (-10)`; up → `change y by (10)`; down → `change y by (-10)`. Under the green flag: `set rotation style [left-right]`, `go to x: (0) y: (0)`. |
| 28–40 | Guided build | Pairs pick a character (a cow, a girl on a cycle, a peacock) and build all four scripts. Test: "Walk to the top-right corner. What are the coordinates there?" Navigator reads them from the info panel. |
| 40–46 | Independent | Try step sizes 2, 10 and 30. Which feels best? Hold a key down: notice the little *pause* before continuous movement. "Ugh, the pause! Next class we fix it with a forever loop." |
| 46–50 | Share & reflect | Exit ticket; save as `Firstname-Rollno-ArrowWalk`. |

**Differentiation:** *Support:* right-arrow script given; right-click → duplicate and edit for the others. *Stretch:* add `next costume` to each script for a walking animation; add W-A-S-D as a second player's keys.

**Common misconceptions:** Using `move (10) steps` for up/down (it moves in the facing direction); putting key scripts under the green flag; thinking the pause is a bug in their code (it's the keyboard's auto-repeat delay).

**Exit ticket:** "Which block goes under `when [down arrow] key pressed`?" (circle: change x by −10 / change y by −10 / turn 90). Plus: "Something that is private is…"

**Facilitator notes:** Running the micro-lesson before screens gets full attention. The auto-repeat pause is a deliberate "productive annoyance" that motivates S5.

---

#### LE-C4-M2-S5 · Forever: The Game Heartbeat

**Objectives:** Students will be able to (1) make smooth movement with a `forever` loop that checks `key pressed?`, (2) use `forever` for background animation, (3) explain why a game needs a loop that keeps checking.

**Remember Ring:**
1. *(last session)* Which direction number makes a sprite face left?
2. *(1 week)* Where is `go to x: (0) y: (-180)`?
3. *(April)* What is "feedback" in a game?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook (unplugged): "The Security Guard" | A child is a guard who must say "Who's there?" whenever someone touches the classroom door. Version 1: the guard checks once, then sits down and closes their eyes. Children sneak past. Version 2: the guard **keeps checking, forever**. Nobody sneaks past. "Games need a guard who never stops checking." |
| 12–20 | Teach (Use → Investigate) | The heartbeat script: `when green flag clicked` → `go to x: (0) y: (-100)` → `forever` { `if <key (right arrow) pressed?> then` `change x by (5)`; `if <key (left arrow) pressed?> then` `change x by (-5)` }. Run: smooth! "The `if` block is a question the guard asks. Next month is all about `if`; today it's our key-checker." Investigate: remove `forever`. What happens? (It checks once, so nothing moves.) |
| 20–35 | Guided build | Pairs rebuild their S4 character with the forever key-checker for all four arrows. Then add a second sprite with a **background forever loop**: a cloud `forever` { `change x by (1)`, `if on edge, bounce` } or a flapping bird `forever` { `next costume`, `wait (0.2) seconds` }. |
| 35–45 | Independent | "Walk around the village": the player walks a character while at least two things move on their own in forever loops (a bullock cart, a kite, the sun). |
| 45–50 | Share & reflect | "Heartbeat check": each pair points to their forever loops as the facilitator walks by. Exit ticket. |

**Differentiation:** *Support:* right-arrow key-checker given; duplicate the `if` and edit. *Stretch:* "run button": `if <key (space) pressed?>` → bigger steps.

**Common misconceptions:** Putting `forever` inside the `if`; two green-flag scripts both moving the same sprite; trying to snap blocks *below* `forever` (it has no bottom notch, because nothing after it would ever run).

**Exit ticket:** "Draw the guard. Finish: *Without forever, the game checks only…*"

**Facilitator notes:** This is the most important session of the month. Treat `if` as a "key-checker recipe" today; M3 unpacks it. A `forever` loop repeats about 30 times a second; children love hearing that.

---

#### LE-C4-M2-S6 · Project Build: Dabbawala Dash

**Objectives:** Students will be able to (1) break a move-the-character game into sprites and scripts, (2) place delivery points at chosen coordinates, (3) use `wait until <touching [ ]?>` so a delivery point reacts when reached.

**Remember Ring:**
1. *(last session)* Why does a game need a `forever` loop?
2. *(1 week)* Which block puts every sprite in its start place when a game begins?
3. *(April)* Name a block that gives feedback.

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | 2-minute story of Mumbai's **dabbawalas**: around 2 lakh tiffins a day, marked with colour and number codes so they almost never reach the wrong office. "Their codes are like coordinates!" Show the finished demo. |
| 10–15 | Teach: decompose | Children call out the parts while the facilitator writes. *Sprites:* Dabbawala (player), 3 buildings (customers), street backdrop. *Scripts:* Dabbawala = start position + forever arrow control; each building = go to its address + wait until touching Dabbawala → sound + "Dhanyavaad!" + hide. Children copy this "game plan" into notebooks. |
| 15–30 | Guided build | Step 1: Dabbawala starts at `(-200, -150)` with the S5 forever control. Step 2: Building 1: `when green flag clicked` → `show` → `go to x: (150) y: (120)` → `wait until <touching (Dabbawala)?>` → `start sound (Coin)` → `say [Tiffin mila! Dhanyavaad!] for (1) secs` → `hide`. |
| 30–45 | Independent | Add Buildings 2 and 3 at **your own coordinates** and record them in the notebook "Address Book". Paint or pick a backdrop. Switch at 37'. |
| 45–50 | Mid-point peer check | Pairs swap seats with neighbours, play for 2 minutes and give one Glow and one Grow aloud. Save as `Firstname-Rollno-DabbawalaDash-v1`. |

**Differentiation:** *Support:* Building 1 complete in the starter; drag its script onto Buildings 2 and 3 in the sprite list, then change only the coordinates. *Stretch:* a tiffin sprite that follows the dabbawala (`forever` → `go to (Dabbawala)`).

**Common misconceptions:** Wrong sprite chosen in the `touching` dropdown; buildings not reappearing on replay (needs `show`); placing a building beyond the edge (x > 240).

**Exit ticket:** Notebook Address Book check: three building coordinates written correctly and matching the game.

**Facilitator notes:** `wait until <touching>` is a gentle sensing preview; M3 develops it. Accept other themes: *Postwoman delivers rakhis*, *Guide the cow home through Jaipur*, *Help the Olive Ridley turtle reach the sea*. Three targets is enough.

---

#### LE-C4-M2-S7 · Polish & Playtest

**Objectives:** Students will be able to (1) keep the character on the stage, (2) add instructions and a win screen, (3) improve the game using playtest feedback.

**Remember Ring:**
1. *(last session)* What does `wait until <touching (Dabbawala)?>` do?
2. *(1 week)* A sprite at (0, 0) does `change y by (-50)`. Where is it?
3. *(April)* What is a Glow? What is a Grow?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator plays a deliberately bad version: no instructions, the dabbawala walks off-screen and is lost, and nothing happens after the last delivery. "What would a player want?" Children list fixes. |
| 10–17 | Teach | Three polish moves: (1) **Instructions**: `say [Use the arrow keys to deliver all 3 tiffins!] for (3) secs` at the start. (2) **Stay on screen**: `if on edge, bounce` inside the forever loop (simple), or a coordinate fence (stretch): `if <(x position) > (230)> then` `set x to (230)`. (3) **Win screen**: a "Shabash!" backdrop. Building 3 does `switch backdrop to [Well done]` when reached (players are told to deliver in order 1-2-3, shown by numbers on the buildings). Under the green flag, the stage does `switch backdrop to [Street]`. |
| 17–32 | Guided build | Pairs add all three. The facilitator does the **replay test** on each: press the green flag twice; does everything reset? |
| 32–44 | Independent: playtest round | Each pair plays two other games and fills a **Playtest Card**: *Could I start without help? ✔/✘ · Did I stay on screen? ✔/✘ · Did I know when I won? ✔/✘ · Fun ⭐⭐⭐*. Makers fix the top issue. |
| 44–50 | Share & reflect | "What did you fix because of a tester?" Exit ticket. Save as `-v2`. |

**Differentiation:** *Support:* `if on edge, bounce` only; win backdrop already in the starter. *Stretch:* coordinate fence on all four sides; buildings slowly drift in their own forever loops.

**Common misconceptions:** Win backdrop stays on at the next start (reset it under the green flag); thinking the order of delivery is enforced by the computer (it isn't yet; counting deliveries needs a variable, which comes in M3).

**Exit ticket:** "Explain the replay test in your own words: why do we press the green flag twice?"

**Facilitator notes:** Counting all deliveries with a variable is held back for M3 on purpose. If a strong pair asks, show them Variables privately; they become your M3 helpers.

---

#### LE-C4-M2-S8 · Grid Navigator Showcase

**Objectives:** Students will be able to (1) present their game using the words coordinate, forever and control, (2) give and receive Glow & Grow feedback, (3) self-assess against the rubric.

**Remember Ring:**
1. *(last session)* Name one polish move that makes a game easier to start.
2. *(3 weeks)* What happens to y as a sprite moves up?
3. *(April)* Say one line of the Lab Promise.

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook: "Coordinate Challenge" | The facilitator calls a coordinate; every pair moves its character there as fast as possible using the info panel. "Grid Navigators, go to (100, −50)!" |
| 10–18 | Final fixes | 8 minutes on the pair's top Grow from S7. |
| 18–38 | Gallery walk with Glow & Grow | Half host, half visit (10 min), then swap. Facilitators run 2-minute **"walk me through it"** chats with a live change: "Move Building 2 to a new coordinate while I watch." |
| 38–45 | Self-assessment | Star rubric (one row per criterion). Children colour their level and write one sentence of evidence. |
| 45–50 | Badge + reflection | Portfolio line; award **Grid Navigator**. Exit ticket. |

**Differentiation:** *Support:* host sentence frame: "My character starts at (__, __). You move with… The goal is…" *Stretch:* advanced pairs demo their coordinate fence or follower sprite to the class.

**Common misconceptions:** In self-assessment, children equate "Advanced" with "most code". Remind them the rubric rewards a clear, playable game.

**Exit ticket:** "Give the coordinates of one building in your game and say why you put it there."

**Facilitator notes:** Screen-record each game (30–60 s) for portfolios. Log walk-through results in the Observation Journal (Concept use + Process). Send the parent update.

---

### Monthly project brief: Move-the-character game ("Dabbawala Dash")

**Brief:** "The dabbawalas of Mumbai deliver every tiffin to the right office, on time. Make a game where the player moves a dabbawala (or your own character) with the arrow keys to deliver to **three addresses** that you place with coordinates. Each customer says thank you, and the player sees a win screen at the end."

**Must-haves:** green-flag start with `go to x: y:` on every sprite; smooth arrow-key control in a `forever` loop; 3 targets at coordinates written in the Address Book; a reaction when reached; instructions; character stays on screen.
**Nice-to-haves:** walking animation; moving obstacles (a BEST bus, a cow); follower tiffin; win music.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Character moves only jerkily or gets lost off-screen; targets don't react | Smooth movement, but replay is broken or there are no instructions | Works from the green flag every time; smooth control; all 3 targets react; instructions and a win screen | Fully polished, with extra features (animation, obstacle, follower) that also work on replay |
| **Concept use** (coordinates, forever, control) | Positions sprites only by dragging | Uses `go to x: y:` but can't explain the numbers | Places all sprites with `go to x: y:`; uses forever + key checks; explains a position as (x, y) | Uses a coordinate fence or reasons about edges (±240, ±180); explains why forever is needed |
| **Creativity / Design** | Default sprites, no theme | Theme present, but targets are hard to see or unfair | Clear theme, readable map, targets placed so it is fair but not too easy | Distinctive Indian setting with personality; route designed to be interesting |
| **Process** | No Address Book | Address Book incomplete; few role swaps | Address Book matches the game; acted on the Playtest Card; roles swapped | Ran the replay test unprompted, fixed 2+ playtest issues, helped another pair |

### Digital citizenship micro-lesson (S4, 18 min): "Public or Private?"

1. **Warm-up (3 min):** "In a game, everyone can see your character's position. In real life, some things about *you* are public and some are private."
2. **Card sort (7 min):** Pairs sort 12 cards into **OK to share** / **Ask a grown-up first** / **Keep private**: *favourite colour, my game username, my full name, my school's name, my home address, my birthday, my favourite cricketer, a photo of my face, my phone number, my password, my city, the time I leave home*. Discuss the tricky ones: the city (fine in general, risky with school name and address together), the birthday (ask a grown-up), the time you leave home (private: it tells someone where you will be).
3. **Coordinate twist (4 min):** "If I know your x and y, I can find you. Your home address is your *real-life coordinate*."
4. **Scenario (3 min):** "A game says: 'Enter your phone number to unlock a free costume!' What do you do?" (Don't type it; tell a grown-up.)
5. **Pledge (1 min):** written in notebooks: "My real-life coordinates stay private."

### Skill Badge: **Grid Navigator**
Awarded when the student: ✔ reads and writes (x, y) positions correctly (S1–S3 exit tickets); ✔ starts every sprite with `go to x: y:`; ✔ controls a character with arrow keys inside a `forever` loop; ✔ completes a playable move-the-character game that passes the replay test.

### Parent update
> This month your child learnt the computer's "address system": every spot on the Scratch screen has an x (left–right) and a y (up–down), like the grids on maps in their Maths book. They built **Dabbawala Dash**, a game where the player moves a Mumbai dabbawala with the arrow keys to deliver tiffins to three addresses. Ask them: "Where is (0, 0)?" and "Why does a game need a forever loop?" We also talked about keeping "real-life coordinates", such as your home address and phone number, private.

### Facilitator tips & troubleshooting
- **"My character won't move":** green flag not pressed (forever control needs it); key-checker on the wrong sprite; key dropdown set to "space".
- **Moves sideways when pressing up:** they used `move (10) steps`; switch to `change y by`.
- **Upside-down character:** `set rotation style [left-right]`.
- **A building disappears at the start:** the dabbawala's start position touches it. Move the start away from targets.
- **Targets don't return on replay:** add `show` under each building's green flag.
- **Strange double movement:** two forever loops from duplicate green-flag scripts on one sprite; delete one.
- **Slow lab machines:** keep sprites ≤6; use larger steps with fewer loops.
- **No floor space:** project a grid and use a "human cursor" child with a ruler, or a desk-size grid with coins.


---

## Month 3 (August): If This, Then That

| | |
|---|---|
| Month # | M3 |
| Calendar month | August |
| Theme | If This, Then That: conditionals, touching and colour sensing, the score variable |
| Sessions | **8** (full month) |
| Driving question | **"How does a game *decide* what happens next?"** |
| Project | **"Catch the Falling Mangoes"**: a basket catches mangoes from a tree; good mangoes add to the score, stones or rotten mangoes take points away |
| Badge | **If-Then Thinker** |

### Month learning outcomes
Students will be able to:
1. Explain a conditional as a question with a yes/no answer that decides whether some blocks run ("If it's raining, then take an umbrella").
2. Use `if <> then` and `if <> then … else` inside a `forever` loop with sensing blocks: `touching (sprite)?`, `touching color ()?`, `key () pressed?`, and comparisons such as `(y position) < (-170)`.
3. Create a variable, `set` it at the start, `change` it during the game, and show it on screen as a score.
4. Combine coordinates (`pick random`), forever loops, conditionals and a score to build a complete catching game.
5. Explain that sensors and rules can be wrong: the computer does exactly what the rule says, even when the rule is a bad one.

### Standards mapping

| Framework | Mapping |
|---|---|
| CBSE CT&AI | Algorithmic thinking (multi-step rules, if-then decisions); Decomposition (falling, catching, scoring as separate scripts); Abstract thinking (a variable as a labelled box) |
| NCERT Maths | Class 4 *Maths Mela*: number operations (adding/subtracting points), comparing numbers (`>`, `<`, `=`), data handling (score tally table from playtests) |
| NCERT TWAU | Food from plants: fruits, orchards and the mango season (Ratnagiri Alphonso, Malihabadi Dussehri, Banganapalli); keeping food fresh (rotten fruit) |
| NEP / NCF-SE | Play-based learning, Maths integration (comparison and number sense in context) |
| CSTA 1B | 1B-AP-09 (variables), 1B-AP-10 (conditionals inside loops), 1B-AP-11 (decompose), 1B-AP-15 (test and debug), 1B-AP-17 (explain choices) |
| AI4K12 | Big Idea 1 Perception (sensing blocks are a sprite's "senses"; sensors can be fooled); Big Idea 2 Representation & Reasoning (if-then rules are how rule-based systems decide) |

### Materials & tech
- Scratch 3 / Scratch Desktop.
- Starter files: `M3-IfThen-Playground.sb3` (cat + coloured floor: green grass, blue river, red hot sand), `M3-Mangoes-Starter.sb3` (orchard backdrop, Basket sprite, Mango sprite, Stone sprite, no code), solution `M3-Mangoes-Solution.sb3`, debugging file `M3-Mangoes-Buggy.sb3` (for S7 support).
- Unplugged: **If-Then cards** (30 cards: condition on one side, action on the other), a sturdy basket or bucket and 10 crumpled-paper "mangoes" (yellow) and 3 "stones" (grey), a cricket scoreboard poster (Runs / Wickets / Overs), a small cardboard box labelled "Score" with number cards 0–20 inside.
- Sticky notes, Playtest Cards, If-Then Thinker stickers.

### Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Condition | A yes/no question, e.g. "Is the mango touching the basket?" | शर्त |
| If-then | If the answer is yes, then do these blocks | अगर… तो |
| If-else | If yes, do this; otherwise, do that | अगर… वरना |
| Sensing | How a sprite "notices" things: touching, colours, keys, the mouse | संवेदन |
| Variable | A labelled box that stores a number that can change, like the score | चर |
| Score | A variable that counts how well the player is doing | अंक |
| Random | A number the computer picks, like rolling a dice | — |

---

### Session plans

#### LE-C4-M3-S1 · If-Then Simon Says

**Objectives:** Students will be able to (1) state everyday rules in "if…then…" form, (2) identify the condition and the action in a rule, (3) use an `if <> then` block with `touching (mouse-pointer)?` inside a `forever` loop.

**Remember Ring:**
1. *(1 week, M2)* Why does a game need a `forever` loop?
2. *(4 weeks, M2)* What coordinates are the centre of the stage?
3. *(12 weeks, M1)* Name the four parts of a fun game.

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–15 | Hook (unplugged): "If-Then Simon Says" | The facilitator gives conditional commands: "**If** you are wearing black shoes, **then** clap twice." "**If** your name has the letter A, **then** stand up." "**If** it is raining outside, **then** open your umbrella." (Children check the window: no rain, so nobody moves!) Ask: "Why did only some people clap?" Key line: **"An if-rule asks a question. Only if the answer is YES do you do the action."** |
| 15–22 | Teach (unplugged → Scratch) | If-Then cards: pairs match conditions to actions (*If the traffic light is red → stop*, *If the milk boils → turn off the gas*, *If the bell rings → line up*). Then show the Scratch `if <> then` block: the **hexagon hole** is where the yes/no question goes. Show the hexagon sensing blocks (light blue). |
| 22–37 | Guided build (Use → Modify) | Open `M3-IfThen-Playground.sb3`. Build on the cat: `when green flag clicked` → `forever` { `if <touching (mouse-pointer)?> then` `say [Hee hee, that tickles!] for (0.5) secs` }. Run: hover the mouse over the cat. Modify: (a) change the action to `change color effect by (25)`; (b) add a second `if`: `if <key (space) pressed?> then` `change y by (20)`; (c) predict what happens if the `forever` is removed, then test. |
| 37–45 | Independent | "Three if-rules": each pair writes 3 if-then rules for their cat in the notebook, *then* builds them (e.g. "If the cat touches the edge, then say 'Ouch!'"). |
| 45–50 | Share & reflect | Two pairs read their rules aloud; the class acts them out. Exit ticket. |

**Differentiation:** *Support:* If-Then cards with picture icons; the first Scratch script is pre-built and they only change the action. *Stretch:* use `if <touching (mouse-pointer)?> then … else …`: "If the mouse touches the cat, say 'Hee hee'; else, say nothing." (Use `say []` with an empty bubble.)

**Common misconceptions:** Thinking `if` waits until the condition is true (that is `wait until`; `if` checks once and moves on, which is why it lives inside `forever`); putting the condition block *under* the `if` instead of *in* the hexagon hole; believing the action happens when the answer is "no".

**Exit ticket:** "Finish the rule: If the dog barks, then ______. Circle the condition."

**Facilitator notes:** Link back to the M2 "key-checker recipe": "Remember the guard? Now you know what `if` really means." The difference between `if` and `wait until` is worth one more minute if children look confused.

---

#### LE-C4-M3-S2 · Touching Sprites: The catch rule

**Objectives:** Students will be able to (1) use `touching (sprite)?` to detect a collision, (2) make a falling object move down with `change y by` inside `forever`, (3) reset an object to the top when it reaches the bottom using a comparison.

**Remember Ring:**
1. *(1 week)* In "If it rains, then take an umbrella", what is the condition?
2. *(4 weeks, M2)* What is the y value at the bottom of the stage?
3. *(12 weeks, M1)* What does `go to (random position)` do?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook (unplugged): "The Mango Tree" | One child stands on a chair-safe "tree" spot (or the facilitator) and drops crumpled-paper mangoes one at a time; another child moves a basket to catch them. Class narrates the rules: "**If** the mango touches the basket, **then** it's caught. **If** it touches the floor, **then** it goes back to the tree." |
| 12–20 | Teach (Predict → Run) | On screen, the Mango sprite: `when green flag clicked` → `go to x: (0) y: (180)` → `forever` { `change y by (-5)`; `if <(y position) < (-170)> then` `go to x: (0) y: (180)` }. Predict: "What will the mango do?" Run. Show where `(y position)` lives (Motion, bottom) and the green `<` block (Operators). Then add the catch rule: `if <touching (Basket)?> then` `start sound (Pop)` and `go to x: (0) y: (180)`. |
| 20–35 | Guided build | Pairs open `M3-Mangoes-Starter.sb3`. Build the falling mango (above) and the Basket's left/right control from M2: `forever` { `if <key (right arrow) pressed?> then change x by (8)`; `if <key (left arrow) pressed?> then change x by (-8)` }, with `go to x: (0) y: (-150)` at the start. Test the catch. |
| 35–45 | Independent | Make the mango fall from a **random** x: replace `go to x: (0) y: (180)` with `go to x: (pick random (-220) to (220)) y: (180)` in both places. Then tune the falling speed for fun. |
| 45–50 | Share & reflect | Exit ticket; save `Firstname-Rollno-Mangoes-v1`. |

**Differentiation:** *Support:* basket control pre-built; they build only the mango. *Stretch:* add a second mango with a different speed (duplicate the sprite, change `-5` to `-7`).

**Common misconceptions:** Using `y position > -170` (wrong direction); the mango resets but always from the same place (forgot the second `pick random`); thinking the basket must also check touching (only one sprite needs the rule).

**Exit ticket:** "Write in words what the mango does when `(y position) < (-170)`. Why do we use a random x?"

**Facilitator notes:** Comparisons (`<`, `>`, `=`) appear here for the first time; link them to Maths ("Which is smaller: −170 or −175?"). Many children find negative comparisons hard; draw a vertical number line on the board.

---

#### LE-C4-M3-S3 · Colour Sensing: Grass, river and hot sand

**Objectives:** Students will be able to (1) use `touching color ()?` with the colour picker, (2) explain why colour sensing is useful (ground, water, walls), (3) test and fix a sensing rule that fails.

**Remember Ring:**
1. *(1 week)* Which block tells us a sprite is low on the stage: `(y position) < (-170)` or `(y position) > (-170)`?
2. *(4 weeks, M2)* What is the difference between `change x by` and `set x to`?
3. *(12 weeks, M1)* How do you stop a forever loop?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook (unplugged): "Hot Lava" | The floor has three coloured paper zones (green grass, blue river, red hot sand). The facilitator says the rules: "If you touch blue, say 'Splash!'; if you touch red, hop out, 'Ouch, hot!'." Two children walk across with eyes open, then one blindfolded with a partner guiding: "Our sprite is like the blindfolded one: it can only 'feel' colours." |
| 10–18 | Teach (Use → Investigate) | Open `M3-IfThen-Playground.sb3` (coloured floor). Show `touching color ()?`: click the colour square, then the dropper, then click the river on the stage. Script on the cat: `forever` { `if <touching color (blue)?> then say [Splash!]` ; `if <touching color (red)?> then change y by (30) and say [Ouch, hot!]` } plus the M2 arrow control. Investigate: pick a slightly different blue with the slider: it stops working! "The computer is fussy: it needs the *exact* colour." |
| 18–33 | Guided build | Pairs build the three rules. Then the **broken rule challenge**: the starter's "grass" has two shades of green; the rule `if <touching color (green)?>` only works on half the grass. Pairs find out why and fix it (use the dropper on each shade, or repaint the grass one colour). |
| 33–45 | Independent | "Safe path": paint a path of one colour across the stage. Rule: if the cat touches anything that is *not* the path colour… (stretch) or simply: if it touches the red sand, it goes back to the start with `go to x: (-200) y: (0)`. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation:** *Support:* use the colour dropper only on the big blue river; skip the broken-rule challenge. *Stretch:* use `if <not <touching color (path colour)?>> then go to start` for a "stay on the path" game.

**Common misconceptions:** Thinking the sprite "sees" colours like we do (it only checks the exact pixels it overlaps); the sprite's own colour confusing the check (`color () is touching ()?` exists for that, but keep sprites a different colour from the floor); choosing the colour from the sprite list instead of the stage.

**Exit ticket:** "Why did our green-grass rule work only on half the grass? How did you fix it?"

**Facilitator notes:** This sets up next session's digital citizenship lesson ("Is the robot always right?"): today they saw a sensor fail on a tiny colour difference. Keep one failed example on the projector to refer back to.

---

#### LE-C4-M3-S4 · Keeping Score: Variables (+ "Is the robot always right?")

**Objectives:** Students will be able to (1) explain a variable as a labelled box holding a number, (2) create a `Score` variable, set it to 0 and change it by 1, (3) explain that sensors and rules can be wrong (micro-lesson).

**Remember Ring:**
1. *(1 week)* How do you choose the exact colour for `touching color ()?`
2. *(4 weeks, M2)* What does `wait until <touching (Dabbawala)?>` do?
3. *(12 weeks, M1)* What is "feedback" in a game?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–22 | **Digital citizenship micro-lesson (17 min): "Is the robot always right?"** | See the micro-lesson section below. |
| 22–30 | Teach (unplugged → Scratch): "The Score Box" | Show a cricket scoreboard: "The runs number changes all match. Where does the scorer keep it?" Show the cardboard **Score box**. At the start of the game: put the "0" card in (*set Score to 0*). Each time a paper mango lands in the basket, a child swaps the card for one higher (*change Score by 1*). After 3 catches: "What's in the box?" (3). Then in Scratch: Variables → **Make a Variable** → name it `Score` → "For all sprites". The checkbox shows it on the stage. |
| 30–42 | Guided build | Add to the mango project: Stage or Basket: `when green flag clicked` → `set [Score] to (0)`. Mango's catch rule: `if <touching (Basket)?> then` `change [Score] by (1)`, `start sound (Pop)`, `go to x: (pick random (-220) to (220)) y: (180)`. Play: watch the score climb. Investigate: "Delete `set Score to 0` and press the flag twice. What happens?" (It keeps the old score!) Put it back. |
| 42–46 | Independent | Rename the score display (e.g. `Mangoes`), choose a large readout (right-click the stage monitor → large readout). |
| 46–50 | Share & reflect | Exit ticket; save as `-v2`. |

**Differentiation:** *Support:* the facilitator pre-makes the variable in the starter; children add only `set` and `change`. *Stretch:* add a second variable `Missed` that changes by 1 when the mango reaches the bottom.

**Common misconceptions:** Thinking a variable is a sprite; forgetting `set to 0` so scores carry over between games; using `set [Score] to (1)` instead of `change [Score] by (1)` (score stuck at 1); creating the variable "For this sprite only" and then not finding it in another sprite.

**Exit ticket:** "Score is 4. The block `change [Score] by (1)` runs twice. What is Score now? Which block makes Score 0 at the start?"

**Facilitator notes:** The difference between **set** (put this exact number in the box) and **change** (add to what's in the box) mirrors M2's `go to` vs `change x`. Point out the pattern; it's the same idea. Name variables in plain English words.

---

#### LE-C4-M3-S5 · Build Day 1: Catch the Falling Mangoes

**Objectives:** Students will be able to (1) plan a catching game by decomposing it into sprites, scripts and rules, (2) build the full core loop (fall → catch or miss → score → reset), (3) test that every rule works.

**Remember Ring:**
1. *(1 week)* What is the difference between `set [Score] to (0)` and `change [Score] by (1)`?
2. *(4 weeks, M2)* How do you make a character move smoothly with the arrow keys?
3. *(12 weeks, M1)* What does `pick random` / random position give you?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show a short facilitator demo of a "finished" mango game with a stone falling too. "Today you become the designer. What rules does this game need?" |
| 10–17 | Teach: the Rule Table | Board table, filled by children: **Sprite | If… | Then…**. *Mango | touching Basket | Score +1, sound, back to top (random x)*. *Mango | y < −170 (missed) | back to top*. *Stone | touching Basket | Score −1, "Ouch!" sound, back to top*. *Basket | right/left key | move right/left*. *Stage | green flag | Score = 0*. Children copy their own rule table into notebooks, adding one rule of their own. |
| 17–32 | Guided build | Pairs check that the mango and basket from S2–S4 follow the table, then build the **Stone** (duplicate the Mango, swap the costume to a stone, change `change [Score] by (1)` to `change [Score] by (-1)`, change the sound). |
| 32–45 | Independent | Build the pair's own extra rule from the notebook. Ideas: *a golden Alphonso mango worth 5*, *a parrot that flies across and steals mangoes*, *a monkey that makes the basket move faster*. Switch at 38'. |
| 45–50 | Share & reflect | "Rule check": the Navigator reads each row of the table while the Driver demonstrates it in the game. Tick each row. Exit ticket. |

**Differentiation:** *Support:* use `M3-Mangoes-Starter.sb3` level 2, with mango and basket working; build only the Stone. *Stretch:* make the stone fall faster than the mango, and make the mango start at a random height (`go to x: (pick random) y: (pick random (180) to (300))`, i.e. above the stage so they don't all arrive together).

**Common misconceptions:** Duplicating the Mango and forgetting to change the score in the copy (the stone also adds points); stone and mango falling in sync (both use the same random start; that's fine because random gives different numbers).

**Exit ticket:** The ticked rule table: every row working, or the broken row circled.

**Facilitator notes:** The rule table is the decomposition tool for the rest of the year; reuse it in M6 (mazes) and M9 (capstone). Circulate with: "Show me where that rule lives in the code."

---

#### LE-C4-M3-S6 · Build Day 2: Feedback + mid-point peer check

**Objectives:** Students will be able to (1) add clear feedback for catches and misses, (2) use a peer's playtest to find one bug or unfair rule, (3) fix it and explain the fix.

**Remember Ring:**
1. *(1 week)* In our rule table, what happens when the stone touches the basket?
2. *(4 weeks, M2)* Why do we press the green flag twice when testing (the replay test)?
3. *(12 weeks, M1)* What is one kind way to give a Grow?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Play this game." The facilitator's version: the score changes with no sound, no colour flash and no message. "How do you know something happened? Players need feedback!" |
| 10–15 | Teach | Feedback menu: a sound (`start sound`), a flash (`change [brightness] effect by (30)`, `wait (0.1)`, `clear graphic effects`), a message (`say [Yum!] for (0.3) secs` on the Basket), a costume (basket with a mango inside). |
| 15–28 | Guided build | Each pair adds at least **two** kinds of feedback: one for a good catch, a different one for a stone. Remember: put the feedback *inside* the `if` so it happens only when the rule is true. |
| 28–40 | Mid-point peer check | Pairs swap with a neighbouring pair and play 3 rounds each. The tester fills in the Playtest Card: *Score starts at 0? ✔/✘ · Every rule in the table works? ✔/✘ · Is it fair? (Can a good player catch most mangoes?) · Fun ⭐⭐⭐ · One Grow*. |
| 40–46 | Independent fix | Fix the top issue from the card. |
| 46–50 | Share & reflect | Two pairs share a bug a tester found and how they fixed it. Exit ticket. Save as `-v3`. |

**Differentiation:** *Support:* feedback picture cards with block snippets. *Stretch:* add a "combo": if two mangoes are caught within 1 second, say "Shabash!" (try a `Combo` variable that resets with a timer; fine if it's rough).

**Common misconceptions:** Placing feedback outside the `if`, so it plays every loop (a constant pop noise); using `play sound until done` inside the forever loop, which pauses the falling mango (use `start sound`).

**Exit ticket:** "Write one bug your tester found. Was it a rule bug, a feedback bug or a fairness problem?"

**Facilitator notes:** The constant-pop bug is very common and very funny; use it as a class "bug of the day". Collect Playtest Cards; they are Process evidence for the rubric.

---

#### LE-C4-M3-S7 · If-Else, Winning and Getting Harder

**Objectives:** Students will be able to (1) use `if <> then … else …` to choose between two actions, (2) add a win condition with `if <(Score) = (10)> then`, (3) make the game get harder as the score rises.

**Remember Ring:**
1. *(1 week)* Why must feedback go *inside* the `if` block?
2. *(4 weeks, M2)* What does `if on edge, bounce` do?
3. *(12 weeks, M1)* How do you make a sprite react when it is clicked?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook (unplugged): "Chai or Juice?" | "**If** it's cold, **then** have chai, **else** have juice." Children choose with the facilitator calling the weather. "With `else`, you *always* do one of the two." Compare: "If it's cold, have chai" (no else) means that on a hot day you have nothing. |
| 10–17 | Teach (Predict → Run) | On the Mango: `if <(Score) > (5)> then` `change y by (-8)` `else` `change y by (-4)`, replacing the old `change y by (-5)`. Predict: "When will the mango speed up?" Run and investigate. Win rule on the Stage: `forever` { `if <(Score) = (10)> then` `switch backdrop to [You Win]`, `stop [all]` }. |
| 17–32 | Guided build | Add the if-else speed-up and the win rule. Make a "You Win" backdrop with a festive message ("Aam ki Daawat!"). Under the green flag: `switch backdrop to [Orchard]`. Do the replay test. |
| 32–45 | Independent | Polish: title screen backdrop ("Press the green flag to start"), instructions from the basket, balance the numbers so it is hard but fair. Stretch idea: a `Lives` variable that starts at 3 and goes down by 1 for each missed mango, with `if <(Lives) = (0)> then` show a "Try again" backdrop. |
| 45–50 | Share & reflect | Exit ticket; save as `Firstname-Rollno-Mangoes-Final`. |

**Differentiation:** *Support:* open `M3-Mangoes-Buggy.sb3`, which has the win rule built with two planted bugs (`Score = 100` and a missing `stop all`), and fix those instead of building from scratch. *Stretch:* the Lives variable above; or a 3-level speed using if-else *inside* the else.

**Common misconceptions:** Writing the win check on the Mango *after* the score changes but outside the `forever` (checks only once); using `>` instead of `=` and then wondering why the game stops at 11 (both work, but explain); `stop all` making the "You Win" message vanish (switch the backdrop *before* stopping).

**Exit ticket:** "Fill in: If Score > 5 then the mango falls ____, else it falls ____. What happens when Score = 10?"

**Facilitator notes:** `if-else` reappears heavily in M7's Quiz Master, so make sure the "always one of the two" idea lands. Don't let children chase scope; polish wins over new features before showcase day.

---

#### LE-C4-M3-S8 · Mango Mela Showcase + If-Then Thinker badge

**Objectives:** Students will be able to (1) explain their game's rules using if-then language, (2) give and receive Glow & Grow feedback, (3) make a live change to a rule on request.

**Remember Ring:**
1. *(1 week)* What's the difference between `if-then` and `if-then-else`?
2. *(4 weeks, M2)* Where does the stage's y run from and to?
3. *(12 weeks, M1)* What's one line of the Lab Promise?

**Flow (50 min)**

| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook: "Rule Reading Race" | A rule appears on screen in blocks; the first pair to read it aloud as an English sentence wins a clap ("If the mango touches the basket, then add one to Score and go back to the top"). |
| 10–16 | Final fixes | Last Playtest Card issues. |
| 16–38 | **Mango Mela** gallery walk (Glow & Grow) | Half host, half visit (10 min each). Visitors record their best score on the host's tally sheet (this tally becomes data in the reflection). Facilitators do the **"walk me through it" + live modification**: "Make the stone take away 2 points instead of 1." or "Make the mango fall faster when Score > 3." |
| 38–45 | Reflection | Notebook: "Read your tally sheet. What was the highest score? The lowest? Is your game too easy, too hard or just right? What one number would you change?" Self-assess with the star rubric. |
| 45–50 | Badge + exit ticket | Portfolio line; award **If-Then Thinker**. |

**Differentiation:** *Support:* hosts use the rule table as their script for explaining. *Stretch:* advanced pairs explain how they'd add a second level next month (a teaser for M6 levels-lite).

**Common misconceptions:** A tally showing everyone scored 10 doesn't mean the game is perfect; it may be too easy. Use this to discuss balance.

**Exit ticket:** "Write one if-then rule from your game as a sentence."

**Facilitator notes:** Screen-record games for portfolios. The tally reflection is a light preview of "data tells us things", which connects to M8's machine-learning unit. Send the parent update.

---

### Monthly project brief: "Catch the Falling Mangoes"

**Brief:** "It's mango season in the orchard! Build a game where the player moves a basket to catch falling mangoes. Each mango caught adds to the score. Watch out for stones (or rotten mangoes) that take points away. Reach 10 to win the *Aam ki Daawat*."

**Must-haves:** a basket controlled by arrow keys in a `forever` loop; a mango that falls from a random x and resets when caught or missed; a `Score` variable set to 0 at the start and changed by catches; at least **two `if` rules** using sensing (`touching (Basket)?`, `(y position) < (-170)`); a stone that reduces the score; a win rule; feedback for catches.
**Nice-to-haves:** if-else speed-up; Lives; a golden mango; title and win screens; a parrot thief.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Mango falls but can't be caught, or score doesn't change | Catching works, but score doesn't reset or the mango gets stuck at the bottom | Full loop works: fall → catch/miss → score → reset; win rule works; passes the replay test | Smooth and balanced, with extra features (lives, speed-up, special mango) all working |
| **Concept use** (conditionals, sensing, variable) | Uses one `if` but it is outside the `forever` loop | Uses `if` with touching inside `forever`; score variable created but `set`/`change` mixed up | Uses 2+ `if` rules with sensing and comparisons; `set` and `change` used correctly; can explain each rule | Uses `if-else` purposefully (speed-up or lives) and explains why `if` must sit inside `forever` |
| **Creativity / Design** | Default sprites, no theme | Mango theme but feedback is missing or confusing | Clear orchard theme, two kinds of feedback, fair difficulty | Original twist (e.g. a regional mango variety, a monkey thief) and difficulty tuned from tally data |
| **Process** | No rule table | Rule table partly done; peer check not used | Rule table complete and ticked; acted on the peer check; roles swapped | Used tally/playtest data to rebalance; helped another pair debug; explained a fix clearly |

### Digital citizenship micro-lesson (S4, 17 min): "Is the robot always right?"

1. **Recall (2 min):** "Last class our cat couldn't 'feel' one shade of green. The computer followed the rule perfectly, but the rule was wrong."
2. **Stories (6 min):** Three short real-world-style examples, each discussed with "Who made the mistake: the machine or the rule?": (a) An automatic tap at a mall doesn't turn on for a small child's hand because the sensor was set for adult height. (b) A map app tells a driver to turn into a road that is flooded in the monsoon, because its information is old. (c) A spell-checker changes "Diwali" to "Dial" because the word wasn't in its list.
3. **Act it out (5 min):** One child is a "robot" that follows rules exactly: "If you see someone wearing red, wave." The facilitator holds up a maroon scarf and an orange one. Should the robot wave? The robot can't decide; the rule wasn't clear. "Machines follow rules exactly. People must write good rules and check them."
4. **Takeaway card (2 min):** "Computers can be wrong. If something looks wrong, check it and tell a grown-up." Children write one place they've seen a machine make a mistake (a lift, an ATM, a phone).
5. **Link forward (2 min):** "Later this year (Month 8) we'll meet machines that *learn* their rules from examples, and see how they can be wrong too."

### Skill Badge: **If-Then Thinker**
Awarded when the student: ✔ uses at least two `if` blocks with sensing inside a `forever` loop; ✔ creates a score variable and uses `set` and `change` correctly; ✔ completes a working "Catch the Falling Mangoes" game that passes the replay test; ✔ reads one of their rules aloud as an if-then sentence.

### Parent update
> This month your child learnt how games **make decisions**: "If the mango touches the basket, then add one to the score." They used "if-then" rules, sensing (touching sprites and colours) and their first **variable**, a score that changes as you play, to build **Catch the Falling Mangoes**. Ask them to explain one rule from their game, and the difference between "set score to 0" and "change score by 1". We also talked about why computers and sensors can be wrong, and why people must check them.

### Facilitator tips & troubleshooting
- **Score keeps growing without catching:** the catch `if` is missing; `change [Score]` is sitting directly in the forever loop.
- **Score goes up by 5–10 per catch:** the mango doesn't move away after it's caught, so it touches the basket for several loops. Make sure `go to (top)` is inside the catch `if`.
- **Score starts at the old number:** missing `set [Score] to (0)` under the green flag.
- **Mango stuck at the bottom:** the reset compares `(y position) < (-170)` but the mango's centre never gets that low because the sprite is large; use `-150` or shrink the sprite.
- **Colour sensing never fires:** colour chosen from the wrong place or the shade differs; use the dropper on the stage itself.
- **Variable missing in another sprite:** it was made "For this sprite only"; delete and re-create "For all sprites".
- **Stop all hides the win message:** switch the backdrop first, then `stop [all]`.
- **Lab lag with many clones/sprites:** keep to ≤3 falling objects; clones are not needed this month.

---

## Month 4 (September): Review & Remix + Bug Hunter

| | |
|---|---|
| Month # | M4 |
| Calendar month | September |
| Theme | Reading other people's code, remixing with credit, debugging on purpose |
| Sessions | **6** |
| Driving question | **"How do real makers fix and improve games?"** |
| Project | **Remix & Fix: a credited, debugged remix of a Bug Hunt Pack game** |
| Badge | **Bug Hunter** |

### Month learning outcomes
- Read an unfamiliar Scratch script and predict what it does before running it.
- Find and fix bugs using the **B-U-G routine** (**B**reak it, **U**nderstand why, **G**et it fixed and re-test).
- Remix a project responsibly: credit the original, change at least three things, and say what you improved.

### Standards mapping
- **CBSE CT & AI (Class 4):** reading and tracing programs, testing and debugging, sharing with credit.
- **NCERT (Maths Mela / EVS):** patterns and "what comes next" reasoning; fairness and respect for others' work.
- **CSTA 1B:** 1B-AP-11 decompose problems; 1B-AP-15 test and debug; 1B-AP-17 describe choices made during development; 1B-AP-16 take on varying roles in a project.
- **AI4K12:** Big Idea 5 (Societal Impact) touched through credit, ownership and honest sharing.

### Materials & tech
Scratch 3 (online or offline); **Bug Hunt Pack** (5 pre-broken games: Laddoo Catch, Auto-rickshaw Race, Cricket Ball Tap, Diya Lighter, Monsoon Dodge) loaded on every device; printed **B-U-G cards** and **Remix Credit slips**; Driver/Navigator lanyards; sticky notes; Game Designer's Notebook.

### Key vocabulary
**Bug** (a mistake that makes a program act wrongly), **debug** (find and fix bugs), **trace** (follow a script step by step), **remix** (build on someone's project), **credit** (naming the original maker), **original** vs **remix**, **test case** (a short check such as "press space, does it jump?").

### Digital citizenship micro-lesson (S4, ~15 min): "Credit, Remix, Respect"
Show two example project pages: one says "Remix of a diya game, I added a new level"; the other copies silently. Class votes with thumbs on which feels fair and why. Children practise the **credit sentence**: "Based on ___ by ___; I changed ___, ___ and ___." Takeaway: remixing is encouraged; hiding the original maker is not. Use Revonix usernames only, never real names, when sharing.

### Skill Badge: **Bug Hunter**
Awarded when the student fixes at least 3 of the 5 Bug Hunt Pack bugs using the B-U-G routine and submits a credited, debugged remix with a filled Remix Credit slip.

### Parent update (send after S6)
> This month your child became a **bug hunter**: they read games made by others, found mistakes on purpose and fixed them with a three-step routine (Break it, Understand why, Get it fixed). They also learnt to **remix with credit**, which means improving someone's idea and naming the original maker. Ask them: "What was the trickiest bug you found, and how did you know it was fixed?"

### Facilitator tips & troubleshooting
- **Child fixes by deleting blocks until it "works":** ask them to state the expected behaviour first; they must write the test case before editing.
- **Pack file opens with sprites missing:** the file was loaded partially; re-load from the class folder and save a numbered copy (`bug-pack-v1`).
- **Remix looks identical to the original:** use the "3 Changes" slip (one look, one rule, one new feature) before submitting.

### Session plans

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C4-M4-S1** · Code Detectives | Predict what a script does and trace it step by step | 0–5 Remember Ring (M3: `if`, `touching`, score); 5–10 Hook: "The Case of the Silent Laddoo", a game that never scores; 10–20 Teach: trace a 6-block script on paper with a finger-cursor (`when flag clicked`, `forever`, `if touching`, `change Score by 1`); 20–35 Guided: pairs run 3 mini scripts, write a prediction first, then check; 35–45 Independent: swap notebooks and trace a partner's rule; 45–50 Share and exit ticket | Support: scripts of only 4 blocks with labelled colours. Stretch: write a script with a hidden surprise for a partner to trace | "Predict: what happens if `wait 1` is removed from the loop?" |
| **LE-C4-M4-S2** · The B-U-G Routine | Use B-U-G on a first bug | 0–5 Remember Ring; 5–10 Hook: a "broken" paper-cup game rule, find the loophole; 10–18 Teach: B-U-G cards, demo Bug 1 in Laddoo Catch (laddoo never resets: `go to` missing in the catch `if`); 18–35 Guided: pairs fix Bug 1 and Bug 2 (Rickshaw never stops at the finish: `if x position > 200` has no `stop`), log each fix on the card; 35–45 Independent: Bug 3 (Cricket Ball Tap, `set Score to 0` sits inside `forever`); 45–50 Share the strangest bug | Support: pre-highlighted suspect blocks. Stretch: write a new bug for a partner and hide it | "Which letter of B-U-G is hardest: Break, Understand or Get-fixed? Why?" |
| **LE-C4-M4-S3** · Bug Hunt Relay | Fix 3 of 5 bugs and explain each fix | 0–5 Remember Ring; 5–8 Hook: relay rules; 8–40 Relay: teams rotate through Bug 3 (Diya Lighter: `touching color` uses the wrong shade), Bug 4 (Monsoon Dodge: `change y by 10` should be `-10`) and Bug 5 (variable made "for this sprite only"); each team logs symptom, cause, fix; 40–47 Explain-a-fix: one member teaches the fix in 30 s; 47–50 Exit ticket | Support: hint envelope per bug. Stretch: find a second solution for a bug | "Name one bug and its cause in one sentence." |
| **LE-C4-M4-S4** · Remix With Credit | Choose a pack game and plan a credited remix | 0–5 Remember Ring; 5–20 Digital citizenship "Credit, Remix, Respect"; 20–30 Teach: the "3 Changes" plan (look, rule, feature) using `switch costume`, `set size`, an edited `if` rule; 30–45 Guided: pairs write a remix plan in the notebook and fill the Remix Credit slip; 45–50 Share plan and exit ticket | Support: pick 3 changes from a menu. Stretch: add a new sprite with its own script | "Say your credit sentence aloud." |
| **LE-C4-M4-S5** · Remix Build | Build the remix and re-test after each change | 0–5 Remember Ring; 5–10 Hook: demo where a good change breaks something, so "test after every change"; 10–40 Build: Driver/Navigator swap at the bell every 10 min, one test-case sticky note per change; 40–47 Peer playtest with a bug-spotting checklist; 47–50 Exit ticket | Support: reduce to 2 changes. Stretch: add a `Lives` variable or a second level | "Which change was riskiest and how did you test it?" |
| **LE-C4-M4-S6** · Bug Fair + Bug Hunter Badge | Present the remix, explain one bug and one improvement | 0–5 Remember Ring; 5–10 Hook: the "Bug Hall of Fame" of funniest bugs; 10–35 Bug Fair: half the class shows while half rotates and leaves Glow and Grow notes, then swap; 35–45 "Walk me through it" 2-min pairs; 45–50 Reflection ("I am proud of… Next time I will…") and badges | Support: sentence-frame card. Stretch: explain how to stop that bug before it happens | "One thing I will check before I say a game is finished." |

### Monthly project brief: Remix & Fix
**Brief:** "A friend sent you a half-broken game. Fix the bugs, make it better in three ways and give the maker proper credit."
**Must-haves:** at least 3 bugs fixed with B-U-G log entries; at least 3 documented changes; credit sentence in the project notes; game plays through without crashing.
**Nice-to-haves:** a new level, a title screen, a hidden bug left for a partner.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Game still has the original bugs | 1–2 bugs fixed; mostly playable | 3+ bugs fixed; plays fully; passes re-test | All 5 fixed; no new bugs introduced |
| **Concept use** (trace, test, debug) | Edits blocks without a plan | Uses B-U-G for one bug | Uses B-U-G with a written test case for each fix | Explains each bug's cause and how to prevent it |
| **Creativity / Design** | Remix looks unchanged | One visible change | Three clear changes that improve play | Changes give the game a new feel or story |
| **Process** | No credit, no log | Credit or log, not both | Credit sentence and B-U-G log complete | Helped a peer debug; compared two fixes |

---

## Month 5 (October): Pen Art + Festival Hack

| | |
|---|---|
| Month # | M5 |
| Calendar month | October |
| Theme | Drawing with code: Pen extension, loops, angles and symmetry in kolam and rangoli |
| Sessions | **7** (Diwali-season break may shorten the final week) |
| Driving question | **"Can code draw a kolam?"** |
| Project | **Festival Hack: a Pen-drawn kolam or rangoli, with a festival greeting** |
| Badge | **Kolam Coder** |

### Month learning outcomes
- Draw shapes with the Pen extension using `pen down`, `move`, `turn` and `repeat`, and explain the turn angle as 360 ÷ number of sides.
- Nest one `repeat` inside another to make a pattern that rotates, and show symmetry.
- Use a custom block (My Blocks) to reuse one shape, and play-test a festival greeting game or card.

### Standards mapping
- **CBSE CT & AI (Class 4):** patterns, repetition and abstraction.
- **NCERT Maths Mela:** angles as turns, symmetry, shapes and patterns; Art Education: kolam, rangoli and folk patterns.
- **CSTA 1B:** 1B-AP-10 loops; 1B-AP-12 modify an existing program; 1B-AP-11 decompose into smaller parts; 1B-CS-01 how computers store and display drawings.
- **AI4K12:** Big Idea 2 (Representation) lightly: a pattern as a rule that repeats.

### Materials & tech
Scratch 3 with the **Pen** extension; dot-grid paper (kolam pulli sheets); coloured chalk or powders for an unplugged floor kolam; protractor-free "turn cards" (90, 60, 45, 36); mirror strips for symmetry; Driver/Navigator lanyards; printed **Festival Hack brief**.

### Key vocabulary
**Pen down / pen up**, **angle** (how much to turn), **turn 360 ÷ sides**, **nested loop** (a repeat inside a repeat), **symmetry** (the same on both sides), **pulli** (kolam dot), **custom block** (your own named set of blocks).

### Digital citizenship micro-lesson (S5, ~12 min): "Festival Wishes, Safe Wishes"
Children design an e-greeting. Discuss what is fine to put on a card that travels (festival wishes, a pattern) and what stays off it (full name, address, school name, photos of people). Compare to a postcard: anyone can read it. Takeaway: "Share the art, not the personal facts." Children use only their Revonix username on a greeting.

### Skill Badge: **Kolam Coder**
Awarded when the student makes a Pen pattern with nested `repeat` and `turn`, explains the turn angle (360 ÷ sides) aloud, and shows symmetry in a finished kolam or rangoli.

### Parent update (send after S7)
> This month your child **drew with code**. Using Scratch's Pen they made squares, stars and kolam-style patterns, and learnt why a square turns 90 degrees and a hexagon 60: the turns must add up to a full circle, 360. They also explored symmetry and made a festival greeting. Ask them to show you the `repeat` block that draws their favourite pattern. Please help them practise one real kolam or rangoli at home with chalk.

### Facilitator tips & troubleshooting
- **Drawing spirals off the stage or never closing:** the angle is not 360 ÷ sides, or the sprite does not start at the same point; add `go to x:0 y:0` and `point in direction 90`.
- **Old drawings remain every run:** missing `erase all` right after the green flag.
- **Nothing draws:** `pen down` missing, or `pen up` is the last block placed before the moves.

### Session plans

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C4-M5-S1** · Body Turtle: Walk and Turn | Give exact move-and-turn instructions | 0–5 Remember Ring (M4 B-U-G, M2 coordinates); 5–10 Hook: kolam on the floor, a child "draws" with chalk-on-wet-cloth steps; 10–20 Teach: "Turtle walk" game: `move 100`, `turn 90`; 20–35 Guided: pairs program a partner to walk a square with spoken commands; 35–45 Independent: draw a triangle on the floor, test the turn needed; 45–50 Share and exit | Support: use turn cards. Stretch: draw a house shape using 2 shapes | "A square turns 90 each time. How many turns? What do they add up to?" |
| **LE-C4-M5-S2** · Pen Down: First Shapes | Draw a square using the Pen extension | 0–5 Remember Ring; 5–10 Hook: reveal pen trail of a sprite; 10–20 Teach: add Pen extension; `erase all`, `pen down`, `move 100`, `turn 90`, `pen up`; 20–35 Guided: write four move-turns, then replace with `repeat 4`; 35–45 Independent: set `pen color` and `pen size`; 45–50 Share and exit | Support: pre-built partial script. Stretch: draw a rectangle with different sides | "Which block makes the line appear?" |
| **LE-C4-M5-S3** · Angles: Triangles, Hexagons, Stars | Explain turn angle as 360 ÷ sides | 0–5 Remember Ring; 5–10 Hook: guess the angle for a triangle; 10–20 Teach: table sides / angle (3→120, 4→90, 5→72, 6→60); 20–35 Guided: `repeat (sides)` with `turn (360/sides)` using a variable `sides`; 35–45 Independent: pentagon and star (`turn 144`); 45–50 Share and exit | Support: angle table card. Stretch: ask: "What about 10 sides?" | "How many degrees for a hexagon turn?" |
| **LE-C4-M5-S4** · Nested Loops: Spin Patterns | Build a rotating pattern with a nested repeat | 0–5 Remember Ring; 5–10 Hook: a flower rangoli from circles of petals; 10–20 Teach: `repeat 12 { repeat 4 {move 80, turn 90}, turn 30 }`, predict first; 20–35 Guided: change inner and outer numbers, watch what changes; 35–45 Independent: make your own spin pattern and name it; 45–50 Share and exit | Support: change only one number at a time. Stretch: add `change pen color by 10` inside the loop | "What does the outer loop do? The inner loop?" |
| **LE-C4-M5-S5** · Kolam and Symmetry (+ citizenship) | Show symmetry and use a custom block | 0–5 Remember Ring; 5–17 Digital citizenship "Festival Wishes, Safe Wishes"; 17–27 Teach: Make a Block `petal` and call it four times; mirror-strip symmetry check; 27–42 Build: draw a kolam using `petal` with `turn 90`; 42–50 Share and exit | Support: use the ready-made block. Stretch: add a second custom block with inputs `(size)` | "Point to one line of symmetry in your design." |
| **LE-C4-M5-S6** · Festival Hack Build | Add colour, a greeting and a click interaction | 0–5 Remember Ring; 5–10 Hook: show 2 sample festival hacks (Diwali diya kolam; Pongal pot); 10–45 Build: kolam, `say` greeting, `when this sprite clicked` that redraws in a new colour; Driver/Navigator swap every 10 min; 45–50 Exit ticket | Support: pick a template. Stretch: `ask` the player their favourite colour, then use it | "Which block makes your greeting appear?" |
| **LE-C4-M5-S7** · Festival Gallery + Kolam Coder Badge | Present, explain turn angle and symmetry | 0–5 Remember Ring; 5–10 Hook: gallery walk set-up; 10–35 Gallery: half show while half visit with Glow and Grow notes, then swap; 35–45 "Walk me through it" 2-min pairs; 45–50 Reflection and badges | Support: sentence-frame card. Stretch: explain how to make the pattern bigger without changing its shape | "I am proud of… Next time I will…" |

### Monthly project brief: Festival Hack
**Brief:** "Festival time! Draw a kolam or rangoli with code and turn it into a greeting that surprises the player."
**Must-haves:** Pen-drawn design using nested `repeat` and `turn`; correct angle explained; symmetry shown; a greeting; at least one interaction (click or key).
**Nice-to-haves:** custom block, colour change, music, a second pattern.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Pen draws only a line or shape that does not close | One shape draws correctly; pattern incomplete | Full pattern draws each run and clears first | Pattern, greeting and interaction all work smoothly |
| **Concept use** (loops, angles) | Moves and turns typed one by one | Uses `repeat` but angle guessed | Nested `repeat`; explains 360 ÷ sides | Uses variables or a custom block with inputs to change the design |
| **Creativity / Design** | Plain shape | Some colour | Clear festival theme with symmetry | Original design inspired by a real regional kolam or rangoli |
| **Process** | No sketch | Sketch but no testing | Sketch on dot paper, tested and revised | Documented angle experiments; helped a peer |

### Hand-off to Month 6
Children leave Month 5 knowing how to repeat, turn and draw. In **Month 6 (November: Mazes & Maps)** they combine coordinates (M2), conditionals (M3), debugging (M4) and drawn patterns (M5) to build mazes with walls and timers. Keep their `.sb3` kolam files in the portfolio folder and ask each child to bring one maze or map idea from home.
