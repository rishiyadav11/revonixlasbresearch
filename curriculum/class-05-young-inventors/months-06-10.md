# Class 5: Young Inventors, Part B (Months 6–10 + Year-End)

*Explorer level, final year. "I can design a solution, combine code + AI, and explain whether it is fair."*
*Follows `00-framework.md` (v1, Oct 2026). Overview, badge list and Months 1–5 are in `months-01-05.md`.*

---

## How to use Part B

| Item | Rule for Months 6–10 |
|---|---|
| Session length | **50 minutes**, 2 per week. Every flow below adds up to 50. |
| Time split target | ~20% instruction/demo, ~35% guided build, ~30% independent/team build, ~15% share/reflect |
| Unplugged : screen | 20 : 80. Each new idea opens with a 3–8 minute unplugged hook, then goes straight to Scratch. |
| Batch | ≤20 in-school with 2 adults (≤8 online). Devices 1 per 2 students (driver/navigator, swap every 10 min on the timer). |
| Lesson IDs | `LE-C5-M[month]-S[session]` (L = level, E = Explorer). |
| Remember Ring | 5-minute spaced review. Each question is tagged **(1 wk)**, **(4 wk)** or **(12 wk)** to show how far back it reaches. Ask orally with mini-whiteboards or thumbs; record only a class tally, never individual scores on a wall. |
| AI rule | **No student chatbot or generative-AI accounts.** Students use only no-login tools: Teachable Machine (in-browser), Machine Learning for Kids on a **teacher-managed class account** (or "Try it now"), Scratch Video Sensing, Text-to-Speech and Translate. Generative AI appears **only as a teacher-run demo** on the projector (December deepfake lesson). |
| Camera and mic rule | Train on **hands, objects and sounds, never faces**. Point webcams at desks/hands. Do not save samples to Google Drive. Delete training samples at the end of each session. No recordings that show children's faces leave the lab without photo opt-in consent. |

### The Part B arc

| M | Month | Sessions | Theme | Project / artifact | Badge |
|---|---|---|---|---|---|
| M6 | Nov | 8 | AI-Powered Games | Gesture- or clap-controlled Scratch game | **AI Game Engineer** (skill) |
| M7 | Dec | 7 | Bias Detective + Term 1 Showcase | Before/after bias-fix report; Term 1 Showcase | **Fair-AI Detective** (skill) + **Showcase Star** (term) |
| M8 | Jan | 8 | Community Capstone (build) | Team capstone build, pitch poster draft, ethics card draft | **Community Inventor** (skill) |
| M9 | Feb | 7 | Revonix Expo + Explorer Level Certificate | Pitched capstone, oral "walk me through it" | **Capstone Complete** (term) |
| M10 | Mar | 4 | Graduation (light) | Graduation portfolio + Builder preview | **Explorer Graduate** (ceremonial) |

> **Badge note:** names match the Overview badge list in `months-01-05.md`: five skill badges in M1–M5 (Blueprint Maker, State Keeper, Level Architect, Data Storyteller, Bot Builder) plus three here (AI Game Engineer, Fair-AI Detective, Community Inventor) = eight. *Showcase Star* and *Capstone Complete* are the framework term badges; *Explorer Graduate* is ceremonial and not counted.
>
> **Teams:** M6–M7 use pairs (1 device per 2). From M8 the capstone uses Part A's teams of 3 with rotating roles **Designer, Driver, Tester-Navigator**. All reflections go in the **Inventor's Journal**.

### Spiral map: what Part B pulls back from Part A

| Part A concept (month) | Where it comes back in Part B |
|---|---|
| Storyboards, flowcharts, team roles (M1) | M6 game design sheet; M8 capstone storyboard and team charter |
| Multiple variables, lives, timer, start/end screens (M2) | Every M6 game; capstone minimum spec |
| Broadcasts, levels, custom blocks (M3) | M6 level 2; capstone needs ≥2 broadcasts and ≥1 custom block |
| Data story, survey charts (M4) | M7 before/after accuracy chart; M8 user-test tally |
| Rules vs learning, ML text classifier (M5) | M6 sensing-rule vs learned model; M7 "why did the model learn the wrong thing?" |

---

# Month 6 · November · AI-Powered Games

| | |
|---|---|
| **Month #** | M6 (November) |
| **Theme** | AI-Powered Games: a Teachable Machine / ML-for-Kids model inside Scratch, Video Sensing, sound commands |
| **Sessions** | 8 × 50 min |
| **Driving question** | *"Can I teach a computer to recognise my hand signs or my clap, and then use that to control a game?"* |
| **Project** | A gesture- or clap-controlled Scratch game (pairs) |

### Learning outcomes
Students will be able to:
1. **Train** an image (hand-gesture) or sound classifier with at least 3 classes, including a "nothing / background" class, and test it on new examples it has never seen.
2. **Connect** a trained model to Scratch and use its label (and confidence) inside `if … then` blocks to control a sprite.
3. **Use** Video Sensing and loudness as *sensing rules* and **explain** how these differ from a *learned model*.
4. **Build** a playable game that combines AI control with multiple variables (score, lives, timer), broadcasts and a start/end screen.
5. **Explain** why a model makes mistakes and **improve** it by adding more varied examples.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 (Preparatory) | Pattern recognition (model finds patterns in examples); algorithmic thinking (if-label-then-action rules); decomposition (game broken into control, scoring, levels) |
| NCERT Class 5 Maths (*Maths Mela*) | "Data Through Pictures" (counting samples per class, reading confidence bars); "Fractions" (confidence 0.8 = 8 out of 10, 80%) |
| NEP 2020 / NCF-SE 2023 | Experiential, toy-and-play based learning; Preparatory Stage CG on reasoning and basic computer concepts; HPC evidence via project + self-assessment |
| CSTA 1B | 1B-AP-10 (programs with variables, events, loops, conditionals), 1B-AP-11 (decompose), 1B-AP-13 (plan iteratively with user preferences), 1B-AP-15 (test and debug), 1B-AP-16 (collaborative roles), 1B-DA-07 (use data to make a prediction), 1B-NI-05 (personal information and privacy) |
| AI4K12 | Big Idea 1 Perception (camera/mic as sensors), Big Idea 3 Learning (training data → model → prediction), Big Idea 4 Natural Interaction (gestures and sounds as input) |

### Materials & tech
| Item | Detail | Ratio |
|---|---|---|
| Laptops/desktops with webcam + mic | Chrome or Edge, latest version; external USB webcam (~₹800–1,200) if built-ins are poor | 1 per 2 students |
| Scratch 3 | scratch.mit.edu via **Teacher Account** class logins, or **Scratch Desktop** (offline; Video Sensing and loudness work offline) | per device |
| Teachable Machine | teachablemachine.withgoogle.com (no login; trains in the browser tab) | per device |
| Machine Learning for Kids | machinelearningforkids.co.uk on the **teacher-managed class account** (project types: Images, Sounds). "Try it now" mode as backup (works without login but cannot save) | per device |
| Optional TM → Scratch route | TM2Scratch extension in Stretch3 (stretch3.github.io). The **teacher** uploads the model with "Export → Upload my model" from the teacher's account; only the model is uploaded, not the samples. Use objects/hands only. | teacher-run |
| Printed | Game Design Sheet (A4), Control Map card, Data Count sheet, Glow & Grow slips, badge stickers | 1 per pair |
| Props | Plain dark cloth or chart paper as a training backdrop (~₹50 per desk); 3 coloured cards (red/green/yellow) per pair for card-gesture models | 1 per pair |
| Offline fallback | If internet fails: Scratch Desktop + Video Sensing + `loudness` block. Students build the same game with sensing rules, then swap in the model when the network returns. Teachable Machine works offline once the page has loaded, but cannot export to Scratch without internet. | — |

**Key vocabulary:** model, training data, class (label), background / "nothing" class, confidence, sensor, Video Sensing, threshold, test example, retrain. *(Hindi gloss: model = नमूना-यंत्र / "seekha hua dimaag", data = आँकड़े, label = नाम-पर्ची, confidence = भरोसा.)*

**Safety & DPDP notes for the month:** hands and objects only, cameras angled down at the desk; no faces in training images; sound models use claps, snaps, desk taps and words like "jump", not names; delete samples at the end of each session ("Clear samples" in TM; delete the training project in ML for Kids after the Scratch model is built, or reuse it without adding new samples); no screen recordings with the live camera layer visible (see S7 notes).

---

### LE-C5-M6-S1 · Wave to Win: Video Sensing as a Sensor Rule *(Hook & Learn)*

**Objectives.** Students will be able to: (1) use `video motion on sprite` to make a sprite react to hand movement; (2) explain that Video Sensing follows a **rule** (movement > number) and has not *learned* anything.

**Remember Ring (5 min).**
1. **(1 wk)** In your Festival helper chatbot, what did the computer do when someone typed a word that was *not* in your rules? *(It gave a default reply or did nothing; rules only know what we wrote.)*
2. **(4 wk)** In the ML for Kids text classifier, where did the "smartness" come from? *(The examples we gave it.)*
3. **(12 wk)** What does `broadcast [level 2]` do? *(Sends a message; every script with `when I receive [level 2]` starts.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | Three questions on mini-whiteboards; one student explains each answer. |
| 5–10 | Hook | Facilitator projects a Scratch balloon stage. Without touching the keyboard, she waves at the webcam and the balloons pop. "How did the computer know?" Collect guesses. |
| 10–15 | Teach (unplugged) | **"Be the motion sensor."** One student is the "sensor" with eyes closed except for a cardboard window frame. Others move a hand slowly or fast in the window. The sensor says "POP" only if movement is "big". Ask: did the sensor *learn*, or follow a rule? Write on board: **Sensor rule = IF movement > number THEN act.** |
| 15–30 | Guided build | Open Scratch → Add Extension → **Video Sensing**. Build together: `when green flag clicked` → `turn video (on)` → `set video transparency to (50)`; balloon sprite: `forever` → `if <(video (motion) on (sprite)) > (30)> then` → `change [score] by (1)`, `start sound (pop)`, `go to (random position)`. Students change the number 30 to 10 and 70 and predict what changes. |
| 30–43 | Independent build | Add a second sprite (a "bomb" or a rotten tomato) that **costs a life** if touched by motion. Requires a `lives` variable (spiral from M2) and `if <(lives) = (0)> then broadcast [game over]`. Stretch: a 30-second timer. |
| 43–50 | Share & reflect | Two pairs demo. Exit ticket. |

**Differentiation.** *Support:* starter file `M6-S1-balloons-starter.sb3` with the video blocks already in place; students only change the threshold and add the score. *Stretch:* use `video (direction) on (sprite)` so waving left pushes the balloon left.

**Common misconceptions.** "The computer can see my hand." (It only measures how many pixels changed; a moving curtain also pops balloons.) "Bigger number = more sensitive." (A bigger threshold needs *more* movement, so it is *less* sensitive.)

**Exit ticket.** "Video Sensing is a ______ (rule / learned model) because ______." Plus: "Name one thing *other than your hand* that could pop the balloon."

**Facilitator notes.** Check camera permission in the browser before class (lock icon → Camera → Allow). Seat pairs so cameras face a wall, not other students' faces. Script line: *"Today the computer is following our rule. Next class, the computer will learn from our examples. Watch for the difference."*

---

### LE-C5-M6-S2 · Teach the Computer to Hear a Clap *(Hook & Learn)*

**Objectives.** Students will be able to: (1) train a sound model in Teachable Machine with three classes (Background Noise, Clap, Desk Tap/Snap); (2) read the confidence bars and test with new sounds; (3) explain why the Background Noise class is needed.

**Remember Ring (5 min).**
1. **(1 wk)** In Video Sensing, what happened when you raised the threshold from 30 to 70? *(You needed more movement.)*
2. **(4 wk)** Your festival chatbot vs your ML classifier: which one could handle a sentence it had never seen? Why?
3. **(12 wk)** Why did we make a custom block in our platformer? *(To reuse a set of blocks with one name, e.g. `jump`.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Facilitator plays a short sound game on the projector: "When I clap, the Scratch cat jumps. When I tap the desk, it ducks." Then she *speaks* and nothing happens. "Why didn't it react to my voice?" |
| 10–18 | Teach (Use) | Open Teachable Machine → **Audio Project**. Show the three panels: **Classes → Training → Preview**. Explain that TM *requires* a "Background Noise" class (20 s of the room). Demo: record 8 clap samples, 8 desk-tap samples, train, test. Point to confidence bars: "This bar says *how sure* it is, not *whether it is right*." |
| 18–35 | Guided build | Pairs train their own model. Rule for a noisy room: **two pairs record at a time** while others wait silently (facilitator calls table numbers). Each pair: Background Noise (20 s), Clap (≥8 samples), Desk Tap or Finger Snap (≥8 samples). Train → Preview. Fill the **Test Card**: try 5 claps by the *other* partner, 5 taps, 5 times saying "hello". Tally correct guesses. |
| 35–43 | Independent | Add a 4th class of your choice (whistle, "jump!", pen click). Retrain and re-test. Did the old classes get worse? |
| 43–50 | Share & reflect | Class tally on the board: "Our model got __/15 right." Discuss the "hello" result: the model has to pick one of its classes, even for a sound it never learned. Exit ticket. Everyone clicks the **Clear samples / close tab** routine. |

**Differentiation.** *Support:* facilitator-made 2-class model (Background + Clap) to test before building their own. *Stretch:* record the clap from far away vs close and compare confidence; write one sentence on why.

**Common misconceptions.** "The model understands clapping." (It matches sound patterns to examples it was shown.) "More confidence means correct." (A model can be 95% sure and still wrong, as with "hello".) "Training once is enough." (Models improve when we add varied examples.)

**Exit ticket.** (1) Why did we need a Background Noise class? (2) Our model heard a cough and said "Clap 70%". What would you add to the training data?

**Facilitator notes.** Run the "recording turns" with a visible timer; otherwise every model learns the whole room's noise. The **audio never leaves the browser** unless exported: say this aloud to students, and remind them not to say their names into the mic. If a laptop mic is poor, pair the student with a better machine rather than troubleshooting for 10 minutes.

---

### LE-C5-M6-S3 · Rock, Paper, Scissors with My Hand *(Practice & Modify)*

**Objectives.** Students will be able to: (1) train an image model of hand gestures (rock, paper, scissors, nothing) in ML for Kids; (2) connect it to Scratch and use `recognise image … (label)` in an `if` chain; (3) modify a starter game so the computer plays back.

**Remember Ring (5 min).**
1. **(1 wk)** What does the confidence bar tell you, and what does it NOT tell you?
2. **(4 wk)** In M5, how many examples per class did ML for Kids need before you could train? *(At least 5; more is better.)*
3. **(12 wk)** Which block picks a random number? Where would a game use it? *(`pick random 1 to 3`; computer's move, random enemy position.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Unplugged: quick round of Rock-Paper-Scissors with the facilitator. "How did you know my hand was 'rock'? What if my fist was sideways, or wearing a bangle?" |
| 10–17 | Teach (Use) | Facilitator logs into the **class account** on each device in advance. Show ML for Kids → Images project "rps-tableN" → Train → add labels `rock`, `paper`, `scissors`, `nothing`. Capture from webcam against the dark cloth. ≥10 images per label, both partners' hands, slightly different angles. |
| 17–30 | Guided build | Pairs collect images (camera pointed down at the cloth). Learn & Test → **Train new machine learning model**. While it trains (2–4 min), pairs fill the Data Count sheet (how many images per label, whose hands, what angles). Test with "Test with webcam". |
| 30–45 | Guided modify | Make → Scratch 3. Open starter `M6-S3-rps-starter.sb3` (already has the computer's random move). Modify: on `space` key, take the webcam picture into a costume (use the ML for Kids webcam/"costume image" block in the palette; block names vary slightly by version, so check the Make page), then: `if <(recognise image (costume image) (label)) = [rock]> then set [player] to [rock]` … and so on, then broadcast `[decide winner]`. The starter's `decide winner` script already compares and updates `playerScore` and `computerScore`. |
| 45–50 | Share & reflect | Who won more: you or the computer? Exit ticket. |

**Differentiation.** *Support:* three gestures only (rock, paper, nothing) and a pre-built winner script. *Stretch:* add `recognise image (costume image) (confidence)`; if confidence < 60, the cat says "Show me again!" instead of guessing.

**Common misconceptions.** "The model recognises *hands*." (It recognises whatever pattern separated the labels, sometimes the background or the sleeve colour.) "The `nothing` class is a waste." (Without it, an empty desk is forced into rock/paper/scissors.)

**Exit ticket.** Draw the path: **examples → training → model → Scratch → sprite action**. Label which part *you* did and which part the *computer* did.

**Facilitator notes.** ML for Kids image training happens in the browser for current versions; if the class account shows a queue or limit, run **one model per table of 4** and let both pairs share it. Images taken into ML for Kids sit in the teacher's class account: delete projects at month end. Avoid faces in frame; if a face appears in a sample, delete that sample immediately and say why ("Our rule: hands, not faces").

---

### LE-C5-M6-S4 · Sure or Not Sure? Thresholds + "My Camera, My Mic, My Choice" *(Practice & Modify + Digital Citizenship)*

**Objectives.** Students will be able to: (1) use a confidence threshold so the game ignores unsure guesses; (2) test the model in new lighting and backgrounds and record results; (3) explain what camera/mic permissions mean and when to say no.

**Remember Ring (5 min).**
1. **(1 wk)** Why do we need a `nothing` class in the gesture model?
2. **(4 wk)** Give one example of a *rule-based* system and one *learned* system from daily life in India. *(Rule: railway platform announcement timetable; learned: phone keyboard suggesting your next word in Hinglish.)*
3. **(12 wk)** What is a "level" in a game, in code terms? *(A change of state: new backdrop, new speed, set by a variable or broadcast.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Facilitator shows a game where the sprite twitches wildly because the model guesses at every frame. "How do we make it calm down?" |
| 10–15 | Teach | Introduce the **threshold** pattern: `if <<(label) = [jump]> and <(confidence) > (70)>> then`. Link to fractions: 70 out of 100. |
| 15–25 | Guided build | Add the threshold to the RPS game or to the sound model (ML for Kids Sounds → Scratch: `start listening`, `when I hear [clap]`). Then **Light Test**: test the model under the window, under the tube-light, with the cloth removed. Record correct/10 for each on the Test Card. |
| 25–45 | **Digital citizenship micro-lesson (20 min): "My Camera, My Mic, My Choice"** | See micro-lesson below. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.** *Support:* threshold block pre-assembled; students only change the number. *Stretch:* make the threshold a variable `sureness` with a slider, and find the "best" number by testing 50, 70, 90.

**Common misconceptions.** "A higher threshold is always better." (Too high and the game never reacts; it is a trade-off.) "If I click 'Allow' once, it only matters for today." (Browsers and apps remember permissions until you change them.)

**Exit ticket.** (1) Our model is 55% sure the hand is "paper". With a threshold of 70, what does the sprite do? (2) Name one app that should *not* need your microphone.

**Facilitator notes.** Keep the micro-lesson practical: students actually open the browser's site settings and look at which sites have camera/mic access, then remove access for any site that should not have it (on lab machines, with permission). Do not ask students to open apps on personal phones in class.

---

### LE-C5-M6-S5 · Design My AI Game *(Create)*

**Objectives.** Students will be able to: (1) plan an AI-controlled game with a storyboard and a **Control Map** (which gesture/sound → which action); (2) set up game state: start screen, variables, broadcasts; (3) agree team roles for the build.

**Remember Ring (5 min).**
1. **(1 wk)** What is a confidence threshold and why did we use one?
2. **(4 wk)** In M5 we wrote a chatbot flowchart. What shape means "decision"? *(Diamond.)*
3. **(12 wk)** Name three variables a game might need. *(score, lives, timer, level, speed.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show 3 example ideas on the projector (30 s each): **Clap Jumper** (a tiffin-boy runs along a Mumbai local platform; clap to jump suitcases), **Gesture Goalkeeper** (hand left/right/up to save penalty shots, ISL-style), **Wave the Monsoon Away** (wave to blow rain clouds off the paddy field before they flood it), **Namaste Ninja** (show palm = shield, fist = punch, against falling mangoes and stones). |
| 10–15 | Teach | Game Design Sheet walk-through: Title · Player is… · Goal · AI control (sound or gesture?) · Control Map table · Variables · Levels/broadcasts · Start/end screen · "Keyboard backup key" (every AI game must also work on a key, for accessibility and for when the model fails). |
| 15–30 | Guided (plan) | Pairs fill the Design Sheet and Control Map. Facilitator checks each sheet with the **3-question gate**: Is there a `nothing`/background class? Are there ≤4 controls? Is there a keyboard backup? |
| 30–45 | Independent build | Build the skeleton in Scratch: start screen backdrop + `when green flag clicked → switch backdrop to [start]`; `when [space] pressed → broadcast [play]`; variables `score`, `lives`, `timer`; end screen on `broadcast [game over]`. Use **keyboard controls first**; AI control comes in S6. |
| 45–50 | Share & reflect | Each pair reads its Control Map to the next pair, who must say one risk ("Clap and snap sound similar"). Exit ticket. |

**Differentiation.** *Support:* choose one of the 4 example games and use its starter file. *Stretch:* plan a 2-level game where level 2 adds a new gesture.

**Common misconceptions.** "The AI will make the game logic for us." (The model only gives a label; *we* code what happens.) "More controls = better game." (Every extra class makes the model more confused; 2–3 controls is best.)

**Exit ticket.** Complete: "In our game, when the model says **___**, the sprite **___**. If the model is not sure, the game **___**."

**Facilitator notes.** Approve designs before building. Steer away from face-based ideas ("smile to win") and towards hands, objects and sounds. Pairs are fixed for the month; roles: **Driver** (keyboard and mouse) and **Tester-Navigator** (data, Test Card, plan), swapping every 10 minutes; both share the Designer job in pairs.

---

### LE-C5-M6-S6 · Plug in the AI + Playtest Swap *(Create, mid-point peer check)*

**Objectives.** Students will be able to: (1) replace keyboard controls with model labels (keeping the keyboard as backup); (2) run a playtest with another pair and record what failed; (3) notice when a model works for its trainers but not for others.

**Remember Ring (5 min).**
1. **(1 wk)** What does our keyboard backup key do, and why do we have it?
2. **(4 wk)** Our M5 classifier mixed up "Diwali sweets" and "Diwali crackers" questions. What did we do? *(Added more and different examples.)*
3. **(12 wk)** What is the difference between `broadcast` and `broadcast and wait`?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | "Today a stranger plays your game. Will your AI understand *their* hand or clap?" |
| 8–13 | Teach | Show the **OR pattern**: `if <<key [up arrow] pressed?> or <<(label) = [jump]> and <(confidence) > (70)>>> then` → run custom block `jump`. Remind: custom block from M3 (`define jump` → `change y by 10` repeat…). |
| 13–30 | Guided build | Pairs train (or load) their model, connect in Scratch, and wire every control through the OR pattern. Facilitator circulates with the "Is it working?" checklist: model loaded? listening started? label names spelled exactly the same in model and Scratch? |
| 30–43 | **Mid-point peer check: Playtest Swap** | Pairs swap seats. The visiting pair plays for 4 minutes **using their own hands/claps**, then fills a **Playtest Card**: worked/didn't for my hand or clap (tally); one Glow; one Grow. Swap back and repeat for the other pair. |
| 43–50 | Share & reflect | Class question: "Did your model work as well for the visitors as for you? Why not?" Collect reasons on the board (different hand sizes, left hand, bangles/mehendi, different clap, louder room). **Save this list for December's Bias Detective unit.** Exit ticket. |

**Differentiation.** *Support:* facilitator pairs with the team for the wiring step; use the sound model (simpler `when I hear` hat blocks). *Stretch:* add a "calibration screen" at the start where the player does each gesture once and the game shows confidence.

**Common misconceptions.** "If it works for me, it works." (Only tested on the people who trained it.) "The model broke." (It did not change; the *input* changed to something it had not seen.)

**Exit ticket.** "Our model worked __/10 times for us and __/10 for the visitors. One reason is ______."

**Facilitator notes.** Typical bug: label typed as `Jump` in ML for Kids and `jump` in Scratch; labels must match exactly. If a visitor's hand fails, praise the finding: *"You just found the most important thing about AI this year. A model only knows the examples it was given."*

---

### LE-C5-M6-S7 · Retrain, Level Up, Record *(Polish)*

**Objectives.** Students will be able to: (1) retrain their model with more varied examples (more people, light, angles) and measure improvement; (2) add a second level using a broadcast; (3) make a 30–60 second portfolio recording that shows no faces.

**Remember Ring (5 min).**
1. **(1 wk)** List two reasons visitors' hands or claps failed in the playtest.
2. **(4 wk)** What is "training data"? Give one example from our festival classifier.
3. **(12 wk)** How did we switch from level 1 to level 2 in the platformer? *(`if score = 10 then broadcast [level 2]`, then switch backdrop, change speed.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | Show a before/after on the board: "Team 3: 4/10 for visitors → after retraining with 3 more people: 9/10." |
| 8–13 | Teach | **"Variety beats quantity."** 50 photos of the same hand < 20 photos of 4 different hands in 2 lights. Volunteers from other tables may lend their hands/claps **only if they say yes** (consent practice). |
| 13–28 | Guided build | Retrain with variety. Re-run the Playtest Card on 2 visitors. Record new numbers. |
| 28–42 | Independent build | Add level 2: `if <(score) > (9)> then broadcast [level 2]` → new backdrop, faster obstacles, `set [speed] to (speed + 2)`. Polish: instructions screen, sounds, end screen with final score. |
| 42–48 | Portfolio recording | Record 30–60 s with the facilitator's screen recorder. **Before recording:** `set video transparency to (100)` or `turn video (off)` and play with the keyboard backup, so no camera image appears. Student narrates over it: "Our game is…, the AI part is…, we improved it by…". |
| 48–50 | Reflect | Exit ticket. |

**Differentiation.** *Support:* skip level 2; polish one level and the end screen. *Stretch:* add a `high score` variable (cloud variables are off for Teacher Account students; use a normal variable that persists while the project runs).

**Common misconceptions.** "Retraining deletes everything I did." (Old samples stay; new ones are added.) "Adding my friend's hand makes the model worse for me." (Usually it makes the model better for everyone, slightly less 'perfect' for one person.)

**Exit ticket.** Before retraining: __/10. After: __/10. "The change that helped most was ______."

**Facilitator notes.** Use a single lab device for recordings to keep files under facilitator control. File naming: `C5-M6-<pseudonym>-<game>.mp4`. No real names on screen. If time runs out, recordings move to S8's first 5 minutes.

---

### LE-C5-M6-S8 · AI Arcade: Gallery Walk + Badge *(Showcase)*

**Objectives.** Students will be able to: (1) demo their AI game and explain the AI part in one sentence; (2) give and receive Glow & Grow feedback; (3) self-assess against the rubric and add a portfolio entry.

**Remember Ring (5 min).**
1. **(1 wk)** What made your model better after retraining?
2. **(4 wk)** Rules or learning: which is better for a railway timetable announcement, and which for recognising a clap? Why?
3. **(12 wk)** What is a custom block, and where did you use one this month?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook / setup | Turn the lab into the **AI Arcade**: each pair's laptop is a "machine" with a tent card (game name, control map, "Trained on __ examples from __ people"). |
| 8–30 | Gallery walk | Half the class hosts while half plays (11 min each, then swap). Players use Glow & Grow slips: *"Glow: ___. Grow: ___. Did the AI understand me? Yes/Partly/No."* |
| 30–40 | Self-assessment | Pairs mark themselves on the rubric (Beginning → Advanced) using the child-friendly "I can" version; facilitator conducts 1-minute "tell me how it works" checks with 4–5 pairs and logs them in the observation journal. |
| 40–46 | Portfolio | One-line reflection in the Inventor's Journal: "The AI in my game is ___. It made mistakes when ___. I fixed it by ___." Save `.sb3` to the class folder. |
| 46–50 | Badge | Award **AI Game Engineer** stickers to those who meet the criteria; others get a "next step" card for completion in M7 S1 catch-up. |

**Differentiation.** *Support:* host with a prompt card ("Our game is… The AI listens/looks for… Press space to start"). *Stretch:* host a "Beat the Model" challenge: visitors try to fool the AI and the hosts record what fooled it.

**Common misconceptions.** "The AI is cheating / being naughty." (It has no intentions; it matched a pattern.) Correct anthropomorphic language gently: "The model *predicted*…", not "the AI *thought*…".

**Exit ticket.** One sentence for a younger sibling: "A computer can learn to hear a clap by ______."

**Facilitator notes.** Keep the visitors' "Did the AI understand me?" tallies; they become evidence in December. Clear all browser training tabs and delete ML for Kids training projects (keep the exported Scratch projects only if the model is not needed; for M7 the facilitator keeps **one** demo gesture model on the teacher account).

---

### M6 Project brief: My AI-Powered Game

**Brief.** In pairs, build a Scratch game that a player controls with **hand gestures or sounds** using a model you trained yourselves. The game must also work with a keyboard backup key.

**Minimum requirements.** ≥3-class model including `nothing`/Background; model connected in Scratch; ≥2 variables (e.g. score + lives or timer); start and end screens; ≥1 broadcast; Test Card with numbers before and after retraining; 30–60 s recording with no faces.

**Rubric.**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Game starts but AI control does not work reliably; no end state | AI control works for the trainers; game ends but scoring has bugs | AI control works for trainers and most visitors; score, lives/timer and start/end screens all work | Works reliably for visitors; uses a confidence threshold; keyboard backup; 2 levels |
| **Concept use** | Uses the model label but no variables/broadcasts | Uses label + 1 variable; explains "the model learned from examples" with help | Uses label + threshold + ≥2 variables + broadcast; explains the training → model → prediction path | Also uses a custom block; clearly explains sensing rule vs learned model with an example from their game |
| **Creativity / Design** | Copies the example idea with no changes | Changes the sprites or setting | Original idea or clear Indian setting; instructions screen; sensible control map | Thoughtful design for players (calibration screen, fair difficulty, sound/visual feedback) |
| **Process** | No Test Card; did not retrain | Test Card partly filled; retrained once without measuring | Test Card before/after; retrained with more variety; used playtest feedback | Tested with ≥3 visitors, explained what fooled the model and what they changed; good role swaps |

### Digital citizenship micro-lesson (S4, 20 min): "My Camera, My Mic, My Choice"
1. **(4 min) Story.** "Riya's new free game app asks: *Allow camera? Allow microphone? Allow contacts?* It is a cricket score game." Class votes on each permission with thumbs. Discuss: which permissions does a cricket score game actually need? (None of these.)
2. **(6 min) Look inside.** On the lab browser: lock icon → Site settings. Find which sites have camera/mic access (Teachable Machine, ML for Kids, Scratch). Explain: we allowed these *for a reason, for today*. Show how to switch to "Ask" or "Block".
3. **(5 min) Where does my data go?** Draw two boxes on the board: *"Stays in my browser"* (Teachable Machine training, Scratch Video Sensing) and *"Goes to a company's computer"* (anything you upload or save online). Sort five cards: TM training samples, a photo posted online, a voice note, ML for Kids class-account images (teacher's account; deleted at month end), a Quick, Draw! sketch (goes into a public dataset).
4. **(5 min) Rules we keep.** Hands not faces · Ask a parent before clicking "Allow" at home · If an app wants more than it needs, say no or ask an adult · Never say your name, school or address into an app.
**Take-home line:** *"My camera and mic are like my house door: I decide who comes in."*

### Skill Badge: **AI Game Engineer**
Earned when the student: (1) trained a model with ≥3 classes including a nothing/background class; (2) connected it to a Scratch game that uses the label and ≥2 variables; (3) tested it with someone who did not train it and recorded results; (4) can explain one mistake the model made and how they tried to fix it.

### Parent update (send home end of November)
> This month your child trained their own small AI model, teaching the computer to recognise hand signs or claps, and used it to control a Scratch game they built. They learned that AI "learns from examples" and only knows what it was shown, which is why their game first worked better for them than for their friends. We trained on hands and sounds only (no faces), and all samples were deleted after class. Ask your child: *"Why did your game need a 'nothing' class?"*

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Camera shows black / "camera in use" | Only one tab can use the webcam. Close Teachable Machine before opening Scratch Video Sensing. Check site permission (lock icon). |
| Sound model reacts to everything | Re-record Background Noise in the *actual* noisy class conditions; raise the threshold; run recording turns by table. |
| Model guesses "rock" for an empty desk | Add or strengthen the `nothing` class with 15+ images of the empty cloth, different lighting. |
| Labels never trigger in Scratch | Spelling/case mismatch; `start listening` not run; model not trained yet ("Train new model" must finish before Make). |
| Model works on one laptop, not another | Each laptop's camera differs; retrain on the device used for play, or add samples from both cameras. |
| ML for Kids slow/limited | Share one model per table; or switch to Teachable Machine for training/testing and keep Scratch control on Video Sensing for that class. |
| No internet | Build with Video Sensing + `loudness` (e.g. `when (loudness) > (40)` → jump). Teach the difference explicitly: this is a rule, not learning. |
| A student's face gets into samples | Delete the sample at once, calmly; reinforce the rule. Angle the camera down or tape a paper visor on the top of the screen. |

**Answer key highlights.** S1 exit: "rule, because it only checks if movement is more than a number". S2: Background class lets the model say "nothing important happened". S4: at 55% with a 70 threshold, the sprite does nothing (or says "show me again").

---

# Month 7 · December · Bias Detective + Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 (December) |
| **Theme** | Bias Detective: fix a biased model; deepfake awareness (teacher-run demo only); "my data belongs to me"; Term 1 Showcase |
| **Sessions** | 7 × 50 min |
| **Driving question** | *"Is my AI fair to everyone, and how can I tell what is real?"* |
| **Project** | Before/after bias-fix report (pairs) + Term 1 Showcase station |

### Learning outcomes
Students will be able to:
1. **Detect** bias in a classifier by testing it on a fair test set and **explain** the cause in terms of missing or unbalanced training data.
2. **Fix** a biased model by auditing and improving its data, and **show** the improvement with a before/after accuracy chart.
3. **Describe** who is responsible when an AI system is wrong (the people who choose the data, build it and use it).
4. **Recognise** that pictures, videos and voices can be computer-made, and use a "Stop, Think, Check, Tell" routine before believing or sharing.
5. **Explain** that their face, voice, name and photos are *their* data, that apps must ask, and that they (with a parent) can say no.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 | Pattern recognition (the model found the *wrong* pattern), decomposition (break the test into groups), abstract thinking (a model is a summary of its examples) |
| NCERT Class 5 Maths | "Data Through Pictures" (bar chart of before/after accuracy; tally tables), Fractions/percentages (6 out of 10) |
| NCERT TWAU / EVS | Fairness and inclusion in the community; food and fruit variety across Indian regions |
| NEP 2020 / NCF-SE 2023 | Values and ethical reasoning, constitutional value of equality; art-integrated presentation at the showcase |
| CSTA 1B | 1B-DA-06 (organise and present data), 1B-DA-07 (use data to support a claim), 1B-AP-15 (test and debug), 1B-AP-17 (explain choices), 1B-IC-18 (how computing affects people), 1B-IC-20 (seek diverse perspectives), 1B-NI-05 (protecting personal information) |
| AI4K12 | Big Idea 3 Learning (data quality), Big Idea 5 Societal Impact (fairness, misinformation, privacy) |

### Materials & tech
| Item | Detail | Ratio |
|---|---|---|
| Laptops with webcam | As M6 | 1 per 2 |
| Teachable Machine (Image project) | Used for the bias lab (fast, no login, trains in the browser) | per device |
| **Biased Fruit Sorter** pack | Facilitator-prepared. "Fruit" class trained only on **red apples and yellow bananas**; "Not fruit" class on pencils/erasers. Fair test set: guava, chikoo, green apple, small banana (elaichi kela), papaya slice, mango, jamun, plus 4 non-fruit objects. Real fruit or colour-printed photo cards (~₹100 per set) | 1 set per pair |
| Data Audit Sheet, Fair Test Card, Before/After starter `M7-S3-report-starter.sb3` | Printed / on pendrive | 1 per pair |
| Deepfake demo deck | **Facilitator-only** slides prepared *before* class: 8 images (4 real photos, 4 computer-generated) of landscapes, animals, food and objects; 1 short computer-made voice clip of a **fictional cartoon character** saying a harmless line. **No real people, no students, no celebrities, no politicians.** Made in advance by the facilitator on a Revonix-approved tool; students never touch the tool | 1 per room |
| "Real or Made?" voting cards (green = real, orange = made) | Unplugged | 1 pair per student |
| Showcase kit | Tent cards, QR codes to *private* portfolio links, photo-consent stickers (green dot = photo OK, red dot = no photo), Visitor Passports, Glow & Grow slips, Showcase Star stickers | per event |
| Offline fallback | The bias lab can run fully unplugged with the "Be the Model" card sort (S1). The before/after chart can be drawn on chart paper. | — |

**Key vocabulary:** bias, fair, test set, balanced data, data audit, accuracy, responsible, deepfake, computer-made, consent, personal data. *(Hindi gloss: bias = पक्षपात, fair = निष्पक्ष, consent = सहमति.)*

**Safety & DPDP notes:** the bias lab uses **fruit and objects**, never skin, faces or bodies. Real-world bias (voice assistants and accents, automatic soap dispensers) is discussed in talk only, with no student data. The deepfake demo is run by the facilitator; no generated content of real people is ever shown or made; nothing is shared to students' devices.

---

### LE-C5-M7-S1 · The Case of the Confused Fruit Sorter *(Hook & Learn)*

**Objectives.** Students will be able to: (1) test a model with a fair test set and record results; (2) explain bias as "the model learned from examples that were not varied or balanced".

**Remember Ring (5 min).**
1. **(1 wk)** In the AI Arcade, what fooled your model most often?
2. **(4 wk)** What is a confidence threshold? Give an example number.
3. **(12 wk)** In our September data story, why did we survey the *whole* class and not just our friends? *(So the data shows everyone, not one group.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | "A fruit-seller in Pune bought an AI sorter. It keeps throwing guavas in the 'not fruit' bin!" Facilitator runs the Biased Fruit Sorter on the projector: red apple → Fruit 98%; guava → Not fruit 81%. "Detectives, find out why." |
| 10–18 | Teach (unplugged): **Be the Model** | Four volunteers are "models". Each sees only their training cards for 30 seconds: Models A1–A2 see only red apples + yellow bananas labelled "fruit"; Models B1–B2 see a mix of 10 Indian fruits. Then show test cards (chikoo, green apple, papaya). Model A says "not fruit". Why? "It only knows red and yellow, so it thinks fruit = red or yellow." Board: **Bias = the model learned a shortcut from examples that were not varied.** |
| 18–35 | Guided | Pairs open the facilitator's biased model (shared from the teacher's account) or recreate it in 4 minutes from the printed training cards. Run the **Fair Test Card**: 8 fruits + 4 non-fruits. Mark ✓ / ✗ and the confidence. Count: "Fruit accuracy __/8". |
| 35–45 | Independent | Fill the **Detective's Clue Box**: Which fruits failed? What do they have in common (colour, shape, size)? What was missing from the training? |
| 45–50 | Share & reflect | Three pairs report their clue. Link back to the M6 playtest list ("worked for us, not for visitors"): same problem. Exit ticket. |

**Differentiation.** *Support:* Clue Box with sentence starters ("All the failed fruits were ___. The training only had ___."). *Stretch:* predict *in advance* which of the 8 test fruits will fail, then check.

**Common misconceptions.** "The AI doesn't like guavas." (It has no likes; it found a colour shortcut.) "Bias only happens if someone is mean on purpose." (Usually it happens by accident when nobody checks whose examples are missing.) "Just add more apples." (More of the same makes it *more* biased.)

**Exit ticket.** "The sorter failed on ______ because its training data only had ______."

**Facilitator notes.** Prepare the biased model the day before and test it; colour shortcuts are reliable when "fruit" images are all red/yellow on one background. Keep the test set regional and varied (jamun, chikoo, sitaphal, amla). Script line: *"Bias is not the computer being bad. It is the data being incomplete."*

---

### LE-C5-M7-S2 · Data Audit and the Fix *(Practice & Modify)*

**Objectives.** Students will be able to: (1) audit training data for variety and balance with a checklist; (2) retrain the model with improved data; (3) re-test on the **same** fair test set and compare.

**Remember Ring (5 min).**
1. **(1 wk)** What shortcut did the fruit sorter learn?
2. **(4 wk)** Why must test examples be *different* from training examples? *(Otherwise we only check that it remembers, not that it works on new things.)*
3. **(12 wk)** What is a tally chart and how do you turn it into a bar chart?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | "Detectives found the clue. Now you are the engineers who fix it." |
| 8–15 | Teach | **Data Audit Sheet**, five questions: (1) How many examples per class? Balanced? (2) What colours, sizes, shapes? (3) Different lights and backgrounds? (4) Whose objects or hands? (5) What is missing? Rule: **the fair test set stays locked in its envelope; we never train on it.** |
| 15–35 | Guided | Pairs audit the biased model's data (printed training cards), then retrain in Teachable Machine with a fix set: ≥3 colours, ≥5 fruit types, two lights, both classes balanced (within ±2 images). Re-run the Fair Test Card. |
| 35–45 | Independent | Choose: **(a)** re-test their own M6 game model after adding variety (if saved), or **(b)** a second biased model from the facilitator: "Pen or Pencil" trained only on blue pens. Audit → fix → test again. |
| 45–50 | Share & reflect | Class bar chart on the board: each pair's before → after. Exit ticket. |

**Differentiation.** *Support:* a pre-sorted "fix set" envelope; students choose which cards to add. *Stretch:* find the *smallest* fix (fewest new images) that reaches ≥7/8.

**Common misconceptions.** "100% means the model is perfect." (Only perfect on *our* 12 test cards.) "We can test on the training pictures." (That's like studying the exact exam paper.)

**Exit ticket.** Before: __/8. After: __/8. "The most important thing we added was ______."

**Facilitator notes.** Students keep before/after numbers and two screenshots of the model preview (fruit only) for S3. Clear TM samples at the end. If a pair's "after" got *worse*, celebrate it as a real finding and ask what the new data taught the model.

---

### LE-C5-M7-S3 · Before/After Report + "Who Is Responsible?" *(Practice & Modify → Create)*

**Objectives.** Students will be able to: (1) build an animated before/after report in Scratch with a bar chart and narration; (2) argue who shares responsibility when an AI system makes an unfair mistake.

**Remember Ring (5 min).**
1. **(1 wk)** Name two items on the Data Audit Sheet.
2. **(4 wk)** In M6 S6, how did the game use the model *or* the keyboard? *(The `or` block.)*
3. **(12 wk)** How did we make bars grow in the data story? *(Repeat + change size, or a custom block that draws by a variable.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–15 | Hook + teach (unplugged): **Responsibility Rope** | A string across the room from "not responsible" to "very responsible". Scenario card: *"A school canteen uses an AI camera to count leftover food. It never notices idli because it was trained only on rotis, so the canteen orders the wrong food."* Students hold role cards (Data collector, App builder, Company that sold it, Canteen manager who used it, The AI) and stand along the rope. Discuss: *the AI can't be responsible; people chose the data and checked (or didn't check) it.* |
| 15–30 | Guided build | Open `M7-S3-report-starter.sb3`. Set variables `before` and `after`; the starter's custom block `draw bar (value) (colour)` draws two bars (spiral to M3 custom blocks and M4 charts). Add a narrator sprite with `say` or **Text-to-Speech**: "Our model failed on ___ because ___. We added ___. Accuracy went from ___ to ___." Option: narrate in Hindi or the regional language with Translate + TTS. |
| 30–43 | Independent | Add a third scene, "Lesson for inventors", with one sentence for the showcase wall. Add screenshots of the model preview (fruit only) as costumes. |
| 43–50 | Share & reflect | Pairs play their report to the next pair. Exit ticket. |

**Differentiation.** *Support:* 2-scene version with fill-in-the-blank narration. *Stretch:* add a "Test it yourself" button that asks the visitor to guess which fruit failed.

**Common misconceptions.** "It's the AI's fault / the AI should be punished." (Responsibility sits with people.) "Only the company is responsible." (The user who checks results also has a job.)

**Exit ticket.** "When an AI is unfair, the people who should fix it are ______, because ______."

**Facilitator notes.** This report *is* the M7 project artifact; save as `C5-M7-<pseudonym>-biasfix.sb3`. Keep the rope discussion short and kind; nobody's model is "bad", it is "under-trained".

---

### LE-C5-M7-S4 · Real or Made? (Teacher-run deepfake demo) *(Digital Citizenship)*

**Objectives.** Students will be able to: (1) explain that computers can make pictures, videos and voices that look real; (2) use the **Stop, Think, Check, Tell** routine; (3) apply a family code word to voice-clone scams.

**Remember Ring (5 min).**
1. **(1 wk)** Who stood closest to "very responsible" on the Responsibility Rope, and why?
2. **(4 wk)** In M6 we said a model "predicts". What does predict mean? *(Makes its best guess from patterns.)*
3. **(12 wk)** Why can a rule-based bot say "I don't know", while a learned model always picks *some* answer?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–25 | **Micro-lesson part 1 (20 min): "Real or Made?"** | Facilitator-only demo; see the micro-lesson below. |
| 25–35 | Teach | **Stop, Think, Check, Tell** poster. Practise on 3 printed WhatsApp-style forward cards: "School closed tomorrow, tiger in the market!" (with photo), "Free cricket kit if you send your parent's OTP", "Video: talking cow predicts the monsoon". Pairs apply the four steps to each. |
| 35–45 | Guided build (Scratch) | Mini-build: a **Stop-Think-Check-Tell quiz** (spiral to Class 4 quizzes + M2 variables): 4 questions with `ask` and `if-else`, a score variable, and a closing tip from the narrator. These quizzes become a showcase station for parents. |
| 45–50 | Share & reflect | Exit ticket. |

**Differentiation.** *Support:* quiz starter with 2 questions done. *Stretch:* add a "Tell" scene showing *who* to tell (parent, teacher, and with a parent, the national cyber-crime helpline 1930).

**Common misconceptions.** "I can always tell if it's fake." (Even adults can't; that's why we check the source.) "If many people forwarded it, it's true." (Forward counts prove nothing.) "Fakes are only for fun." (They are also used for scams and bullying.)

**Exit ticket.** Write the four steps. Then: "A voice note from 'Mama' asks for an OTP. What do you do?" *(Stop; don't share; call Mama on her own number or tell a grown-up; check the family code word.)*

**Facilitator notes.** **Never generate content of real people, students, staff, celebrities or leaders, and never generate live with students typing prompts.** Prepare everything before class. Keep examples harmless (a flying elephant over India Gate is fine as a *place* image; no people in it). Tell students plainly: *"I made these with a computer tool that is for adults. You don't need it; you need to know it exists."*

---

### LE-C5-M7-S5 · "My Data Belongs to Me" + Showcase Planning *(Create)*

**Objectives.** Students will be able to: (1) sort examples of personal data and say who may use them; (2) plan their showcase station and a 60-second talk.

**Remember Ring (5 min).**
1. **(1 wk)** What are the four steps of Stop, Think, Check, Tell?
2. **(4 wk)** In M6 we sorted "stays in my browser" vs "goes to a company's computer". One example of each?
3. **(12 wk)** Our festival bot in M5 said "I don't know" for unknown words. Is that a good answer for an AI? Why?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–20 | **Micro-lesson part 2 (15 min): "My Data Belongs to Me"** | **Data or Not? card sort** in pairs: my name, my photo, my voice, my school's name, my favourite colour, my fingerprint, my Aadhaar number, my drawing, my game score, my home location. Sort into *Private (keep safe)*, *Share with care (ask a parent)*, *OK to share*. Then the big idea from India's data law (DPDP Act), in kid words: **"Your data is yours. Apps and companies must get a parent's permission before using a child's data, use only what they need, and delete it when asked."** Link to class: "We asked your parents before you used Scratch. We delete your training samples. Your showcase photo needs a green sticker." |
| 20–30 | Teach | Showcase plan: 4 stations (see run-sheet). Each pair chooses what to present: M6 AI game, M7 bias report, or the Stop-Think-Check-Tell quiz. 60-second talk frame: **What it is → How the code/AI works → One problem we fixed → Try it!** |
| 30–45 | Independent | Write the talk on a cue card, make a tent card, fix one bug from earlier Glow & Grow slips. |
| 45–50 | Share & reflect | Two pairs try their 60-second talk; class gives one Glow each. Exit ticket. |

**Differentiation.** *Support:* fill-in cue card; may present in Hindi or the regional language. *Stretch:* prepare a visitor challenge ("Can you fool our fixed model?").

**Common misconceptions.** "My game score is private data." (Not sensitive alone, but with name and school it says something about you.) "If I posted it myself, it's no longer mine." (It's still about you; you can ask for it to be removed.)

**Exit ticket.** "One piece of my data I will never type into an app is ______. One thing an app must do before using a child's data is ______."

**Facilitator notes.** Send the **showcase invitation and photo-consent slip** home today (see parent update). Confirm venue (lab, or school hall during annual-day week) and date with the school.

---

### LE-C5-M7-S6 · Showcase Dress Rehearsal *(Polish)*

**Objectives.** Students will be able to: (1) rehearse their talk and live demo for a peer audience; (2) fix final bugs and set up a reliable demo with a keyboard backup.

**Remember Ring (5 min).**
1. **(1 wk)** Sort quickly: Aadhaar number, favourite colour, voice. Private / careful / OK?
2. **(4 wk)** What is the keyboard backup key for in an AI game?
3. **(12 wk)** In the platformer, what went wrong when two scripts both reset the score on green flag?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Facilitator models a *weak* talk (mumbles, reads the screen, no "try it") and then a *strong* one. Class lists the differences. |
| 10–30 | Guided rehearsal | **Three rounds:** each pair presents to another pair (60 s talk + 1 min visitor try), gets one Glow and one Grow, then rotates. |
| 30–43 | Independent polish | Fix the top Grow. Run the **Demo-Day Checklist**: project opens offline from the desktop · model loads (or keyboard backup ready) · volume OK · tent card · cue card · showcase role chosen (Host, Greeter, Station Presenter, Booth Helper). |
| 43–50 | Share & reflect | Walk through the run-sheet: who is where, when. Exit ticket. |

**Differentiation.** *Support:* present as a trio with a confident pair; one child demos, another talks. *Stretch:* act as **Showcase Host** or **Real-or-Made booth helper** (holds voting cards for parents; the facilitator runs the slides).

**Common misconceptions.** "If the AI fails at the showcase, we failed." (Explaining *why* it failed is a great demo: "Our model hasn't seen your hand before; that's exactly what we learned about.")

**Exit ticket.** "My job at the showcase is ___. If my demo breaks, I will ___."

**Facilitator notes.** Copy every showcase `.sb3` and model to the desktop and the pendrive the day before. If ML for Kids models need internet, test the venue Wi-Fi; otherwise demo with Video Sensing/keyboard and show the training as a short pre-recorded clip.

---

### LE-C5-M7-S7 · Term 1 Showcase / Demo Day *(Showcase)*

**Objectives.** Students will be able to: (1) present and demo their work to parents and visitors; (2) collect and reflect on visitor feedback; (3) earn Showcase Star (and Fair-AI Detective if criteria are met).

**Remember Ring (5 min, before guests arrive).**
1. **(1 wk)** What is your opening line?
2. **(4 wk)** In one sentence: how does a model learn?
3. **(12 wk)** In one sentence: what does our data story from September show?

**Flow (50 min, in-session version; see the run-sheet for the extended parent event).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring + final checklist. |
| 5–10 | Opening | Student Hosts welcome guests (2 min); facilitator gives a 3-minute "what Class 5 learned this term". |
| 10–38 | Stations | Visitors rotate through 4 stations (7 min each). Pairs present on a rota so every student presents at least twice. |
| 38–45 | Visitor feedback | Visitors drop Glow & Grow slips into each pair's envelope. |
| 45–50 | Close | Showcase Star for every presenter; Fair-AI Detective to those who met the criteria; thank-you. |

**Differentiation.** *Support:* shy students start as Booth Helpers or "demo hands" for a partner, then say one line. *Stretch:* Hosts; answering parents' questions about how training works.

**Common misconceptions (from visitors).** Parents may ask "Can my child use ChatGPT at home now?" Facilitator script: *"In Class 5 we keep children off chatbot accounts; they are made for 13+ and collect what you type. Your child is learning how AI works by training safe models in class. That understanding is the head start."*

**Exit ticket.** (Next session or async, in the Inventor's Journal) "One thing a visitor said that I will use in my capstone: ______."

**Facilitator notes.** Collect envelopes; they feed January's problem hunt. No photos of children with red dots; photos only on the school's device.

---

### Term 1 Showcase run-sheet (extended parent event, ~75 min; can align with school annual day)

| Time | Item | Who | Notes |
|---|---|---|---|
| T−60 min | Setup: 4 stations, laptops on power, projects opened from the desktop, volume tested, tent cards, consent-sticker table | Facilitators + 4 student setup helpers | Wi-Fi test; keyboard backup ready on every AI game |
| T−15 | Students in place; Remember Ring huddle | Lead facilitator | "One deep breath, one smile" |
| T+0 | **Welcome** at the door: Greeters hand each family a **Visitor Passport** (4 station stamps + Glow & Grow slips) | Student Greeters | Photo-consent check |
| T+5 | **Opening** (5 min): 2 student Hosts + facilitator overview of the term (game state → levels → data story → rules vs learning → AI games → bias fix) | Hosts | Talk about skills; no earnings or "future job" claims |
| T+10 | **Station rotation** (4 × 12 min). **(1) AI Arcade:** M6 gesture/clap games; visitors play. **(2) Bias Lab:** before/after reports + live fruit-sorter challenge. **(3) Real or Made? booth:** facilitator-run slides; parents vote with cards; students explain Stop-Think-Check-Tell and run their quiz. **(4) Inventor Wall:** Inventor's Journals, storyboards, M4 data stories, QR codes to private portfolios | Pairs on rota (every child presents ≥2 times) | A bell signals rotation; 1 adult per 2 stations |
| T+58 | **Visitor feedback** (5 min): Glow & Grow slips into envelopes | Parents | Anonymous slips |
| T+63 | **Badge moment** (8 min): every presenter gets *Showcase Star*; Fair-AI Detective awarded; 5 volunteers share "what I learned" in one line | Facilitator | Never rank children or name "winners" |
| T+71 | **Close** (4 min): preview the January capstone ("Your child's team will solve a real problem in our school or neighbourhood"); parents post problem ideas on sticky notes | Lead facilitator | Collect notes for M8 S1 |
| T+75 | Pack-down; clear training samples on lab devices; log attendance | Facilitators | |

**Contingencies:** power cut → Inventor Wall + unplugged "Be the Model" for visitors; no internet → keyboard/Video Sensing modes; projector failure → Real or Made? images printed as A4 cards.

---

### M7 Project brief: Bias Detective Report

**Brief.** In pairs, investigate a biased model, fix it by improving the data, and present the evidence as an animated Scratch report.

**Minimum requirements.** Fair Test Card filled before *and* after on the same locked test set; Data Audit Sheet; Scratch report with two bars, narration explaining cause and fix, and a "lesson for inventors" scene; showcase-ready 60-second talk.

**Rubric.**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Report does not run or has no chart | Report runs; chart or narration incomplete | Runs with before/after bars, narration and a lesson scene | Also interactive (visitor test button or quiz) or narrated in two languages |
| **Concept use** | Cannot say why the model failed | Says the model "needs more data" | Names the specific missing variety, explains why the test set must stay separate; correct numbers | Explains the shortcut the model learned and links it to their M6 game and a real-world case (e.g. voice assistants and regional accents) |
| **Creativity / Design** | Starter unchanged | Some changes to look or text | Clear, readable report with own design choices | Engaging storytelling (detective theme, characters) that a parent understands without help |
| **Process** | No audit; tested on training data | Audit partly done; retested once | Full audit → fix → retest on the locked test set; numbers recorded | Tried more than one fix and compared; can explain a fix that did *not* work |

### Digital citizenship micro-lesson (S4 + S5: 20 + 15 min)

**Part 1 · "Real or Made?" (S4, 20 min; teacher-run demo only).**
1. **(3 min) Frame.** "Computers can now *make* pictures, voices and videos. Some are for fun; some are used to trick people." Use the word **computer-made**; introduce "deepfake" as the grown-up word.
2. **(8 min) Vote.** Show 8 images one at a time; students hold green (real) or orange (made). Reveal after each. Expect about half right; say: *"Even adults score like this. That's why we check, not guess."*
3. **(4 min) Voice.** Play the pre-made fictional-character voice clip. "Could someone make a voice that sounds like your Nani? Yes." Teach the **family code word**: a secret word a real family member would know.
4. **(5 min) Why it matters.** Who can be hurt: the person in a fake photo, people who believe a fake forward, a family that loses money to a fake call. Class rules: **we never make fakes of real people, and we don't forward what we haven't checked.**

**Part 2 · "My Data Belongs to Me" (S5, 15 min).** Card sort and the DPDP big idea (see S5). Close with the class pledge for the showcase wall: *"My face, my voice, my name are mine. I share only with care, and I ask a grown-up first."*

### Skill Badge: **Fair-AI Detective**
Earned when the student: (1) tested a model on a fair test set and identified which group of examples it failed on; (2) completed a data audit and retrained with better data; (3) showed a before/after result with numbers; (4) explained in their own words why the bias happened and who is responsible for fixing it.

**Term badge: Showcase Star.** Presented their work (talk + demo) to visitors at the Term 1 Showcase.

### Parent update (send with the showcase invitation, mid-December)
> This month your child became a "Bias Detective": they found out why an AI fruit sorter failed on guavas and chikoos (it had only seen red apples and yellow bananas), fixed it with better examples and measured the improvement. They also learned that computers can make fake pictures and voices, and practised "Stop, Think, Check, Tell" before believing a forward. Please agree a **family code word** with your child for any unexpected call or voice note asking for money or an OTP. You are invited to our Term 1 Showcase on ______; please return the photo-consent slip.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Biased model accidentally does well on the test set | Strengthen the bias: train "fruit" on only red apples on a white background; test with green/brown fruit on a dark background. Test the day before. |
| Students want to test bias on faces or skin colour | Explain kindly that we don't train on people in class to keep everyone's data safe; discuss real-world cases in talk instead. |
| "After" accuracy is worse | Teaching moment: check balance (did one class get far more images?) and whether test cards leaked into training. |
| A child is upset by the deepfake demo | Pause and reassure ("You're safe; this is why we learn it"); offer a quiet seat; inform the parent kindly. Never show distressing content. |
| Showcase Wi-Fi fails | Everything runs offline from the desktop; AI games switch to keyboard/Video Sensing; show training as a pre-recorded clip. |
| Parents ask for chatbot recommendations | Use the S7 script; point to no-login tools and "learn how it works first". |

**Answer key highlights.** S1 exit: "guava/chikoo/green apple, because the training only had red apples and yellow bananas". S4 exit: "Stop, Think, Check, Tell; never share the OTP; call Mama on her own number or tell a grown-up; check the code word".

---

# Month 8 · January · Community Capstone (Build)

| | |
|---|---|
| **Month #** | M8 (January) |
| **Theme** | Community Capstone: "Solve a problem in my school or community" in teams; pitch poster + ethics card |
| **Sessions** | 8 × 50 min |
| **Driving question** | *"What real problem in our school or neighbourhood can our team help solve with code + AI, and is our solution fair to everyone?"* |
| **Project** | Team capstone build (teams of 3), pitch poster draft, ethics card draft. Pitched at the Revonix Expo in February. |

### Learning outcomes
Students will be able to:
1. **Identify** a real problem by observing and interviewing people in their school or community, and **write** a "How might we…?" question.
2. **Plan** a solution as a team with a storyboard, flowchart, task list and roles (spiral to M1).
3. **Build** a Scratch project that combines game/app logic (variables, broadcasts, a custom block) with **at least one AI or sensing feature**.
4. **Test** their project with real users from the target group and **improve** it based on feedback.
5. **Complete** an ethics card that asks who the solution could be unfair to, what data it uses, and what happens if the AI is wrong.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 | All four strands: decomposition (problem → features → tasks), algorithmic thinking (flowchart, game state), pattern recognition (model training, user feedback patterns), abstract thinking (custom blocks, model as a summary) |
| NCERT Class 5 Maths / TWAU | Data handling for user-test tallies ("Data Through Pictures"); TWAU/EVS themes chosen by teams: water, waste, plants, food, safety, community helpers |
| NEP 2020 / NCF-SE 2023 | Project-based, community-connected learning; collaboration; local context; 360° HPC evidence (peer and self-assessment) |
| CSTA 1B | 1B-AP-11 (decompose), 1B-AP-12 (incorporate/remix with credit), 1B-AP-13 (plan iteratively with users), 1B-AP-14 (attribution), 1B-AP-15 (test and debug), 1B-AP-16 (roles), 1B-AP-17 (explain), 1B-IC-19 (accessibility/improve for diverse users), 1B-IC-20 (diverse perspectives), 1B-IC-21 (permission and credit) |
| AI4K12 | 1 Perception, 3 Learning, 4 Natural Interaction (TTS/Translate), 5 Societal Impact (ethics card) |
| Design thinking (Explorer form) | "Who is it for? What problem?" → idea → prototype → test → improve |

### Materials & tech
| Item | Detail | Ratio |
|---|---|---|
| Laptops | Scratch (Teacher Account studio "C5 Capstone 20XX") or Scratch Desktop | 1 per team (2 where possible) |
| AI tools | Teachable Machine, ML for Kids (class account: Images, Sounds, Text), Scratch Video Sensing, Text-to-Speech, Translate | per team |
| Printed Capstone Pack | Problem Hunt sheet, Interview card, HMW card, Idea Dot-Vote sheet, Team Charter, Storyboard (6 frames), Flowchart template, Task Board (To do / Doing / Done), Data Plan, User Test Card, **Ethics Card (A5)**, **Pitch Poster (A3) template**, Stand-up card | 1 pack per team |
| Art | A3 chart paper, sketch pens, sticky notes (yellow Glow / green Grow) | shared |
| Role lanyards | Designer, Driver, Tester-Navigator (from Part A) | 1 set per team |
| Offline fallback | All planning is paper-based; builds run in Scratch Desktop; AI feature can be Video Sensing/loudness/TTS (TTS and Translate need internet; keep an offline sound-recording backup for narration) | — |

**Key vocabulary:** problem statement, user, interview, "How might we…?", prototype, feature, minimum requirements, user test, feedback, iterate, ethics, unfair, consent, credit. *(Hindi gloss: user = उपयोगकर्ता, prototype = नमूना, feedback = प्रतिक्रिया.)*

### Capstone minimum spec (shared with students in S2)
| Requirement | Detail |
|---|---|
| A real problem | From the Problem Hunt or a parent/visitor sticky note; a named user group (e.g. "Class 1 students", "the canteen didi", "our school guard") |
| Scratch build | Start screen with instructions · ≥3 variables · ≥2 broadcasts (scenes or levels) · ≥1 custom block · end/result screen |
| AI or sensing feature (≥1) | A trained model (ML for Kids / Teachable Machine: images of objects, sounds, or text), **or** Video Sensing, **or** Text-to-Speech/Translate used to make it accessible. Must have a non-AI backup control |
| Tested with users | ≥3 people from the user group (in school, with adult supervision); User Test Card |
| Pitch poster (A3) | Problem · Who it's for · How it works (3 pictures) · The AI part · What we learned from testing · Team |
| Ethics card (A5) | 5 questions (see S6) |
| Credit | Any remixed sprites, sounds or code credited in the project notes (Scratch "Notes and Credits") |

### Problem & idea bank (Indian school/community contexts)
| Problem | Who it helps | Possible build + AI feature |
|---|---|---|
| Wet and dry waste get mixed in school bins | All students, housekeeping staff | "Bin Buddy": point an object at the camera; model says wet/dry/recyclable; game teaches sorting (TM/ML4K image model of real objects) |
| Taps left running after lunch | Whole school | "Tap Patrol" game: clap/sound model or Video Sensing to "close taps"; water-saved counter variable |
| Younger children struggling with letters in Hindi/regional script | Class 1–2 students | Talking alphabet game with TTS + Translate; sound model hears "next" / clap to turn the page |
| Dengue season: stagnant water near school | Families | "Mosquito Mission" awareness game; sorting "safe vs breeding spot" picture cards with an image model |
| Crowding at the school gate at dismissal | Guards, parents | Animated simulation with a timer and "line rules"; Video Sensing wave-to-start for younger kids |
| Lights and fans left on in empty rooms | School | "Switch Off Hero" game; gesture model (hand open = switch off) |
| A classmate with low vision finds games hard | Classmates | Accessible quiz with TTS narration and large high-contrast sprites; sound commands instead of mouse |
| Plants in the school garden forgotten | Eco club | "Plant Pal" reminder story with variables for days since watering; image model checks "dry vs watered soil" photos (objects only) |
| Library books returned to wrong shelf | Librarian | Colour-sticker sorter model + shelf game |

---

### LE-C5-M8-S1 · Problem Hunt *(Hook & Learn)*

**Objectives.** Students will be able to: (1) observe and record problems in their school; (2) interview a user with respectful, open questions; (3) write a "How might we…?" question.

**Remember Ring (5 min).**
1. **(1 wk)** What did a visitor tell you at the showcase that surprised you?
2. **(4 wk)** What is a fair test set?
3. **(12 wk)** Rules vs learning: give one problem better solved by rules and one by learning.

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Facilitator reads 5 parent sticky notes from the showcase ("Too much plastic in tiffins", "Kids don't know the bus number"). "Inventors don't start with an app. They start with a person who has a problem." |
| 10–15 | Teach | **Problem Hunt rules:** look, listen, ask; write what you *see*, not your solution. Interview card: *"What is hard about ___? When does it happen? What have you tried? If you had a magic wand…?"* Never ask for names, phone numbers or photos. |
| 15–35 | Guided (out of the lab) | Teams of 3 walk a pre-agreed route with an adult (corridor, canteen, garden, gate, library, Class 1 room). Each team interviews **one** person (a younger student, the librarian, the canteen staff member, the guard) for 3 minutes and records 3 problems on the Problem Hunt sheet. |
| 35–45 | Independent | Back in the lab: each team picks its top 2 problems and writes a **HMW** for each: "How might we help *Class 1 students* *learn which bin to use*?" |
| 45–50 | Share & reflect | Teams post HMW cards on the wall. Exit ticket. |

**Differentiation.** *Support:* teams can choose from the Problem & Idea Bank instead of the walk findings. *Stretch:* add "Who else is affected?" to each HMW.

**Common misconceptions.** "A problem is something *I* find boring." (We look for problems real users have.) "We should decide the app first." (Problem first, solution later.)

**Exit ticket.** "The person we spoke to said ______. Our HMW question is ______."

**Facilitator notes.** Pre-arrange the walk route and interviewees with the school (inform staff in advance). Two adults; teams stay in sight. Thank interviewees. Teams are formed before this session from Part A's records: mix strengths, keep friendships workable, assign starting roles (Designer, Driver, Tester-Navigator).

---

### LE-C5-M8-S2 · Pick, Plan, Promise *(Hook & Learn)*

**Objectives.** Students will be able to: (1) choose one idea using criteria; (2) sign a Team Charter with roles; (3) draft a storyboard and flowchart for the solution.

**Remember Ring (5 min).**
1. **(1 wk)** What does HMW stand for, and why do we start with "how might we"?
2. **(4 wk)** What is "responsible" AI, using the Responsibility Rope?
3. **(12 wk)** In a flowchart, what shapes do we use for start/end, action and decision?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Show last year's (or a facilitator-made) example capstone poster: "Bin Buddy". 60-second demo. |
| 10–18 | Teach | **Idea filter** (3 stars each): Does it help our user? Can we build it in 6 sessions? Where does AI or sensing really help (not just "AI because it's cool")? Present the **Capstone minimum spec**. |
| 18–25 | Guided | Teams brainstorm 3 solution ideas for their HMW (silent sticky notes, then share), dot-vote with the idea filter, pick one. |
| 25–30 | Guided | **Team Charter:** project name, user, HMW, roles and rotation, "how we disagree kindly" rule, signatures. Each member also owns one deliverable: **Designer** → pitch poster; **Driver** → code structure and custom blocks; **Tester-Navigator** → user tests and ethics card (everyone contributes to all). |
| 30–45 | Independent | 6-frame storyboard (start screen → play/use → AI moment → result/end) and a flowchart of the main loop with at least one decision diamond. |
| 45–50 | Share & reflect | Facilitator sign-off ✓ on each storyboard + flowchart (no coding before sign-off, as in M1). Exit ticket. |

**Differentiation.** *Support:* storyboard template with frame prompts; facilitator helps narrow the idea. *Stretch:* add a "level 2" or "mode for younger users" frame.

**Common misconceptions.** "More features = better." (Finish the core first: one thing that works well.) "The AI will solve the whole problem." (AI is one helper part; the user still has to be served by the whole design.)

**Exit ticket.** "Our solution helps ______ to ______. The AI/sensing part does ______."

**Facilitator notes.** Steer away from ideas needing faces, names, real locations of people, or chatbots answering anything. Ideas needing generative AI become "the teacher demos this part" or are redesigned with a trained classifier/TTS.

---

### LE-C5-M8-S3 · Data Plan + Skeleton Build *(Practice & Modify)*

**Objectives.** Students will be able to: (1) plan the AI part with a Data Plan (classes, examples, variety, consent); (2) build the project skeleton: scenes, broadcasts, variables.

**Remember Ring (5 min).**
1. **(1 wk)** What does each role own in our Team Charter?
2. **(4 wk)** Name three questions from the Data Audit Sheet.
3. **(12 wk)** In M5, what would the rule-based chatbot need for every new question? *(A new rule written by a person.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | "In December you fixed someone else's biased data. This time, you design fair data from the start." |
| 8–15 | Teach | **Data Plan** card: What will the model recognise? Classes (incl. "nothing")? How many examples, from how many different people/objects/lights? Whose permission do we need? What is the backup if the AI fails? (Teams using TTS/Translate or Video Sensing plan the feature and backup instead.) |
| 15–20 | Guided | Teams complete the Data Plan; facilitator approves. |
| 20–45 | Guided → team build | Build the skeleton from the flowchart: backdrops/scenes; `when green flag clicked → broadcast [start screen]`; `broadcast [play]`, `broadcast [result]`; variables (e.g. `score`, `itemsSorted`, `timer`, `waterSaved`); instructions sprite. Driver codes, Tester-Navigator reads the flowchart aloud and ticks steps, Designer draws sprites; swap on the 10-minute timer. |
| 45–50 | Share & reflect | Task Board: move cards to Done. Exit ticket. |

**Differentiation.** *Support:* skeleton starter `M8-capstone-skeleton.sb3` (3 scenes + broadcasts already set). *Stretch:* add a `mode` variable (easy/hard).

**Common misconceptions.** "We'll collect data later." (Data choices shape fairness; plan now.) "Collecting more examples from just our team is fine." (Plan for variety beyond the team.)

**Exit ticket.** "Our model's classes are ______. To make it fair, we will collect examples from ______."

**Facilitator notes.** Approve Data Plans quickly; common fix: add a "nothing" class and a second lighting condition. Save to the class studio as `C5-Cap-<teamname>-v1`.

---

### LE-C5-M8-S4 · Build Sprint 1: Custom Blocks + Core Feature *(Practice & Modify)*

**Objectives.** Students will be able to: (1) write at least one custom block with an input for a repeated action; (2) get the core feature working with keyboard/mouse first; (3) run a 2-minute team stand-up.

**Remember Ring (5 min).**
1. **(1 wk)** Why do we build with keyboard controls before adding AI?
2. **(4 wk)** Which four steps do we use to check a forward? *(Stop, Think, Check, Tell.)*
3. **(12 wk)** What is the difference between a custom block with and without an input?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook / stand-up | **Stand-up card** (2 min per team, standing): What did we finish? What will we do today? What is blocking us? |
| 8–15 | Teach | Mini-demo: custom block with an input, e.g. `define show feedback (message) (soundName)` → `say (message) for 2 seconds`, `start sound (soundName)`; or `define add points (n)` → `change [score] by (n)`, `if <(score) > (19)> then broadcast [level 2]`. Tick "Run without screen refresh" only for drawing blocks. |
| 15–45 | Team build | Core loop working end-to-end with backup controls; ≥1 custom block used ≥2 times; Tester-Navigator keeps the Bug Log (bug → guess → fix → test). Facilitator runs 3-minute check-ins with each team. |
| 45–50 | Share & reflect | One team shows a custom block and explains it. Exit ticket. |

**Differentiation.** *Support:* facilitator pairs with the Driver to build the first custom block; team copies the pattern for the second. *Stretch:* use a custom block with 2 inputs, or a list (e.g. list of correct bin answers).

**Common misconceptions.** "A custom block runs by itself." (It runs only when called.) "Defining the block twice is fine." (Use one definition; call it many times.)

**Exit ticket.** "Our custom block is called ______. It saves us from repeating ______."

**Facilitator notes.** Watch for one student dominating; enforce the role timer. Keep a "parking lot" chart for nice-to-have ideas so teams stay on core features.

---

### LE-C5-M8-S5 · Build Sprint 2: Train the AI + Mid-Point Peer Check *(Create)*

**Objectives.** Students will be able to: (1) collect varied training data with consent and train their model (or set up their sensing/TTS feature); (2) connect it to the core feature with a threshold and backup; (3) give and receive structured peer feedback.

**Remember Ring (5 min).**
1. **(1 wk)** What does our team's custom block do?
2. **(4 wk)** What is the "lesson for inventors" from your bias report?
3. **(12 wk)** In a sound model, why do we need a Background Noise class?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Hook | "Your model is only as fair as your examples. Use your Data Plan." |
| 8–30 | Team build (AI) | Collect training data per the Data Plan (objects from the classroom, sounds, short text examples for ML for Kids Text; hands not faces). Ask other teams politely to contribute examples ("May we record your clap for our model?") and record *who agreed* by first name only on the Data Plan. Train → test on 5 fresh examples → connect in Scratch with `if <<label = …> and <confidence > 70>> or <backup key>`. |
| 30–45 | **Mid-point peer check: Critique Circle** | Pairs of teams. Team A demos for 3 minutes; Team B gives **Two Stars and a Wish** using prompts: *Is the problem clear? Does the AI part help the user? Is there a backup? Who might find it hard to use?* Swap. |
| 45–50 | Share & reflect | Each team writes its top "Wish" on the Task Board as a To-do. Exit ticket. |

**Differentiation.** *Support:* teams using TTS/Translate or Video Sensing (simpler setup) can be steered here early. *Stretch:* compare two thresholds with a test table.

**Common misconceptions.** "Our model is ready because it worked once." (Test with new examples and new people.) "We don't need permission from classmates." (Consent is part of fair data.)

**Exit ticket.** "Our model worked ___/5 on new examples. Our peer team's wish was ______."

**Facilitator notes.** Text models in ML for Kids: keep examples free of names/personal info (e.g. "my bin is full", "where do banana peels go"). Delete raw samples at the end of each session if the model has been trained and exported; keep only what is needed until the Expo.

---

### LE-C5-M8-S6 · User Test + Ethics Card + "Ask First, Give Credit" *(Create + Digital Citizenship)*

**Objectives.** Students will be able to: (1) run a user test with ≥3 people from the user group and record results; (2) draft their ethics card; (3) explain consent and credit when using others' data, sounds or sprites.

**Remember Ring (5 min).**
1. **(1 wk)** What did your team change after the Critique Circle?
2. **(4 wk)** "My data belongs to me" means ______.
3. **(12 wk)** What is the `nothing` class for in an image model?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–20 | **Digital citizenship micro-lesson (15 min): "Ask First, Give Credit"** | See below. |
| 20–38 | Guided: **User test** | Pre-arranged visit: 6–9 users from the target groups (e.g. Class 2 students with their teacher, the librarian) come to the lab, or teams go to them with a laptop. Each team tests with ≥3 users. Tester-Navigator runs the **User Test Card**: *Could they start without help? Did the AI part work for them (✓/✗)? What confused them? Did they enjoy/find it useful (😀 😐 🙁)?* Team members observe silently: "watch, don't help". |
| 38–47 | Team: **Ethics Card draft** | 5 questions: (1) **Who could this be unfair to?** (e.g. left-handed users, children who speak Tamil, users who can't see small text) (2) **What data did we use, and whose? Did they agree?** (3) **What happens if the AI is wrong?** Is there a backup? (4) **How do we keep people's data private?** (5) **What would we change to make it fairer?** |
| 47–50 | Share & reflect | Exit ticket. |

**Differentiation.** *Support:* ethics card sentence starters; facilitator conferences with the team. *Stretch:* suggest one accessibility feature (TTS narration, bigger buttons, colour-blind-safe colours) and add it to the Task Board.

**Common misconceptions.** "Users did it wrong." (If users get confused, the *design* needs to change.) "Ethics means 'no bad words'." (Ethics is about fairness, privacy, safety and honesty for everyone affected.)

**Exit ticket.** "One user had trouble with ______. Our ethics card says our project might be unfair to ______, so we will ______."

**Facilitator notes.** Users are in-school only, supervised by their own teacher; no photos/recordings of younger children; record results by first letter or "User 1/2/3". Prepare younger visitors: they will "help Class 5 inventors test their games".

---

### LE-C5-M8-S7 · Fix It + Pitch Poster Draft *(Polish)*

**Objectives.** Students will be able to: (1) prioritise and fix the top issues from the user test; (2) draft the A3 pitch poster with clear sections.

**Remember Ring (5 min).**
1. **(1 wk)** What did the user test show about your AI part?
2. **(4 wk)** What makes a 60-second talk strong? *(What it is → how it works → one problem we fixed → try it.)*
3. **(12 wk)** How does `broadcast and wait` differ from `broadcast`, and when did you need it?

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–10 | Hook | Facilitator shows two posters: a cluttered one and a clear one. Class spots 3 differences (big title, pictures over paragraphs, one clear message). |
| 10–15 | Teach | **Fix-first rule:** fix the issue that affected the *most users* first. Poster sections: Problem · Who it's for · How it works (3 sketches/screenshots) · The AI part · What testing taught us (one number, e.g. "5/6 Class 2 users sorted correctly") · Team & roles. |
| 15–35 | Team build | Driver + Tester-Navigator fix top 2 user-test issues; Designer starts the poster (rotate after 10 min so all members touch both). |
| 35–45 | Team | Poster draft finished in pencil; Ethics Card reviewed and one fairness improvement added to the build. |
| 45–50 | Share & reflect | Quick "poster speed-date": 1 minute per team with a neighbour team, one Grow each. Exit ticket. |

**Differentiation.** *Support:* poster template with section boxes printed. *Stretch:* add a QR to a private portfolio link (facilitator generates) or a "before/after testing" mini-chart.

**Common misconceptions.** "The poster should explain all the code." (It explains the *problem and solution*; code is for the walk-through.) "We must use English only." (Bilingual posters are welcome.)

**Exit ticket.** "The issue we fixed today was ______. It helps users because ______."

**Facilitator notes.** Save as `-v2`. Remind: M9 S1 is the feature freeze. Teams behind schedule cut features from the parking lot, not from testing or the ethics card.

---

### LE-C5-M8-S8 · Capstone Checkpoint Gallery Walk + Badge *(Showcase)*

**Objectives.** Students will be able to: (1) present a working capstone build and draft poster/ethics card in a gallery walk; (2) self- and peer-assess against the capstone checkpoint rubric; (3) record a portfolio entry.

**Remember Ring (5 min).**
1. **(1 wk)** Which part of your poster is strongest?
2. **(4 wk)** Who do we tell if we see a suspicious message online?
3. **(12 wk)** What are three things a model needs before it can make a prediction? *(Classes/labels, examples, training.)*

**Flow (50 min).**
| Min | Stage | What happens |
|---|---|---|
| 0–5 | Warm-up | Remember Ring. |
| 5–8 | Setup | Each team sets laptop + poster draft + ethics card at its table. |
| 8–30 | Gallery walk | Half of each team hosts while the other half visits (10 min), then swap (10 min), 2 min to reset. Visitors leave Glow & Grow notes on the poster: one about the build, one about fairness. |
| 30–40 | Checkpoint assessment | Teams self-assess on the M8 rubric; facilitator does 2-minute team conferences, checking the minimum spec list and noting each member's contribution. |
| 40–46 | Portfolio | Inventor's Journal entry: "Our problem, our user, our AI part, what users taught us, my role." Save `.sb3` as `C5-Cap-<team>-M8`. Screen-record 30 s (keyboard backup, no camera layer). |
| 46–50 | Badge | **Community Inventor** stickers; others get a short "complete by M9 S1" card. |

**Differentiation.** *Support:* hosting prompt card. *Stretch:* host a "fairness challenge": visitors try to find a user the project would be unfair to.

**Common misconceptions.** "The Expo is just showing off." (It's where we explain, defend and learn; judges look for understanding.)

**Exit ticket.** "Before the Expo, our team must still ______."

**Facilitator notes.** Note teams at risk (spec items missing) and plan support in M9 S1. Keep poster drafts flat in a folder; they get finalised in M9.

---

### M8 Project brief: Community Capstone Build (checkpoint)

**Brief.** In teams of 3, choose a real problem in your school or community, design and build a Scratch solution that uses code + AI (or sensing), test it with real users, and prepare a pitch poster and an ethics card. This month ends with a working build and draft poster/ethics card; February is final polish, certification orals and the Revonix Expo.

**Rubric (M8 checkpoint; the final capstone rubric is in the Year-End section).**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Skeleton only; core feature not working | Core feature works with backup controls; AI/sensing part not yet connected or unreliable | Core feature + AI/sensing feature work for most users; start and end screens; meets minimum spec | Works reliably for users from the target group, with threshold and backup; polished flow |
| **Concept use** | Few blocks beyond the starter | Variables and broadcasts used; custom block missing or unused | ≥3 variables, ≥2 broadcasts, ≥1 custom block used more than once, AI with threshold | Custom block with inputs or a list; explains how data choices make the model fair |
| **Creativity / Design** | Idea not linked to a real user | Linked to a user but design not tested | Clear user, solves a real problem, poster draft clear | Thoughtful accessibility or inclusion features based on user testing |
| **Process** | No plan or user test | Plan done; user test with <3 users; ethics card incomplete | Signed-off plan, Data Plan, ≥3 user tests recorded, ethics card drafted, Task Board used | Iterated from test results with evidence; roles rotated well; bug log used throughout |

### Digital citizenship micro-lesson (S6, 15 min): "Ask First, Give Credit"
1. **(4 min) Scenario cards.** (a) "Kabir recorded his friends' claps for his model without asking." (b) "Ananya used a cool sprite from someone else's Scratch project and said she drew it." (c) "Team Tulsi put a photo of the school guard in their game." Thumbs up/down: OK or not OK? Why?
2. **(5 min) The rules.** **Ask first:** anyone's voice, hand, photo or words used in our project needs their "yes" (and for photos of people: we don't use them at all in class projects). **Give credit:** if you remix or use a sprite, sound or idea, write it in Scratch's **Notes and Credits** ("Sprite from project by @user, thank you"). Remixing is allowed in Scratch *because* of credit.
3. **(4 min) Practise.** Each team writes its Credits note now (sounds from the Scratch library, any remix, who gave training examples).
4. **(2 min) Link to fairness:** the people in our data are people too; asking first is part of making AI fair.

### Skill Badge: **Community Inventor**
Earned when the student, as part of a team: (1) helped identify a real user problem through observation or interview; (2) contributed to a working capstone build that meets the minimum spec (including an AI or sensing feature with a backup); (3) helped run a user test with ≥3 users; (4) contributed to the pitch poster draft and ethics card; (5) took at least two different roles.

### Parent update (send end of January)
> This month your child's team chose a real problem in our school (for example, mixed-up waste bins or taps left running), interviewed the people affected, and began building a Scratch solution that uses a small AI model or sensors. They tested it with younger students and wrote an "ethics card" asking who their invention might be unfair to. In February they will present it at the **Revonix Expo**: details coming soon. Ask your child: *"Who is your invention for, and what did your users tell you?"*

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Team conflict or one member doing everything | Revisit the Team Charter; enforce the role timer; give each member a named deliverable; brief 1:1 check-ins. |
| Idea too big | Shrink to "one user, one task, one AI moment"; move the rest to the parking lot. |
| AI part not helping the user | Ask: "What would the user lose if we removed the AI?" If nothing, redesign the AI moment or switch to TTS/Translate accessibility. |
| Model fails for younger users | Small hands, different speaking: add their examples (with their teacher's permission) or lower complexity (2 classes). |
| A team member absent for sessions | Tester-Navigator updates the Task Board each session so the returning member can catch up; assign an async 20-minute task (poster sketches). |
| User-test visit cancelled | Test with another class section or with staff; or a team from another class role-plays the user with the Interview notes. |
| Lost files | Save to the class studio *and* the pendrive at the end of every session; versions `-v1`, `-v2`, `-M8`. |

---

# Month 9 · February · Revonix Expo + Explorer Level Certificate

| | |
|---|---|
| **Month #** | M9 (February) |
| **Theme** | Pitch the community capstone at the Revonix Expo; earn the Explorer Level Certificate |
| **Sessions** | 7 × 50 min (S6 is Expo day, extended event) |
| **Driving question** | *"Can we explain our invention clearly, show it honestly, and answer a judge's hardest question about fairness?"* |
| **Project** | Finished team capstone + A3 pitch poster + A5 ethics card + 3-minute pitch with live demo |

### Learning outcomes
Students will be able to:
1. **Finalise** a capstone against the M8 minimum spec, freezing features before the Expo.
2. **Pitch** in 3 minutes (problem, user, demo, the AI part, fairness, what we learned), with every team member speaking.
3. **Answer** judge and visitor questions honestly, including "What if the AI is wrong?" and "Who might this be unfair to?"

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 | Communicating algorithmic thinking; abstraction (what to show, what to leave out); evaluating AI limits |
| NCERT Class 5 | English (speaking and listening, oral presentation); TWAU / EVS (community problem); Art (poster design) |
| CSTA 1B | 1B-AP-17 (describe design choices), 1B-AP-15 (test and refine), 1B-IC-20 (diverse perspectives), 1B-IC-21 (credit and permission) |
| AI4K12 | 3 Learning (explain the model and its data), 5 Societal Impact (ethics card defended in public) |

### Materials & tech
Finished capstone `.sb3` (plus backup on pendrive), A3 poster, A5 ethics card, pitch cue cards, timer, Judge Question Deck (12 cards), Expo run-sheet, rubric sheets, visitor Glow & Grow cards, certificate blanks and badge stickers, name tags (first names only), extension lead, offline copies of all models' demo videos (30 s screen recordings with no camera layer).

**Key vocabulary:** pitch, demo, judge, evidence, limitation, freeze, backup plan, ethics, consent. *(Hindi gloss: pitch = प्रस्तुति, evidence = सबूत, limitation = सीमा.)*

### Session plans
| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C5-M9-S1 · Spec Audit and Poster Final** | Check the build against the minimum spec and finish the poster | 0–5 Remember Ring (12-wk: model needs data; 4-wk: Ask First, Give Credit) · 5–15 Spec audit with the M8 checklist; list gaps · 15–40 Fix top 2 gaps; finish poster (problem, user, 3 pictures, AI part, testing, team) · 40–45 Poster swap: one Glow, one Grow · 45–50 Exit | *Support:* poster checklist strip. *Stretch:* add an accessibility note to the poster | One gap we still must fix is ______. |
| **LE-C5-M9-S2 · The 3-Minute Pitch** | Write and time a pitch where everyone speaks | 0–5 Remember Ring · 5–17 Teach the frame: Hook · Problem · Demo · AI and fairness · Ask · 17–40 Write cue cards; assign parts; add one sentence of evidence from user tests · 40–45 Timed run to a partner team · 45–50 Exit | *Support:* sentence-starter frame. *Stretch:* open with a 15-second story from an interview | My part of the pitch is ______ (30 words max). |
| **LE-C5-M9-S3 · Fix, Freeze and Ethics Card** | Freeze features and finalise the ethics card | 0–5 Remember Ring · 5–13 "Feature freeze" rule: only bug fixes now · 13–38 Final bug fixing with bug log; save `-M9-final` and pendrive copy · 38–45 Finalise the A5 ethics card (who could it be unfair to, what data, if the AI is wrong, backup, credit) · 45–50 Exit | *Support:* paired debugging. *Stretch:* add a "known limits" line to the start screen | One thing our AI can get wrong is ______. |
| **LE-C5-M9-S4 · Dress Rehearsal 1** | Pitch to peers and act on feedback | 0–5 Warm-up · 5–10 Setup stations · 10–40 Three rotating rounds of 10 min (3-min pitch, 4 min feedback on Glow & Grow cards, 3 min swap) · 40–46 Fix list · 46–50 Exit | *Support:* feedback prompt card. *Stretch:* ask one question you fear a judge will ask | The one thing I will change in my pitch is ______. |
| **LE-C5-M9-S5 · Judge Questions and Demo Safety** | Answer hard questions and prepare for demo failure | 0–5 Remember Ring · 5–20 Judge Question Deck drill (Why this problem? Who might it be unfair to? What if the AI is wrong? What data did you use? Who gave permission?) · 20–32 Backup plan: no internet, a frozen model, a dead laptop; use video + keyboard controls · 32–45 Dress rehearsal 2 with timer · 45–50 Exit | *Support:* answer starter cards. *Stretch:* answer a question in two languages | If our demo fails we will ______. |
| **LE-C5-M9-S6 · Revonix Expo** | Present and defend the capstone to visitors and judges | See Expo run-sheet below | Teams may swap speakers; judge prompt cards | Visitor card: "One thing I learned from this team". |
| **LE-C5-M9-S7 · Certificates and Reflection** | Reflect on the Expo and receive badges and certificates | 0–5 Remember Ring · 5–20 Reflection circle: proudest moment, hardest question, what we would change · 20–40 Ceremony: **Capstone Complete** badge and Explorer Level Certificate (Bronze / Silver / Gold, see Year-End) · 40–45 Portfolio entry (pitch recording link, poster photo without faces) · 45–50 Exit | *Support:* reflection sentence frames. *Stretch:* write a thank-you note to a user who tested | I am proud that I ______; next time I will ______. |

### Expo run-sheet (extended parent / community event, ~75 min)
| Time | What | Who |
|---|---|---|
| 0–10 | Setup: posters up, laptops on, backups at hand, tech check | Teams + facilitator |
| 10–15 | Welcome, "what is Revonix Labs", photo rules (no child faces without consent) | Facilitator |
| 15–35 | Round 1: half the teams pitch (3 min) to a judge or visitor group, 2 min Q&A | Pitching teams; others rest |
| 35–55 | Round 2: other half pitch; first half visit stalls with Glow & Grow cards | Swap |
| 55–65 | Open demo time: visitors try builds; teams explain ethics cards | All |
| 65–72 | Judge huddle; closing thanks; each team gets a written judge comment | Judges, facilitator |
| 72–75 | Photo of posters only; clear stations | All |

Judges score the capstone rubric (Year-End) for Function, Concept use, Creativity / Design and Process (Process judged from the poster, ethics card and the answers). Judges are teachers, parents or a friendly visitor; each receives a one-page guide. Awards are for *qualities* (Most Helpful Idea, Best Fairness Thinking, Best Teamwork), not ranks.

### M9 Project brief: Revonix Expo Capstone
Teams present the finished capstone (all items in the minimum spec), A3 poster, A5 ethics card and 3-minute pitch with live demo plus a 30-second backup video. Every member speaks and has a named deliverable. Save as `C5-Cap-<team>-M9-final`.

| Criterion | Emerging | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Demo does not run | Runs with help; AI part unreliable | Runs for visitors; AI part with backup control | Reliable; recovers well when something fails |
| **Concept use** | Few concepts shown | Variables and broadcasts shown; custom block missing | All spec items explained correctly | Explains data, limits and fairness trade-offs with evidence |
| **Creativity / Design** | Poster unfinished | Poster done; user unclear | Clear user, clear poster, thoughtful design | Design clearly shaped by user testing and inclusion |
| **Process** | No pitch practice | One rehearsal | Two rehearsals; ethics card complete; all speak | Acts on feedback; answers judge questions with evidence |

### Digital citizenship micro-lesson (S1 + S5, 15 min): "Speak Up, Share Safely"
1. **(5 min)** Discuss: What can we show to visitors? (Projects, posters.) What do we not show? (Faces, full names, school address, children's data.)
2. **(6 min)** Role-play: a visitor asks to photograph a child or asks "Can I try your model with my own voice?" Practise polite answers: "Please ask my teacher" and "Yes, please say a short word."
3. **(4 min)** Kind and honest questions: ask to understand, not to embarrass. Write one kind judge-question on a sticky note.

### Skill Badge: **Capstone Complete** *(term badge)*
Earned when the student pitched at the Expo (spoke on at least one part), the team met the minimum spec, and the student can state one limitation and one fairness question about their invention.

### Parent update (send with the Expo invitation, early February)
> Your child's team has built a working invention that solves a real problem in our school or community using code and a small AI model. Please join the **Revonix Expo** on [date] to see their demo, ask questions and give feedback. Please do not photograph children's faces; poster photos are welcome. After the Expo, your child will receive the **Explorer Level Certificate**. Ask them: *"What would you change if we gave you three more weeks?"*

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Shy child will not speak | Give a short named part (one sentence) and let them run the demo; build up in rehearsals |
| Demo crashes at the Expo | Switch to keyboard controls or the 30-second backup video; praise recovery |
| Parents answer for the child | Brief parents at the door: "Let the child explain first" |

---

# Month 10 · March · Graduation Portfolio + Bridge to Builder

| | |
|---|---|
| **Month #** | M10 (March) |
| **Theme** | Light month (final exams): gather evidence, reflect on growth, preview the next level |
| **Sessions** | 4 × 50 min |
| **Driving question** | *"What have I learned as an inventor, and what do I want to build next?"* |
| **Project** | Graduation portfolio (best work + reflection) and a "Next Invention" plan |

*No new coding concepts. No homework. Every session revisits earlier skills in a calm, celebratory way.*

### Learning outcomes
Students will be able to:
1. **Curate** a portfolio with evidence for at least 6 Explorer badges, choosing their best three projects and saying why.
2. **Reflect** on growth in coding, AI and fairness using a "Then and Now" comparison.
3. **Plan** a "Next Invention" and try short Builder-level previews.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI 2026–27 | Reflection on computational thinking across the year; AI literacy review |
| NCERT Class 5 | English (writing a reflection); Art (portfolio cover); Maths (reading the skills chart) |
| CSTA 1B | 1B-AP-17 (describe your work), 1B-IC-20 (perspectives), 1B-AP-15 (revisit and test) |
| AI4K12 | Review of 3 Learning and 5 Societal Impact |

### Materials & tech
Inventor's Journal, badge card, portfolio folder (printed pages plus `.sb3` files on the class studio), 30–60 s screen recordings from earlier months, "Then and Now" sheet, Builder preview stations (see S3), chart paper, graduation certificates, snacks (parents' contribution optional).

**Key vocabulary:** portfolio, evidence, reflection, growth, next step. *(Hindi gloss: portfolio = संग्रह-पुस्तिका, growth = विकास.)*

### Session plans
| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C5-M10-S1 · Portfolio Build** | Collect evidence for each badge | 0–5 Warm-up: find your favourite old project · 5–15 Teach the portfolio page: what I made, what was hard, what I would change, evidence · 15–42 Use the Portfolio Checklist (Year-End); open each month's `.sb3`, fill the page · 42–47 Pick your best 3 · 47–50 Exit | *Support:* page templates with sentence frames. *Stretch:* add a short "advice to a new Class 5 student" | My best three projects are ______ because ______. |
| **LE-C5-M10-S2 · Then and Now** | Compare skills from April to March | 0–5 Remember Ring (one question from each of 5 earlier months) · 5–15 Redo the April diagnostic bug-fix file (4 bugs); compare with April result privately · 15–35 "Then and Now" sheet: coding, AI, fairness, teamwork; write one sentence each · 35–45 Two-minute artifact interviews with 4–5 students (others illustrate their portfolio cover) · 45–50 Exit | *Support:* hint cards as in April. *Stretch:* explain a bug to a younger child | In April I could not ______; now I can ______. |
| **LE-C5-M10-S3 · Bridge to Builder** | Try previews of the next level and set a next goal | 0–5 Warm-up · 5–10 Introduce "Builder": more making and more of your own design (the Class 6 plan sets the exact tools) · 10–35 Three preview stations, 8 min each, plus 1 min moves: (1) an unplugged "write steps in words" challenge, (2) a block-to-text code reading card, (3) a simple circuit or sensor demo run by the facilitator · 35–45 Plan a "Next Invention": problem, user, one thing I want to learn · 45–50 Exit | *Support:* partner at each station. *Stretch:* design the card for a new station | One thing I want to learn next is ______. |
| **LE-C5-M10-S4 · Graduation Day** | Share the portfolio, celebrate, and say thank you | 0–5 Setup · 5–25 Portfolio gallery: visit three classmates; leave a Glow note · 25–40 Graduation circle: each child reads one sentence from their reflection; hand out certificates, any missing badges and the Bridge Letter · 40–46 Thank-you notes to a user, a teacher or a parent · 46–50 Exit and photo of the group (consent list; no faces on public posts) | *Support:* sentence frame for reading aloud. *Stretch:* give a thank-you speech | The best part of Class 5 was ______. |

### M10 Project brief: Graduation Portfolio
Each student submits a portfolio with: cover, badge card, best three projects (each with a one-page reflection), the Then and Now sheet, the Capstone page (poster photo, ethics card copy, pitch video), and a Next Invention plan. The facilitator adds the skills radar for the year.

| Criterion | Emerging | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Files missing or not opening | Most files open; some pages blank | All required pages complete and files open | Neatly organised; easy for a new reader to follow |
| **Concept use** | Names concepts without examples | Gives examples for some | Links each badge to evidence and names the concept | Explains a concept to someone younger using their own project |
| **Creativity / Design** | Plain cover | Cover and layout attempted | Personal, tidy design | Design shows the student's voice and identity without private data |
| **Process** | No reflection | Short reflections for some projects | Honest reflection: hard parts, fixes, changes | Names growth over the year with specific evidence |

### Digital citizenship micro-lesson (S1 + S4, 15 min): "My Digital Footprint, My Choice"
1. **(5 min)** What does my portfolio say about me? What stays in the class folder (everything), and what could be shared (only with parents' yes)?
2. **(6 min)** Check the portfolio for private data: no surnames, school name, address, phone number, face photos. Swap with a partner to double-check.
3. **(4 min)** Class promise for next year: "I will keep asking first, giving credit and being kind online."

### Skill Badge: *Explorer Graduate* (certificate level, see Year-End)
Earned by meeting the Explorer Level Certificate criteria (≥6 of 8 Skill Badges plus the capstone) and submitting a complete portfolio.

### Parent update (send mid-March)
> Class 5 finishes this month. Your child is gathering their best work into a **graduation portfolio** and looking back at how much they have grown since April. On the last day they will share it with classmates and receive their Explorer Level Certificate (if not already given at the Expo) and a Bridge Letter for the next level. Please keep the portfolio safe; it is theirs. Ask them: *"What did you find hardest in April that feels easy now?"*

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Missing files from earlier months | Use the class studio and pendrive backup; a screen recording or journal page counts as evidence |
| Exam stress | Keep the mood warm; no marks; let children choose their own pace |
| A child is a few badges short | Offer a 20-minute catch-up mini-task (e.g. a quick data chart or bot) in S1 or S2 |

---

# Year-End · Class 5 Explorer Level Close

### Explorer Level Certificate
Awarded at the Revonix Expo (M9 S7) and confirmed at Graduation (M10 S4). Requires **≥6 of 8 Skill Badges** (Blueprint Maker, State Keeper, Level Architect, Data Storyteller, Bot Builder, AI Game Engineer, Fair-AI Detective, Community Inventor) and the **Capstone Complete** term badge.

| Level | Criteria |
|---|---|
| **Bronze** | 6 of 8 Skill Badges; capstone at Developing or above in all four criteria; complete portfolio |
| **Silver** | 7 of 8 Skill Badges; capstone Proficient in at least 3 criteria; *Showcase Star* earned; a clear, honest reflection |
| **Gold** | All 8 Skill Badges; capstone Proficient in all four and Advanced in at least one; both term badges; helps a teammate or a younger child (mentor note from the facilitator) |

A child who misses Bronze receives a "Keep Going" card with the two badges to finish in the Summer Sprint; no public ranking, no marks, and levels are recorded only in the private portfolio and report card (DPDP: no profiling of children).

### Final capstone rubric (used by judges and facilitator at the Expo)
| Criterion (weight) | Emerging | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (30%) | Skeleton only; demo fails | Core feature works with help; AI part unreliable | Core and AI features work for users; backup control; start and end screens | Reliable and polished; tested with ≥3 users and fixed from results |
| **Concept use** (25%) | Few concepts shown | Variables and broadcasts; custom block or AI threshold missing | ≥3 variables, ≥2 broadcasts, ≥1 reused custom block, AI with threshold | Explains data, limits and how bias was checked; uses a list or custom block with inputs |
| **Creativity / Design** (20%) | Idea not tied to a real user | Real user named; design untested | Clear user and problem; poster and flow easy to follow | Inclusive design that reflects user feedback |
| **Process and Ethics** (25%) | No plan or ethics card | Plan done; ethics card incomplete | Roles, task board, ≥3 user tests, ethics card complete | Iterated with evidence; defends ethics answers under questioning |

Teacher moderation: the facilitator checks every judge sheet against the team's evidence and the individual contribution notes (S6 and S8 conferences) so no student's level depends on a team-mate's work alone.

### Graduation portfolio checklist
- [ ] Cover page (first name only, a drawing or icon, no photo of face)
- [ ] Badge card with stickers and a one-line proof for each badge
- [ ] Best three projects with `.sb3` (named `C5-M#-<name>`), a screenshot and a one-page reflection each
- [ ] Month 1 Inventor's Journal pages (storyboard, flowchart) and Month 4 data story file
- [ ] Month 5 rules-vs-learning scorecard
- [ ] Month 7 Bias Detective before/after report
- [ ] Capstone page: poster photo (no faces), ethics card copy, 30–60 s pitch recording (screen only)
- [ ] "Then and Now" sheet and April vs March diagnostic result (private)
- [ ] Digital-citizenship page: the Inventor's Code, Data Promise and one personal rule
- [ ] Credits: every remixed sprite, sound or idea named
- [ ] Privacy check by a partner: no surnames, school name, address, phone, face photos
- [ ] Next Invention plan
- [ ] Facilitator skills radar (CT, Coding, Making, AI, Design, Communication, Entrepreneurship) and parent acknowledgement

### Bridge to Class 6 (Builder level)
| Explorer exit skill (Class 5) | Where it grows in Builder (Class 6) |
|---|---|
| Plans with storyboard, flowchart and roles | Fuller project planning and documentation of builds |
| Variables, broadcasts, custom blocks in Scratch | Larger programs; first steps toward typed code, as set out in the Class 6 plan |
| Teachable Machine / ML for Kids (teacher-managed) | Deeper model testing, data quality and evaluation |
| Bias Detective and ethics card | Wider fairness and safety audits of their own builds |
| Community problem and Expo pitch | Making with sensors and hardware; longer maker projects |

**Hand-off to the Class 6 facilitator:** send the class list with each child's certificate level, strongest and growing skills, role preferences and support notes (private, parent-consented); pass the portfolio folder to the child; share the Bridge Letter with parents. Offer the **Summer Sprint** (optional, light): a catch-up pack for any missing badges and a "Next Invention" build.

*End of Class 5 curriculum.*
