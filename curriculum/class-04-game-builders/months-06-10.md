# Class 4: Game Builders, Part B (Months 6–10 + Year-End)

*Revonix Labs Explorer level · Class 4 (ages 9–10) · Session length 50 min · 2 sessions/week · Batch ≤20 in-school with 2 adults (≤8 online) · Devices 1 per 1–2 students (pair programming with role swaps).*

*This file continues `months-01-05.md` (Class Overview + Months 1–5). It follows `00-framework.md` §2 (calendar), §3 (cadence), §4 (pedagogy), §5 (assessment), §6 (safety/AI) and §8 (output spec).*

---

## How to read this file

**Lesson IDs** use `LE-C4-M[month]-S[session]` (LE = Level Explorer).

**Remember Ring.** Every session opens with 3 spaced-review questions, tagged by how far back they reach:
- **(1w)** about 1 week back (last session or last week)
- **(4w)** about 4 weeks back (last month)
- **(12w)** about 12 weeks back (a term ago)

Holidays (Diwali, winter break) stretch these gaps, so read the tags as approximate. Ask the questions orally or on a slide. Children answer on mini-whiteboards or with "thumbs / fingers" (1, 2 or 3 for options). Answers are in [brackets].

**Session shape.** Explorer splits a session about 20% instruction, 35% guided build, 30% independent build, 15% share/reflect. Class 4 is about 30% unplugged and 70% on screen. Every flow table adds up to **50 minutes**.

**Hand-off from Part A (Months 1–5).** By the end of October, children have:
- made a click-the-sprite game (M1)
- moved sprites on the x-y grid with arrow keys and `forever` (M2)
- used `if`, `touching`, `touching color` and a `score` variable in "Catch the Falling Mangoes" (M3)
- learned a debugging routine and remixed others' projects (M4)
- built a kolam/rangoli pen-art generator with `repeat` and `turn` (M5)

Part B reuses all of these in harder contexts.

**Badges in Part B.** The year has **8 Skill Badges**. M1–M5 award the first five: **Game Spark, Grid Navigator, If-Then Thinker, Bug Hunter, Kolam Coder** (see the Class Overview in `months-01-05.md`). Part B awards:

| Month | Skill Badge | Term / bonus badge |
|---|---|---|
| M6 Nov | **Maze Maker** (Skill Badge 6) | — |
| M7 Dec | **Quiz Master** (Skill Badge 7) | **Showcase Star** (term badge) |
| M8 Jan | **AI Trainer** (Skill Badge 8) | — |
| M9 Feb | — (the capstone is assessed) | **Capstone Complete** (term badge) |
| M10 Mar | — | **Voice Storyteller** (bonus portfolio badge; not counted in the 8) |

*Badge names match the fixed year list in the Class Overview of `months-01-05.md`.*

**Standing safety rules (Explorer):**
- No student chatbot or generative-AI accounts. Generative AI appears only as a teacher-run projector demo, and only when a lesson says so.
- Teachable Machine is used with **objects only**. The webcam points at the desk or table and **never at faces**.
- Nothing is saved to Google Drive. Close the tab at the end and the training data is gone.
- Scratch runs through **Teacher Accounts** (first name + number usernames) or the **Scratch Desktop offline app**.
- Public work carries pseudonyms. Photos need parental opt-in.

---

# Month 6: November · Mazes & Maps

| | |
|---|---|
| **Month #** | M6 |
| **Calendar month** | November |
| **Theme** | Mazes & Maps: walls, levels-lite, timers |
| **Sessions** | 8 (full core month) |
| **Driving question** | *"How can I turn a map of an Indian city into a game where the player must find the way, and the walls push back?"* |
| **Project** | **"Find Your Way in My City"**: a maze game on a hand-drawn map of an Indian city, with wall collision, a countdown timer and 2 levels |

## 6.1 Learning outcomes
Students will be able to:
1. **Use** x-y coordinates to place a start point and a finish point, and move a sprite with arrow keys inside a `forever` loop.
2. **Detect** collisions with `touching color` and make walls push the sprite back, so it cannot pass through.
3. **Create** a countdown timer with a variable, `wait 1` and `change by -1`, and end the game when time runs out.
4. **Build** a two-level game by switching backdrops, and reset the sprite's position for each level.
5. **Decompose** a map into routes, landmarks and walls, and explain their design to a partner.

## 6.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (2026–27, Preparatory) | **Algorithmic thinking**: grid movement, multi-step routes. **Decomposition**: map → walls / path / landmarks. **Abstract thinking**: top view of a city, simplifying a real map |
| NCERT Maths (Class 4) | Maps, directions and locations (top view, finding routes, "left/right/up/down" on a grid). Measurement of time (seconds and minutes for the timer) |
| NCERT TWAU (Class 4) | Places and journeys in our country: famous landmarks, how people travel in a city |
| NEP 2020 / NCF-SE 2023 | Experiential, play-based learning; cross-curricular links between Maths and TWAU; art integration (drawing the map) |
| CSTA 1B | 1B-AP-10 (programs with loops, events, conditionals), 1B-AP-09 (variables), 1B-AP-11 (decompose), 1B-AP-13 (plan iteratively with user feedback), 1B-AP-15 (test and debug), 1B-NI-05 (protecting personal location information) |
| AI4K12 | (Bridge) Big Idea 1 Perception: the sprite "senses" walls by colour, the way a robot vacuum senses walls with sensors |

## 6.3 Materials & tech
| Item | Detail | Ratio / cost (INR) |
|---|---|---|
| Scratch 3 | `scratch.mit.edu` via Teacher Account class, or **Scratch Desktop offline** (`scratch.mit.edu/download`) | 1 device per 1–2 students |
| Starter files | `M6-maze-starter.sb3` (sprite + 1 simple maze), `M6-buggy-maze.sb3` (5 planted bugs), `M6-solution.sb3` | Facilitator pen drive |
| Floor grid | Masking tape 5×5 grid (each square ~40 cm), landmark picture cards | 2 rolls masking tape ≈ ₹120 |
| Printable city maps | Simplified, hand-drawn-style **outline maps** (Jaipur old city, Mumbai coast + local train, Kolkata Howrah Bridge area, Chennai Marina, Delhi Rajpath/Kartavya Path, your own town). Draw them yourself or use open-licence outlines; do not photocopy copyrighted tourist maps | A4 print, 1 per pair ≈ ₹2/page |
| Design sheets | "Maze Plan" sheet (10×8 grid + legend boxes) | 1 per student |
| Mini whiteboards + markers | Remember Ring answers | 1 per pair |
| Sticky notes (2 colours) | Glow (yellow) & Grow (pink) feedback | 2 pads ≈ ₹80 |
| Headphones (optional) | For sound effects | 1 per device |
| Screen recorder | Built-in OS recorder or Scratch's own "record" via facilitator laptop, for 30–60 s portfolio clips | — |

**Offline fallback:** Everything this month runs on Scratch Desktop offline. If devices fail, run the paper "maze program" game in pairs: one child writes arrow-card programs, the other traces them on the printed map with a coin.

## 6.4 Key vocabulary
| Term | Child-friendly meaning | Hindi gloss (optional) |
|---|---|---|
| Maze | A puzzle of paths and walls with one way to the finish | भूलभुलैया (bhool-bhulaiya) |
| Coordinates (x, y) | Two numbers that tell exactly where a sprite is: x = left-right, y = up-down | निर्देशांक |
| Collision | When two things touch in a game | टकराव |
| Timer / countdown | A number that goes down every second | उलटी गिनती |
| Level | A new stage of the game, usually harder | स्तर |
| Reset | Put everything back to how it was at the start | फिर से शुरू |
| Landmark | A famous place that helps you find your way | प्रसिद्ध स्थान |

## 6.5 Session plans

---

### LE-C4-M6-S1 · Human Maze to Screen Maze
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- write an arrow-card algorithm to guide a "player" through a floor maze
- set a start position with `go to x: y:` and an end position on a Scratch stage
- explain why a maze needs walls, a start and a finish

**Remember Ring (5 min)**
1. (1w) In your kolam generator, which block made the pen draw the same petal again and again? [`repeat`]
2. (4w) In a bug hunt, what is the first thing you do before changing any code? [Run it and watch what actually happens / read the code]
3. (12w) In "Catch the Falling Mangoes", which block checked if the basket caught a mango? [`if <touching (Mango)?> then`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | 3 questions above on whiteboards |
| 7 | Hook (unplugged) | Masking-tape 5×5 floor grid with "walls" (chairs or tape crosses) and picture cards: *Hawa Mahal* = start, *Jantar Mantar* = finish. Show a Google-Maps-style top view and ask: "How does a delivery rider find the way?" One volunteer is the "player". The class holds up arrow cards (↑ ↓ ← →, "1 step") to guide them. Hit a wall = go back to start |
| 8 | Teach (Use/Predict) | On the projector, open `M6-maze-starter.sb3`. **Predict:** "When I click the green flag, where will the cat go?" Run it. Show `when green flag clicked → go to x: (-200) y: (-150)`. Hover the mouse over the stage to show live x-y in the corner. Link back to M2: x is left-right, y is up-down |
| 15 | Guided build (Modify) | Pairs (driver/navigator, swap at 7 min) open the starter. (1) Shrink the sprite: `set size to (30) %`. (2) Find the start square on the stage and set `go to x: y:` to it. (3) Add a green "Finish" rectangle in the backdrop paint editor (use the **rectangle tool, solid fill**). (4) Check the arrow-key script from M2: `forever → if <key (right arrow) pressed?> then change x by (3)` and the same for left, up and down |
| 10 | Independent build | Add `if <touching color (green)?> then say [I reached Jantar Mantar!] for (2) seconds` and `stop [all]`. Fast pairs: move the finish somewhere harder |
| 5 | Share & Reflect | 2 pairs demo. Quick round: "What did the floor maze teach us that the computer needs too?" [a start, a finish, rules for walls] |

**Differentiation.**
- *Support:* give a starter with the arrow-key script already built. The child only sets the start x-y and draws the finish.
- *Stretch:* use `point in direction` so the sprite faces the way it moves (90 = right, -90 = left, 0 = up, 180 = down).

**Common misconceptions.**
- "x goes up." Use the floor grid: x is the long side of the room (left-right), y is towards the board (up-down).
- Sprite starts *inside* the finish colour and wins immediately. Fix: move the start or the finish.
- `go to x: y:` placed inside `forever` freezes the sprite in place. It belongs once, at the start.

**Exit ticket.** "My sprite starts at x: ___ y: ___. To go right I change ___ by a positive number." [x]

**Facilitator notes.**
- Set up the floor grid before class (10 min).
- Keep the hook brisk. The point is "a program is a route".
- Use `forever + if key pressed`, not `when key pressed` hat blocks. Hat blocks have a key-repeat delay that makes mazes feel sticky. Say: *"Forever is the game's heartbeat. It checks the keys many times a second."*
- **Portfolio:** none yet. Save the file as `maze-v1-[username]`.

---

### LE-C4-M6-S2 · Walls That Push Back
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- use `touching color` inside `forever` to detect a wall
- make the sprite move back by the same amount, so it cannot pass through walls
- test a maze by playing it and fixing leaks

**Remember Ring (5 min)**
1. (1w) Which block puts the sprite on the start square every time the game begins? [`go to x: y:` under the green flag]
2. (4w) In pen art, what does `turn 90 degrees` four times inside `repeat 4` draw? [a square]
3. (12w) What does `touching color` check? [whether any part of the sprite touches that exact colour]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | Play the facilitator's maze on the projector. The cat walks *through* the walls. "Is this a fair maze?" Children shout what is wrong |
| 10 | Teach (PRIMM-lite) | Build on screen: `if <key (right arrow) pressed?> then change x by (3)` → then inside the same `if`: `if <touching color (black)?> then change x by (-3)`. **Predict:** "If I walk into a wall, what happens now?" Run it. **Investigate:** why -3? [it undoes the step]. Unplugged mini-act: a child steps forward into a chair "wall", then steps back. Same idea |
| 15 | Guided build | Pairs add "push back" to all four directions. Then draw walls in the backdrop with the **thick line / rectangle tool in one solid colour** (black or dark brown). Test every corridor |
| 10 | Independent build | **Maze Leak Hunt:** swap devices with the next pair, find one leak (a place you can pass through a wall), report it on a sticky note, swap back and fix it |
| 5 | Share & Reflect | "Bug of the day" from one pair, plus thumbs up/down: "My walls push back in all 4 directions" |

**Differentiation.**
- *Support:* starter where right/left are done. The child copies the pattern for up/down. Use a colour swatch card showing which colour is "wall".
- *Stretch:* add a second wall colour (red = "traffic jam") that sends the sprite back to the start with `go to x: y:`.

**Common misconceptions.**
- Pushback amount differs from step amount (step 5, pushback -3) → sprite slides into the wall. **Always use the same number.**
- Anti-aliased (soft) edges on bitmap drawings don't match the picked colour. Use **Vector mode** and solid fills.
- Using the colour picker on the *sprite* instead of the *wall*. Click the colour circle, then the eyedropper, then the wall.

**Exit ticket.** Fill the blank: `if <key (up arrow) pressed?> then change y by (4)`, then `if <touching color (black)?> then change y by (___)`. [-4]

**Facilitator notes.**
- The most common bug this month is a sprite that is too big or whose costume has a wide transparent border touching walls. Keep sprite size ≤30%. Use a simple round costume (e.g. a cycle-rickshaw icon or a ball).
- Say: *"In Scratch, the wall does not stop you. YOU write the rule that stops you."*

---

### LE-C4-M6-S3 · Bug Hunt Maze + Digital Citizenship: "My Location Is Private"
**Week 2, Practice & Modify**

**Objectives.** Students will be able to:
- find and fix 5 planted bugs in a maze program using the debugging routine from M4
- explain why a home address, school name and live location are private information online

**Remember Ring (5 min)**
1. (1w) Why must the pushback number match the step number? [otherwise the sprite creeps into/through the wall]
2. (4w) In the kolam generator, how did you get 8 petals evenly around a circle? [`repeat 8` with `turn 45` (360 ÷ 8)]
3. (12w) What is a variable? [a named box that stores a number that can change, like `score`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 15 | **Digital citizenship micro-lesson** | See §6.7 "My Location Is Private" |
| 5 | Teach | Recap the **Bug Hunter B-U-G routine** from M4 (use the exact wording on the M4 Bug Hunt cards), applied as: **1. Run it. 2. Spot it (what is different from what I expected?). 3. Find the block. 4. Change ONE thing. 5. Run again.** |
| 15 | Guided build (Modify) | Open `M6-buggy-maze.sb3`. The 5 planted bugs: (a) start x-y inside a wall; (b) down arrow uses `change y by 3` (should be -3); (c) pushback missing for left; (d) win check uses the wrong colour; (e) `go to x: y:` inside `forever`. Pairs tick a Bug Card as they fix each one |
| 5 | Independent build | Back to their own maze: apply any fixes they discovered |
| 5 | Share & Reflect | Which bug was sneakiest? Exit ticket |

**Differentiation.**
- *Support:* the Bug Card gives a hint for each bug ("Look at the DOWN arrow script").
- *Stretch:* the child plants 2 bugs of their own in a copy of their maze for a partner to find next session.

**Common misconceptions.**
- "Debugging means starting again." No. Change one thing at a time.
- "A map in a game shows where I live, so it is fine to put my house on it." No. Use famous public landmarks only.

**Exit ticket.** Name one thing you must never put in a game or a profile. [home address / phone number / school name / live location / full name]

**Facilitator notes.**
- Put the solution file on your machine only.
- During the citizenship lesson, children must **not** name their actual addresses aloud. Use the fictional character "Chintu from Chandni Chowk".

---

### LE-C4-M6-S4 · Beat the Clock: Countdown Timers
**Week 2, Practice & Modify**

**Objectives.** Students will be able to:
- create a `time` variable that counts down every second
- end the game with a "Time's up!" message when time reaches 0
- compare Scratch's built-in `timer` with their own countdown variable

**Remember Ring (5 min)**
1. (1w) When you use the B-U-G routine from M4, do you start by changing code, or by running it and watching? [run and watch first; then find the block; change ONE thing; run again]
2. (4w) Which pen block lifts the pen so that moving doesn't draw? [`pen up`]
3. (12w) In "Catch the Falling Mangoes", which block made the score go up by one? [`change (score) by (1)`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook (unplugged) | "Rocket launch at Sriharikota!" The class counts down 10→0 while one child taps the desk each second. Ask: "What did we do every second?" [subtract 1, wait 1 second] |
| 8 | Teach (Use/Predict) | Show the stage script: `when green flag clicked → set (time) to (30) → repeat until <(time) = (0)> → wait (1) seconds → change (time) by (-1)` → after the loop: `say [Time's up!]`, `stop [all]`. **Predict:** "How long will this game last?" [30 seconds]. Also show the built-in `timer` reporter: it counts *up*, and `reset timer` sets it to 0 |
| 15 | Guided build | Pairs make the `time` variable ("For all sprites"), show it on stage, and put the countdown script on the **Stage** (not the sprite) so it runs in parallel with movement. Test: does the cat still move while the clock ticks? [yes, scripts run at the same time] |
| 12 | Independent build | Tune difficulty: how many seconds feels fair for your maze? Play 3 times, write the times taken on the Maze Plan sheet, then set the timer to "best time + 10 seconds" |
| 5 | Share & Reflect | Show one game "winning with 2 seconds left". Exit ticket |

**Differentiation.**
- *Support:* drag-in starter script on a printed card that children copy block by block.
- *Stretch:* add bonus time: `if <touching color (yellow)?> then change (time) by (5)` and make the yellow "chai stall" disappear (needs a separate sprite with `hide`).

**Common misconceptions.**
- `change time by 1` (counts up forever). It must be **-1**.
- Countdown placed inside the sprite's movement `forever` loop. The `wait 1` then freezes movement. Keep the countdown in its own script.
- `repeat until time = 0` never ends if time skips past 0 (e.g. bonus code subtracts 2). Teach `repeat until <(time) < (1)>` as a safer check for stretch learners.

**Exit ticket.** Put in order: `wait 1 second` · `set time to 20` · `change time by -1` · `repeat until time = 0`. [set → repeat until → wait → change]

**Facilitator notes.**
- This is the first time many children see **two scripts running at the same time** (parallelism). Say: *"Scratch can do two jobs at once, like you can walk and talk."*
- Link to NCERT time measurement: 60 seconds = 1 minute.

---

### LE-C4-M6-S5 · Plan My City Maze
**Week 3, Create**

**Objectives.** Students will be able to:
- decompose a city map into path, walls, start, finish and landmarks on a design sheet
- answer "Who is my game for? What makes it fun?"
- draw Level 1 as a Scratch backdrop from their plan

**Remember Ring (5 min)**
1. (1w) Why does the countdown script go on the Stage and not inside the movement loop? [so `wait 1` doesn't freeze the sprite; both run at once]
2. (4w) What is "symmetry" in a rangoli? [one half is a mirror of the other]
3. (12w) Which block makes something happen only sometimes? [`if <> then`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | Show 3 printed simplified city outlines (Jaipur old city, Mumbai coast with local train line, Kolkata Howrah Bridge). "If a visitor from Assam came to your city, which 3 places would you show them?" |
| 5 | Teach | Model the **Maze Plan sheet**: (1) Choose a city and a story ("Help the dabbawala deliver lunch from Dadar to Churchgate"). (2) Mark START and FINISH landmarks. (3) Draw the path in pencil, then walls. (4) Add 1–2 landmarks to visit or avoid. (5) Fill "Player = ___; fun because ___" |
| 15 | Guided build (paper) | Each child plans on their own sheet (pairs advise each other). Facilitators check: is there one possible route? Are the corridors wide enough (at least 2 squares)? |
| 15 | Independent build | Draw Level 1 in Scratch: backdrop paint editor, **Vector mode**, rectangles for walls in one colour, green finish. Add landmark labels with the text tool |
| 5 | Share & Reflect | Pairs swap sheets: "Can I solve your maze with my finger?" Exit ticket |

**Differentiation.**
- *Support:* pre-drawn maze template backdrops for 3 cities. The child only adds labels and colours.
- *Stretch:* a "one-way street" (red wall that appears only on Level 2), or a map drawn to scale from the NCERT grid.

**Common misconceptions.**
- "A harder maze means more walls." Point out that fun comes from choices and dead ends, not from narrow corridors.
- Drawing a real map exactly. **Simplify**: abstraction means keeping only what matters.

**Exit ticket.** "My game is for ___. It is fun because ___."

**Facilitator notes.**
- No child draws their own house, street or school route. Famous public landmarks only (link to S3 citizenship).
- Encourage regional cities (Guwahati, Bhubaneswar, Kochi, your own town) so the map is not always Delhi/Mumbai.

---

### LE-C4-M6-S6 · Level Up: Two Levels + Mid-point Playtest
**Week 3, Create**

**Objectives.** Students will be able to:
- switch to a second backdrop when the player reaches the finish
- reset the sprite's start position for the new level using `when backdrop switches to`
- give and use playtest feedback from a peer

**Remember Ring (5 min)**
1. (1w) Name the 5 parts of a maze plan. [start, finish, path, walls, landmarks]
2. (4w) What did we change to make the kolam bigger or smaller? [`move` steps / size]
3. (12w) What does a `forever` loop do? [repeats the blocks inside again and again until the game stops]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | "Games have levels. What changes in Level 2?" (Children suggest: faster, less time, new map.) |
| 7 | Teach (Use/Predict) | Show: in the sprite's win check, replace `stop all` with `switch backdrop to (Level 2)`. Then a new script: `when backdrop switches to (Level 2) → go to x: (-210) y: (160) → set (time) to (25)`. **Predict:** "What goes wrong if I forget the `go to`?" [sprite is still on the green finish, so it skips Level 2 instantly] |
| 15 | Guided build | Duplicate the Level 1 backdrop → redraw it as Level 2 (a different part of the city, or night-time colours). Add the scripts above. Win on Level 2 = `say [You found your way!]`, `stop all`. Remember: the green flag must `switch backdrop to (Level 1)` |
| 15 | Independent build + **mid-point peer check** | Playtest pairs: Player A plays B's game for 3 minutes while B watches silently and notes on a Playtest Card: *Where did they get stuck? Did walls leak? Too easy/hard?* Swap. Then each child picks **one** change to make |
| 5 | Share & Reflect | "One thing my playtester taught me." Exit ticket |

**Differentiation.**
- *Support:* starter with Level 2 backdrop already present. The child adds only the `when backdrop switches to` script.
- *Stretch:* Level 2 has a moving obstacle sprite (an auto-rickshaw gliding left-right with `forever → glide 2 secs to x: 150 y: 0 → glide 2 secs to x: -150 y: 0`). Touching it sends the player back to start.

**Common misconceptions.**
- Green flag doesn't reset to Level 1, so the game starts on Level 2 the next time.
- Same green finish location on both levels means instant double win.
- Timer from Level 1 keeps running. Reset `time` on the backdrop switch.

**Exit ticket.** Which hat block runs code when a new level starts? [`when backdrop switches to`]

**Facilitator notes.**
- Playtesters must stay silent: "Watch, don't tell." This is the 1B-AP-13 moment. Collect Playtest Cards for the Process criterion.
- Lead facilitator circulates with the rubric to note who needs help before S7.

---

### LE-C4-M6-S7 · Polish: Start Screen, Sounds and Collectibles
**Week 4, Polish & Showcase**

**Objectives.** Students will be able to:
- add a title/instructions screen that waits for a key press
- add sound feedback for hitting walls and winning
- self-assess their maze against the project rubric

**Remember Ring (5 min)**
1. (1w) What happens if the green flag doesn't switch back to Level 1? [game starts on the wrong level]
2. (4w) How did your kolam generator use colour? [`set pen color` / `change pen color by`]
3. (12w) How do you show a variable on the stage? [tick the checkbox next to it]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | Show two versions of the same game: one starts instantly and silently, one has a title screen and sounds. "Which would a visitor want to play?" |
| 7 | Teach | Title screen recipe: backdrop "Title" with game name + "Press SPACE to start". Script: `when green flag clicked → switch backdrop to (Title) → hide → wait until <key (space) pressed?> → switch backdrop to (Level 1) → show`. Countdown also waits: `wait until <(backdrop [name]) = [Level 1]>` (from Stage sensing). Sounds: `start sound (Boing)` inside the wall check, `play sound (Win)` at the finish |
| 10 | Guided build | Everyone adds the title screen and two sounds |
| 20 | Independent build | Choose from the **Polish Menu**: (a) collectible landmark (touching it adds `score`, then `hide`); (b) better landmark labels; (c) a story line at the start ("Help Meera reach the Gateway of India before the ferry leaves!"); (d) fix one playtest issue from S6. Then **self-assess** with the "I can" rubric card (§6.6) |
| 5 | Share & Reflect | 1 minute of silent play on a neighbour's game. Exit ticket |

**Differentiation.**
- *Support:* title-screen script given as a printed card. Choose only (d) from the menu.
- *Stretch:* a high-speed "Level 3", or save the best time in a `best time` variable that compares `if <(timer) < (best time)>`.

**Common misconceptions.**
- Sprite visible on the title screen and can move. Use `hide` and `wait until`.
- Countdown starts during the title screen. It needs its own `wait until`.

**Exit ticket.** Circle your own rubric level for "Function" and write one reason.

**Facilitator notes.**
- Remind children to **save** (`File → Save to your computer` offline, or the Save button with a Teacher Account).
- Prepare the gallery walk layout for S8.

---

### LE-C4-M6-S8 · Maze Gallery Walk + Maze Maker Badge
**Week 4, Polish & Showcase**

**Objectives.** Students will be able to:
- demo their maze game and explain one design choice
- give Glow & Grow feedback using kind, specific words
- record a portfolio entry (clip + one-line reflection)

**Remember Ring (5 min)**
1. (1w) Which block makes the game wait on the title screen until the player is ready? [`wait until <key (space) pressed?>`]
2. (4w) What is an angle? [the amount of turn between two lines/directions]
3. (12w) What does `pick random 1 to 10` do? [chooses a surprise number from 1 to 10]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook / setup | Explain gallery walk rules: half the class stays as "Game Hosts", half are "Visitors"; swap at the bell. Feedback: yellow sticky note = **Glow** ("I liked ___ because ___"), pink = **Grow** ("Next time you could ___") |
| 24 | Gallery walk | 2 rounds × 12 min. Visitors play at least 3 games each round and leave Glow & Grow notes. Facilitators move around with the rubric and do a 1-minute "tell me how your walls work" check with every child |
| 10 | Portfolio entry | Each child records a 30–60 s clip of their game (facilitator-run screen recorder, **no face, no voice with a real name**), saves the `.sb3`, and writes one line: "I am proud of ___; I would improve ___" |
| 5 | Badge + reflect | Announce **Maze Maker** badges (sticker + portfolio record). Children read their Glow & Grow notes and choose one Grow to try in December |
| 3 | Close | Exit ticket. Preview December: "Next month your game will ASK questions and TALK." |

**Differentiation.**
- *Support:* "Host script" card with what to say: "This is my maze of ___. Use the arrow keys. Watch out for ___."
- *Stretch:* host explains the countdown script on screen to visitors.

**Common misconceptions.**
- Feedback like "nice" or "bad". Model a specific comment: "The red traffic jam wall was a cool surprise."

**Exit ticket.** "One Grow I will use next time: ___."

**Facilitator notes.**
- Complete the rubric (§6.6) for each child tonight.
- Badges are private records and stickers only. No public leaderboard.
- Send the parent update (§6.9).

---

## 6.6 Monthly project brief + rubric

**Project: "Find Your Way in My City"**

*Brief for children:* "Make a maze game set in an Indian city. The player starts at one famous place and must reach another before the clock runs out. Walls must push back. Your game needs at least 2 levels, a timer and a title screen."

**Must have:**
- arrow-key movement in a `forever` loop
- wall collision with pushback
- countdown timer
- 2 levels by backdrop switch
- start/title screen
- at least one landmark labelled

**Could have:** collectibles and score, a moving obstacle, sounds, story intro, best time.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** (does it work?) | Sprite moves but walls leak or the game can't be won | Moves and stops at most walls; one level works | 2 levels, no wall leaks, timer ends the game, title screen works | All of Proficient, plus extra features (obstacle/collectible/best time) that work reliably |
| **Concept use** (loops, conditionals, coordinates, variables) | Uses `forever` + key presses only | Uses `if touching color` for walls; some help needed | Uses `forever`, `if`, coordinates for start points, a countdown variable and backdrop switching, all correctly | Adds a second variable or condition (score, best time, `repeat until <time < 1>`) and explains why |
| **Creativity / Design** | Plain maze, no city link | City named; basic drawing | Recognisable city with labelled landmarks; fair difficulty; clear instructions | Original story, thoughtful difficulty curve, sound and visual polish that fit the theme |
| **Process** (plan, test, feedback) | No plan sheet; little testing | Plan sheet started; tested a little | Completed plan; used playtest feedback to make at least one change; can explain a bug they fixed | Plan revised over time; multiple playtests; explains debugging steps clearly to others |

*"I can" card for children (self-assessment):* ⭐ My sprite can't walk through walls. ⭐ My clock counts down. ⭐ My game has 2 levels. ⭐ I changed something after my playtest.

## 6.7 Digital citizenship micro-lesson (S3, 15 min): "My Location Is Private"
1. **(3 min) Story.** "Chintu from Chandni Chowk made a cool maze game of his street. He drew his house, his gate number and the path to his school, and shared it online." Ask: "Who can see it? What could a stranger learn?"
2. **(5 min) Sort game.** Sort picture cards into two baskets: **"OK to share in a game"** vs **"Keep private"**.
   - OK: India Gate, Charminar, Marina Beach, "my favourite colour", "I like cricket".
   - Private: my house number, my school name and uniform, my phone number, "I walk home alone at 4 pm", the live location dot on a phone map.
3. **(4 min) Rule-making.** The class writes the rule: **"Famous places, yes. My places, no."** Add: apps that ask "Allow location?" are a time to ask a parent first.
4. **(3 min) Pledge + check.** Children check their maze plan has only public landmarks and tick the pledge box on the Maze Plan sheet.

## 6.8 Skill Badge: **Maze Maker** (Skill Badge 6)
**Criteria:** Proficient or better on **Function** and **Concept use** in the maze rubric: a working 2-level maze with no wall leaks and a countdown timer, plus a portfolio clip and reflection line.

## 6.9 Parent update (send after S8)
> This month your child built a maze game on a map of an Indian city. They used x-y coordinates (linked to the maps chapter in Maths), made walls "push back" with if-conditions, and coded a countdown timer. We also learned why home address and live location must stay private online. Ask your child to show you their game and explain how the timer works!

## 6.10 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Sprite walks through walls in one direction | Pushback missing or wrong sign | Check each arrow `if` has a matching `change by (-same)` |
| Sprite gets stuck inside a wall | Pushback smaller than step, or sprite costume too large | Equal numbers; size ≤30%; use a round costume |
| `touching color` never true | Bitmap anti-aliasing / near-match colour | Redraw walls in Vector mode, pick colour with the eyedropper *from the wall* |
| Game wins instantly | Start position overlaps finish colour, or backdrop switch has no `go to` | Move start, add `go to` on `when backdrop switches to` |
| Timer counts up or never stops | `change by 1` or a skip past 0 | Use `-1`; stretch: `repeat until time < 1` |
| Sprite freezes every second | Countdown placed inside movement `forever` | Move countdown to the Stage in its own script |
| Movement feels jerky | Used `when key pressed` hat blocks | Use `forever + if key pressed?` |
| Offline app won't open the `.sb3` | Saved from a newer online version | Update Scratch Desktop; keep one version on all lab machines |
| Pairs argue over the mouse | Unclear roles | Visible timer; swap driver/navigator every 7 minutes; navigator holds the plan sheet |

**Timing risks:** S5 planning can overrun. Cap paper planning at 15 minutes; the maze can be refined on screen.

---

# Month 7: December · Quiz Master + Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 |
| **Calendar month** | December |
| **Theme** | Quiz Master: `ask`/`answer`, `if-else`, Text-to-Speech, Translate + **Term 1 Arcade Showcase** |
| **Sessions** | 7 (aligned with the school annual day) |
| **Driving question** | *"How can my game ask a question, check the answer, and talk back to the player, even in Hindi?"* |
| **Project** | **"Bharat & Beyond Quiz"**: a 5-question talking quiz on the **Solar System** or the **states of India**. It has a score, if-else feedback, Text-to-Speech and a translated message. Children show it at the **Term 1 Arcade Showcase** next to their best earlier game |

## 7.1 Learning outcomes
Students will be able to:
1. **Use** `ask [] and wait` and the `answer` reporter to take input from a player.
2. **Apply** `if-else` to give different feedback for right and wrong answers, and keep score with a variable.
3. **Add** the Text-to-Speech and Translate extensions so the quiz speaks and shows a message in another Indian language.
4. **Design** fair, clear quiz questions from TWAU content for a real audience.
5. **Present** a game at a public arcade showcase and explain how one part of the code works.

## 7.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Preparatory) | **Algorithmic thinking**: multi-step rules (ask → check → respond). **Pattern recognition**: the same question pattern repeats. **Decomposition**: quiz → questions → checks → score |
| NCERT TWAU (Class 4) | Our country: states, capitals, languages, festivals; the sky, Sun, Moon and planets |
| NCERT Maths (Class 4) | Adding scores; "3 out of 5" as an early part-of-a-whole idea |
| NEP 2020 / NCF-SE 2023 | Multilingualism (mother tongue / regional language), art integration, presentation skills |
| CSTA 1B | 1B-AP-10 (conditionals), 1B-AP-09 (variables), 1B-AP-12 (bring in extensions), 1B-AP-15 (test & debug), 1B-AP-17 (explain choices in demos), 1B-IC-19 (accessibility: a talking quiz helps people who can't read well) |
| AI4K12 | Big Idea 4 **Natural Interaction**: computers can turn text into speech and translate between languages. They use patterns, not human understanding |

## 7.3 Materials & tech
| Item | Detail | Ratio / cost (INR) |
|---|---|---|
| Scratch 3 + extensions | **Text to Speech** and **Translate** (Add Extension button, bottom-left). **Both need internet** | 1 device per 1–2 |
| Headphones | Essential once the quizzes talk | 1 per device; ≈ ₹150–250 each if buying |
| Starter files | `M7-quiz-starter.sb3` (1 question), `M7-quiz-solution.sb3`, `M7-arcade-launcher.sb3` (optional menu) | Pen drive |
| Fact cards | Printed: 8 planets; states + capitals + 1 main language each (check against the current official list) | A4 printouts |
| Unplugged props | "Quiz Machine" cardboard box with 😊/🙁 cards; if-else "two doors" card | Cardboard, ₹0 |
| Showcase kit | A5 table-tent Game Cards, visitor Glow & Grow slips, envelopes, QR stickers linking to **private** portfolio pages, extension boards, "photo consent" door sign | ≈ ₹500–800 per batch |

**Offline fallback:** `ask/answer`, `if-else` and score all work offline in Scratch Desktop. Without internet, skip TTS/Translate:
- use `say` blocks with Hindi text that the facilitator types in advance (from a phrase sheet), or
- use the child's own recorded sound effects (never their name or face).

## 7.4 Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Input | Information the player gives the computer (typing an answer) | इनपुट |
| Answer (reporter) | The block that holds what the player typed | उत्तर |
| If-else | "If this is true do A, otherwise do B" | अगर…वरना |
| Text-to-Speech | The computer reads text aloud in a computer voice | लिखे को बोलना |
| Translate | Change words from one language to another | अनुवाद |
| Extension | Extra block categories you add to Scratch | एक्सटेंशन |
| Showcase | Showing your work to an audience | प्रदर्शनी |

## 7.5 Session plans

---

### LE-C4-M7-S1 · The Quiz Machine: Ask, Answer, If-Else
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- act out an if-else decision unplugged
- use `ask [] and wait` and `answer` in Scratch
- write an `if-else` that gives different replies for right and wrong answers

**Remember Ring (5 min)**
1. (1w) In your maze, which block started Level 2? [`switch backdrop to (Level 2)`]
2. (4w) How did your countdown timer know when to stop? [`repeat until <(time) = (0)>`]
3. (12w) In September's bug hunt, why do we change only ONE thing at a time? [so we know which change fixed it]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 7 | Hook (unplugged) | **"Be the Quiz Machine."** One child sits behind the cardboard box with a rule card: *IF answer = "Mars" → hold up 😊 "Correct!" ELSE → hold up 🙁 "Try again!"*. Classmates call out answers to "Which planet is called the Red Planet?" Ask: "Did the machine *think*, or did it follow a rule?" [it followed a rule] |
| 8 | Teach (Predict/Run) | Projector: `when green flag clicked → ask [Which planet is the Red Planet?] and wait → if <(answer) = [Mars]> then say [Correct!] for 2 secs, else say [Oops! It is Mars.] for 2 secs`. **Predict:** "What if I type `mars` in small letters?" Run it. [Scratch's `=` ignores capital letters] "What if I type `Marss`?" [wrong: the computer matches the letters exactly] |
| 15 | Guided build | Pairs open `M7-quiz-starter.sb3` and build question 1 from the planet fact card. Then they add question 2 by **duplicating** the ask + if-else blocks (right-click → Duplicate) and editing them |
| 10 | Independent build | Add a third question of their choice. Test it with a right answer AND a wrong answer |
| 5 | Share & Reflect | "Test both doors": did everyone test both? Exit ticket |

**Differentiation.**
- *Support:* one-word answers only (Mars, Jaipur). The starter has the if-else frame ready.
- *Stretch:* multiple choice. `ask [Capital of Kerala? A) Kochi B) Thiruvananthapuram C) Kozhikode]`, then check `answer = B`. This removes spelling problems.

**Common misconceptions.**
- Using one `if-then` for right and a second `if-then` for wrong. `if-else` already handles "otherwise".
- "The computer knows the answer." It only compares text that YOU wrote.
- Typing the answer into the `ask` box instead of the `=` slot.

**Exit ticket.** Draw the if-else as two doors. Label which door opens when the answer is wrong.

**Facilitator notes.**
- Spelling is a real barrier at age 9–10. Push A/B/C or one-word answers for most children.
- Script line: *"The computer is not clever. It is just checking. YOU are the clever one who wrote the check."*

---

### LE-C4-M7-S2 · Keeping Score Across Many Questions
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- reuse the `score` variable to count correct answers
- reset the score at the start and show a final message based on the score
- spot the repeating pattern in quiz code

**Remember Ring (5 min)**
1. (1w) Which reporter block holds what the player typed? [`answer`]
2. (4w) Where did you put the countdown script so it ran at the same time as movement? [on the Stage, as its own script]
3. (12w) In "Catch the Falling Mangoes", why did we `set score to 0` at the green flag? [so each new game starts from zero]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | Play a quiz with no score. "How do I know how well I did?" |
| 7 | Teach | Add `set (score) to (0)` after the green flag, and `change (score) by (1)` inside each **if** branch (not the else). At the end: `if <(score) > (3)> then say (join [Super! You scored ] (score)), else say (join [Good try! Score: ] (score))`. Introduce `join` gently: "it glues two bits of text together" |
| 15 | Guided build | Pairs extend to **5 questions** with score. Pattern hunt: "Circle the blocks that repeat for every question." [ask → if-else → change score] |
| 15 | Independent build | Pairs write questions from fact cards for their topic: **Solar System** or **Indian States** (state, capital, language, festival). Test with a pair who didn't write them |
| 5 | Share & Reflect | Exit ticket |

**Differentiation.**
- *Support:* end message without `join`: `say [Well done!]`, with the score shown on stage.
- *Stretch:* add a `lives` variable that drops on each wrong answer. The quiz ends at 0 lives.

**Common misconceptions.**
- `change score by 1` placed after the if-else, so everyone gets a point.
- Score not reset, so it keeps growing from game to game.
- Mixing up `>` and `<`. Read it aloud: "score is greater than 3".

**Exit ticket.** Where does `change score by 1` go, the IF part or the ELSE part? Why? [IF, because only right answers earn points]

**Facilitator notes.**
- Check facts: states and capitals must be correct and current.
- Encourage questions about children's home states and languages, without any personal details.

---

### LE-C4-M7-S3 · My Quiz Can Talk! + Digital Citizenship: "Kind Words Online"
**Week 2, Practice & Modify**

**Objectives.** Students will be able to:
- add Text-to-Speech so the quiz speaks its questions and feedback
- use Translate to show or speak a message in Hindi or another Indian language
- explain that the computer follows language patterns; it doesn't "understand" like a person
- use kind, specific words when giving feedback, online and in person

**Remember Ring (5 min)**
1. (1w) Why do we `set score to 0` at the start? [so each game starts fresh]
2. (4w) What did your playtester do during the maze playtest? [played silently while I watched and noted where they got stuck]
3. (12w) Which block category holds `pick random`? [Operators]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 15 | **Digital citizenship micro-lesson** | §7.7 "Kind Words Online" |
| 5 | Teach | Add extensions. **Text to Speech:** `speak [Which planet is the Red Planet?]`, `set voice to (alto)`. **Translate:** `say (translate [Well done!] to (Hindi))`. Combine: `set language to (Hindi)` then `speak (translate [Well done!] to (Hindi))`. Ask: "The computer learned to translate from huge numbers of examples. Is it always right?" [Not always. Check with someone who speaks the language] |
| 15 | Guided build | Pairs make each question speak before the `ask`, and make the right/wrong feedback speak. Add one bonus message in another Indian language |
| 5 | Independent build | Ask a classmate who speaks that language: "Is this translation right?" Note any mistakes |
| 5 | Share & Reflect | Funniest or most surprising translation mistake. Exit ticket |

**Differentiation.**
- *Support:* only the final message speaks.
- *Stretch:* language choice at the start. `ask [Type 1 for English, 2 for Hindi]`. Then `if <answer = 2>` sets a `lang` variable, and all feedback uses `translate [ ] to (lang)`.

**Common misconceptions.**
- "The translator is always correct." Machine translation makes mistakes, especially with names and idioms.
- Speaking in a language that isn't in the TTS dropdown makes the block mispronounce. Check the dropdown first: Hindi is listed. For other languages, show the translated text with `say`.
- Trying to time speech with `wait`. The `speak` block already waits until it finishes.

**Exit ticket.** "Does the computer understand Hindi the way my grandmother does? Yes / No, because ___."

**Facilitator notes.**
- **Headphones on** from now on.
- Translate and TTS send the typed text to an online service. Rule: **never type names, addresses or secrets** into any block that will be spoken or translated.
- No generative chatbots in this lesson. This is pattern-based language technology only.

---

### LE-C4-M7-S4 · Build the Bharat & Beyond Quiz
**Week 2, Create**

**Objectives.** Students will be able to:
- build a complete 5-question talking quiz with score, if-else and an end message
- design clear, fair questions for a visitor at the showcase

**Remember Ring (5 min)**
1. (1w) Which extension makes Scratch read text aloud? [Text to Speech]
2. (4w) Why did walls need pushback in your maze? [so the sprite couldn't pass through]
3. (12w) What is a sprite's "costume"? [one of its pictures/looks]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | Read 2 bad questions aloud: "What is the thing near Mumbai?" (unclear) and "Spell Thiruvananthapuram" (unfair to type). "What makes a good question?" [clear, one right answer, fair] |
| 7 | Teach | **Quiz Design Checklist:** ✅ one clear right answer ✅ short answers or A/B/C ✅ mix of easy and hard ✅ a host sprite that speaks ✅ a backdrop that fits (space or an India map) ✅ end message with score |
| 10 | Guided build | Write the 5 questions on paper against the checklist; facilitator checks facts |
| 20 | Independent build | Build the full quiz. Ideas: an astronaut host for space or a cartoon guide for states; switch backdrop per question (a Saturn picture for the Saturn question). Test with a partner |
| 5 | Share & Reflect | Partner gives thumbs for "Clear? Fair? Fun?" |

**Differentiation.**
- *Support:* template with 5 question slots. The child fills in only text and answers.
- *Stretch:* random question order using `pick random 1 to 3` branches, or a speed bonus using `timer`.

**Common misconceptions.**
- A typo in the expected answer ("Jaipure") makes every player wrong. Test every single question.

**Exit ticket.** Write your hardest question and its answer. Is it fair? Why?

**Facilitator notes.**
- Keep the question sheets as Process evidence.
- Encourage the North-East, the islands and Indian space missions (e.g. "Which Indian mission landed near the Moon's south pole?" [Chandrayaan-3]).

---

### LE-C4-M7-S5 · Arcade Prep: Pick, Polish, Practise
**Week 3, Polish**

**Objectives.** Students will be able to:
- choose and polish their arcade games (the quiz + one earlier game: mangoes, maze or kolam)
- write a Game Card with how-to-play instructions
- rehearse a 60-second host pitch that explains one piece of code

**Remember Ring (5 min)**
1. (1w) Name 2 items on the Quiz Design Checklist. [one clear answer; short or A/B/C answers; easy + hard mix; host; backdrop; end message]
2. (4w) What was the rule from November's citizenship lesson? ["Famous places, yes. My places, no."]
3. (12w) What does `touching color` check? [whether the sprite is touching that colour]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | "Next week parents and another class will play your games. What will they need?" [instructions, a working game, a friendly host] |
| 7 | Teach | Model the **Game Card** (A5 table tent): game name; made by (**first name/pseudonym + class only**); how to play in 3 steps; "the clever code inside" in 1 sentence. Model the **60-second pitch**: "Hi! This is ___. You ___. My favourite code is the if-else that ___." |
| 15 | Guided build | Polish the quiz using the rubric's Proficient column as a checklist, plus the "Arcade Ready" list: title screen, everything resets on the green flag, volume not too loud |
| 12 | Independent build | Choose a second arcade game (the maze is the default). Fill in both Game Cards |
| 8 | Share & Reflect | Pair rehearsal of the 60-second pitch; partner times it; swap |

**Differentiation.**
- *Support:* pitch sentence-starter card. Children may pitch in Hindi or their home language.
- *Stretch:* build the optional "Arcade Launcher" menu project with backdrop buttons.

**Common misconceptions.**
- "Polishing means adding more." Polishing means fixing and making things clear first.

**Exit ticket.** Read your Game Card's "clever code" sentence to a facilitator.

**Facilitator notes.**
- Lock the arcade list today. Tonight, copy each `.sb3` onto its showcase device and test it **offline**.
- Check the photo opt-in list. Mark children without consent discreetly (e.g. a coloured name-tag dot that only adults know).

---

### LE-C4-M7-S6 · Term 1 Arcade Showcase (event session)
**Week 3/4, Showcase.** Hold it during or next to the school annual day. The full run-sheet is in **§7.11**.

**Objectives.** Students will be able to:
- host visitors at an arcade station and help them play
- explain one piece of their code in their own words
- collect feedback from a real audience

**Remember Ring (5 min, quick-fire before doors open)**
1. (1w) What are the 3 parts of your 60-second pitch? [what it is, how to play, my clever code]
2. (4w) Which block resets the sprite at a new level? [`go to x: y:` under `when backdrop switches to`]
3. (12w) What is pair programming? [two people, one computer: driver + navigator, swapping roles]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Remember Ring + huddle | Quick-fire; shifts and roles confirmed |
| 5 | Station check | Each host opens and plays their game once; Game Card placed |
| 30 | Arcade open | Visitors play. Two 15-minute shifts: hosts, then greeters/visitors, then swap |
| 5 | Feedback round-up | Hosts collect visitor slips from their envelope |
| 5 | Close | Thanks, group cheer, shut-down routine |

**Differentiation.**
- *Support:* shy children host in pairs or read from a pitch card.
- *Stretch:* confident children act as "Arcade Guides". They explain the Revonix journey (stories in Class 3, games in Class 4) to parents.

**Common misconceptions.**
- "If a visitor finds a bug, I failed." A bug found live is free feedback. Write it down.

**Exit ticket.** The visitor slips.

**Facilitator notes.** Follow §7.11. Note one observation per child for the Communication radar.

---

### LE-C4-M7-S7 · Term 1 Reflection + Quiz Master & Showcase Star
**Week 4, Showcase wrap-up**

**Objectives.** Students will be able to:
- act on showcase feedback
- make a portfolio entry for the quiz
- reflect on Term 1 and set a Term 2 goal

**Remember Ring (5 min)**
1. (1w) Tell your partner one thing a visitor said about your game. [personal]
2. (4w) How do you make a quiz speak in Hindi? [`set language to (Hindi)` + `speak`, or `translate [] to (Hindi)`]
3. (12w) What does a `forever` loop do in a game? [keeps running the blocks inside again and again]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Pair talk |
| 5 | Hook | Facilitator reads 5 anonymous visitor comments. "What do these tell us?" |
| 10 | Feedback → action | Sort your slips into Glow / Grow, pick one Grow and fix it now if it's quick |
| 10 | Portfolio entry | 30–60 s screen clip of the quiz (no face; the only voice is the TTS voice). Save the `.sb3`. Reflection: "My quiz asks about ___. The hardest part was ___. At the showcase I learned ___." |
| 10 | Term 1 reflection | **Journey Map** sheet: one picture/sentence for each month (Apr click game, Jul move game, Aug mangoes, Sep bug hunt, Oct kolam, Nov maze, Dec quiz). Circle the proudest one. Write one Term 2 goal |
| 7 | Badges | Award **Quiz Master** (§7.8) and **Showcase Star** (§7.9). Preview January: "Next month you'll teach a computer to recognise rubbish, and find out when it gets it wrong!" |
| 3 | Exit ticket | Below |

**Differentiation.**
- *Support:* Journey Map with printed screenshots of each project as prompts.
- *Stretch:* write a "Tips for next year's Class 4" card.

**Common misconceptions.** Comparing badge counts. Badges are personal milestones, not a race.

**Exit ticket.** "In Term 2 I want to get better at ___."

**Facilitator notes.**
- Complete the rubrics and the Term 1 skills radar for the report card.
- Children absent on showcase day run a mini-showcase for the class today (during the feedback block) to earn Showcase Star.
- Send the parent update (§7.10).

---

## 7.6 Monthly project brief + rubric

**Project: "Bharat & Beyond Quiz"**

*Brief:* "Make a talking quiz game about the Solar System or the states of India. It asks 5 questions, checks answers with if-else, keeps score, speaks to the player, and shows at least one message in another Indian language. Then host it at our Arcade Showcase!"

**Must have:**
- 5 questions using `ask` + `if-else`
- a score that resets and counts only correct answers
- an end message that uses the score
- TTS on the questions *or* the feedback
- 1 translated message
- a Game Card

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Asks questions but doesn't check answers correctly | Checks most answers; score has a bug (e.g. not reset) | All 5 questions check correctly; score resets and counts right; speaking and translation work | Runs smoothly at the showcase; extra features (lives, language choice, random order) work |
| **Concept use** | Uses `ask` only | Uses `if-then` but not `else`; score partly works | Uses `ask/answer`, `if-else`, the score variable, `join`, TTS and Translate correctly | Adds a second variable or comparison (lives, `lang`, score bands) and explains why |
| **Creativity / Design** | Questions unclear; no theme | Clear topic; basic look | Clear, fair questions; host and backdrops fit the theme; helpful Game Card | Thoughtful difficulty mix, regional-language touch that fits, a host with personality |
| **Process** | No plan; little testing | Questions planned; some testing | Used the checklist; tested right AND wrong answers; acted on partner or visitor feedback | Checked translations with a speaker, improved the game after the showcase, helped peers debug |

## 7.7 Digital citizenship micro-lesson (S3, 15 min): "Kind Words Online"
1. **(3 min) Two comments.** Show two made-up comments on a game: (a) "This is so bad lol 😂" and (b) "I loved the planet sounds! Maybe make question 3 a bit clearer?" Ask: "How would each one make you feel? Which one helps?"
2. **(5 min) Comment makeover.** Pairs rewrite 3 unkind comments ("boring", "ugly drawing", "you copied") as Glow & Grow comments.
3. **(4 min) Kindness and safety.** Online, people can't see your face, so words matter more. If someone is unkind to you online: **don't reply, tell a trusted adult, let the adult decide what to save or report.** Never share personal information in comments.
4. **(3 min) Showcase pledge.** "At our arcade I will use Glow & Grow words and help visitors, not laugh at them."

## 7.8 Skill Badge: **Quiz Master** (Skill Badge 7)
**Criteria:**
- a working 5-question quiz, Proficient or better on **Function** and **Concept use**
- uses `ask/answer`, `if-else`, score, and at least one TTS or Translate feature
- portfolio clip and reflection

## 7.9 Term badge: **Showcase Star**
**Criteria:**
- hosted a station at the Term 1 Arcade Showcase (or the make-up mini-showcase in S7), **and**
- explained one piece of their own code to a visitor or facilitator

## 7.10 Parent update (send after S7)
> Term 1 is complete! This month your child built a talking quiz about the Solar System or the states of India. It asks questions, checks answers with "if-else" logic, keeps score, and even speaks and translates into Hindi or another language. Thank you to everyone who came to our Arcade Showcase; your child earned the Showcase Star badge for hosting. In January we start "Machines that Learn", a safe, no-login introduction to how AI learns from examples.

## 7.11 Run-sheet: Term 1 Arcade Showcase (December)

**Format:** a 50-minute live arcade in the lab or hall, on or next to the school annual day. Parents and one visiting class (e.g. Class 3) play the children's games.

**Two weeks before**
- [ ] Confirm the date and slot with the school. Book the room, power points and extension boards.
- [ ] Send the invite (paper + school app). Include the **photo opt-in reminder** and a note that children's work shows first names or pseudonyms only.
- [ ] Print Game Card templates, visitor slips ("I enjoyed ___ / I wonder ___") and envelopes.
- [ ] Plan the layout: 1 device per station, 1–2 children per station, a clear visitor path, the exit away from cables.

**One week before (S5)**
- [ ] Final game list per child (quiz + 1 earlier game).
- [ ] Copy all `.sb3` files to the showcase devices and open each **offline** to test.
- [ ] TTS/Translate need internet. If Wi-Fi is unreliable, children demo the offline version and the facilitator laptop shows a talking version over a phone hotspot.
- [ ] Print QR stickers that open each child's **private, parent-only** portfolio link. No public listing.

**Roles**
| Role | Who | Job |
|---|---|---|
| Lead facilitator | Revonix | Welcome, timekeeping, supports hosts |
| Co-facilitator / class teacher | 2nd adult | Tech fixes, photo-consent watch, visitor flow |
| Hosts | Half the class per shift | Run a station, give the 60-second pitch |
| Greeters (2 per shift) | Rotating | Welcome visitors, hand out slips, say "Please play 3 games" |
| Feedback collectors (2 per shift) | Rotating | Make sure slips reach the right envelope |

**Minute-by-minute**
| Time | What happens |
|---|---|
| T–30 min | Adults set up: devices on, games loaded, headphones or low-volume speakers, Game Cards, slips + pencils, consent sign at the door |
| 0:00–0:05 | Children arrive; quick-fire Remember Ring; shifts confirmed |
| 0:05–0:10 | Station check: each host plays their game once; adults fix problems |
| 0:10–0:12 | Doors open. 1-minute welcome: "Our Class 4 Game Builders coded these games themselves using loops, if-else and coordinates. Please play at least 3 games and leave a Glow & Grow slip." |
| 0:12–0:27 | **Shift 1** hosts; Shift 2 children greet and play classmates' games |
| 0:27–0:28 | Bell: swap |
| 0:28–0:43 | **Shift 2** hosts |
| 0:43–0:47 | Feedback round-up; 2–3 parents share one thing they enjoyed (voluntary) |
| 0:47–0:50 | Thanks, group cheer, shut-down (save, close, headphones back) |

**Safety & DPDP checks**
- Photos/videos only of opted-in children. Prefer screens and hands.
- No full names on screens or cards. QR links are private parent links.
- Visitors log into nothing and give no personal data. Slips are anonymous.
- Keep cables taped down. Keep the walkway clear for younger visitors.

**After the event:** count slips per station (every child should have some; adults add a slip for any station with none). File photos only into the consented folder.

## 7.12 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Correct answer marked wrong | Extra space, typo in expected answer, or another spelling ("Bengaluru"/"Bangalore") | Test every question; accept both with `<<(answer) = [Bengaluru]> or <(answer) = [Bangalore]>>`; prefer A/B/C |
| Score always 5 or always 0 | `change score` outside the IF branch, or no reset | Move it inside IF; `set score to 0` under the flag |
| TTS/Translate blocks missing | Extension not added to this project | Add Extension → Text to Speech / Translate |
| TTS silent | No internet, muted device, headphones unplugged | Test `speak [hello]`; check network; offline fallback with `say` |
| Odd translation | Machine translation error | Teaching moment: "AI makes guesses." Check with a speaker; type the correct text into a `say` block |
| Quiz starts before the player is ready | No title screen | Reuse the M6 title-screen recipe |
| Child can't spell answers | Literacy level | A/B/C or number answers; buddy typing |
| Room too noisy | 20 talking quizzes | Headphones, or volume at 20% and take turns |

---

# Month 8: January · Machines that Learn

| | |
|---|---|
| **Month #** | M8 |
| **Calendar month** | January |
| **Theme** | Machines that Learn: AI for Oceans, Teachable Machine (**objects only, never faces**), train → test → improve, bias from bad data |
| **Sessions** | 8 (full core month) |
| **Driving question** | *"Can we teach a computer to sort our class rubbish into the right bin, and what happens when we teach it badly?"* |
| **Project** | **"Recycle Sorter" AI demo + reflection**: a Teachable Machine image model that sorts real classroom objects (Paper / Plastic / Metal / Nothing). It comes with a test-results chart and a short Scratch "Sorter Explainer" animation that tells what the model got right and wrong, and why |

**Safety rules for the whole month (read before S1):**
- Teachable Machine (`teachablemachine.withgoogle.com`) needs **no login**. Training runs **inside the browser tab**. Never click "Save project to Drive" or "Upload my model".
- **Camera points down at the desk** (laptop lid tilted, or a phone/USB webcam on a stand). Only objects are in view. **No faces, hands-only at most.** If a face appears in a sample, delete that sample.
- No pose or face projects. Audio projects are not used this month either (voice counts as biometric data).
- Close the tab at the end of each session. The model and photos are gone. (Children rebuild quickly. This is part of the learning.)
- Generative AI: none. AI for Oceans and Teachable Machine are classifiers, not chatbots.
- If a school's parents have not consented to webcam use, use the **upload fallback**: a facilitator-made folder of object photos (no people) uploaded with the "Upload" button.

## 8.1 Learning outcomes
Students will be able to:
1. **Explain** that machine learning means a computer finds patterns in **examples (data)** that people give it, and then makes **guesses (predictions)** with a confidence level.
2. **Train, test and improve** an image classifier in Teachable Machine using real objects.
3. **Show** how bad or one-sided training data leads to wrong or unfair predictions, and fix it by improving the data.
4. **Record** test results in a tally table / pictograph and say how often the model was right.
5. **Reflect** on "Is the robot always right?" and on who is responsible when AI makes mistakes.

## 8.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Preparatory) | **Pattern recognition**: features of objects (shiny, crinkly, see-through). **Decomposition**: sort and classify. **Abstract thinking**: what does the computer "see"? (A preview of formal AI in Classes 6–8) |
| NCERT Maths (Class 4) | Data handling: tally marks, tables, pictographs ("Data Through Pictures"-style). "How many out of 10?" |
| NCERT TWAU (Class 4) | Waste and cleanliness; caring for our surroundings; Swachh Bharat wet/dry segregation |
| NEP 2020 / NCF-SE 2023 | Environmental awareness, experiential learning, ethics and values; early AI awareness |
| CSTA 1B | 1B-DA-06 (organise and present data visually), 1B-DA-07 (use data to make predictions), 1B-AP-15 (test and refine), 1B-IC-18 (how computing affects people's lives), 1B-IC-20 (fairness / bias in technology) |
| AI4K12 | Big Idea 3 **Learning** (computers learn from data); Big Idea 1 **Perception** (the camera "sees" pixels, not "a bottle"); Big Idea 5 **Societal Impact** (bias, responsibility) |
| UNESCO AI CFS | "Understand" level across all 4 dimensions, light "Apply" (train a classifier) |

## 8.3 Materials & tech
| Item | Detail | Ratio / cost (INR) |
|---|---|---|
| Code.org **AI for Oceans** | `code.org/oceans`: play without login; ~ 30–45 min of activities with short videos | 1 device per 1–2 |
| **Teachable Machine** | `teachablemachine.withgoogle.com` → Get Started → **Image Project → Standard image model** | 1 device per 2 (needs webcam or Upload) |
| Webcam | Built-in laptop camera tilted down, or a USB webcam on a small stand pointing at the desk | Optional USB webcam ≈ ₹800–1,200 |
| Sorting objects kit | **Clean, dry** classroom waste per pair: paper (newspaper, notebook page, paper cup), plastic (bottle, wrapper, straw), metal (can, foil, steel spoon), plus "odd ones" (a green bottle, a crushed can, a Tetra Pak) | Collected from home 1 week before; ₹0 |
| Plain backdrop | A3 white chart paper per pair (gives the camera a clean background) | ≈ ₹10/sheet |
| Unplugged cards | 30 "waste picture cards" (wet/dry/recyclable); "Be the Classifier" sorting mats; "Red apples only" bias cards | Printed set per batch |
| Test Tally sheets | 10-object test table + pictograph grid | 1 per pair |
| Scratch 3 | For the Sorter Explainer animation (offline is fine) | 1 per 1–2 |
| Hand sanitiser / wipes | Objects get handled a lot | 1 per room |

**Offline fallback:**
- AI for Oceans needs internet. If there is none, run the **unplugged "Fish or Trash?" card game** (S2 Support) and show a pre-recorded facilitator video.
- Teachable Machine needs internet to *load* the page once. After that, training runs locally. Load it on every device before class.
- Without webcams, use the Upload fallback with prepared object photos.

## 8.4 Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Artificial Intelligence (AI) | Computer programs that do tasks that usually need human thinking, like recognising pictures | कृत्रिम बुद्धिमत्ता |
| Machine learning | When a computer learns patterns from examples instead of only following written rules | मशीन लर्निंग |
| Training data | The examples we give the computer to learn from | प्रशिक्षण डेटा / उदाहरण |
| Class (label) | A group the computer sorts things into (Paper, Plastic…) | श्रेणी |
| Model | What the computer builds after learning from the examples | मॉडल |
| Prediction | The computer's guess | अनुमान |
| Confidence | How sure the model is about its guess (shown as a bar or %) | भरोसा |
| Bias | When the AI is unfair or keeps getting some things wrong because its examples were one-sided | पक्षपात |

## 8.5 Session plans

---

### LE-C4-M8-S1 · Be the Classifier: Rules vs Examples (unplugged)
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- sort waste cards by a written rule and by "learning from examples"
- explain the difference between a rule-following program (like their quiz) and a learning program
- name 3 places they see AI in daily Indian life

**Remember Ring (5 min)**
1. (1w) In your quiz, did the computer *understand* the answer or *compare* it? [compare: it checks if the text matches]
2. (4w) Which block made the quiz speak? [`speak []` from Text to Speech]
3. (12w) What did the countdown timer use to subtract one each second? [`wait 1` + `change (time) by (-1)`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | Hold up a banana peel card and a plastic bottle card. "Our municipality asks us to use the **green bin** for wet waste and the **blue bin** for dry waste. Could a computer sort these?" Show a 30-second facilitator-made slide of AI in India: UPI fraud alerts, Google Maps traffic, crop-disease apps for farmers, voice assistants in Hindi |
| 12 | Teach (unplugged) Round 1: **Rules** | Groups of 4 get 15 waste cards and a **rule card**: "IF it came from a plant or food → green bin. ELSE → blue bin." They sort. Then add tricky cards: a paper plate with food on it, a leaf plate (pattal), a Tetra Pak. "Does the rule work? Who wrote the rule?" [we did; rules break on new things] |
| 15 | Guided activity Round 2: **Learning from examples** | No rule card. The "AI" child (eyes closed during setup) gets only **6 labelled example cards** (3 green, 3 blue). They study them for 1 minute, then sort 10 new cards *without being told the rule*. Score with tally marks. Then give the AI 6 *more* varied examples and repeat. "Did more examples help?" |
| 8 | Discussion | Draw on the board: **Examples (data) → Learn (model) → Guess (prediction)**. Compare: quiz = rules people wrote; AI = patterns learned from examples. "Is the AI child *thinking*, or finding patterns?" Avoid saying "the AI feels/wants" |
| 5 | Share & Reflect | Exit ticket |

**Differentiation.**
- *Support:* picture-only cards; the group says the rule aloud together.
- *Stretch:* invent a card that tricks the "AI child" and explain why it tricks them.

**Common misconceptions.**
- "AI is a robot with a brain." It is a computer program that finds patterns in data.
- "AI knows everything." It only knows what its examples showed it.

**Exit ticket.** Complete: "A computer learns from ___. Its guess is called a ___." [examples/data; prediction]

**Facilitator notes.**
- Send the **object collection note** home today: clean, dry paper/plastic/metal items for next week. Nothing sharp, no glass, no food waste.
- Language matters. Say "the model predicts" or "the model guesses", not "the AI thinks".

---

### LE-C4-M8-S2 · AI for Oceans, Part 1: Train a Fish Finder
**Week 1, Hook & Learn**

**Objectives.** Students will be able to:
- train a classifier in AI for Oceans by labelling examples as "fish" or "not fish"
- observe that more and better examples improve predictions
- explain "training data" in their own words

**Remember Ring (5 min)**
1. (1w) What are the 3 steps on the board from last session? [examples → learn → guess]
2. (4w) In the quiz, what kind of program was it: rules or learning? [rules, written by us with if-else]
3. (12w) In the maze, what did `touching color` detect? [the wall colour]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | Show a photo (no people) of a plastic-choked beach, e.g. after a monsoon storm on the Mumbai/Chennai coast. "Could a computer help clean the ocean? First it must learn what is a fish and what is trash." |
| 5 | Teach | Projector demo of `code.org/oceans` steps 1–3: the intro video, then labelling 5 items as **Fish / Not Fish**. Point at the "training" counter. Say: *"Each click is one example of training data."* |
| 20 | Guided build | Pairs work through the Fish vs Trash levels. Rules: driver labels 10 items, swap. Then press **Run** and watch the AI sort the ocean. Count wrong ones. Train 20 more and run again. Record on a mini table: *After 10 examples: ___ wrong. After 30: ___ wrong.* |
| 10 | Independent | Fast pairs: deliberately train it **badly** (label some trash as fish) and run. "What happened?" Others continue training |
| 5 | Share & Reflect | Compare tables on the board. "What helped the AI most?" [more, and correct, examples] |

**Differentiation.**
- *Support:* facilitator-guided small group at the projector; or the unplugged **"Fish or Trash?" card game** (same idea with printed cards) if devices are short.
- *Stretch:* explain why the AI still makes mistakes even after 50 examples (strange-looking fish, trash that looks like fish).

**Common misconceptions.**
- "The AI already knew what fish were." No. It started knowing nothing.
- "Bad labels don't matter." They teach the model wrong patterns.

**Exit ticket.** "If you give an AI wrong examples, it will ___."

**Facilitator notes.**
- Load `code.org/oceans` on every device before class. No login is needed. If a sign-in prompt appears, close it and continue as a guest.
- Keep the Code.org videos short (play the first video only, on the projector).

---

### LE-C4-M8-S3 · AI for Oceans, Part 2: Fuzzy Words + Digital Citizenship: "Is the Robot Always Right?"
**Week 2, Practice & Modify**

**Objectives.** Students will be able to:
- train AI for Oceans on a fuzzy word ("angry", "delicious") and see that people's choices shape the model
- explain that AI makes guesses that can be wrong, and that people are responsible for checking them

**Remember Ring (5 min)**
1. (1w) What helped the fish finder most? [more correct examples]
2. (4w) Why must we check a machine translation with a person who speaks the language? [machine translation can be wrong]
3. (12w) In the mangoes game, what is a variable? [a named box holding a value that can change, like score]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | Show 3 fish pictures on screen. "Which one is **angry**?" Children vote. Votes differ! "So who is right?" |
| 10 | Guided build | In AI for Oceans, the level where you choose a word (e.g. "angry", "hungry", "delicious") and label fish as yes/no. Pairs pick a word, train 20 examples, run it |
| 5 | Investigate | Pairs with the same word compare: did their AIs pick the same fish? [no, because each pair's opinions became the training data] |
| 15 | **Digital citizenship micro-lesson** | §8.7 "Is the Robot Always Right?" |
| 5 | Independent | Write one "AI Rule for Kids" on a strip for the class wall |
| 5 | Share & Reflect | Exit ticket |

**Differentiation.**
- *Support:* use a simple visual word ("blue", "striped") before a fuzzy one.
- *Stretch:* "If 10 people trained 'angry fish' and 9 of them were scared of sharks, what would the AI learn?" [the AI would copy their opinion: a one-sided opinion in the data becomes bias]

**Common misconceptions.**
- "If the computer says it, it must be true." AI guesses are only as good as their data.
- "AI is unfair on purpose." Unfairness usually comes from the data and from people's choices.

**Exit ticket.** "One time AI could be wrong in real life is ___. A person should check by ___."

**Facilitator notes.** This is the central ethics lesson of the year. Keep it concrete and non-scary. Avoid "robots will take over" talk.

---

### LE-C4-M8-S4 · Teachable Machine: Our First Image Model
**Week 2, Practice & Modify**

**Objectives.** Students will be able to:
- set up a Teachable Machine image project with 3 classes
- collect training images of objects with the webcam pointing at the desk
- train the model and read the confidence bars in the preview

**Remember Ring (5 min)**
1. (1w) Why did different pairs' "angry fish" AIs choose different fish? [each pair gave different examples/opinions]
2. (4w) Where does `change score by 1` go in a quiz? [inside the IF branch]
3. (12w) What is the first step of the B-U-G routine? [run it and watch what really happens]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | Facilitator holds a pencil and an eraser under the projector-connected webcam. The model (pre-trained in the last 2 minutes before class) shows "Pencil 96%" and "Eraser 91%". "Today YOU will train one." |
| 10 | Teach (live demo) | Step by step on the projector. **(1)** Get Started → Image Project → Standard. **(2)** Rename classes: `Pencil`, `Eraser`, `Nothing` (empty desk). **(3)** Webcam → tilt camera **down at the white chart paper** → hold to record ~30 images per class, turning the object slowly. **(4)** Train Model (don't switch tabs while training). **(5)** Preview: watch the bars. Show **delete sample** for any picture where a face or person appears |
| 17 | Guided build | Pairs repeat with pencil/eraser/nothing. One child holds and turns the object, the other clicks "Hold to record". Swap for each class. Train, then test with **their own** pencil and a classmate's (different colour) |
| 10 | Independent | Try a 4th class (sharpener or ruler). Retrain. What changes? |
| 5 | Share & Reflect | "What does the confidence bar tell us?" [how sure the model is] Exit ticket. **Close the tab** |

**Differentiation.**
- *Support:* facilitator pre-names the classes; child only records and trains.
- *Stretch:* try recording only 5 images for one class. Does confidence drop?

**Common misconceptions.**
- "The camera sees a pencil." It sees a grid of coloured dots (pixels) and learns patterns in them. Show a zoomed-in pixel image.
- "100% means always right." High confidence can still be wrong.
- Leaving out the "Nothing" class means the model always picks one of the objects, even for an empty desk.

**Exit ticket.** Draw the confidence bars for when you held the eraser. Which bar was longest?

**Facilitator notes.**
- **Camera check before recording:** walk the room and make sure every camera shows only desk and paper. Children's sleeves and hands are fine. Faces are not.
- Training freezes if the tab loses focus on slow laptops. Tell children "hands off" during Train Model (30–60 s).
- Do not open the Export or Drive options.

---

### LE-C4-M8-S5 · Train, Test, Improve: When Data Goes Wrong
**Week 3, Create**

**Objectives.** Students will be able to:
- deliberately train a model on one-sided data and observe its mistakes
- run a fair 10-object test and record results with tally marks
- improve the model by adding varied examples, then re-test and compare

**Remember Ring (5 min)**
1. (1w) Why do we need a "Nothing" class? [otherwise the model always guesses an object even for an empty desk]
2. (4w) What did your quiz do when the answer was wrong? [the ELSE branch: say/speak "Oops…"]
3. (12w) What does a pictograph show? [data as pictures/symbols, each standing for a number]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook (unplugged) | **"Red apples only."** Show the "AI child" 5 cards of red apples labelled "apple" and 5 of bananas labelled "not apple". Then show a **green apple**. "Not apple!" says the AI child. "Whose fault?" [the examples only had red apples] |
| 5 | Teach | Explain today's experiment: **Bad Model → Test → Better Model → Test** |
| 15 | Guided build **Bad Model** | Each pair builds `Plastic` vs `Paper` vs `Nothing` using ONLY **one** plastic item (e.g. one blue bottle) and ONLY **one** paper item (a newspaper sheet). Train. **Test** with 10 *different* objects from the kit (a clear bottle, a wrapper, a paper cup…). Tally right/wrong on the Test Tally sheet |
| 15 | Independent **Better Model** | Add 4–5 *different* plastic items and 4–5 paper items, from different angles, crushed and flat. Retrain. Re-test with the **same 10** test objects. Tally again |
| 5 | Share & Reflect | Pairs report "Bad model: ___/10. Better model: ___/10." Build a class pictograph on the board (🟩 = 1 correct) |

**Differentiation.**
- *Support:* facilitator gives a pre-chosen set of 10 test objects and a half-filled tally sheet.
- *Stretch:* find one object that still fools the better model (e.g. a plastic-coated paper cup) and explain why it's tricky.

**Common misconceptions.**
- Testing with the *same* objects used for training. That's like knowing the exam questions in advance. Test objects must be **new**.
- "More pictures of the same bottle = better." Variety matters more than quantity.

**Exit ticket.** "My model got better because I added ___."

**Facilitator notes.**
- Keep the 10 test objects aside, labelled "TEST ONLY". They must not be used for training.
- Expect the numbers to vary. The trend (better data → better results) is what matters.
- Close the tab at the end. Keep the **tally sheets**: they are portfolio evidence.

---

### LE-C4-M8-S6 · Build the Recycle Sorter + Mid-point Check
**Week 3, Create**

**Objectives.** Students will be able to:
- plan and train a 4-class Recycle Sorter (Paper / Plastic / Metal / Nothing) with varied data
- test it fairly and record accuracy
- give and receive mid-point peer feedback on data quality

**Remember Ring (5 min)**
1. (1w) Why must test objects be different from training objects? [to check whether the model really learned, not just remembered]
2. (4w) In the arcade, what did your Game Card's "clever code" sentence say? [personal]
3. (12w) What does `if <> then` do? [runs the blocks inside only when the condition is true]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | "A real recycling centre in Indore (often ranked India's cleanest city) sorts tonnes of waste. Let's build a tiny pretend version!" |
| 7 | Teach | **Data Plan** sheet: for each class, list at least 4 different objects + 2 positions (flat/crushed) + 2 sides. "Nothing" = empty white paper with and without shadows |
| 20 | Guided build | Pairs collect data per their plan (≈ 40–60 images per class), train, then test with the 10 TEST ONLY objects + 2 objects of their choice. Record on the tally sheet |
| 10 | **Mid-point peer check** | Pairs swap seats. The visiting pair tests the host's model with 3 objects and fills a **Data Detective card**: *"Your sorter got ___ right. It got confused by ___. Maybe add more ___."* |
| 5 | Share & Reflect | Each pair notes one data improvement for S7 |

**Differentiation.**
- *Support:* 3 classes only (Paper / Plastic / Nothing).
- *Stretch:* add a 5th class "Not sure — ask a human" for mixed items like Tetra Paks. Discuss: is it okay for an AI to say "I don't know"?

**Common misconceptions.**
- "If my model is wrong it is broken." It is a learning system. Look at the data first.
- Shadows and hands become a pattern. Clean backgrounds help.

**Exit ticket.** "My sorter is best at ___ and worst at ___."

**Facilitator notes.**
- This takes the whole session. Be strict about timings.
- **Photograph the tally sheets** (not the children) for the portfolio.
- Because the model disappears when the tab closes, S7 starts with a quick retrain using the same Data Plan. Tell children this is normal ("Real AI teams retrain all the time").

---

### LE-C4-M8-S7 · Who Could It Get Wrong? Sorter Explainer in Scratch
**Week 4, Polish**

**Objectives.** Students will be able to:
- retrain and improve their sorter based on peer feedback
- identify one way their sorter could be unfair or unhelpful to some users
- build a short Scratch "Sorter Explainer" that presents their results and lesson

**Remember Ring (5 min)**
1. (1w) What did your Data Detective partner say your sorter got confused by? [personal]
2. (4w) Which block joins text and a number in a message? [`join`]
3. (12w) How did the kolam generator use `repeat`? [repeated the move + turn pattern to draw petals/sides]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 12 | Retrain + improve | Quick retrain from the Data Plan, adding the improvement noted in S6. Final test: 10 TEST ONLY objects. Final score on the tally sheet |
| 8 | Teach (discussion) | **"Who could it get wrong?"** Scenarios: (a) We trained only on *our* city's brands. Will it work for a bottle from another state, or a steel tiffin? (b) It only saw objects on white paper. What happens on a dark table? (c) If it puts plastic in the paper bin, who fixes it? [a person must check: people are responsible]. Children fill the **Reflection Card**: *My sorter is fair to… / might be unfair to… / I would improve it by…* |
| 20 | Guided + independent build | Scratch **Sorter Explainer** (2–3 backdrops): a host sprite `speak`s or `say`s: (1) "I trained my sorter with ___ examples." (2) Shows results: `say (join [My better model got ] (score))` where `score` is set to their final result, with a hand-drawn bar chart costume or one sprite per correct object. (3) "It got confused by ___ because ___." (4) "AI makes guesses. A person should check!" Reuse TTS from December |
| 5 | Share & Reflect | Share one Reflection Card sentence with the class. Exit ticket |

**Differentiation.**
- *Support:* Explainer template with 3 fill-in `say` blocks; the child draws the chart on paper instead.
- *Stretch:* animate a bar chart that grows with `repeat (score)` + `change y by 10`, or add the Hindi translation of the final message.

**Common misconceptions.**
- "Unfair means the AI is mean." Unfair means it works worse for some things or people because of missing examples.

**Exit ticket.** Finish: "AI is only as good as its ___." [data / examples]

**Facilitator notes.**
- Children do **not** connect Teachable Machine to Scratch in Class 4. That is a Class 5 skill (M6). Today's Scratch work is a presentation of results only.
- No screenshots of the webcam view go into the portfolio unless they show only objects.

---

### LE-C4-M8-S8 · AI Demo Fair + AI Trainer Badge
**Week 4, Showcase**

**Objectives.** Students will be able to:
- demonstrate their Recycle Sorter live and explain train → test → improve
- explain one way data can make AI unfair
- record a portfolio entry and give Glow & Grow feedback

**Remember Ring (5 min)**
1. (1w) Finish the sentence: "AI is only as good as its ___." [data]
2. (4w) What does `if-else` do that `if-then` can't? [does something different when the condition is false]
3. (12w) In the maze, what did the title screen wait for? [`wait until <key (space) pressed?>`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 7 | Setup | Pairs quickly retrain their best model (Data Plan in hand) and open the Sorter Explainer |
| 22 | **AI Demo Fair** (gallery walk) | 2 rounds × 11 min. Hosts: show the sorter live with 3 visitor-chosen objects, then play the Explainer. Visitors leave Glow & Grow notes and ask the "Fair Question": *"Who might your sorter get wrong?"* Facilitators complete the rubric with each pair, including a 1-minute "explain train-test-improve" check |
| 8 | Portfolio entry | Save the Explainer `.sb3`, attach the tally sheet photo and the Reflection Card. One line: "I learned that AI ___." |
| 5 | Badge + close | Award **AI Trainer** badges. Preview February: "Next month: your OWN game, from idea to Expo!" Hand out the **Game Idea homework sheet** (optional, ≤20 min) |
| 3 | Exit ticket | Below. Close all Teachable Machine tabs |

**Differentiation.**
- *Support:* pitch card: "We trained ___ examples. It got ___/10. It got confused by ___."
- *Stretch:* explain the "Not sure — ask a human" class idea to visitors.

**Common misconceptions.** "Our model is perfect, so we're done." Every model can be improved with better data.

**Exit ticket.** "One way bad data can make AI unfair is ___."

**Facilitator notes.**
- A second class or parents can visit if the school allows. Follow the same photo rules as December.
- All tabs closed = all data gone. Confirm this to children: *"The computer forgot everything, and that keeps us safe."*

---

## 8.6 Monthly project brief + rubric

**Project: "Recycle Sorter" AI demo + reflection**

*Brief:* "Teach a computer to sort classroom rubbish into Paper, Plastic, Metal and Nothing. Test it fairly with new objects, improve it with better examples, and make a Scratch Explainer that tells what you learned, including who your sorter might get wrong."

**Must have:**
- a Teachable Machine model with ≥3 classes, including Nothing
- a Data Plan
- before/after test tallies on the 10 TEST ONLY objects
- a Reflection Card ("fair to / unfair to / improve by")
- a Scratch Explainer with ≥3 messages

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Model trained but can't sort test objects better than guessing | Sorts some objects; Explainer incomplete | Model sorts most test objects correctly; Explainer runs and presents results | Strong results on new objects; Explainer polished (animated chart, TTS, translation) |
| **Concept use** (data, training, testing, bias) | Can't explain what training data is | Explains training data but tests with training objects | Explains train → test → improve; uses separate test objects; shows how varied data improved results | Explains *why* certain objects confuse the model and links it clearly to bias/fairness |
| **Creativity / Design** | Minimal Explainer | Basic Explainer | Clear, well-organised Explainer with a chart and reflection | Inventive presentation (e.g. "Not sure — ask a human" class, story framing, regional language) |
| **Process** | No Data Plan; no tallies | Some tallies; plan incomplete | Data Plan used; before/after tallies recorded; peer feedback acted on | Systematic improvement over several rounds, clearly recorded; helps others debug data |

## 8.7 Digital citizenship micro-lesson (S3, 15 min): "Is the Robot Always Right?"
1. **(3 min) Story.** "Meera's family uses a map app. It said 'Turn left!' into a road that was closed for a wedding baraat. Should Meera's father turn?" [No. People look and check]
2. **(5 min) Thumbs game.** Read situations; children show 👍 "trust it" / 🤔 "check with a person":
   - a calculator adding 25 + 17
   - a translation app turning Grandma's Tamil recipe into English
   - an app saying a mushroom is safe to eat
   - an AI sorting fish vs trash
   - a voice assistant answering "Is it going to rain?"

   Discuss: more checking is needed when a mistake could hurt someone.
3. **(4 min) Three class rules** (written on the AI wall):
   - **AI makes guesses, not truths.**
   - **People choose the data, so people are responsible.**
   - **Never tell AI or apps your secrets** (name, school, photo, address).
4. **(3 min) Teacher-run demo note (optional).** If the facilitator chooses, they may show *on the projector only* a generative AI mistake they prepared earlier (e.g. a screenshot of a wrong answer). Children never use the tool.

## 8.8 Skill Badge: **AI Trainer** (Skill Badge 8)
**Criteria:**
- trains, tests and improves an object classifier with before/after tallies on new test objects
- explains one way data can make it unfair (Reflection Card + 1-minute check)
- Proficient or better on **Concept use**
- portfolio entry submitted

## 8.9 Parent update (send after S8)
> This month your child learned how machines learn. They played Code.org's AI for Oceans and trained a Google Teachable Machine model to sort paper, plastic and metal, using only classroom objects. No faces were recorded, no accounts were created, and nothing was saved online. Their big lesson: "AI is only as good as its data, and people must check its guesses." Ask your child what tricked their sorter!

## 8.10 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Teachable Machine won't open the webcam | Browser permission blocked, or another tab using the camera | Click the camera icon in the address bar → Allow; close other tabs; use the Upload fallback |
| Face appears in samples | Camera angle | Tilt the lid down / use a stand; delete those samples (hover → bin icon) |
| Training stuck at "Preparing" | Slow laptop, tab switched | Keep the tab focused; fewer images (≤60/class); close other apps |
| Model always says the same class | Unbalanced data (one class has 200 images, another 20) or no Nothing class | Balance the numbers; add Nothing |
| Everything predicted correctly in the test | Testing with training objects | Use the TEST ONLY box |
| Model confused by shadows/hands | Background varies | White chart paper; consistent light; record a "Nothing" class with hands and shadows |
| AI for Oceans asks to sign in | Guest flow | Close the prompt; progress isn't saved, which is fine |
| No internet | — | Pre-load pages; unplugged card versions of S2/S3; Upload fallback for TM |
| Child says "the AI is stupid/thinks…" | Anthropomorphism | Re-phrase: "the model made a wrong guess because its examples…" |
| Parent concern about cameras | Privacy | Share the safety rules above; offer the Upload fallback; no images leave the browser |

---

# Month 9: February · Game Jam Capstone + Explorer-4 Certification

| | |
|---|---|
| **Month #** | M9 |
| **Calendar month** | February |
| **Theme** | Game Jam Capstone: design and build an original game, then show it at the **Revonix Expo** arcade. Explorer-4 Certification |
| **Sessions** | 7 (before annual exams) |
| **Driving question** | *"Can I design, build and explain my very own game that someone else wants to play?"* |
| **Project** | **Game Jam Capstone**: an original Scratch game (solo or in a pair). It uses at least a `forever` loop, `if` conditions with sensing, a variable (score/time/lives) and coordinates, on a theme the child chooses. Each child gives a 5-minute oral "walk me through it" and makes a live modification, then hosts the game at the Revonix Expo |

**Capstone theme ideas (Indian contexts):**
- "Save the Yamuna" (catch the plastic before it reaches the river)
- "Monsoon Puddle Jump"
- "Kabaddi Dodge"
- "Dabbawala Dash" (a maze, remixed from M6)
- "Clean My Gully" (a sorter game inspired by M8)
- "Pongal/Holi Colour Catch"
- "ISRO Rocket Launch" (dodge space debris)
- a quiz-adventure about the child's home state

## 9.1 Learning outcomes
Students will be able to:
1. **Plan** an original game with a one-page Game Plan: audience, goal, rules, challenge, feedback (the 4 parts of a fun game from M1).
2. **Build** a game that combines at least 4 Class 4 concepts: forever loops, conditionals/sensing, a variable, coordinates. Optionally add backdrops/levels, ask/answer, TTS or a timer.
3. **Test and improve** the game using playtest feedback and the B-U-G routine.
4. **Explain** their code in a 5-minute walkthrough and **make a live change** on request.
5. **Present** their game to a real audience at the Revonix Expo.

## 9.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT&AI (Preparatory) | All four strands: **decomposition** (Game Plan), **pattern recognition** (reusing patterns from earlier projects), **algorithmic thinking** (game logic), **abstract thinking** (simplifying an idea into rules) |
| NCERT links | Depends on theme: Maths (coordinates, time, data), TWAU (environment, places, festivals) |
| NEP 2020 / NCF-SE 2023 | Project-based learning, 360° Holistic Progress Card evidence (self, peer and teacher assessment), presentation skills |
| CSTA 1B | 1B-AP-10, 1B-AP-11 (decompose), 1B-AP-12 (incorporate/remix with credit), 1B-AP-13 (plan with user feedback), 1B-AP-15 (test & debug), 1B-AP-16 (collaborative roles), 1B-AP-17 (explain choices) |
| AI4K12 | Optional: a game about how AI learns (e.g. a sorting game where the player "trains" a robot) links to Big Idea 3 |

## 9.3 Materials & tech
| Item | Detail | Ratio / cost (INR) |
|---|---|---|
| Scratch 3 (online Teacher Account or offline) | All extensions allowed (Pen, TTS, Translate, Music). No webcam games (Video Sensing is Class 5) | 1 device per 1–2 |
| Game Plan sheet | 1 page: title, player, goal, rules, challenge, feedback, sketch of the screen, blocks I will need, "who might find it hard to play?" | 1 per child/pair |
| Playtest Cards | From M6 | 2 per child |
| Walkthrough Interview sheet | Facilitator's 5-minute checklist (§9.6) | 1 per child |
| Expo kit | Game Cards, QR stickers (private portfolio links), visitor Glow & Grow slips, "Expo Passport" stamp cards for visitors, extension boards, signage, certificate printouts | ≈ ₹1,000–1,500 per batch |
| Certificates + badge cards | Explorer-4 Bronze/Silver/Gold (Open Badges 3.0 digital record + printed certificate) | ≈ ₹30 per child printing |

**Offline fallback:** the whole capstone works in Scratch Desktop offline. TTS/Translate features need internet, so plan a non-speaking backup.

## 9.4 Key vocabulary
| Term | Meaning | Hindi gloss |
|---|---|---|
| Capstone | The big final project that shows everything you've learned | अंतिम परियोजना |
| Game mechanic | The main action of the game (catch, dodge, find the way, answer) | खेल का तरीका |
| Playtest | Letting someone play your game to find problems | परीक्षण खेल |
| Iterate | Improve step by step, again and again | बार-बार सुधारना |
| Credit | Saying whose idea or code you used | श्रेय |
| Walkthrough | Explaining how your game works, step by step | समझाना |

## 9.5 Session plans

---

### LE-C4-M9-S1 · Game Jam Kick-off: Plan My Game
**Week 1, Hook & Plan**

**Objectives.** Students will be able to:
- choose a game mechanic and a theme from the year's toolkit
- complete a one-page Game Plan with audience, goal, rules, challenge and feedback
- list the Scratch blocks they will need

**Remember Ring (5 min)**
1. (1w) "AI is only as good as its ___." [data]
2. (4w) In the quiz, which block takes the player's typed input? [`ask [] and wait` + `answer`]
3. (12w) What are the 4 parts of a fun game (from April)? [goal, rules, challenge, feedback]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Hook | "Welcome to the Revonix Game Jam!" Show a 1-minute montage of this year's projects (click game → maze → quiz → sorter). "In 3 weeks, YOUR game will be in the Revonix Expo arcade." |
| 8 | Teach | **The Toolkit Wall**: a poster of every mechanic they know, with its key blocks. Catch (`pick random` + `touching`); Maze (arrow keys + `touching color` + pushback); Quiz (`ask` + `if-else`); Dodge (`glide` obstacles + lives); Clicker (`when this sprite clicked` + score); Pen art. Model a Game Plan for "Monsoon Puddle Jump" |
| 20 | Guided planning | Children (solo, or pairs who agree to share the work) fill in the Game Plan: who is it for, goal, 3 rules, challenge (timer/levels/speed-up), feedback (sounds, score, messages), a screen sketch, a "blocks I will need" checklist. Ask: "Who might find your game hard? (very young children, someone who can't hear sounds)" |
| 7 | Plan check | Facilitator **3-question approval**: Can it be built in 4 sessions? Does it use ≥4 concepts? Is it your own idea, or is remixed code credited? Approved plans get a stamp |
| 5 | Share & Reflect | 3 children pitch their idea in one sentence. Exit ticket |

**Differentiation.**
- *Support:* "Remix route": start from one of your own earlier projects (e.g. the maze) and add a new theme + one new feature. This is still a valid capstone if the new parts are clearly theirs.
- *Stretch:* 2 levels plus a start screen and an end screen, or a combined mechanic (quiz gates inside a maze).

**Common misconceptions.**
- "Bigger is better." A small finished game beats a huge unfinished one. Scope down.
- "I can't use any old code." You can reuse your OWN code and credited remixes. Say what's new.

**Exit ticket.** "My game is called ___. The player must ___. It is hard because ___."

**Facilitator notes.**
- **Pairs:** allowed, but each child must be able to explain *all* the code, and each owns at least one feature for the walkthrough. Record who built what.
- Keep plans in a folder. They are Process evidence.

---

### LE-C4-M9-S2 · Build the Core Mechanic
**Week 1, Create**

**Objectives.** Students will be able to:
- build the main action of their game (movement + the key `if` check)
- use the Game Plan's block checklist to stay on track
- test the core loop works before adding extras

**Remember Ring (5 min)**
1. (1w) What are the 3 approval questions for your Game Plan? [buildable in 4 sessions; ≥4 concepts; own idea or credited]
2. (4w) Why must test objects be new in Teachable Machine? [to check real learning]
3. (12w) What is the key repeating pattern in a quiz? [ask → if-else → change score]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | "Core first, sparkle later." Show a working grey-box game (plain shapes, no art) next to a beautiful game that doesn't work. Which is better to have on day 2? |
| 7 | Teach | The **Core Loop**: player control + the main `if` check + feedback. Example for "Save the Yamuna": `forever → go to x: (mouse x) y: (-150)`; plastic sprite: `forever → change y by (-4) → if <touching (Net)?> then change score by 1, go to x: (pick random -220 to 220) y: (180)` → `if <(y position) < (-170)> then change (river health) by (-1)` |
| 30 | Build (guided → independent) | Children build their core loop. Facilitators circulate with the **"Is your core working?" check**: Can the player do the main action? Does the main `if` fire? Is there feedback? Navigator role for pairs: read the Game Plan aloud and tick blocks done |
| 5 | Share & Reflect | Thumbs check: core working / almost / stuck. Facilitators note who's stuck for S3 support |

**Differentiation.**
- *Support:* facilitator offers a "core starter" for the chosen mechanic (catch / maze / quiz / dodge templates) for the child to re-theme and extend.
- *Stretch:* add a second variable (lives or time) once the core works.

**Common misconceptions.**
- Spending all session on drawing the sprite. Use simple shapes now; art comes in S4.
- Forgetting the green-flag reset (score, positions).

**Exit ticket.** "My core loop works: yes / almost / not yet. My next step is ___."

**Facilitator notes.** Save a copy as `capstone-v1`. Children who are absent today get a core starter in S3.

---

### LE-C4-M9-S3 · Add the Challenge + Mid-point Playtest
**Week 2, Create**

**Objectives.** Students will be able to:
- add a challenge (timer, levels, speed-up or lives) using a variable
- run a silent playtest and collect feedback
- choose one improvement based on evidence

**Remember Ring (5 min)**
1. (1w) What does "core first, sparkle later" mean? [make the main action work before adding art/extras]
2. (4w) Name one way bad data can make AI unfair. [e.g. only red apples → green apple wrong; one-sided examples]
3. (12w) How did the maze countdown subtract time? [`wait 1` + `change (time) by (-1)` inside `repeat until`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 3 | Hook | "A game with no challenge is boring. A game that's too hard is frustrating. Where's the sweet spot?" Draw the "fun line" (too easy ↔ too hard) |
| 7 | Teach | **Challenge recipes** card: (1) countdown timer (M6); (2) speed-up: `change (speed) by (0.5)` every 5 points; (3) lives: `if touching obstacle → change lives by -1`, `if lives = 0 → stop all`; (4) Level 2 backdrop (M6) |
| 17 | Build | Add one challenge recipe. Test it 3 times yourself |
| 13 | **Mid-point playtest** | Silent playtest (M6 rules) with a Playtest Card: *Where did they get stuck? Too easy/hard? Bugs? What did they enjoy?* Swap. Each child circles **one** change |
| 5 | Share & Reflect | Exit ticket |

**Differentiation.**
- *Support:* timer recipe on a printed card to copy.
- *Stretch:* difficulty that grows smoothly (speed tied to score: `set speed to (3 + (score / 5))`).

**Common misconceptions.**
- "My friend didn't like it, so it's bad." Feedback is information. You choose what to change.

**Exit ticket.** "My playtester got stuck at ___. I will change ___."

**Facilitator notes.** Collect Playtest Cards. Start a list of children who are ready for walkthroughs in S4.

---

### LE-C4-M9-S4 · Debug, Polish + Walkthroughs Begin
**Week 2, Polish & Assess**

**Objectives.** Students will be able to:
- fix bugs using the B-U-G routine and the Arcade Ready checklist
- add a start screen with instructions and an end screen
- explain their code in a 5-minute walkthrough and make a live modification

**Remember Ring (5 min)**
1. (1w) What one change did you choose after your playtest? [personal]
2. (4w) How did you record before/after results for your sorter? [tally marks out of 10]
3. (12w) What block puts a sprite back at the start of a new level? [`go to x: y:` under `when backdrop switches to`]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Teach | **Arcade Ready checklist** (from December) + **credits**: if you used anyone's code, art or sound, add "Thanks to ___" on the end screen |
| 35 | Build + **walkthroughs** | Children make the playtest change, fix bugs, and add start/end screens and art. **Lead facilitator runs 5-minute walkthroughs** (§9.6) with ~6 children who are ready. **Co-facilitator** supports building |
| 5 | Share & Reflect | One child shows a "bug of the day" and its fix. Exit ticket |

**Differentiation.**
- *Support:* debug buddies: a confident child (who must not touch the mouse) helps by asking B-U-G questions.
- *Stretch:* add a credits screen, a sound on/off option, or a Hindi instructions screen via Translate.

**Common misconceptions.**
- "If I add one more feature it'll be ready." Feature freeze! Polish now.

**Exit ticket.** Tick the Arcade Ready items you've finished.

**Facilitator notes.**
- Walkthroughs in a quiet corner, child at the keyboard. Record notes on the interview sheet, not video.
- Plan the schedule: ~6 in S4, ~8 in S5, the rest in S7 (make-up), using both adults where possible.

---

### LE-C4-M9-S5 · Expo Prep + More Walkthroughs
**Week 3, Polish & Assess**

**Objectives.** Students will be able to:
- finish their capstone game (feature freeze)
- prepare a Game Card and a 60-second Expo pitch
- (remaining children) complete the walkthrough and live modification

**Remember Ring (5 min)**
1. (1w) Why do we freeze features before a showcase? [to finish and fix instead of starting new things]
2. (4w) What does the confidence bar in Teachable Machine show? [how sure the model is]
3. (12w) What should every Game Card include? [name, made by (first name/pseudonym), how to play, clever code]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Whiteboards |
| 5 | Teach | Expo pitch upgrade: "**Who** it's for, **what** you do, **how** one piece of code works, **what** I'd add next." Model it in 60 seconds |
| 30 | Build + **walkthroughs** | Final fixes; write Game Cards; record a 30–60 s portfolio clip (no face, no voice with name). Lead + co-facilitator each run walkthroughs (~8 children total) |
| 10 | Rehearsal | Pairs rehearse pitches with a timer; swap |

**Differentiation.**
- *Support:* pitch sentence-starter card; pitching in the home language is welcome.
- *Stretch:* "Expo Guide" role: explain the class's year to parents at the entrance.

**Common misconceptions.** "The walkthrough is a test I can fail." It's a conversation about *your* game. "I don't know yet, let me look" is a great answer.

**Exit ticket.** Say your pitch to a facilitator in under 60 seconds.

**Facilitator notes.**
- Lock the Expo game list. Tonight, copy all games onto the Expo devices and test them offline.
- Confirm parent RSVPs and the photo opt-in list. Print certificates provisionally (final tier decided after the Expo).

---

### LE-C4-M9-S6 · Revonix Expo Arcade (event session)
**Week 3/4, Showcase.** Full run-sheet in **§9.11**.

**Objectives.** Students will be able to:
- host their capstone game for a real audience
- explain how their game works and what they'd improve
- receive and reflect on visitor feedback

**Remember Ring (5 min, quick-fire huddle before doors open)**
1. (1w) The 4 parts of your Expo pitch? [who, what, how one code piece works, what next]
2. (4w) "AI makes ___, not truths." [guesses]
3. (12w) What does "credit" mean? [saying whose idea/code/art you used]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Huddle + Remember Ring | Roles and shifts |
| 5 | Station check | Games open and tested; Game Cards and QR stickers placed |
| 32 | Expo open | Two 16-minute shifts: host / visitor-guide. Visitors carry an "Expo Passport" and collect stamps for playing 4 games |
| 5 | Feedback round-up | Hosts collect slips |
| 3 | Close | Thanks; shut down |

**Differentiation.** As in the December showcase. Shy children host in pairs; confident children act as Expo Guides.

**Common misconceptions.** "Bugs on Expo day = failure." Note them for your reflection.

**Exit ticket.** Visitor slips.

**Facilitator notes.** See §9.11. Gold-tier "external audience" evidence comes from here: note which children explained their game to a visitor from outside the class.

---

### LE-C4-M9-S7 · Certification Circle + Capstone Complete
**Week 4, Reflect & Certify**

**Objectives.** Students will be able to:
- reflect on their capstone using visitor feedback and the rubric
- complete their capstone portfolio entry
- celebrate their Explorer-4 certificate and badges

**Remember Ring (5 min)**
1. (1w) Best thing a visitor said at the Expo? [personal]
2. (4w) What were the 3 class AI rules? [AI makes guesses, not truths; people choose the data, so people are responsible; never tell apps your secrets]
3. (12w) What is a `forever` loop? Give an example from your capstone. [repeats again and again; e.g. movement check]

**Flow (50 min)**
| Min | Segment | What happens |
|---|---|---|
| 5 | Warm-up / Remember Ring | Pair talk |
| 10 | Make-up walkthroughs + feedback sort | Children not yet interviewed do their walkthroughs with both adults. Others sort Expo slips (Glow/Grow) |
| 12 | Capstone portfolio entry | Final `.sb3` + clip + Game Plan photo + reflection: "My game ___. I'm proudest of ___. I learned ___. Next time I'd ___." Self-assess on the capstone "I can" card |
| 15 | **Certification Circle** | Each child is called up. The facilitator reads one specific strength ("Aarav's monsoon game used a speed-up variable…"). Award the **Capstone Complete** badge and the **Explorer-4 certificate** (Bronze/Silver/Gold per Year-End §YE.1). Children not yet meeting criteria get a "Nearly There" card with a specific catch-up task for M10 |
| 5 | Class reflection | "One word for this year." Wordle-style board (word wall on chart paper) |
| 3 | Exit ticket | Below |

**Differentiation.**
- *Support:* reflection sentence starters with picture prompts.
- *Stretch:* write a "Game Designer's Tip" for next year's Class 4.

**Common misconceptions.** Comparing tiers. Say: *"Bronze, Silver and Gold all mean you're a Game Builder. They show where you are on your journey."*

**Exit ticket.** "Next year in Class 5, I want to learn ___."

**Facilitator notes.**
- Finalise tiers using the Year-End criteria. Issue Open Badges 3.0 digital records after parental consent is confirmed.
- Certificates show first name + initial only, not the full name on the public-facing version.
- Send the parent update (§9.10).

---

## 9.6 Capstone walkthrough + live modification (5 min per child)
Run with the child at the keyboard. Record notes on the interview sheet (not video).

| Min | Prompt | Look for |
|---|---|---|
| 1 | "Play your game for me and tell me the goal." | Clear goal, rules, feedback |
| 1.5 | "Show me the most important script. What does this `forever` / `if` do?" | Explains the loop and condition in their own words |
| 1 | "Which variable did you use? Where does it change?" | Finds `set` and `change` blocks |
| 1 | **Live modification**, pick one: "Make the player faster." · "Make the timer 10 seconds shorter." · "Give 2 points instead of 1." · "Change the winning message." · "Move the start position to the top-left." | Finds the right block and changes it without help in ≤1 min |
| 0.5 | "What bug did you fix? What would you add next?" | Evidence of process |

## 9.7 Capstone project brief + rubric
*Brief:* "Design and build your own game. It must be your idea (or a clearly credited remix with your own new parts), use what you've learned this year, be tested by a friend, and be ready for visitors at the Revonix Expo."

**Must have:**
- a Game Plan
- ≥4 concepts: forever loop, if + sensing, a variable, coordinates
- a challenge
- start + end screens
- at least one playtest change
- credits
- a Game Card

This is the term capstone (20% component). The full rubric, including the walkthrough, is in **Year-End §YE.2**. Use it for M9.

## 9.8 Digital citizenship micro-lesson (S4, during the credits teach, ~15 min with the activity): "Fair Play: Credit and Respect"
*Fold this into S4 by taking 10 minutes from the build block. Children do the credits task during the build.*
1. **(3 min) Scenario.** "Riya used a cool rocket sprite she found in someone else's project and said she drew it." Is that fair? What should she do? [give credit: "Rocket sprite from ___'s project"]
2. **(4 min) Credit or not?** Sort cards:
   - used Scratch library sounds (no credit needed, but a nice touch)
   - remixed a friend's maze (credit)
   - copied a whole game and changed the colour (not your capstone)
   - got an idea from a cricket game on TV (fine; ideas inspire)
3. **(3 min) Respect at the Expo.** Everyone's game is a first try. Glow & Grow only, and no laughing at bugs.
4. **(5 min) Do it.** Children add a credits line to their end screen.

*If S4 timing is tight, run this micro-lesson in S1 instead, during the plan-check step.*

## 9.9 Badges this month
- **Capstone Complete** (term badge): finished capstone game with Game Plan, at least one playtest change, walkthrough + live modification completed, portfolio entry submitted.
- No new Skill Badge in M9. Children who missed any earlier Skill Badge can earn it now through a catch-up task (e.g. add a working countdown to the capstone to earn Maze Maker).

## 9.10 Parent update (send after S7)
> Congratulations! Your child has completed the Class 4 Game Builders capstone: an original game they designed, built, tested and explained themselves. At the Revonix Expo, they hosted visitors and explained how their code works. Today they received their Explorer-4 certificate. In March (a light month because of exams) we'll make a talking storybook in Hindi or another Indian language, and finish the year's portfolio.

## 9.11 Run-sheet: Revonix Expo Arcade (February)

**Format:** a 50-minute Expo (or a longer school-wide Expo if several Revonix classes join, e.g. Class 3 premieres + Class 5 pitches). Audience: parents, school leadership, one visiting class, and optionally 1–2 **external guests** (a local engineer, a librarian, a parent working in tech) for Gold-tier evidence.

**Three weeks before (around S1)**
- [ ] Fix the date/slot with the school (before annual exams). Book the hall/lab, power and extension boards.
- [ ] Invite parents (paper + school app) with the photo opt-in reminder. Invite external guests through the school. Guests interact only in public and with adults present.
- [ ] Order certificate printing; prepare Expo Passports (stamp cards), Game Card templates, visitor slips, signage.

**One week before (S5)**
- [ ] Lock the game list. Copy all `.sb3` files to Expo devices and **test offline**. Keep a pen-drive backup of every game.
- [ ] Assign stations (1 device per child or pair), shift lists, greeter/guide roles.
- [ ] Print QR stickers to each child's **private, parent-only** portfolio link.
- [ ] Brief external guests: ask "How does it work?" and "What would you add?"; no photos of children; give Glow & Grow only.

**Roles**
| Role | Who | Job |
|---|---|---|
| Expo lead | Revonix lead facilitator | Welcome, timekeeping, guest hosting |
| Floor & tech | Co-facilitator / class teacher | Tech fixes, consent watch, visitor flow |
| Hosts | Half the class per shift | Station + 60-second pitch |
| Expo Guides (2–3 confident children per shift) | Rotating | Welcome visitors at the entrance, explain the Passport, tell the "our year" story |
| Stampers | Hosts | Stamp the visitor's Passport after they play |

**Minute-by-minute**
| Time | What happens |
|---|---|
| T–45 min | Adults set up: stations, games open, volume low, Game Cards + QR, slips, Passport table, consent sign, a "Our Year" wall with printed M1–M8 project screenshots (no faces) |
| 0:00–0:05 | Children arrive: huddle, Remember Ring, shifts |
| 0:05–0:10 | Station check: every host plays their game once; backups ready |
| 0:10–0:12 | Doors open. 1-minute welcome: "These 20 games were designed, coded and tested by Class 4. Collect 4 stamps, leave Glow & Grow slips, and ask the makers how their code works!" |
| 0:12–0:28 | **Shift 1** hosts (16 min). Shift 2 children are Expo Guides or play games |
| 0:28–0:29 | Bell: swap |
| 0:29–0:45 | **Shift 2** hosts (16 min) |
| 0:45–0:47 | Feedback round-up; 1 external guest gives a 1-minute reflection (optional) |
| 0:47–0:50 | Thanks, group cheer, shut-down routine. Certificates are given in S7, not at the Expo, so absentees aren't singled out |

**Safety & DPDP checks**
- Photos only of opted-in children, preferably screens and hands. No photos by external guests.
- No full names on screens, cards or signage; QR links are private.
- Visitors give no personal data. Passports and slips are anonymous.
- Cables taped, clear walkways, an adult always at the door.

**After the Expo**
- Count slips per station; adults add a slip for any child with none.
- Note external-audience explanations for Gold criteria.
- Store consented photos only in the approved folder.

## 9.12 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Child's plan is too big | Ambition | Cut to the core loop + 1 challenge; extras become "next time" in the reflection |
| Pair conflict | Unequal work | Split ownership: each owns a feature; record who built what |
| Game lags | Too many clones/sprites, huge costumes | Fewer clones, smaller bitmaps, use vector |
| Lost project | Not saved / saved on a different device | Save to the class folder every session (`capstone-v1`, `v2`…); keep a pen-drive backup |
| Child copied a whole online game | Misunderstanding of remixing | Kind conversation; return to the remix route: keep the idea, rebuild the code with your own new parts |
| Walkthrough nerves | Pressure | Child at the keyboard, friendly tone; "Show me" before "tell me"; allow the home language |
| Expo Wi-Fi down | — | All games run offline; TTS features shown on the hotspot laptop |
| Absent on Expo day | — | Mini-Expo for a younger class in S7 or M10 S1 (counts for Capstone Complete; Gold needs an external audience, so invite a staff member) |

---

---


# Month 10: March · Reflect & Level Up

| | |
|---|---|
| Month # | M10 |
| Calendar month | March |
| Theme | Reflection, a talking storybook in Hindi or a regional language, portfolio and a Class 5 preview |
| Sessions | **4** (light month) |
| Driving question | **"How have I grown, and what will I build next?"** |
| Project | **Talking Storybook: a short multi-page Scratch story that speaks and translates** |
| Badge | none new (portfolio, certification and Class 5 bridge) |

## 10.1 Learning outcomes
- Reflect honestly on the year using the portfolio, naming one strength and one goal.
- Build a 3-page storybook in Scratch using backdrops, `broadcast`, `say`, and the Text to Speech and Translate extensions in Hindi or the home language.
- Preview Class 5 skills and say what they are curious about.

## 10.2 Standards mapping
- **CBSE CT & AI (Class 4):** creating, sharing and reflecting on digital projects.
- **NCERT:** Language (storytelling, home languages); EVS (my learning journey).
- **CSTA 1B:** 1B-AP-17 describe choices; 1B-IC-20 compare how people's lives are improved by computing; 1B-AP-16 collaborate.
- **AI4K12:** Big Idea 3 (Learning) and 5 (Societal Impact): how translation tools learn from examples and can make mistakes.

## 10.3 Materials & tech
Scratch 3 with Text to Speech and Translate extensions (internet needed for these; offline fallback is recorded sound), headphones or a shared speaker, storyboard sheets (3 panels), Year Portfolio folder, Portfolio checklist, Class 5 preview cards, sticky notes.

## 10.4 Key vocabulary
**Portfolio**, **reflection**, **storyboard**, **broadcast** (a message between scenes), **translate**, **text to speech**, **goal**.

## 10.5 Session plans

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LE-C4-M10-S1** · My Year in Games | Review the portfolio and write a reflection | 0–5 Remember Ring (one block from each term); 5–10 Hook: "Time machine" game, guess which month a project is from; 10–25 Portfolio walk: open each saved `.sb3`, tick the checklist, choose a favourite; 25–40 Write: "I am proud of… I found hard… My next goal…" in the notebook; 40–47 Pair share; 47–50 Exit ticket | Support: sentence frames. Stretch: record a 30-second spoken reflection (opt-in only) | "My best project was ___ because ___." |
| **LE-C4-M10-S2** · Storybook Plan | Plan a 3-page story with a problem and an ending | 0–5 Remember Ring (broadcast, backdrops); 5–10 Hook: a folk tale told in Hindi, in 3 panels; 10–20 Teach: storyboard (beginning, middle, end) and how pages use `broadcast [next page]` and `switch backdrop`; 20–40 Guided: pairs draw the storyboard and set up backdrops and sprites; 40–47 Peer feedback; 47–50 Exit ticket | Support: 3-panel template with starter characters. Stretch: add a choice between two endings | "What is the problem in your story?" |
| **LE-C4-M10-S3** · The Talking Storybook | Make the story speak and translate | 0–5 Remember Ring; 5–10 Hook: hear a sprite read a line in English, then Hindi; 10–20 Teach: add Text to Speech and Translate; `speak (translate [Namaste] to (Hindi))`; 20–25 Digital citizenship: "Machines translate, people check", demo a translation that sounds odd, ask a native speaker; 25–45 Build: add speech to every page, check pronunciation with a family-language speaker; 45–50 Exit ticket | Support: one language, short sentences. Stretch: add a second language or a narrator sprite | "One word the computer got wrong, and how we knew." |
| **LE-C4-M10-S4** · Storybook Premiere + Level Up | Present the story and preview Class 5 | 0–5 Remember Ring; 5–10 Hook: premiere set-up with Glow and Grow notes; 10–30 Premiere: pairs show while others listen; 30–40 Class 5 preview: four stations (sprite-and-text projects, more AI, sensors, web basics) with 3-minute tasters; 40–47 Choose "I want to learn…" and certificates are handed out; 47–50 Closing circle | Support: show a shorter story. Stretch: present to a visiting Class 3 group | "Next year in Class 5, I want to learn ___." |

## 10.6 Monthly project brief + rubric
**Brief:** "Tell a short story in your home language that others can listen to and read."
**Must-haves:** 3 pages with `broadcast` or `switch backdrop`; at least one spoken line in Hindi or a regional language; a title and an ending.
**Nice-to-haves:** two languages, music, a choice-based ending.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Story does not move between pages | Pages change but speech is missing | 3 pages, speech and translation work | Smooth with choices or extra pages |
| **Concept use** (broadcast, extensions) | One block used | Uses broadcast or speech | Uses both, understands what each does | Explains how translation can be wrong and checks it |
| **Creativity / Design** | Unclear story | Story with weak ending | Clear beginning, middle, end in a local setting | Original, culturally rooted and engaging |
| **Process** | No storyboard | Storyboard not followed | Storyboard followed; checked pronunciation | Peer feedback used to improve the story |

## 10.7 Digital citizenship micro-lesson (S3, ~5 min plus demo): "Machines Translate, People Check"
Show a translation that is almost right. Ask a Hindi or home-language speaker to improve it. Takeaway: translation tools learn from examples and can miss meaning, tone and local words. Ask a person who knows the language before sharing.

## 10.8 Parent update (send after S4)
> This month your child looked back on a whole year of game building and made a **talking storybook** in Hindi or your home language. They also previewed what they will learn in Class 5. Please sit with them to listen to their story and tell them what you liked.

## 10.9 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Speech does not play | No internet or extension not added | Use the hotspot laptop or record a sound instead |
| Translation sounds odd | Tool limits | Let the child edit the words with a home speaker |
| Child cannot choose a goal | Feels unsure | Offer 3 goal cards: build, fix, share |
| Portfolio file missing | Not saved earlier | Rebuild one favourite project; note the rest as "not recovered" |

---

# Year-End: Explorer-4 Certification, Capstone Rubric, Portfolio and Bridge to Class 5

## Y.1 Explorer-4 certification levels
The certificate needs **≥75% attendance, ≥6 of 8 skill badges, a completed capstone and a portfolio** (see Class Overview). The tier shows depth.

| Tier | Evidence |
|---|---|
| **Bronze** | Meets the base requirements: ≥6 of 8 badges, capstone complete and playable, portfolio with at least 8 entries and reflections |
| **Silver** | Bronze plus: ≥7 badges, capstone passes the live modification at Proficient, and a clear explanation of how a game decides, remembers and repeats |
| **Gold** | Silver plus: all 8 badges, capstone Advanced in at least two criteria, an external-audience explanation at the Expo, and helped a peer debug or build (documented) |

Tiers describe growth, not rank. No percentages and no public leaderboard; each child gets the certificate in a quiet moment and their own written feedback.

## Y.2 Final capstone rubric (summary)
Four criteria at four levels (full rubric in 9.7).

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Core mechanic broken | Plays with notable gaps | Full loop, win and lose work | Polished, balanced, extra features working |
| **Concept use** | One concept used | Two concepts, some misuse | Loops, conditionals, sensing and a variable used correctly | Clones or custom blocks used purposefully and explained |
| **Creativity / Design** | Default look | Some theme | Clear theme and Indian context, fair difficulty | Original idea with tuned difficulty from playtest data |
| **Process** | No plan | Plan but little testing | Plan, tests, debugging, credit | Used feedback, documented changes, helped others |

## Y.3 Portfolio checklist
- [ ] Ten `.sb3` files saved (one per month; M10 storybook)
- [ ] A 30–60 s screen recording per project (no faces or voices without opt-in)
- [ ] A one-line reflection per month
- [ ] Badge card with all earned badges
- [ ] Capstone walkthrough note and credits sentence
- [ ] Glow and Grow notes saved
- [ ] The AI Trainer log (objects only) and the "Who could it get wrong?" note
- [ ] Parent sign-off for sharing, with private links only

## Y.4 Bridge to Class 5
Class 4 builds the base for **Class 5**: more advanced Scratch (clones, custom blocks, lists), connecting AI models to projects, and an introduction to sensors and simple electronics. Children carry forward: the portfolio, the habit of testing and debugging, and the belief that "I can build it, check it and improve it." A one-page **Bridge Card** goes home with the certificate, listing three practice ideas for the break (remix a favourite game; draw a new kolam with code; teach a family member a game).
