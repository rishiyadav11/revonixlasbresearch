# Class 3 · Story Explorers · Part B: Months 6–10 + Year-End

*Revonix Labs Explorer Level · Class 3 (ages 8–9) · "I can tell a story with code"*
*Part B of the Class 3 plan. Part A (`months-01-05.md`) has the Class Overview and Months 1–5. Follows `00-framework.md` v1 (October 2026).*

---

## How to read this file

- **Session length:** 50 minutes, 2 sessions a week. **Sessions in this file:** M6 = 8, M7 = 7, M8 = 8, M9 = 7, M10 = 4 (34 sessions).
- **Lesson IDs:** `LE-C3-M[month]-S[session]` (LE = Explorer level), matching Part A.
- **Split inside a session** (framework §3, Explorer): about 10 min instruction/demo, 17 min guided build, 15 min independent build, 8 min share/reflect. The 5-minute **Remember Ring** is part of the instruction time. Unplugged-first months (M8) shift the balance towards unplugged play.
- **Unplugged : screen** target for Class 3 is **40 : 60** across the year. In this half, M6 and M8 are unplugged-heavy, while M7 and M9 are screen-heavy because students are building and showing.
- **Pairs:** 1 device for every 2 students. Pairs keep fixed roles: the **Driver** has the mouse, the **Navigator** has the storyboard and reads the blocks aloud. They swap when the facilitator rings the bell, which happens at least once a session. The "swap bell" (a steel glass and spoon works) is a ritual all year.
- **Scratch:** Scratch 3 through Revonix Teacher Accounts, or **Scratch Desktop (offline)** on school machines. Block categories in use: Motion, Looks, Sound, Events, Control (`repeat`, `wait`). Coordinates (x/y) are **not taught** in Class 3. When students drag a sprite to a spot, Scratch fills the numbers into `go to x: y:` and `glide` blocks for them. We say *"Scratch remembers the spot for you; in Class 4 you'll learn the secret numbers."*
- **AI rule:** students use no chatbots and no generative AI tools. In M8, AI appears only through unplugged games and a **teacher-run** Quick, Draw! demo on the projector.

### Assumptions carried from Months 1–5 (hand-off from Part A)

At the start of November, students can:
- Open, save (File → Save to your computer, or the Teacher Account studio) and reopen a Scratch project. They can add and choose sprites and backdrops.
- Snap sequences of Motion, Looks and Sound blocks (`move`, `turn`, `glide`, `next costume`, `change size`, `say/think`, `start sound`, `play sound until done`) [M2].
- Start scripts with events: `when green flag clicked`, `when this sprite clicked`, `when [key] pressed` [M3].
- Time a two-character conversation with `say [] for () seconds` and `wait () seconds` [M3].
- Use `repeat ()` to make dances and animations loop [M5].
- Explain "algorithm = recipe", program the "teacher-robot", and follow grid paths unplugged [M1]. Read and make a binary bead bracelet [M4]. Remix a starter story [M4].
- Know the safe-device rules from M1: hands off other people's screens, ask before clicking a link, and the "Stop-Tell-Close" rule.

> **Badges (reused exactly from the Part A Class Overview).** Skill Badges this half: **M6 Storyboard Artist**, **M7 Folk-Tale Animator**, **M8 AI Explorer**. Term badges: **Showcase Star** (Dec) and **Capstone Complete** (Feb). M9 and M10 award no new Skill Badge. M9 is the catch-up window for any missed badge (see Year-End), and M10 gives a **Level Up** sticker that does not count toward certification. The year total is 8 Skill Badges (Robot Commander, Scene Maker, Chatterbox Director, Remix Ranger, Loop Dancer, Storyboard Artist, Folk-Tale Animator, AI Explorer).

---

# MONTH 6 · NOVEMBER · Stories in Scenes

| | |
|---|---|
| **Month #** | M6 (Core unit) |
| **Calendar** | November (Children's Day / Bal Diwas on 14 Nov falls this month) |
| **Theme** | Stories in Scenes: decomposition, storyboarding, backdrop switching |
| **Sessions** | 8 × 50 min |
| **Project** | A storyboard for a Panchatantra story, plus Scene 1 animated in Scratch |
| **Driving question** | *"How do storytellers cut a big story into small scenes, and how can a computer change the scene for us?"* |

### Month learning outcomes
Students will be able to:
1. **Decompose** a familiar folk tale into 3 scenes (beginning, middle, end), each with a place, characters and one main event.
2. **Draw a storyboard** of 3 panels that shows setting, characters and dialogue for each scene.
3. **Switch backdrops** with code (`switch backdrop to [ ]`, `next backdrop`) and **start sprite actions on a scene change** with `when backdrop switches to [ ]`.
4. **Reset a story** on the green flag so it starts the same way every time (show/hide, start position, first backdrop).
5. **Animate Scene 1** of their Panchatantra story with at least 2 characters, a timed conversation and one repeat-loop movement.

### Standards mapping
| Framework | Mapping |
|---|---|
| **CBSE CT&AI (2026-27), Preparatory** | **Decomposition**: break a story into scenes and a scene into characters and actions. **Algorithmic thinking**: ordered steps, a reset routine. **Pattern recognition**: every scene repeats the same "place, who, what happens" pattern. **Abstract thinking**: a storyboard is a simplified picture of the whole story. |
| **NCERT Class 3** | Maths *Maths Mela*, "Time Goes On" (before/after, ordering events in time). TWAU *Our Wondrous World*, "Plants and Animals Live Together" (animal characters, habitats as backdrops: river, forest, pond). Hindi/English reading: Panchatantra retelling. *Facilitators: check chapter names against the current NCERT edition each year.* |
| **NEP 2020 / NCF-SE 2023** | Preparatory stage: storytelling-based and art-integrated learning, Indian knowledge traditions (Panchatantra), and talking about the story in the home language. |
| **CSTA 1B** | 1B-AP-10 (sequences and events), **1B-AP-11 (decompose into subproblems)**, 1B-AP-15 (test and debug), 1B-AP-16 (driver/navigator roles), 1B-AP-17 (explain choices). |
| **AI4K12** | Not the focus this month. A light preview of Big Idea 2 (Representation): "a storyboard is a *representation* of the story." |
| **ISTE** | Creative Communicator, Computational Thinker. |

### Materials & tech
| Item | Ratio / detail | Approx. cost (INR) |
|---|---|---|
| Laptops/desktops with Scratch 3 (online via Teacher Account) **or** Scratch Desktop offline | 1 per 2 students | (school/existing) |
| **Revonix Panchatantra Sprite Pack** (`.sprite3` files: monkey, crocodile, lion, rabbit, tortoise, 2 geese, crow, jackal; plus backdrops: river bank, jamun tree, forest, well, pond, sky). Pre-load it on every machine. | 1 set per device | free (Revonix asset pack) |
| **Story Strip cards**: each Panchatantra story printed as 6 picture cards, shuffled, in an envelope | 1 envelope per pair, 4 stories | ₹150 printing per batch |
| **Storyboard sheet** (A4, 3 panels, each with "Where? Who? What happens? What do they say?" lines) | 2 per student (1 spare) | ₹40 |
| Sketch pens/crayons, glue sticks, scissors | 1 tray per 4 students | (existing) |
| "Scene Clapper": a cardboard film clapperboard the facilitator makes once | 1 | ₹50 |
| Swap bell (steel glass + spoon) | 1 | — |
| Projector/TV for demos | 1 | (existing) |

**Offline fallback:** Scratch Desktop installed from scratch.mit.edu/download, with the sprite pack on a USB stick. If there is no power or no devices: run S5–S6 as **paper-Scratch**. Pairs lay out printed block cards (Revonix block-card deck from M2) on their desk under a drawn backdrop, and the navigator "runs" the script by acting it out.

### Key vocabulary
| Word | Kid meaning | Hindi gloss (optional) |
|---|---|---|
| **Scene** | One part of a story that happens in one place | दृश्य (drishya) |
| **Storyboard** | Boxes of drawings that plan a story before we make it | कहानी-पट |
| **Decompose** | Break a big job into small parts | छोटे हिस्सों में बाँटना |
| **Backdrop** | The background picture on the Stage | पृष्ठभूमि |
| **Reset** | Put everything back to the start so the story plays the same every time | फिर से शुरू की तरह |
| **Setting** | Where and when a story happens | जगह |

### Session plans

---

#### LE-C3-M6-S1 · Stories Have Parts (Hook & Learn, unplugged)

**Objectives:** Students will be able to (1) put 6 picture cards of a Panchatantra story in order, and (2) group the cards into 3 scenes and name the place of each scene.

**Remember Ring (5 min):** thumbs up/down, then one child explains.
1. [1 week back, M5] "In your Diwali card, which block made the diya flicker again and again without you copying blocks?" *(repeat)*
2. [4 weeks back, M4/M5] "Our bead bracelet used only two colours of beads. What did the two colours stand for?" *(0 and 1, on and off)*
3. [12 weeks back, M3] "Two characters talk. How do we stop them speaking at the same time?" *(say for 2 seconds, and the other one waits 2 seconds)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | The 3 questions above. |
| 5–10 | Hook | The facilitator tells "The Monkey and the Crocodile" in 2 minutes, with voices. Then: "If we made this a film, would the whole film be in one place?" Children call out the places: jamun tree, river, crocodile's home. |
| 10–18 | Teach (unplugged) | **"Scene Cut" game.** The facilitator holds up the Scene Clapper. Each time the story moves to a new place, children clap once and shout "CUT!" The facilitator writes on the board: **Scene = Place + Who + What happens.** Model with Scene 1: jamun tree, monkey + crocodile, monkey gives jamuns. |
| 18–33 | Guided (pairs) | **Story Strip shuffle.** Each pair gets an envelope with 6 shuffled picture cards from one of 4 stories (Monkey & Crocodile, The Lion and the Clever Rabbit, The Tortoise and the Geese, The Blue Jackal). Steps: (a) put the cards in order, 6 min. (b) Draw 2 lines with chalk or a pencil to split them into 3 scenes, 4 min. (c) Write the place under each scene, 5 min. The facilitator walks around and asks "Why did you cut *here*?" |
| 33–43 | Independent | **Swap and check.** Pairs swap envelopes with a pair that has a different story and check each other's order. "Do you agree with their cuts? Could it be cut differently?" (More than one right answer is fine if the cut follows a change of place or event.) |
| 43–50 | Share/Reflect | 2 pairs read their 3 scenes aloud ("Scene 1 is at the ___, ___ and ___ are there, and ___ happens.") Exit ticket. |

**Differentiation:** *Support:* give 4 cards instead of 6, and a scene line already drawn after card 2. *Stretch:* "Add a 4th scene that is not in the story. What happens next?"

**Common misconceptions:**
- "Every card is a scene." A scene changes when the *place or big event* changes, not with every picture.
- "There is only one right way to cut." Accept any justified cut.

**Exit ticket (show on fingers):** "A story happens at a school, then a market, then the school again. How many scenes?" *(3, because returning to a place still counts as a new scene.)*

**Facilitator notes:** Pre-pack the envelopes and keep the stories mixed so neighbouring pairs have different ones. Say the line *"Big stories are made of small scenes, just like big programs are made of small scripts."* Keep the ordered card strips. Students will choose their project story from these in S2.

---

#### LE-C3-M6-S2 · Draw the Plan: Storyboards (Hook & Learn)

**Objectives:** Students will be able to (1) choose a Panchatantra story for their project, and (2) draw a 3-panel storyboard that shows where, who, what happens and one line of dialogue per scene.

**Remember Ring (5 min):**
1. [Last session] "What three things make a scene?" *(place, who, what happens)*
2. [M5] "In `repeat (4)`, what happens if we change 4 to 10?" *(the actions inside run 10 times)*
3. [M2] "An algorithm is like a ___?" *(recipe; steps in order)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator shows 3 frames from a well-known Indian animated short (a still storyboard from any Doordarshan-style cartoon, or a simple one the facilitator drew). "Film-makers draw *before* they film. Why?" Children answer: so they don't forget, to plan, so the team agrees. |
| 10–18 | Teach | The facilitator draws a storyboard for "The Thirsty Crow" live on the board in 3 panels: (1) hot day, crow flying, "I am so thirsty!" (2) Pot with little water, crow thinks "Hmm…" (3) Crow drops pebbles, water rises, drinks: "Thank you, pebbles!" Points out the 4 lines under each panel: **Where? Who? What happens? What do they say?** "Stick figures are fine. A storyboard is a plan, not a painting." |
| 18–35 | Guided | Pairs choose **one** story from the 4 (or "The Thirsty Crow"). Each student draws the storyboard on their **own** sheet, so both partners have a copy. They fill all 4 lines under each panel. The facilitator checks Panel 1 of every pair before they move to Panel 2. |
| 35–43 | Independent | **Make it yours:** add one change to the story. It could be a different ending, the story set in your city (crocodile in the Ganga at Varanasi, monkey on a tree at Lalbagh), or a new character. Mark the change with a star ★. |
| 43–50 | Share/Reflect | Pairs pin storyboards on the "Story Wall". Each child says their ★ change in one sentence. Exit ticket. |

**Differentiation:** *Support:* a storyboard sheet with the Where/Who already printed for the chosen story; the child draws and adds the dialogue only. *Stretch:* add a 4th panel, or add arrows showing which way characters move.

**Common misconceptions:**
- Spending all the time colouring Panel 1. Set a timer: about 5 min per panel.
- Dialogue that is too long. Rule: **one line, 8 words or fewer** (it has to fit in a say bubble).

**Exit ticket:** On a sticky note: "My story is ___. My ★ change is ___."

**Facilitator notes:** Photograph each storyboard (no faces, just the paper) for the portfolio. Partners must be on the same story. If they disagree, use "rock-paper-scissors, and the loser chooses the ★ change." Keep the sheets in a class folder; they are needed in S5–S7 and all of December.

---

#### LE-C3-M6-S3 · The Stage Changes Places: Backdrop Switching (Practice & Modify)

**Objectives:** Students will be able to (1) add 3 backdrops in the right order, (2) use `switch backdrop to [ ]` on the green flag and `next backdrop` on a click to move through scenes, and (3) explain why the first block resets the backdrop.

**Remember Ring (5 min):**
1. [M3] "Name the block that starts a script when you click a sprite." *(when this sprite clicked)*
2. [M2] "Where do we choose a new background picture?" *(Choose a Backdrop button, bottom right)*
3. [M1] "What is the Stop-Tell-Close rule?" *(Stop, tell an adult, close the window)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook (unplugged) | **"Human Stage" game.** Three children each hold up a backdrop picture (river, tree, forest) as a "stage curtain". One child is the "Stage" and follows commands: "switch backdrop to river!" (the river child steps forward) and "next backdrop!" (the next child in line steps forward). Ask: "What happens after the last one when we say next?" *(it goes back to the first)* |
| 10–18 | Teach (Use) | The facilitator demos on the projector. Click **Stage** (bottom right), then the Backdrops tab. Add 3 backdrops from the sprite pack and **drag them into story order**. Show the Stage script: `when green flag clicked` → `switch backdrop to [river bank v]`. Then add an "Arrow" sprite (from the library) with `when this sprite clicked` → `next backdrop`. Predict first, then run. |
| 18–35 | Guided (Modify) | Pairs open the **"Scene Switcher" starter** (3 backdrops in the wrong order, with an arrow sprite). Tasks: (1) fix the backdrop order to match their storyboard, (2) add the green-flag reset on the Stage, (3) make the arrow click go to the next scene, (4) **Bug hunt:** the starter has `switch backdrop to [forest]` under the green flag. "Why does the story start in the middle?" Fix it. |
| 35–43 | Independent | Add a **title backdrop** first (paint one with the Text tool: the story name), so the order is Title → Scene 1 → 2 → 3. Make the space key also move to the next scene: `when [space v] key pressed` → `next backdrop`. Swap bell at minute 39. |
| 43–50 | Share/Reflect | 2 pairs demo: green flag, then click, click, click. Class checks: "Does it always start on the title?" Exit ticket. |

**Differentiation:** *Support:* the starter already has the scripts; the pair only reorders backdrops and changes the dropdown. *Stretch:* add `wait (3) seconds` → `next backdrop` three times under the green flag so the story auto-plays like a slideshow, then compare "click to move" with "auto-play".

**Common misconceptions:**
- **Scripts on the wrong place.** Backdrop scripts can go on the Stage *or* a sprite, but children often look for them in the wrong spot. Teach "check what's highlighted bottom right."
- "`next backdrop` always goes to Scene 2." No, it goes to *whatever comes after the current one*, so the reset matters.
- Backdrop order is the order in the **Backdrops tab list**, not the order you added them.

**Exit ticket:** The facilitator shows a script: `when green flag clicked` → `switch backdrop to [Scene 3]`. "Which scene does the story start on?" Children hold up 1, 2 or 3 fingers. *(3)*

**Facilitator notes:** Delete the default white "backdrop1" in the demo. It confuses `next backdrop`. Script: *"The green flag is our 'Ready, steady…' Everything must go back to the start."*

---

#### LE-C3-M6-S4 · Characters Wait for Their Scene + Digital Citizenship: Kind Words Online (Practice & Modify)

**Objectives:** Students will be able to (1) use `when backdrop switches to [ ]` to make a sprite appear and act only in its scene, (2) use `show`/`hide` with a green-flag reset, and (3) explain how to give kind feedback on someone's work (digital citizenship).

**Remember Ring (5 min):**
1. [Last session] "Which block changes to a scene *by name*? Which one just goes to the following one?" *(switch backdrop to / next backdrop)*
2. [M3] "What does a `think` bubble look like compared with `say`?" *(cloud bubbles)*
3. [M1] "Before you click a link or 'Allow' on a computer, what do you do?" *(ask a grown-up)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Demo bug: the crocodile is already sitting on the jamun tree in the title screen. Children laugh. "How does an actor know when to walk on stage?" *(they wait for their scene)* |
| 10–17 | Teach | Demo on the crocodile sprite. `when green flag clicked` → `hide`. Then `when backdrop switches to [river bank v]` → `show` → `say [Hello, monkey friend!] for (2) seconds`. Predict, then run. Then show why the `hide` reset is needed: remove it and run twice. |
| 17–32 | Guided | In their Scene Switcher project, pairs add 2 characters. Each one hides on the green flag and shows on *its* scene. Each says one line from the storyboard. Checklist on the board: ☐ hides at start ☐ shows in its scene ☐ says its line. |
| 32–50 | **Digital citizenship micro-lesson (18 min): "Glow, Grow, and Kind Words Online"** (full plan in the Digital Citizenship section below). Ends with the exit ticket. |

**Differentiation:** *Support:* a printed "actor script" card to copy (3 blocks per sprite). *Stretch:* the character must *also* hide when the scene ends: `when backdrop switches to [jamun tree v]` → `hide`.

**Common misconceptions:**
- Putting `when backdrop switches to` on the Stage and expecting a *sprite* to move. The script must be on the sprite that acts.
- Thinking the sprite "remembers" to be hidden. Every run must reset.

**Exit ticket:** Think-pair-share: "Your friend's project has a bug. Say one kind Glow sentence and one helpful Grow sentence." Write the Grow on a sticky note.

**Facilitator notes:** Bal Diwas (14 Nov) is a natural hook for the kindness lesson if it falls this week. Keep the `when backdrop switches to` demo very slow; it is the hardest new block this month.

---

#### LE-C3-M6-S5 · Build Scene 1: Setting & Characters (Create)

**Objectives:** Students will be able to (1) start their own Panchatantra project from their storyboard with the correct backdrops and characters, and (2) set a start position for each character with a reset script.

**Remember Ring (5 min):**
1. [Last session] "Which block makes a character wait for its own scene?" *(when backdrop switches to)*
2. [M5] "Your dancer did 10 dance steps. Show with your hands how `repeat` wraps around blocks." *(hands make a C shape)*
3. [M2] "Which block makes a sprite slide smoothly to a spot?" *(glide)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | The facilitator raises the Scene Clapper: "Lights, camera, SCRATCH! Today we build the set for Scene 1." |
| 8–15 | Teach | Demo of the **start-position trick**. Drag the monkey to the tree. Click the Motion category and see that the `go to x: () y: ()` block has already filled in the spot. Drag it under `when green flag clicked`. "Scratch remembers the spot for you." Show the **reset recipe**: `when green flag clicked` → `go to x: y:` → `show` or `hide` → `switch costume to [ ]`. |
| 15–32 | Guided | New project, saved as `Firstname-Panchatantra` (first name only). (1) Add Title + 3 scene backdrops from the pack in storyboard order. (2) Add the Stage reset and a Next arrow (from S3). (3) Add the Scene 1 characters. (4) Give each character its reset recipe. The navigator reads the storyboard aloud; the driver builds. Swap bell at minute 24. |
| 32–44 | Independent | Personalise Scene 1. Use the Paint editor to add one thing from the ★ change (a sign saying "Varanasi Ghat", a kite, a mango). Change size so characters look right next to each other (`set size to ( ) %` in the reset). |
| 44–50 | Share/Reflect | "Green flag test": pairs click the green flag 3 times in a row. Do characters always start in the same place? Thumbs up/down. Exit ticket. Save! |

**Differentiation:** *Support:* a "Scene 1 kit" starter file with backdrops already loaded. *Stretch:* a title animation using `repeat (10)` → `change size by (5)` on a title sprite.

**Common misconceptions:**
- Expecting the `go to` block to update itself after moving the sprite again. The numbers are only filled in at the moment you *drag a new block out*. Drag a fresh one after moving.
- Using "File → New" by mistake and losing the work. Teach saving at the start of every session.

**Exit ticket:** "Point to the block in your project that makes your character start in the right place." The facilitator checks 5 random pairs.

**Facilitator notes:** File names: first name + story only. No surnames, no school name (DPDP habit). If online, projects stay **unshared** in the Teacher Account class studio. Back up `.sb3` files to the Revonix pen drive at the end of the session.

---

#### LE-C3-M6-S6 · Scene 1 Comes Alive + Mid-point Peer Check (Create)

**Objectives:** Students will be able to (1) animate a timed 2-character conversation in Scene 1 with `say for` and `wait`, (2) add one movement that uses `repeat`, and (3) give and use peer feedback.

**Remember Ring (5 min):**
1. [Last session] "What 4 things go in the reset recipe?" *(start spot, show/hide, costume, first backdrop)*
2. [M3] "Monkey says a line for 2 seconds. How long should the crocodile wait before replying?" *(2 seconds)*
3. [M4] "When we remixed the starter story in September, what did we have to say about the person who made it first?" *(give credit / say who made it)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | The facilitator plays a broken demo: the monkey and the crocodile talk over each other. "Who can direct these actors?" |
| 9–15 | Teach | **Conversation timing table** on the board: a two-column table (Monkey | Crocodile) with seconds down the side. Each `say for 2` takes 2 rows; the other character's column shows `wait 2`. Then the **repeat walk**: `repeat (10)` → `move (5) steps` → `next costume` → `wait (0.1) seconds`. |
| 15–30 | Guided | Pairs build the Scene 1 conversation from the storyboard: at least 2 lines each, taking turns. Add one repeat-loop movement (a swimming crocodile, a hopping rabbit, a flying crow). |
| 30–42 | Independent + **Peer check** | At minute 30, each pair joins another pair: a **"2 stars and a wish"** check using the card: ★ Does it start the same every time? ★ Can you read every line? ✎ Wish: one idea. Pairs then spend 7 minutes using the wish. |
| 42–50 | Share/Reflect | Two pairs say which wish they used and what changed. Exit ticket. Save and back up. |

**Differentiation:** *Support:* pre-made "talk-turn" block cards to copy. Allow 1 line each. *Stretch:* use `think` for a secret thought ("Hmm, I want the monkey's heart…") and `play sound until done` for an animal sound.

**Common misconceptions:**
- `say [ ]` (without seconds) leaves the bubble up forever. Use `say [ ] for ( ) seconds`, or follow it with `say [ ]` with an empty box.
- The `repeat` loop goes around *only* the blocks that should repeat. A `say` inside the loop repeats the line 10 times (the children find this funny, so use it as a deliberate bug hunt).

**Exit ticket:** On paper: "Fill the gap: Monkey `say [Come to my tree!] for (3) seconds`. Crocodile `wait ( ) seconds` then says his line." *(3)*

**Facilitator notes:** During the peer check, model the sentence starters loudly: "I really liked… / Have you thought about…?" Note in the observation journal which pairs need the timing table again in December.

---

#### LE-C3-M6-S7 · Polish & Link to the Next Scene (Polish)

**Objectives:** Students will be able to (1) finish Scene 1 so it plays without bugs, (2) connect Scene 1 to Scene 2 (the next backdrop appears and the first Scene 2 character arrives), and (3) use a debugging checklist.

**Remember Ring (5 min):**
1. [Last session] "Why did the line repeat 10 times in the bug hunt?" *(the say block was inside repeat)*
2. [M5] "Where should a `start sound` go so music plays while the dancer dances?" *(before the repeat, or in its own green-flag script)*
3. [M1] "In the teacher-robot game, what happened when you gave the steps in the wrong order?" *(the robot did the wrong thing; order matters)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | "Bug Hunters, assemble!" The facilitator hands out the **Story Bug Checklist** card: 1. Green flag 3 times, same start? 2. Characters only in their scene? 3. Lines readable (not too fast)? 4. Next arrow works? 5. Nobody talks over anybody? |
| 9–15 | Teach | Show 2 ways to move on to Scene 2: **by click** (the Next arrow, from S3) or **automatically** (the last character's script ends with `next backdrop`). Demo the automatic one on the crocodile: `…say [Hop on my back!] for (2) seconds` → `next backdrop`. |
| 15–30 | Guided | Pairs run the Bug Checklist on their own project and tick each line. Then they add a link to Scene 2: Scene 2's backdrop appears and **one** Scene 2 character shows and says its first line. (The rest of Scene 2 is December's work.) |
| 30–43 | Independent | Polish: add a sound on the title (`start sound`), adjust waits so lines can be read ("count 'one Panchatantra, two Panchatantra'" while the bubble shows), and add "Scene 1" text to the title backdrop if they want. |
| 43–50 | Share/Reflect | Self-assess with the **child-friendly rubric** (the 4 "I can" lines with 1–4 stars) before the gallery walk. Exit ticket. Save and back up. |

**Differentiation:** *Support:* the facilitator sits with the pair and does checklist item 1 together. Items 1–3 are enough. *Stretch:* add a transition effect on the scene change: `when backdrop switches to [river v]` → `set [ghost v] effect to (100)` → `repeat (10)` → `change [ghost v] effect by (-10)` (the character fades in).

**Common misconceptions:**
- "If it works once, it works." The green flag must be tested 3 times.
- Both the arrow *and* an automatic `next backdrop` firing means the story skips a scene. Choose one.

**Exit ticket:** "Which checklist item caught a bug in your project today?" Children hold up the number of fingers.

**Facilitator notes:** This is the last build session before the gallery walk. Pairs who are behind should get Scene 1 working, and the link to Scene 2 can wait until December. Print project screenshots (Stage only) for the gallery wall if devices will be scarce in S8.

---

#### LE-C3-M6-S8 · Gallery Walk: Glow & Grow, Badge Day (Showcase)

**Objectives:** Students will be able to (1) present their storyboard and Scene 1 in one minute, (2) give a Glow and a Grow to 2 other pairs, and (3) record a one-line reflection for the portfolio.

**Remember Ring (5 min):**
1. [M6] "Name the 3 parts of a scene." *(place, who, what happens)*
2. [M6] "Why do characters `hide` on the green flag?" *(so they only show in their own scene)*
3. [M2/M3, 12 weeks] "How do we make a sprite say something when we press the space key?" *(when space key pressed → say)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | "Today our class is a cinema hall. Every desk is a mini theatre." Rules: walk, look, play, then write. |
| 8–12 | Teach | Model a 1-minute presentation: "Our story is ___. Here's our storyboard. Scene 1 is at ___. Watch!" (green flag) "Our ★ change is ___." Model a Glow & Grow note. |
| 12–37 | Gallery walk | Half the pairs present while the other half walk (10 min), then they switch (10 min). Every walker leaves **1 Glow (yellow sticky) and 1 Grow (green sticky)** on at least 2 desks. The facilitator assesses with the rubric while walking (see below). 5 min buffer for the switch. |
| 37–45 | Reflect & portfolio | Pairs read their stickies. Each child completes the **portfolio slip**: "My Scene 1 shows ___. I'm proud of ___. Next time I'll ___." The facilitator screen-records a 30-second clip of each project (screen only) for the portfolio. |
| 45–50 | Badge ceremony | Award the **Storyboard Artist** badge stickers. Cheer, "Storyboard Artists!" Exit ticket: point to your favourite Glow. |

**Differentiation:** *Support:* children who are shy can let their partner speak, or just press the flag and point at the storyboard. *Stretch:* explain one script out loud: "This block makes…"

**Common misconceptions:** Grows that are unkind ("it's bad"). Redirect to "It would be even better if…"

**Exit ticket:** The portfolio slip (above).

**Facilitator notes:** Complete the rubric for every pair today. Projects that are not finished still get assessed at their current level; the badge criteria below matter, not perfection. Send the parent update tonight.

---

### Monthly project brief: "Panchatantra Storyboard + Scene 1"

**For students (read aloud):** *"You are a film director! Choose a Panchatantra story. Cut it into 3 scenes and draw your storyboard. Then build Scene 1 in Scratch: the right place, your characters, and their conversation. Add one ★ change that makes it yours. Your Scene 1 must start the same way every time you press the green flag."*

**Must-haves:** 3-panel storyboard (where/who/what/says), Title + 3 backdrops in order, ≥2 characters in Scene 1, a green-flag reset, a timed conversation (≥2 lines each), one `repeat` movement, a Next arrow or automatic scene change.

**Rubric (facilitator)**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Scene 1 does not play, or only part of it plays | Scene 1 plays but sometimes starts wrong (no reset) | Scene 1 plays the same every time; scene change works | Plays reliably; Scene 2 linked; no bugs on the checklist |
| **Concept use** (decomposition, backdrop switching, events) | Storyboard incomplete; one backdrop | 3 scenes planned; backdrops switch by click | Uses `switch backdrop to` reset, `next backdrop`, and `when backdrop switches to` correctly | Also uses repeat-based effects (fade-in, walk cycle) and can explain why each script is on its sprite |
| **Creativity / Design** | Copies the facilitator's demo | Own story with small changes | Clear ★ change, readable dialogue, matching characters and settings | Original twist (a new ending, a local setting) with design details (signs, sounds, sizes) |
| **Process** (storyboard → build, collaboration, debugging) | Builds without the storyboard; partner left out | Uses storyboard sometimes; swaps roles when reminded | Follows storyboard, swaps roles, uses the bug checklist | Uses peer wish to improve, helps another pair debug |

**Child-friendly "I can" stars (self-assessment, 1–4 ★):** I can cut a story into scenes. · I can make the backdrop change with code. · I can make my characters wait for their scene. · I can test my story 3 times with the green flag.

### Digital citizenship micro-lesson (18 min, in S4): "Glow, Grow and Kind Words Online"

**Big idea:** People made the projects we see on screens, and words online can hurt or help just as they do face to face.

1. **(4 min) Two-word cards.** The facilitator reads a pretend comment on a pretend Scratch project: "This is rubbish 👎". Children show a sad or happy face card. Then: "I love the crocodile's voice! Could the words stay a bit longer?" Ask: "Which one helps the maker do better? Which one just hurts?"
2. **(6 min) The Kindness Filter, "THINK" (Hindi poster: सोचो!).** Before you type or say something about someone's work: **T**rue? **H**elpful? **I**nspiring? **N**ecessary? **K**ind? Children sort 6 comment cards into "Send" or "Stop" baskets (e.g., "Your story is boring" → Stop; "The music was so fun!" → Send; "Ha ha your monkey looks like Ravi" → Stop, because it is about a *person* and not the work).
3. **(5 min) Role play.** Pairs practise changing a Stop comment into a Glow + Grow.
4. **(3 min) Rule for the year (said together):** *"On a screen or in a room, I talk about the work, not the person, and I'm always kind."* Tie it to Bal Diwas: "Children's Day is about every child feeling safe and happy, online too."

**Link to Scratch:** Revonix Class 3 projects stay unshared, so children won't see public comments, but this habit is what they will use when sharing in later classes.

### Skill Badge: **Storyboard Artist** (M6)
Earned when the student:
- ☐ Draws a 3-scene storyboard with place, characters and dialogue.
- ☐ Builds a project whose backdrops switch in the right order (by code, not by hand).
- ☐ Has at least one character that appears only in its scene (`when backdrop switches to` + show/hide).
- ☐ Shows the green-flag reset working 3 times in a row.
(All 4 are needed. Pairs earn it together, but each child must explain one item to the facilitator.)

### Parent update (send via the school diary / WhatsApp broadcast from the school)
> Namaste! In November, your child became a film director. They cut a Panchatantra story into 3 scenes, drew a storyboard, and built Scene 1 in Scratch, with backdrops that change through code. They earned the **Storyboard Artist** badge. Ask them at home: *"Which story did you choose, and what did you change to make it yours?"* In December they finish the full animated story and premiere it for families. Watch for the invitation!

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| `next backdrop` jumps to an unexpected scene | Check the order in the Backdrops tab and delete the blank "backdrop1". Make sure only one script is changing scenes. |
| Character visible on the title screen | Missing `hide` under `when green flag clicked` on that sprite. |
| Sprite pack missing on some machines | Keep a USB copy. Students can also paint a simple character in the Paint editor (circle + eyes is fine). |
| Scratch online is slow / login problems | Switch the whole class to Scratch Desktop offline for the month and collect `.sb3` files on a USB stick at the end of each session. |
| One partner dominates the mouse | Use the swap bell strictly (every 8–10 min). Navigators hold the storyboard and "approve" each block. |
| Children spend the whole session colouring backdrops | 5-minute timer for Paint. "Colouring is a Grow for later." |
| Child absent for S3/S4 | 10-minute catch-up with the "Scene Switcher" starter during S5's independent time, paired with a "buddy expert". |
| Hindi/regional-medium learners struggle to type dialogue | Allow dialogue in Hindi or the home language (Scratch accepts Devanagari and other scripts). Give a printed phrase bank to copy from. |

---

# MONTH 7 · DECEMBER · Panchatantra Premiere + Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 (Term 1 Showcase / Demo Day) |
| **Calendar** | December. Lines up with the school annual day; winter break begins late in the month. |
| **Theme** | Panchatantra Premiere: finish a 2–3 scene animated folk tale and premiere it for families |
| **Sessions** | 7 × 50 min. The premiere is S6, or it runs in the annual-day slot. |
| **Project** | Animated folk tale (Title + 3 scenes + The End), premiered to parents with live narration by the child |
| **Driving question** | *"How do we make our story so clear and fun that someone who has never heard it can enjoy it?"* |

### Month learning outcomes
Students will be able to:
1. **Complete** a 3-scene animated story where each character starts on cue with `when backdrop switches to`, and the whole story plays from one green flag (or with Next clicks).
2. **Show feelings** with costumes, effects and sounds (`switch costume to`, `change [color] effect`, `change size`), and reset them on the green flag.
3. **Test with an audience**: watch someone else watch the story, note the confusing moments, and fix at least one thing.
4. **Present** the story in a 1-minute introduction to a real audience, explaining one block they used.
5. **Keep private information private** in credits and at the premiere: first names only, and no school or home details on screen.

### Standards mapping
| Framework | Mapping |
|---|---|
| **CBSE CT&AI, Preparatory** | **Algorithmic thinking**: an ordered sequence of scenes and events across several sprites. **Decomposition**: scene → characters → scripts. **Pattern recognition**: the same "enter, speak, leave" pattern is reused in every scene. |
| **NCERT Class 3** | Maths "Time Goes On" (sequence of events, durations in seconds). TWAU, plants and animals chapters (animal habitats and behaviour in the story). Language: oral storytelling and expressive reading. *Check chapter titles against the current edition.* |
| **NEP 2020 / NCF-SE 2023** | Art-integrated and story-based learning, presenting to the community, and 360° HPC evidence (performance, peer and self assessment). |
| **CSTA 1B** | 1B-AP-10, 1B-AP-11, **1B-AP-13 (iterate using user feedback)**, **1B-AP-15 (test and debug)**, 1B-AP-16, **1B-AP-17 (explain choices in a presentation)**, 1B-NI-05 (protect personal information), 1B-IC-21 (credit others' work). |
| **AI4K12** | Not a focus this month. |
| **ISTE** | Creative Communicator, Digital Citizen. |

### Materials & tech
| Item | Ratio / detail | Approx. cost (INR) |
|---|---|---|
| Devices with Scratch 3 or Scratch Desktop; each pair's `firstname-Panchatantra.sb3` from M6 | 1 per pair | existing |
| Storyboards from M6 (class folder) | 1 per student | — |
| **Sound pack** (Revonix CC0 folk-music loops for flute, tabla and dholak, plus animal sounds), pre-loaded | per device | free |
| Wired headphones + splitters (from the year kit) | 1 per device | existing |
| "Audience Test" observation card | 1 per pair | ₹20 |
| **Premiere kit**: invitations/tickets the children design, "Now Showing" posters, Glow-note slips, certificates of participation, Showcase Star stickers, desk name cards (first names) | per class | ₹600–900 |
| Projector + speaker for the main screen, extension boards, 1 spare laptop | 1 set | existing, or about ₹1,500 to hire |

**Offline fallback:** Do all the work in Scratch Desktop. The day before the premiere, the facilitator **screen-records** every project (Windows Game Bar `Win+Alt+R`, or OBS). Then a power cut or a slow laptop can't spoil the show: play the recordings from one laptop or USB stick on the school TV.

### Key vocabulary
| Word | Kid meaning | Hindi gloss |
|---|---|---|
| **Costume** | A different look for the same sprite | पोशाक / रूप |
| **Effect** | A change in how a sprite looks (colour, ghost, size) | असर |
| **Premiere** | The first-ever show of a film for an audience | पहला शो |
| **Audience** | The people who watch | दर्शक |
| **Credits** | The list at the end that says who made the film | श्रेय |
| **Moral** | The lesson a story teaches | सीख |

### Session plans

---

#### LE-C3-M7-S1 · The Middle: Problems and Feelings (Hook & Learn)

**Objectives:** Students will be able to (1) build Scene 2 (the problem), with characters entering on cue, and (2) show a feeling by switching costumes or using a graphic effect.

**Remember Ring (5 min):**
1. [~1 wk, M6] "Which block makes a sprite act only when its scene arrives?" *(when backdrop switches to)*
2. [~4 wk, M5] "Your crocodile swims 10 times. Which Control block do you use?" *(repeat 10)*
3. [~12 wk, M4] "When we remix someone's starter project, what must we always do?" *(give credit to the maker: the Remix Ranger rule)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook (unplugged) | **"Freeze Faces" game.** The facilitator calls out feelings from the stories: "Crocodile is greedy!" "Monkey is scared!" "Rabbit is clever!" Children freeze with that face. Then ask: "In Scratch, how could the monkey *look* scared?" *(another costume, a colour change, a shake)* |
| 10–17 | Teach | Demo three feeling tricks on the monkey. (a) `switch costume to [monkey-scared v]`. (b) A shake: `repeat (6)` → `turn ↻ (10) degrees` → `wait (0.05) seconds` → `turn ↺ (10) degrees`. (c) "Angry red": `change [color v] effect by (25)`. Then add two items to the reset recipe: **switch to the normal costume** and **clear graphic effects**. |
| 17–34 | Guided | Pairs open their project and build **Scene 2** from the storyboard. Characters show on `when backdrop switches to [Scene 2 v]`, take turns speaking (use the timing table from M6), and show **one feeling** with a trick. The navigator ticks the Scene 2 boxes on the storyboard. Swap bell at minute 26. |
| 34–44 | Independent | Add a second feeling, or a sound for the problem moment (`play sound [Crocodile Snap v] until done`). |
| 44–50 | Share/Reflect | Three pairs show only their "feeling moment" and the class guesses the feeling. Exit ticket. Save and back up. |

**Differentiation:** *Support:* a "Feelings card" with the 3 tricks as block pictures to copy; Scene 2 can have just 1 line per character. *Stretch:* make two characters move together. The monkey rides on the crocodile's back, and both use `glide (2) secs to x: y:` with the same time.

**Common misconceptions:**
- Effects stay after the story ends. Without `clear graphic effects` in the reset, the monkey is still red on the next run.
- A `turn` with no turn back leaves the sprite tilted. Always turn back by the same amount.

**Exit ticket:** "Point to the block that makes a sprite look different without changing its picture." *(change effect)*

**Facilitator notes:** Pairs who did not link Scene 1 to Scene 2 in November start there (10 min, using the M6-S7 demo). Announce the premiere date today and write it on the board and in the diaries.

---

#### LE-C3-M7-S2 · The End: Morals and Credits (Practice & Modify)

**Objectives:** Students will be able to (1) build Scene 3, the ending, with the moral of the story, and (2) make an animated "The End" credits screen that lists first names and credits the borrowed characters and music.

**Remember Ring (5 min):**
1. [last session] "Which block puts the sprite back to its normal colour?" *(clear graphic effects)*
2. [~1 wk, M6] "Name one item on the Story Bug Checklist." *(starts the same 3 times / characters only in their scene / lines readable / Next works / nobody talks over anyone)*
3. [~12 wk, M3] "How do we make a sprite *think* instead of *say*?" *(the think block, with a cloud bubble)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | "What is the *moral* (सीख) of your story?" Pairs whisper it to each other. The moral will appear in Scene 3, either spoken by a character or written on the backdrop. |
| 9–15 | Teach | Demo a **credits scroll**. Paint a "Credits" sprite with the Text tool: "Made by Asha & Kabir · Characters: Revonix Panchatantra Pack · Music: Revonix Sound Pack". Script: `when backdrop switches to [The End v]` → `show` → `go to x: y:` (drag the sprite to the bottom first so Scratch fills in the spot) → `glide (5) secs to x: y:` (the top spot). *"Credits say who made the film and who made the things we borrowed."* |
| 15–32 | Guided | Pairs build **Scene 3**, with the ending and the moral line. They add a final backdrop, "The End", and the credits sprite (first names only). The credits sprite hides on the green flag. |
| 32–44 | Independent | Make the ending memorable with a celebration dance (`repeat`), a final sound, or a fade-out: `repeat (10)` → `change [ghost v] effect by (10)`. |
| 44–50 | Share/Reflect | Pairs read their moral aloud: "Our story teaches…". Exit ticket. |

**Differentiation:** *Support:* a ready-made credits sprite where the pair only changes the names. *Stretch:* credits and moral in two languages (English plus Hindi or the home language).

**Common misconceptions:**
- "Credits are only for famous people." Everyone who made something gets credit, including the Revonix artists and the Scratch library.
- Writing a full name or the school name in the credits. First names only. S3 links this back to M1's "Private Treasure".

**Exit ticket:** Thumbs up or down: "Can a credits screen say 'Made by Asha, 14 Gandhi Road, Pune'?" *(Thumbs down. A home address is private treasure.)*

**Facilitator notes:** Check every credits sprite before the premiere. It is the main privacy risk in this project.

---

#### LE-C3-M7-S3 · Sound Studio + Digital Citizenship: "Treasure Check before the Premiere" (Practice & Modify)

**Objectives:** Students will be able to (1) add background music that matches each scene's mood, and (2) check their own project, and the premiere plan, for private information.

**Remember Ring (5 min):**
1. [last session] "Who gets named in the credits?" *(everyone who made something, first names only)*
2. [~4 wk, M5] "In the festival card, the music stopped before the dance ended. How did we fix it?" *(longer music, or play the sound inside the repeat)*
3. [~12 wk, M2/M3] "Which block makes a sprite grow a little at a time?" *(change size by)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | Play the same Scene 2 twice, first with happy flute music and then with "danger" drums. Ask which fits. "Music tells the audience how to feel." |
| 9–14 | Teach | Demo one Stage music script per scene: `when backdrop switches to [Scene 2 v]` → `stop all sounds` → `start sound [Tabla Danger v]`. Explain why `stop all sounds` comes first: it stops the old music. |
| 14–30 | Guided | Pairs add mood music to each scene, plus 1–2 sound effects. Headphones on; if there are none, keep volume low (the "volume 2 rule"). Swap bell at minute 22. |
| 30–48 | **Digital citizenship micro-lesson (18 min): "Treasure Check before the Premiere"** | Full plan below. It ends with each pair reviewing their own credits screen. |
| 48–50 | Exit ticket | See below. Save and back up. |

**Differentiation:** *Support:* music is already in the Stage's Sounds tab, and the pair only matches each sound to a scene. *Stretch:* `set volume to (40) %` while characters speak, then `set volume to (100) %` afterwards.

**Common misconceptions:**
- `start sound` versus `play sound until done`. `start sound` lets the script keep going while the music plays; `play sound until done` makes the script wait until the sound ends.
- The Scratch **Record** button. We do **not** record children's voices in projects (Part A's rule). Children narrate *live* at the premiere instead.

**Exit ticket:** Each child sorts 3 cards into a "Treasure" or "OK" envelope: *my favourite colour*, *my mother's phone number*, *my school name with my photo*.

**Facilitator notes:** Frame the no-recording rule positively: "Your real voice is special, so we'll save it for the live premiere!" If a child has already recorded their voice, delete the sound together and explain why.

---

#### LE-C3-M7-S4 · Audience Test: Can a Stranger Follow Our Story? (Create)

**Objectives:** Students will be able to (1) run the full story without bugs, (2) watch another pair watch it and note the confusing moments, and (3) fix at least one thing based on the audience's feedback.

**Remember Ring (5 min):**
1. [last session] "Why do we put `stop all sounds` before new music?" *(so two songs don't play together)*
2. [~1 wk, M6] "What should happen when you press the green flag 3 times?" *(the same start every time)*
3. [~12 wk, M4] "On our bead bracelet, what did a dark bead and a light bead stand for?" *(1 and 0, on and off)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | "Film-makers show their film to a small group *before* the big premiere. It's called a test screening. Today you are a test audience!" |
| 9–14 | Teach | Model the **Audience Test card** with the facilitator's own project. The tester watches *silently*. The maker watches only the tester's face and ticks: 😃 laughed / 😕 confused / 😴 bored / 🙈 couldn't read in time. Afterwards the tester answers: "What was the story about?" and "What was your favourite part?" |
| 14–20 | Guided | Pairs run their own story once from the green flag and go through the Story Bug Checklist. |
| 20–34 | Independent: Audience Test | Pair A tests B, then B tests A: 6 min each, plus 2 min to switch. Makers fill in the card. |
| 34–46 | Guided fix | Each pair picks **one** 😕 or 🙈 moment and fixes it: a longer wait, a clearer line, or a missing scene change. The facilitator circulates and asks, "What did your tester say? What will you change?" |
| 46–50 | Share/Reflect | Three pairs complete the sentence: "Our tester said ___, so we changed ___." Exit ticket. |

**Differentiation:** *Support:* the facilitator tests unfinished projects, on the finished scenes only. *Stretch:* test with a second pair and see if the same problem appears twice.

**Common misconceptions:**
- "My tester didn't get it, so the tester is wrong." The audience is always right about *what they felt*. Our job is to make it clearer.
- Explaining the story *during* the test. Makers stay silent, hands on lips, until it ends.

**Exit ticket:** On the Audience Test card: "The one thing we fixed today: ___."

**Facilitator notes:** Testers should come from a pair with a different story. Keep the cards as evidence for the Process criterion. Today, assign each child a **premiere job**: Narrator (introduces the film), Button-Presser (green flag and Next), or Explainer (says the one-block line). Both partners must speak.

---

#### LE-C3-M7-S5 · Final Polish + Premiere Rehearsal (Polish)

**Objectives:** Students will be able to (1) finish every must-have on the Premiere Checklist, and (2) rehearse a 1-minute introduction that gives the story's name, its moral and one block they used.

**Remember Ring (5 min):**
1. [last session] "What does a test audience help us find?" *(the confusing or boring parts)*
2. [~1 wk, M6] "What is a storyboard for?" *(planning the story before building it)*
3. [~12 wk, M3] "Which block starts a script when a key is pressed?" *(when [ ] key pressed)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | Countdown poster: "Premiere in __ days!" Children add their story title to the "Now Showing" poster. |
| 8–13 | Teach | Model the **3-sentence intro**: (1) "Namaste! Our film is ___, a Panchatantra story." (2) "It teaches us ___." (3) "One block we used is ___. It makes ___. Please watch!" |
| 13–30 | Guided | Pairs work through the **Premiere Checklist**: ☐ Title ☐ 3 scenes ☐ The End + credits (first names) ☐ reset works 3 times ☐ music for each scene ☐ one feeling trick ☐ one audience-test fix. They fill any gaps. |
| 30–44 | Rehearsal | Pairs rehearse their intro twice, once to a facilitator and once to another pair. Then a dress rehearsal: the Narrator stands and speaks while the Button-Presser runs the story. |
| 44–50 | Share/Reflect | The facilitator copies the final `.sb3` files to the USB stick. Children draw their **premiere ticket** to take home as an invitation. Exit ticket. |

**Differentiation:** *Support:* a printed intro card, with the blanks filled in during the session, that the child can read from. *Stretch:* add a one-line animal fun fact from TWAU, for example "Crocodiles can't chew, they swallow!"

**Common misconceptions:** "We need to add more things." No new features today. Polishing means making what already exists work perfectly.

**Exit ticket:** At the door, each child tells the facilitator which block they will explain at the premiere.

**Facilitator notes:** After the session, screen-record every project full-screen (30–90 s). These are the backup and the portfolio video. Check the consent register: only children on the opt-in list may appear in photos. Put a green dot on the name card of each child who must not be photographed, so that volunteers know.

---

#### LE-C3-M7-S6 · ⭐ PANCHATANTRA PREMIERE: Term 1 Showcase (Showcase)

**Objectives:** Students will be able to (1) present their animated folk tale to a family audience, and (2) answer one question about how their story works.

**Remember Ring (5 min, before guests arrive; quick-fire, standing):**
1. "What do you say first in your intro?" *(Namaste! Our film is…)*
2. "If the laptop freezes, what do we do?" *(Stay calm and tell the facilitator, who plays the backup video.)*
3. [~4 wk, M5/M6] "If someone asks you to show one block, which Control block could you point to?" *(repeat / wait)*

**Flow (50 min, in-class version; the full event run-sheet follows the session plans):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring + places | Children go to their "theatre desks". |
| 5–10 | Welcome | Two child hosts welcome families. The facilitator spends 2 minutes on what Class 3 learnt this term: sequence, events, repeat, scenes. |
| 10–40 | Premiere rounds | Families walk between desks in 3 rounds of 9 minutes, with 3 minutes for changeovers. At each desk the pair gives the intro, plays the film and answers one question. Families leave a **Glow note** for every film they watch. If time allows, 3–4 pairs also present on the main screen. |
| 40–47 | Showcase Star ceremony | Every presenter receives the **Showcase Star** badge, and each pair gets its own round of applause. |
| 47–50 | Reflect | Children hold up their favourite Glow note. Exit ticket. |

**Differentiation:** *Support:* shy children can be the Button-Presser and say one sentence, with a facilitator close by. *Stretch:* pairs with Advanced projects present on the main screen or at school assembly. This counts as an external audience toward Gold.

**Common misconceptions:** None to correct today, because this is a performance. Watch for children who feel their film is "not as good" as others, and make sure every pair gets Glow notes.

**Exit ticket:** Each child says one feeling word aloud.

**Facilitator notes:** Follow the **Showcase Run-Sheet** below. If the school annual day replaces this session, use S6 as an extra polish session and hold the premiere on the annual day.

---

#### LE-C3-M7-S7 · Behind the Scenes: Reflection, Portfolio, Badges (Reflect)

**Objectives:** Students will be able to (1) reflect on Term 1 using their Glow notes, (2) complete the folk-tale portfolio entry, and (3) set one goal for Term 2.

**Remember Ring (5 min):** *Term 1 Remix quiz*:
1. [M1] "In program-your-teacher, who was the robot and who was the programmer?" *(the teacher was the robot; the children gave the instructions)*
2. [M3] "How do we make two characters take turns talking?" *(say for + wait)*
3. [M5] "What does `repeat` save us from doing?" *(copying the same blocks again and again)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator reads out 5 anonymous Glow notes from families. "How did that feel?" |
| 10–15 | Teach | Introduce the **Term 1 Reflection page** in the design notebook (draw and write): "My favourite premiere moment / Something I learnt / Something hard that I did anyway / In Term 2 I want to…" |
| 15–30 | Guided | Children complete the reflection page. Pairs watch their premiere recording and choose the **best 10 seconds** to show at home. |
| 30–42 | Independent: "Director's Cut" | Optional fun build: `File → Save a copy`, then add a **blooper** to the copy. The crocodile sneezes (a sound and a shake), or the monkey falls off the tree (`repeat` + `change y by`; use the block as it is, without teaching coordinates). Unfinished children finish their portfolio entry instead. |
| 42–50 | Badges + break | Award the **Folk-Tale Animator** badge (criteria below). Hand out the optional winter-break "Story Spotter" sheet: find 3 places in daily life where a computer follows steps, such as a railway ticket machine, an ATM or a TV ad. Exit ticket. |

**Differentiation:** *Support:* reflection frames with picture choices (😃 😐 😟), and a helper can scribe. *Stretch:* write the moral in two languages for the portfolio cover.

**Common misconceptions:** "Reflection is extra." It isn't: the portfolio is what parents, next year's teacher and the certificate all look at.

**Exit ticket:** "My Term 2 goal is ___." Children write it on a star cut-out for the class wall.

**Facilitator notes:** Complete the M7 rubric for each pair and the mid-year skills radar (CT, Coding, Design, Communication) for each child. Use the audience-test card and the reflection page as HPC evidence.

---

### Monthly project brief: "Panchatantra Premiere"

**For students:** *"Finish your Panchatantra film! It needs a title, 3 scenes and The End. Your characters show their feelings, your music matches each scene, and your credits say who made it (first names only). Test it on an audience, fix one thing, and premiere it for your family!"*

**Must-haves:**
- Title, 3 scenes and The End.
- A reset that works 3 times in a row.
- Every character enters on its scene cue.
- At least 1 feeling trick.
- Music for each scene, with `stop all sounds` first.
- Credits with first names and credit for the assets.
- At least 1 fix from the audience test.
- A 1-minute live intro.

**Rubric (facilitator)**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Story stops or jumps; fewer than 2 scenes work | 2–3 scenes work, with timing or overlap bugs | All scenes play in order, reset works, no overlaps | Plays perfectly from one green flag, with smooth transitions (fades, music changes) |
| **Concept use** (sequence, events, repeat, backdrop cues) | Mostly single blocks; scenes changed by hand | Scene cues used for some sprites | Scene cues for every sprite, `repeat` for movement, effects reset | Combines repeat, effects and timing creatively, and explains why each script starts where it does |
| **Creativity / Design** | Story retold with no changes | Small personal touches | Clear ★ change, feelings shown, music fits the mood | Original twist, consistent visual style, bilingual or fun-fact extras |
| **Process** (testing, feedback, collaboration, presenting) | No testing; one partner does everything | Tested once; intro read with help | Audience test done, one fix made, both partners present | Several fixes from feedback, confident intro with a clear block explanation, helps other pairs |

**Child-friendly "I can" stars (1–4 ⭐):** I can finish a story with a beginning, middle and end. · I can show a feeling with code. · I can test my story on a friend and fix it. · I can tell an audience about my story.

### Digital citizenship micro-lesson (18 min, in S3): "Treasure Check before the Premiere"

**Big idea (spirals M1's "My Private Treasure"):** A premiere is a public event. Our films can show our *work*, but never our *treasure*.

1. **(3 min) Treasure Box returns.** Bring out the M1 "Private Treasure" box and ask: "Who remembers what lives in here?" *(full name, address, school name, phone, photo, password)*
2. **(7 min) "Premiere or Treasure?" sort.** Pairs sort 10 cards into **OK on screen** or **Treasure Box**:
   - **OK on screen:** first name in the credits ✔, the story's moral ✔, my favourite animal ✔, a drawing I made ✔.
   - **Treasure Box:** full name + school ✗, home address ✗, Papa's phone number ✗, a photo of me in uniform ✗, the OTP on Mummy's phone ✗ ("Never tell anyone an OTP, not even someone who says they're from the bank."), the address of my birthday party ✗.
3. **(5 min) Credits check.** Pairs open their own credits sprite and ask "Is there any treasure here?", then fix it. Next, discuss photos: "Some families say yes to photos at the premiere, some say no. Both are right. We respect a 'no'."
4. **(3 min) Class rule, said together:** *"My work can be famous. My treasure stays in the box."*

### Skill Badge: **Folk-Tale Animator** (M7)
*Part A criterion:* the child premieres a 2–3 scene animated folk tale that runs start to finish. The facilitator checks:
- ☐ Title, scenes and The End play in order from the green flag (or with Next clicks), without the facilitator's help.
- ☐ Every character uses a scene cue (`when backdrop switches to`) and resets on the green flag.
- ☐ The child presents the film at the premiere (or presents the recording afterwards, if they were absent) and names one block they used.

**Term badge: Showcase Star (Dec).** Earned by presenting at the premiere, either live or through a recorded intro if the child was genuinely absent.

### Parent update
> Thank you for coming to our **Panchatantra Premiere**! Your child built a 3-scene animated folk tale in Scratch. Characters enter on cue, show feelings through code, and each scene has its own music. The class also tested their films on classmates before the show. They earned the **Folk-Tale Animator** and **Showcase Star** badges. Ask them: *"What did your test audience tell you, and what did you fix?"* Over the break, try the optional "Story Spotter" sheet together. In January we start a playful, mostly screen-free unit on **how machines learn**.

### Showcase Run-Sheet: Panchatantra Premiere (Term 1 Showcase)

**Format:** a 75-minute family event, held in school hours or on the annual day. Up to 20 children (10 pairs) and about 30–40 family members. Adults: the lead facilitator, a co-facilitator or the class teacher, and 1–2 volunteers (senior Revonix students or parents, none of them photographing).

**Countdown checklist**
| When | Task | Owner |
|---|---|---|
| T-14 days | Fix the date and room with the school. Invitations (the children's drawn tickets) go home by S5 at the latest. Confirm photo/video opt-ins from the consent register. | Lead facilitator |
| T-7 days | Book the projector, speaker and extension boards. Test the school Wi-Fi, or plan to run fully offline. | Co-facilitator |
| T-3 days | Collect all final `.sb3` files. **Screen-record every project** as a backup MP4 and copy the recordings to 2 USB sticks and 1 laptop. | Lead |
| T-2 days | Print the "Now Showing" posters, Glow slips, certificates, Showcase Star stickers and desk name cards (first names; green dot = no photo). | Co-facilitator |
| T-1 day | Run every project on the laptop it will play from. Set up the desks as "mini theatres" (laptop, storyboard, poster) and set up the main screen. | Both |
| Day, 45 min before | Laptops charged and plugged in, projects open at the title screen, volume checked. Remember Ring with the children. | Both |

**Event timeline (75 min)**
| Time | Item | Notes |
|---|---|---|
| 0:00–0:05 | Families arrive and sit | Volunteers hand out Glow slips and pencils. Soft folk music plays. |
| 0:05–0:10 | Welcome from 2 child hosts and the facilitator | Facilitator (2 min): "This term your children learnt to give a computer instructions in order, start them with events, repeat actions and cut stories into scenes." **No marks, no ranking.** |
| 0:10–0:25 | Main-screen premieres (5 pairs × 3 min) | A 1-min intro and a ~2-min film. Choose pairs that show a range of stories, not just the "best" ones. |
| 0:25–0:55 | Gallery "Theatre Walk" | Families visit desks in 3 rounds of 9 min, with a bell between rounds. At each desk: intro, film, and one family question ("Show me one block!"). Families leave a Glow note. |
| 0:55–1:05 | Main-screen premieres, remaining pairs | 2 min each, or a highlights reel made from the backup videos. Every child's film must be seen by somebody. |
| 1:05–1:12 | Showcase Star ceremony | Call each pair by first name and story title. Each child gets a sticker and a participation certificate. |
| 1:12–1:15 | Thank you and what's next | "In January: how do machines learn? Lots of games and very little screen." Remind families that portfolios are private and shared with parents only by link. |

**Contingencies:**
- **Laptop crash:** play the backup MP4 while the child narrates live.
- **Power cut:** switch to "storyboard theatre". Children act out their story with the printed storyboards and paper puppets, 5 minutes each.
- **Absent child:** the partner presents and names the absent child's work. The absent child presents the recording later to earn the badge.
- **A family member wants to film:** point politely to the photo policy. Revonix shares approved media later, through the private link only.

**Privacy rules for the day:**
- First names only on screens and posters.
- No photos of any child whose name card has a green dot.
- Revonix posts nothing publicly without separate written consent.
- Visitors do not touch the devices.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Two songs play at once | Add `stop all sounds` before `start sound` in the scene's music script. |
| Scene 3 music plays during Scene 2 | The music script is cued to the wrong backdrop; check the dropdown. |
| Credits sprite shows during the story | Add `hide` under the green flag on the credits sprite. |
| A character is still coloured or ghosted after a run | Add `clear graphic effects` and `show` to the reset. |
| Partners fall out over the story | Go back to fixed roles and give each partner a scene to direct ("Asha directs Scene 2, Kabir directs Scene 3"). |
| The premiere date moves because of an annual-day clash | Use S6 as a polish buffer and hold the premiere whenever the school slot is. The run-sheet still works. |
| A project file is corrupted on the day | Use the S5 USB copy; that is why files are collected in S5. |
| A family member compares children ("Why is hers better?") | Say: "Every child here learnt to plan, code and present. Each film shows *that child's* growth." |

---

# MONTH 8 · JANUARY · How Machines Learn (Unplugged AI)

| | |
|---|---|
| **Month #** | M8 (Capstone build month in the framework; for Class 3, the AI strand plus a short Scratch story) |
| **Calendar** | January (school reopens after winter break; Lohri, Makar Sankranti, Pongal, Bihu mid-month; Republic Day 26 Jan) |
| **Theme** | How Machines Learn: human vs machine senses, "learning from examples" fruit-sorting game, teacher-led Quick, Draw! demo, "never share secrets with apps" |
| **Sessions** | 8 × 50 min (about 60% unplugged this month) |
| **Project** | "How a Robot Learns" AI poster + "Robot Helper" Scratch story |
| **Driving question** | *"How can a machine learn to tell a mango from a banana, and why does it sometimes get it wrong?"* |

> **AI safety rule for this month (non-negotiable):** children use **no** AI tools themselves. There are no chatbots, image generators, voice assistants or accounts. The only AI tool shown is **Quick, Draw!** (quickdraw.withgoogle.com), and **the facilitator draws** on the projector. Quick, Draw! drawings go into a public dataset, so children do not draw on it themselves. All "learning" happens through unplugged games. Language: say *"the computer guesses"* and *"the program learned from examples"*. Avoid *"the AI thinks / feels / knows"*.

### Month learning outcomes
Students will be able to:
1. **Identify** everyday machines that use AI and some that don't (a fan vs a voice assistant), using the test "Does it learn from examples to make guesses?"
2. **Compare** human senses with machine "senses" (camera, microphone, touchscreen, keyboard), and explain that a computer only gets numbers from its sensors.
3. **Explain**, using the fruit-sorting game, that a machine can **learn from examples** and then **guess** about new things.
4. **Show** that AI can be **wrong**, especially when its examples are missing or unfair (for example, it only saw yellow mangoes), and suggest better examples.
5. **Apply** the rule "never share secrets with apps", and **build** a "Robot Helper" Scratch story that shows a robot learning from examples and fixing a wrong guess.

### Standards mapping
| Framework | Mapping |
|---|---|
| **CBSE CT&AI, Preparatory** | **Pattern recognition**: finding what the examples have in common (colour, shape, size). **Abstract thinking**: describing a fruit by its features. **Decomposition**: guessing step by step. Awareness of how computers take in information (input → process → output). Note: CBSE formally starts AI in Class 6, so this unit is an *awareness* bridge and stays unplugged, as the CBSE Preparatory approach asks. |
| **NCERT Class 3** | TWAU "Food We Eat" (fruits and vegetables, local produce) and "Getting to Know Plants" (features: colour, shape, leaves). Maths "Fun with Shapes" and data sorting/tallying (counting right and wrong guesses). *Check chapter titles against the current edition.* |
| **NEP 2020 / NCF-SE 2023** | Experiential, play-based learning; awareness of emerging technology; ethics and values (fairness, honesty). |
| **CSTA 1B** | 1B-CS-01 (how devices take in and output information), **1B-DA-06/07 (organise data; use data to make predictions)**, **1B-NI-05 (protect personal information)**, **1B-IC-18 (how computing changes daily life)**, 1B-IC-20 (seek diverse perspectives: whose examples are missing?), 1B-AP-10 (Robot Helper story). |
| **AI4K12** | **Big Idea 1 Perception** (sensors vs senses), **Big Idea 2 Representation** (features), **Big Idea 3 Learning** (examples → model → guess), **Big Idea 5 Societal Impact** (wrong or unfair guesses, privacy). |
| **UNESCO AI CFS** | "Understand" level: human-centred mindset (people make AI and choose its examples), ethics of AI (fairness, privacy). |
| **ISTE** | Knowledge Constructor, Digital Citizen, Computational Thinker. |

### Materials & tech
| Item | Ratio / detail | Approx. cost (INR) |
|---|---|---|
| **Fruit card deck** (60 laminated A6 photo cards of Indian fruits in many varieties: yellow Alphonso mango, green raw kairi, red-green Totapuri, small Safeda, Robusta and red bananas, Elaichi bananas, green and red apples, guava, chikoo, jamun, orange, mosambi, papaya, plus 6 "tricky" cards such as a mango-shaped soap, a toy banana and a mango drawing) | 1 deck per 4 students (5 decks) | ₹1,200 printing + lamination |
| Real fruit for S3 (optional): 2 mangoes or bananas of different colours, 1 guava, 1 orange | 1 set | ₹150 |
| **Sense Station props**: blindfold (dupatta), small bell, a box with mystery objects, a torch, a calculator, an old mouse, a webcam picture card, a microphone picture card | 1 set | ₹200 |
| "Robot Brain" basket + "Mango / Not Mango" label mats | 5 sets | ₹250 |
| **AI poster** sheets (A3 chart paper), sketch pens, magazine cut-outs | 1 per pair | ₹300 |
| Projector + internet for the **facilitator-only** Quick, Draw! demo | 1 | existing |
| Devices with Scratch / Scratch Desktop; **Revonix "Robot Helper" sprite pack** (robot sprite with 3 costumes, fruit sprites, sabzi-mandi and kitchen backdrops) | 1 per pair | free (asset pack) |
| Exit-ticket picture slips | 20 per session | ₹100 |

**Offline fallback:** Every activity except the Quick, Draw! demo is unplugged or runs in Scratch Desktop. If there is no internet, show the facilitator's **pre-recorded screen video** of the Quick, Draw! demo (made in advance; no children's drawings or voices in it). If that isn't possible either, play "Human Quick Draw": one child draws on the board while the class guesses aloud after every line, and the facilitator points out that people also guess from partial examples.

### Key vocabulary
| Word | Kid meaning | Hindi gloss |
|---|---|---|
| **AI (artificial intelligence)** | Computer programs that learn from lots of examples so they can make guesses | कृत्रिम बुद्धि |
| **Sensor** | A part of a machine that takes in light, sound or touch, the way our eyes and ears do | संवेदक |
| **Example** | One picture or thing we show to teach (with its correct name) | उदाहरण |
| **Feature** | A clue we notice, such as colour, shape or size | पहचान / विशेषता |
| **Guess (prediction)** | What the computer says something is. It can be right or wrong | अनुमान |
| **Fair** | Treats everyone and everything properly; nothing is left out | न्यायपूर्ण |

### Session plans

---

#### LE-C3-M8-S1 · Is It AI? Machines All Around Us (Hook & Learn, unplugged)

**Objectives:** Students will be able to (1) sort everyday machines into "follows fixed steps" and "learns from examples to guess", and (2) name 2 places in their life where AI is used.

**Remember Ring (5 min):** *welcome back after the break*
1. [~4 wk, M7] "What did our test audience help us find in December?" *(confusing parts)*
2. [~8 wk, M6] "What are the 3 parts of a scene?" *(place, who, what happens)*
3. [~12 wk, M5] "Which block runs the same blocks again and again a set number of times?" *(repeat)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator shows two picture cards: a **ceiling fan** and a **phone map app showing traffic**. "Both are machines. Which one gets better by learning from lots of examples?" The class votes. Reveal: the fan only follows fixed steps (switch → spin). The map app has learned from lots of past journeys to *guess* which roads will be slow. |
| 10–18 | Teach | On the board, draw two "machine houses". **Step-Follower** (like our Scratch projects: it does exactly the steps we gave it). **Example-Learner** (AI: it learns from many examples, then guesses). Key line: *"AI is not magic and it is not alive. People made it, and it learned from examples people gave it."* |
| 18–33 | Guided (groups of 4) | **"Which House?" card sort.** 12 picture cards. Step-Followers: fan, mixer-grinder, traffic signal on a timer, calculator, a Scratch story, a pressure cooker whistle. Example-Learners: a voice assistant that understands Hindi, phone photo search for "dog", auto-captions on a video, a spam-message warning, a crop-disease photo app for farmers, a bank's fraud alert. Groups sort the cards, then explain one choice to the next group. |
| 33–43 | Independent | Each child draws one AI they have seen at home or in the market in the design notebook (a phone voice search, a YouTube "next video", Google Translate at a railway station) and labels it "It learned from examples of ___". |
| 43–50 | Share/Reflect | 4 children share. Exit ticket. |

**Differentiation:** *Support:* 6 cards instead of 12, with clear examples only. *Stretch:* "Can a Step-Follower *become* an Example-Learner? What would it need?" *(lots of examples)*

**Common misconceptions:**
- "Every computer is AI." Our Scratch stories are Step-Followers. They do only what we coded.
- "AI is a robot that walks and talks." Most AI is hidden inside apps.
- "AI knows everything." It only knows patterns from its examples.

**Exit ticket:** The facilitator holds up 3 picture slips (calculator, voice assistant, traffic-signal timer). Children show 1 finger for Step-Follower and 2 for Example-Learner. *(1, 2, 1)*

**Facilitator notes:** Accept "maybe" answers and discuss them. Some items, such as washing machines, mix both. Avoid brand names where possible and say "a voice assistant" or "a map app".

---

#### LE-C3-M8-S2 · Eyes and Cameras: Human vs Machine Senses (Hook & Learn, unplugged + short Scratch)

**Objectives:** Students will be able to (1) match human senses to machine sensors, and (2) explain that a computer "sees" a picture as lots of numbers, not as a mango.

**Remember Ring (5 min):**
1. [last session] "What are the two machine houses?" *(Step-Follower, Example-Learner)*
2. [~4 wk, M7] "Which block makes a sprite look different without changing its costume?" *(change effect)*
3. [~12 wk, M4] "Our bead bracelets used only two kinds of bead. What do computers store everything as?" *(0s and 1s, numbers)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | **"Mystery Box."** A blindfolded volunteer feels an object (a banana) and guesses it in 3 seconds. "How did you know?" *(touch: shape, softness)* "What if a machine had to guess? What would it use?" |
| 10–25 | Teach + unplugged | **Sense Stations** (4 stations, 3 min each, groups rotate). **Eyes ↔ Camera:** match picture cards of a camera on a phone, a CCTV camera and a doorbell camera. **Ears ↔ Microphone:** one child rings the bell while another, blindfolded, points to where the sound came from. Then match cards of a mic on a phone and a smart speaker. **Touch ↔ Touchscreen / keyboard / mouse:** match cards of an ATM screen and a phone. **Nose/tongue ↔ ?** Machines rarely have these; discuss gas-leak alarms. |
| 25–33 | Teach (pixel numbers) | **"Pixel Grid" unplugged.** Show a 6×6 grid on the board where each square is 0 (white) or 1 (black). Children colour a squared paper grid from the facilitator's number list and discover a simple mango shape. *"This is what a camera gives the computer: just numbers. The computer has to learn which number patterns mean 'mango'."* (This links back to the M4 binary beads.) |
| 33–45 | Guided Scratch | **"The Computer's Senses."** Pairs make a tiny project in which the robot sprite reacts to a sense. `when [space v] key pressed` → `say [I sensed the keyboard!] for (2) seconds`. `when this sprite clicked` → `say [I sensed the mouse!]`. *Optional, facilitator-enabled:* `when [loudness v] > (30)` → `say [I heard a clap!]`. The facilitator clicks "Allow microphone" on each device. Nothing is recorded or saved; the computer only measures how loud the room is. |
| 45–50 | Share/Reflect | "Which sense does our Scratch robot have? Which doesn't it have?" Exit ticket. |

**Differentiation:** *Support:* the Scratch task has only the keyboard and mouse senses. *Stretch:* make the robot switch to a "surprised" costume when it hears a clap, and back again after `wait (1) seconds`.

**Common misconceptions:**
- "The camera sees a mango, just like I do." It gets numbers; recognising them has to be learned.
- "The microphone is always listening and saving." In our Scratch project it measures loudness only, and nothing is saved. Some apps do save sounds, which is why we ask a grown-up before allowing the microphone (this links to S5).

**Exit ticket:** A picture slip. Draw a line from each sense to its machine partner (eye → camera, ear → microphone, finger → touchscreen).

**Facilitator notes:** If microphone permission causes problems, skip the loudness block. It is optional. Never use video sensing or a webcam this month.

---

#### LE-C3-M8-S3 · The Fruit-Sorting Game, Part 1: Rules vs Examples (Practice, unplugged)

**Objectives:** Students will be able to (1) follow a fixed rule to sort fruit cards and find where the rule breaks, and (2) sort new cards by learning from labelled examples, without any rule.

**Remember Ring (5 min):**
1. [last session] "What does a camera give a computer?" *(numbers)*
2. [~4 wk, M7] "What does `stop all sounds` do, and why put it first?" *(stops old music so songs don't overlap)*
3. [~12 wk, M5] "Show a repeat in your body: clap-clap-stomp, repeat 3." *(children perform it)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator holds up a real yellow mango and a real green raw mango (kairi). "Are both mangoes? How do *you* know?" *(shape, smell, the seed inside)* "Let's teach a robot." |
| 10–22 | Game 1: **The Rule Robot** | One child per group of 4 wears the cardboard robot cap from the year kit. The facilitator gives a **rule card**: "IF it is yellow → MANGO. ELSE → NOT MANGO." The Rule Robot must follow the rule *exactly* while sorting 12 cards. Groups find the mistakes: the banana becomes a "mango"! The green kairi is "not mango"! Discussion: "Rules are hard to get right for messy real things." |
| 22–37 | Game 2: **The Example Learner** | No rule this time. Each group gets **8 labelled example cards** ("MANGO" sticker or "NOT MANGO" sticker) laid out on mats. The robot child studies the examples for 1 minute ("what do the mangoes have in common?"), then sorts 10 **new, unlabelled** cards. The group checks against the answer key and tallies ✔ and ✘ on the board. |
| 37–45 | Teach (name it) | Draw the **AI Learning Recipe** on the board: **1. Examples (with labels)** → **2. Find patterns (features)** → **3. Guess on new things** → **4. Check: right or wrong?** *"This is how machine learning works. The computer looks at thousands of examples."* |
| 45–50 | Share/Reflect | "Which robot made fewer mistakes, the Rule Robot or the Example Learner?" Exit ticket. |

**Differentiation:** *Support:* the support group sorts 6 new cards instead of 10, with the facilitator. *Stretch:* "Write a better rule that works for all 12 cards." (They'll find it very hard, which is the point.)

**Common misconceptions:**
- "Learning from examples is always right." Not always. Tally the ✘s honestly; S4 explores why.
- "The robot child is cheating by looking at the examples." Looking at examples is exactly how the learning works.

**Exit ticket:** Number the 4 steps of the AI Learning Recipe in order on a picture slip.

**Facilitator notes:** **Deliberately** include no green or raw mangoes in Game 2's examples. Write down which new cards the groups got wrong (they will usually miss the kairi and the Totapuri). This sets up S4. Keep the tally chart on the board or photograph it.

---

#### LE-C3-M8-S4 · Fruit-Sorting Part 2 + Teacher-led Quick, Draw! "Is the Robot Always Right?" (Practice & Modify)

**Objectives:** Students will be able to (1) explain why the Example Learner got some fruit wrong (missing examples), (2) fix it by choosing better examples, and (3) describe how Quick, Draw! learned from many drawings and why it sometimes guesses wrong.

**Remember Ring (5 min):**
1. [last session] "Say the 4 steps of the AI Learning Recipe." *(examples → patterns → guess → check)*
2. [~4 wk, M7] "Name one thing that is private treasure." *(full name, address, phone, school, photo, password, OTP)*
3. [~8 wk, M6] "Which block changes the stage to a named backdrop?" *(switch backdrop to)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show the S3 tally: "Our Example Learner said the green kairi was NOT a mango! Why?" Children work it out: it never saw a green mango in its examples. |
| 10–22 | Game 3: **Fix the Examples** | Groups get the full card pool and must choose **10 new example cards** that will help the robot "next time". Prompt: *"Who or what was missing?"* They re-run the game with a new robot child and new test cards, then compare the ✔ count with S3. Most groups improve. |
| 22–25 | Teach | Key lines: *"If the examples are missing something, the AI gets it wrong. People choose the examples, so people must choose fairly."* Example: "If a robot only learned from pictures of north-Indian food, would it know what a dosa is?" |
| 25–40 | **Teacher-led Quick, Draw! demo** (facilitator draws on the projector; children do not touch it) | (1) Explain: "This game guesses drawings. It learned from **millions** of drawings that people around the world made." (2) The facilitator draws 4 prompts while the class watches the guesses appear. (3) **Break it on purpose:** draw a "mango" lying sideways, or a very messy "banana". When it guesses wrong, ask: "Why?" *(it didn't see enough drawings like this)* (4) Show the facilitator-only page of example drawings for one word, and ask: "What's missing? Are there any Indian-style houses in the 'house' drawings?" (5) Privacy line: *"This game keeps the drawings people make and puts them in a big public collection. That's why only I draw, not you."* |
| 40–45 | Independent | In the design notebook, each child draws something Quick, Draw! might get wrong and writes or says why ("It never saw a kite like ours at Makar Sankranti!"). |
| 45–50 | Share/Reflect | Class chant: **"AI makes guesses, not truths!"** Exit ticket. |

**Differentiation:** *Support:* in Game 3 the facilitator offers 3 "hint" cards (a green mango, a red banana, a small mango). *Stretch:* "Make a 'trap' test card that would fool even our improved robot" (the mango-shaped soap or a toy banana).

**Common misconceptions:**
- "Quick, Draw! is smart, so it is always right." It guesses from patterns and can be fooled.
- "The AI decided to be unfair." AI has no wishes. The *examples* were missing things, and people chose those examples.
- "More examples always fix it." More *varied* examples help. A thousand yellow mangoes won't teach it about kairi.

**Exit ticket:** The facilitator asks, and children answer with thumbs up or down: "A robot learned only from pictures of cats. Can it recognise a cow?" *(Thumbs down. "Why?" "It never saw one.")*

**Facilitator notes:** Test Quick, Draw! on the school network the day before. Don't show any user-gallery pages you haven't checked. If the network is blocked, use your pre-recorded demo. This is the only screen-based AI in Class 3, so keep it short and full of questions.

---

#### LE-C3-M8-S5 · Digital Citizenship: "Never Share Secrets with Apps" + AI Poster Planning (Practice)

**Objectives:** Students will be able to (1) decide what to do when an app, game or voice assistant asks for personal information, and (2) plan an AI poster that explains how a robot learns.

**Remember Ring (5 min):**
1. [last session] "Why did our Example Learner get the kairi wrong?" *(no green mangoes in its examples)*
2. [last session] "Finish the chant: AI makes ___, not ___." *(guesses, truths)*
3. [~12 wk, M5] "In your Diwali card, what did you add to make it festive?" *(music, a diya, a repeat loop dance; any answer is fine)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–25 | **Digital citizenship micro-lesson (20 min): "Never Share Secrets with Apps"** | Full plan below. |
| 25–30 | Teach | Introduce the **"How a Robot Learns" poster brief** (see Project). Show a facilitator example, deliberately incomplete, and ask "What's missing?" |
| 30–45 | Guided (pairs) | Pairs plan their poster in pencil on A4 first: (1) a title, (2) the 4-step AI Learning Recipe drawn as a comic (a fruit example of their choice), (3) one box: "AI can be wrong when…", (4) one box: "My secret-safety rule". Pairs choose their own example: fruits, Indian sweets (ladoo vs barfi), or vehicles (auto vs bus). |
| 45–50 | Share/Reflect | 2 pairs show their pencil plans. Exit ticket. |

**Differentiation:** *Support:* a poster template with 4 empty boxes and labels already printed. *Stretch:* add a speech bubble with a question the poster asks the reader ("What examples would YOU give the robot?").

**Common misconceptions:**
- "A friendly app or cartoon voice is safe to tell things to." Apps and voice assistants are made by companies and can store what you type or say.
- "It's OK if it's only my school name." The school name plus a first name is enough to find someone. Keep both in the Treasure Box.

**Exit ticket:** Role-play slip. "A game says: *Type your full name and phone number to get free coins!* What do you do?" Children tick: ☐ type it ☐ **stop and ask a grown-up** ☐ ask a friend.

**Facilitator notes:** Keep the tone calm, not scary. Children with family phones may share stories about apps asking for things. Thank them, and never ask them to name family members' details.

---

#### LE-C3-M8-S6 · Robot Helper Story: Build (Create)

**Objectives:** Students will be able to (1) plan a 2-scene "Robot Helper" story with a storyboard, and (2) build Scene 1, where a robot learns from examples and then makes a wrong guess.

**Remember Ring (5 min):**
1. [last session] "What do you do if an app asks for your phone number?" *(stop, don't type, ask a grown-up)*
2. [~4 wk, M7] "Which block makes a character appear only in its scene?" *(when backdrop switches to + show)*
3. [~8 wk, M6] "Before building, what do film-makers draw?" *(a storyboard)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–9 | Hook | Facilitator demo: "Meet Robo-Raju, a robot helper at the **sabzi mandi**. Watch." Play the demo: Robo-Raju is shown 3 yellow mangoes and says "These are mangoes!" Then a green kairi arrives and he says "Not a mango!" A child sprite says "Oops! Robo-Raju never saw a green mango." **End of Scene 1.** |
| 9–15 | Teach | Show the **2-scene plan** on a 2-panel mini storyboard. **Scene 1, "Learning & Oops":** the robot sees examples, guesses wrong. **Scene 2, "Better Examples":** the child shows more examples, the robot guesses right, and says the moral line "AI makes guesses. Good examples make better guesses!" Reuse M6/M7 skills: backdrop cues, say/wait turns, show/hide resets. Show how the robot "looks at" examples: each fruit sprite `when backdrop switches to [Mandi v]` → `wait (2) seconds` → `show`, so the fruits appear one by one. Then the robot `switch costume to [robot-scanning v]` → `say [Learning from examples…] for (2) seconds`. |
| 15–20 | Guided (plan) | Pairs draw their 2-panel storyboard. They can change the setting (a kitchen, a school library sorting books, a recycling bin) and the robot's name. |
| 20–42 | Guided + Independent build | Pairs build Scene 1 from the **Robot Helper starter** (robot sprite with "normal/scanning/confused" costumes, fruit sprites, backdrops). Checklist: ☐ reset on the green flag ☐ examples appear one by one (`wait` + `show`) ☐ robot says it is learning ☐ a new item arrives ☐ the robot makes a wrong guess ☐ the confused costume. Swap bell at minute 31. |
| 42–50 | Share/Reflect | Peer demo with the neighbouring pair: "Did the robot make a wrong guess? Could you tell why?" Exit ticket. Save as `firstname-RobotHelper`. |

**Differentiation:** *Support:* a starter with Scene 1 half-built. Children add the wrong guess and the confused costume. *Stretch:* use `repeat (3)` → `next costume` → `wait (0.3)` as a "scanning" animation while the robot looks at the examples.

**Common misconceptions:**
- Using `think` to show the robot "thinking". That is fine in Scratch, but say *"the robot is guessing"*, not "thinking" or "feeling", to keep our AI language accurate.
- All fruit sprites appear together. Each needs its own `wait` time (2, 4, 6 seconds) to come in one by one.

**Exit ticket:** "In your story, why does the robot make a wrong guess?" Children answer on a slip: "Because it never saw ___."

**Facilitator notes:** The story *is* the AI concept: missing examples lead to wrong guesses, and better examples lead to better guesses. Check that every pair's wrong guess has a reason. Avoid stories where the robot is "stupid" or "bad".

---

#### LE-C3-M8-S7 · Robot Helper Scene 2 + AI Poster Making (Create / Polish)

**Objectives:** Students will be able to (1) finish Scene 2, where better examples fix the robot's guess, and (2) complete their AI poster.

**Remember Ring (5 min):**
1. [last session] "What makes Robo-Raju guess wrong?" *(missing examples)*
2. [~4 wk, M7] "Name one Story Bug Checklist item." *(reset 3 times, etc.)*
3. [~12 wk, M5] "Which block plays music while the story keeps going?" *(start sound)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | "Who can help Robo-Raju? You! Today you're the teacher who chooses better examples." |
| 8–12 | Teach | Demo of Scene 2: `when backdrop switches to [Mandi 2 v]`. The child sprite says "Look, Raju! Mangoes can be green too!" Two new mango sprites appear (green and red-green). The robot says `[Learning more…]`, then the kairi comes back and the robot says "Mango!" with the happy costume. Moral line on screen. |
| 12–30 | Guided build | Pairs build Scene 2 and the moral line, then run the Story Bug Checklist. |
| 30–46 | Independent: **poster** (unplugged) | **Pairs split roles:** the Driver finishes and saves the project (the facilitator helps), while the Navigator starts the A3 poster from the S5 plan. They swap after 8 minutes. Poster must-haves: the title, the 4-step recipe comic, the "AI can be wrong when…" box and the secret-safety rule. |
| 46–50 | Share/Reflect | Self-assessment stars. Exit ticket. Save and back up. |

**Differentiation:** *Support:* posters can use pre-printed recipe icons to stick on. Scene 2 can be 3 blocks long (show the new example, the robot says the right answer). *Stretch:* the robot is wrong a *second* time with a funny trick item (a toy mango), and the child explains why. Or a bilingual poster.

**Common misconceptions:**
- "Once it learns, it's perfect forever." Real AI keeps needing checks. The tricky-item stretch shows this.
- Poster says "AI is clever / bad." Guide them to a factual sentence instead: "AI learns from examples. It can be wrong."

**Exit ticket:** On the back of the poster, each child writes or draws one sentence: "AI learns from ___ and can be ___."

**Facilitator notes:** Two adults are essential today (one with the devices, one with the posters). If time is short, the poster can be finished in S8's first 8 minutes.

---

#### LE-C3-M8-S8 · AI Expo Gallery Walk: Glow & Grow, AI Explorer Badge (Showcase)

**Objectives:** Students will be able to (1) explain, using their poster and Robot Helper story, how a machine learns from examples and why it can be wrong, and (2) give and receive Glow & Grow feedback.

**Remember Ring (5 min):**
1. [M8] "What's the difference between a Step-Follower and an Example-Learner?" *(fixed steps vs learns from examples)*
2. [M8] "Match these: ear → ? camera → ?" *(microphone; eye)*
3. [M8 + M7] "What never goes into an app or a credits screen?" *(private treasure: full name, address, phone, school, photo, password, OTP)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | "Welcome to the Revonix **AI Expo**! Each desk is an AI museum stall." |
| 8–12 | Teach | Model a 1-minute stall talk: "This is our poster. A robot learns by… (point to the recipe). In our story, the robot got it wrong because… Then we fixed it by…" |
| 12–36 | Gallery walk | Two rounds of 10 minutes, with half the class presenting each round and 4 minutes for changeover. Walkers leave a Glow and a Grow on 2 stalls. The facilitator does a **1-minute badge check** with each child: "Tell me how a robot learns and why it can be wrong." |
| 36–44 | Reflect & portfolio | Children read their sticky notes. The portfolio slip: "In January I learnt that AI ___. I was surprised that ___." The facilitator photographs the posters (no faces) and screen-records the Robot Helper stories. |
| 44–50 | Badge ceremony | Award the **AI Explorer** badge. Announce February: "Your **capstone**, your own story or dance party, and the **Final Showcase**!" Exit ticket. |

**Differentiation:** *Support:* children can point to the poster boxes while the partner talks. The badge check can be done by matching picture cards. *Stretch:* answer a "tricky question" card at the stall, such as "If you gave the robot only pictures of boys playing cricket, what might go wrong?"

**Common misconceptions:** Children say "the AI is thinking". Gently re-word it: "it's guessing from examples".

**Exit ticket:** The portfolio slip.

**Facilitator notes:** Record each badge check in the Teacher Observation Journal (the exact words the child used are great HPC evidence). Send home the capstone choice letter (see the Parent update).

---

### Monthly project brief: "How a Robot Learns" poster + "Robot Helper" story

**For students:** *"You are AI explainers! Make a poster that teaches a younger child how a robot learns from examples, why it can be wrong, and how to keep secrets safe. Then build a 2-scene Scratch story where a robot helper makes a wrong guess because of missing examples, and you fix it with better examples."*

**Must-haves:**
- **Poster:** title, the 4-step AI Learning Recipe, an "AI can be wrong when…" box and a secret-safety rule.
- **Story:** 2 scenes with resets; examples appear one by one; a wrong guess with a reason; better examples lead to a right guess; a moral line.

**Rubric (facilitator)**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Story does not run, or the poster is mostly empty | Story runs one scene; poster has 2 of 4 parts | Both scenes run with resets; poster has all 4 parts | Story runs smoothly with animation; poster is clear enough for a Class 1 child |
| **Concept use** (AI ideas: examples → guess, can be wrong, privacy; plus Scratch sequence and events) | Cannot say how the robot learns | Says "it learns" but can't say from what | Explains "learns from examples, guesses, can be wrong because examples were missing" in the story and on the poster | Also explains fixing with *varied* examples, or gives a fairness example (missing people or foods) |
| **Creativity / Design** | Copies the facilitator's demo exactly | Changes names or colours | Own setting or own examples (sweets, vehicles, a school library) | Original twist (a trick item, a bilingual poster, a humorous robot) that still teaches the idea |
| **Process** (unplugged games, collaboration, feedback) | Doesn't join in the games; partner does everything | Joins in with reminders | Takes part in all games, swaps roles, uses the storyboard | Leads group discussion and helps another pair fix their story or poster |

**Child-friendly "I can" stars:** I can say how a robot learns from examples. · I can show why AI can be wrong. · I can keep my secrets safe from apps. · I can build a Robot Helper story.

### Digital citizenship micro-lesson (20 min, in S5): "Never Share Secrets with Apps"

**Big idea:** Apps, games and voice assistants are made by companies. They can save what we type, say or show. Our private treasure never goes into an app without a grown-up.

1. **(4 min) "Talking Toy" story.** The facilitator uses a puppet called Tota-Bot: "Hello friend! I'm your helper app. Tell me your full name, your school and where you live, and I'll give you 100 free stars!" Ask: "What should we do?" Recall M1's Private Treasure box and M7's treasure check.
2. **(8 min) "Stop or Go?" traffic-light cards.** The facilitator reads 8 situations, and children hold up a red (STOP and ask a grown-up) or green (OK) card:
   - A game asks your favourite colour for your avatar. 🟢 (OK, but still check with a grown-up when you can.)
   - An app asks for your home address. 🔴
   - A voice assistant on Mummy's phone asks, "What's your school's name?" 🔴
   - A website says, "Upload a photo of your face to see yourself as a superhero!" 🔴 (Your face is treasure too.)
   - Scratch asks you to type a story title. 🟢
   - A message says, "You won a prize! Send Papa's OTP." 🔴 (Never. Tell a grown-up at once.)
   - A quiz app asks for your birthday. 🔴
   - Your teacher asks you to type your first name in the class project. 🟢
3. **(5 min) The "Stop-Ask-Tell" rule (linking to M1's Stop-Tell-Close).** **Stop:** don't type or say it. **Ask:** a trusted grown-up. **Tell:** if something felt strange, tell even if it was a mistake. Nobody gets into trouble for telling.
4. **(3 min) Pledge and poster box.** Each child copies the rule into the "secret-safety" box of their AI poster plan.

### Skill Badge: **AI Explorer** (M8)
*Part A criterion:* explains "AI learns from examples and can be wrong" using the fruit-sorting game, and makes a "Robot Helper" Scratch story. The facilitator checks:
- ☐ In the 1-minute badge check, the child explains *in their own words* that AI learns from examples and makes guesses that can be wrong.
- ☐ Gives a reason for a wrong guess from the fruit game (missing or unfair examples).
- ☐ Robot Helper story runs with a wrong guess and a fix (pair work is fine).
- ☐ States the "never share secrets with apps" rule.

### Parent update
> Namaste! In January, Class 3 explored **how machines learn**, mostly through games. Children sorted fruit cards to discover that AI learns from examples and makes *guesses*, and that it gets things wrong when its examples are missing (our "robot" didn't know green mangoes were mangoes!). They made an AI poster and a "Robot Helper" Scratch story, and earned the **AI Explorer** badge. Children used **no** AI apps themselves; the only AI tool was shown by the facilitator. Ask your child: *"Why did the robot get the green mango wrong?"* and practise our rule at home: **Stop, Ask, Tell** before sharing anything with an app.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Children insist "AI is alive / has feelings" | Don't argue. Ask, "What did it learn from?" and "Who gave it the examples?" Repeat: "People made it; it guesses from examples." |
| A child talks about using a chatbot at home | Stay neutral and non-judgemental. "Those are for older people, with a grown-up. In Revonix we learn *how* they work first." Remind the class of Stop-Ask-Tell. |
| Quick, Draw! blocked on the school network | Use the pre-recorded demo video or "Human Quick Draw" (see Offline fallback). |
| Quick, Draw! shows an inappropriate drawing from its gallery | Never browse the public gallery live. Use only the guessing game, and prepare your 4 prompts in advance. |
| Fruit game descends into chaos | Use groups of 4 with fixed jobs (Robot, Card Dealer, Checker, Tally Keeper). Use a bell for rounds. |
| Example Learner gets everything right in S3 (no "oops" moment) | Add 2 tricky test cards (green kairi, red banana) to the test set in S4 and run the game again. |
| Families object to "AI lessons" for 8-year-olds | Share the safety rule: no child accounts, no chatbots, mostly unplugged, aligned to CBSE's AI-awareness approach. |
| Microphone permission prompt confuses children (S2) | The facilitator handles every "Allow" click, or skips the loudness block. |
| Festival days (Pongal / Sankranti) reduce attendance | Use the Sankranti kite in S4's "What would Quick, Draw! get wrong?" activity. Absentees catch up on the fruit game in a 10-min small group in S6. |

---

# MONTH 9 · FEBRUARY · Final Showcase + Explorer-3 Certification

| | |
|---|---|
| **Month #** | M9 (Final Showcase + Certification) |
| **Calendar** | February. Annual exams start in March, so keep everything inside session time with no homework. Vasant Panchami often falls in early February. |
| **Theme** | Capstone: **Dance Party** or **My Own Story**. The child picks one track and builds it alone (pairs share a device but each makes their own project), then presents it at the Final Showcase. |
| **Sessions** | 7 × 50 min |
| **Project** | A capstone Scratch project, a "walk me through it" talk with a live change, and the Explorer-3 portfolio |
| **Driving question** | *"What story or show do **I** want to make, and who am I making it for?"* |

> **Why individual work now?** The certificate is personal, so every child builds their **own** capstone. Pairs still share one laptop. They take turns (Driver for 10 minutes, then swap) and act as each other's "helper navigator". If a centre has a 1:1 device ratio, use it this month.

### Month learning outcomes
Students will be able to:
1. **Plan** an original project for a chosen audience with a storyboard or dance plan ("Who is it for? What will they feel?").
2. **Build** a capstone on their own that combines **sequence, at least 2 kinds of events, repeat, backdrop switching, say/wait timing and a green-flag reset**.
3. **Test and improve** it with peer feedback and the Story Bug Checklist.
4. **Explain** their project in a 3-minute "walk me through it" talk and **make a live change** when the facilitator asks.
5. **Present** at the Final Showcase and reflect on their growth across the year.

### Standards mapping
| Framework | Mapping |
|---|---|
| **CBSE CT&AI, Preparatory** | All four strands together. **Decomposition** (storyboard or dance plan), **algorithmic thinking** (sequences, events, timing), **pattern recognition** (repeat loops in dance), **abstract thinking** (characters and scenes standing for ideas). This is summative evidence for the CT&AI Teacher Observation Journal. |
| **NCERT Class 3** | Maths: "Time Goes On" (timing), patterns in dance and music (rhythm as repeating patterns). TWAU: festivals, family and community as story themes. Arts: dance and music integration. |
| **NEP 2020 / NCF-SE 2023** | Competency-based summative assessment through a project and presentation, the 360° HPC (self, peer and teacher), and art-integrated learning. |
| **CSTA 1B** | **1B-AP-10, 1B-AP-11, 1B-AP-13 (plan with the user in mind), 1B-AP-15, 1B-AP-17**, 1B-IC-21 (credit assets). |
| **AI4K12** | Optional: a child may include a "Robot Helper" character (Big Idea 3 and 5 recap). |
| **ISTE** | Innovative Designer, Creative Communicator, Empowered Learner. |

### Materials & tech
| Item | Ratio / detail | Approx. cost (INR) |
|---|---|---|
| Devices with Scratch / Scratch Desktop | 1 per pair; 1:1 if possible | existing |
| **Capstone Planner** (A3 folded): Track choice, "Who is it for?", a 3-panel storyboard **or** a "Dance Plan" (song → moves → repeat count → backdrop), and a Must-Have checklist | 1 per child | ₹200 per batch |
| **Capstone starter packs** (optional): Dance Party pack (5 dancer sprites with 4+ costumes, Indian dance-style costumes such as Bhangra, Garba and Bharatanatyam poses drawn by Revonix, plus a stage backdrop set); Story pack (all M6–M8 sprites and backdrops) | per device | free (asset pack) |
| **Revonix CC0 music loops** (dhol, tabla, flute, sitar, electronic) | per device | free |
| "Walk me through it" card + live-change card deck (facilitator) | 1 | ₹50 |
| Showcase kit: Expo signage, Glow slips, Capstone Complete stickers, printed certificates (Bronze/Silver/Gold), QR cards to the private portfolio link | per class | ₹1,000–1,500 |
| Projector, speaker, spare laptop, extension boards | 1 set | existing |

**Offline fallback:** Scratch Desktop throughout. Back up the capstone `.sb3` to the USB stick **at the end of every session**. Screen-record backups 2 days before the showcase. If power fails during the walk-me-through-it talks (S5), the child explains from their printed planner and a backup video, and the live change is rescheduled.

### Key vocabulary
| Word | Kid meaning | Hindi gloss |
|---|---|---|
| **Capstone** | Your biggest project of the year, which shows everything you've learnt | अंतिम परियोजना |
| **Audience / user** | The person you are making it for | दर्शक |
| **Choreography** | A plan of dance moves in order | नृत्य-रचना |
| **Iterate** | Make it, test it, make it better, again | सुधारते जाना |
| **Portfolio** | A collection of your best work and what you learnt | कार्य-संग्रह |
| **Certificate** | A paper (and a digital badge) that shows what you can do | प्रमाण-पत्र |

### Capstone tracks
| | **Track A: Dance Party** | **Track B: My Own Story** |
|---|---|---|
| Idea | A music-and-dance show, like a school annual-day performance, with 2+ dancers and 2+ songs or "acts" | An original story (not a retelling) of 2–3 scenes, perhaps from family life, a festival, school, a dream or an invented animal |
| Uses | `repeat` dance loops, `next costume`, `wait`, music, backdrop changes per act, `when [key] pressed` to start an act or a special move, `say` for a host or announcer | Scenes with `when backdrop switches to`, say/wait conversation, feelings (costume/effects), music per scene, a click or key event for interaction |
| Best for | Children who loved M5 Loops & Dance | Children who loved M6–M7 storytelling |
| Indian examples | "Garba Night", "Bhangra Party at Lohri", "Bollywood Robots", "Mor (peacock) Dance in the Monsoon" | "My Nani's Village", "The Day Our Cricket Ball Flew Away", "The Kite That Wanted to See Delhi", "Robo-Raju Goes to School" |

**Must-haves for both tracks (the Capstone Checklist):**
☐ Green-flag reset (same start 3 times)
☐ At least 2 backdrops, switched by code
☐ At least 2 sprites
☐ At least 1 `repeat` loop
☐ At least 2 *kinds* of events (green flag + a key press, a sprite click or a backdrop switch)
☐ say + wait timing (story) or a host/announcer line (dance)
☐ Music or sound
☐ Credits with first name and credit for the asset pack
☐ One change made because of feedback

### Session plans

---

#### LE-C3-M9-S1 · Capstone Launch: Choose, Plan, Who Is It For? (Hook & Learn)

**Objectives:** Students will be able to (1) choose a capstone track and an audience, and (2) complete a storyboard or dance plan that covers every must-have.

**Remember Ring (5 min):**
1. [~1 wk, M8] "AI learns from ___ and can be ___." *(examples; wrong)*
2. [~8 wk, M7] "Name 2 ways to show a feeling in Scratch." *(costume, effect, shake, sound)*
3. [~12 wk, M6] "What 4 things go on a storyboard panel?" *(where, who, what happens, what they say)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | **"Year in 60 seconds."** The facilitator plays a reel of 10-second clips from the class's projects since April (My Name, My Day, conversations, the Diwali card, Panchatantra, Robot Helper). "Look how far you've come! Now it's *your* turn to make anything you want." |
| 10–18 | Teach | Introduce the 2 tracks and the Capstone Checklist (above). Then the design-thinking question: **"Who is it for?"** It could be a younger sibling, Dadi, a friend who loves cricket, or Class 1. "If it's for your 4-year-old cousin, would it be scary? Fast? Funny?" Model a filled-in planner for each track. |
| 18–38 | Guided (individual planning) | Each child fills in the **Capstone Planner**: (1) the track, (2) "It's for ___ and I want them to feel ___", (3) the storyboard (Track B) or Dance Plan (Track A: Act 1 song, moves, repeat count, backdrop; Act 2 the same), and (4) a tick against each must-have, showing *where* in the plan it appears. The facilitator approves each plan with a signature: the "Director's OK". |
| 38–45 | Pair share | Partners swap planners and check: "Can I find every must-have in your plan?" |
| 45–50 | Share/Reflect | 4 children pitch their idea in one sentence. Exit ticket. |

**Differentiation:** *Support:* children who find it hard to choose can start from a "remix" option, such as their Panchatantra film with a new ending or a remix of the Diwali card into a Dance Party. This still counts if every must-have is new or reworked. The facilitator scribes the planner. *Stretch:* add a "surprise" interaction, such as the audience pressing a key to choose the ending (two endings on different keys).

**Common misconceptions:**
- "Bigger is better." 2–3 scenes or 2 acts done well beat 6 half-finished ones. Keep the scope small.
- "I'll plan as I go." Every child needs the Director's OK before building in S2.

**Exit ticket:** "My capstone is called ___. It's for ___." (sticky note on the Capstone Wall)

**Facilitator notes:** Check that each plan is realistic for 3 build sessions. Steer any very ambitious ideas towards a "Version 1 for the showcase, Version 2 for the summer". Record each track choice for grouping (Dance Party children can share dance-move tips).

---

#### LE-C3-M9-S2 · Build 1: Setting the Stage (Create)

**Objectives:** Students will be able to (1) set up backdrops, sprites and the green-flag reset for their capstone, and (2) build the first scene or act.

**Remember Ring (5 min):**
1. [last session] "Name 3 must-haves on the Capstone Checklist." *(any 3)*
2. [~4 wk, M8] "What's the difference between a Step-Follower and an Example-Learner?" *(follows fixed steps vs learns from examples)*
3. [~12 wk, M6] "Why do characters `hide` on the green flag?" *(so they appear only in their scene)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | "Directors, take your planners. Today: lights, set, first act!" |
| 8–14 | Teach | Quick refresher demos, chosen by track. **Dance:** `when [1 v] key pressed` → `switch backdrop to [Garba Stage v]` → `start sound [Dhol Loop v]` → `repeat (8)` → `next costume` → `wait (0.3) seconds` → `turn ↻ (15) degrees` → `wait (0.3)` → `turn ↺ (15) degrees`. **Story:** the reset recipe + `when backdrop switches to` + say/wait turns (pointing at the M6 posters on the wall). |
| 14–26 | Guided | Child A drives and builds their reset + Scene/Act 1 setup while Child B navigates (reading A's planner aloud). |
| 26–38 | Guided (swap) | Swap bell: Child B drives on *their own* project file; Child A navigates. |
| 38–45 | Independent | Each child ticks the must-haves done so far on their planner. Fix any reset bugs (3× green-flag test). |
| 45–50 | Share/Reflect | Save as `firstname-Capstone` and back up. Exit ticket. |

**Differentiation:** *Support:* the Dance Party starter with dancers already on stage, or the Story pack. The facilitator sits with children who are behind for 5 minutes. *Stretch:* dancers move together as a "formation" by giving each one a `glide` with the same time, or a title animation.

**Common misconceptions:**
- Two projects on one device get confused. Teach "File → Load from your computer" and check the file name at the top before building.
- In dance loops, a missing `wait` makes the costumes flash too fast to see.

**Exit ticket:** "Put up fingers to show how many must-haves you've ticked." The facilitator notes children with fewer than 3.

**Facilitator notes:** Time the 12-minute driver turns strictly so that both children get equal build time. Keep a "parking lot" chart for questions that are not urgent.

---

#### LE-C3-M9-S3 · Build 2 + Mid-point Peer Check + Digital Citizenship: "Healthy Screens, Happy Me" (Create)

**Objectives:** Students will be able to (1) build the second scene or act, (2) give and use mid-point feedback, and (3) describe healthy screen habits for exam time and holidays.

**Remember Ring (5 min):**
1. [last session] "How do we make a dance move slow enough to see?" *(add wait inside the repeat)*
2. [~8 wk, M7] "What do we stop before starting new music?" *(all sounds)*
3. [~12 wk, M6] "What's a mid-point peer check card's '2 stars and a wish'?" *(2 good things and 1 idea)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–15 | Build turn A | Child A drives Scene/Act 2. |
| 15–25 | Build turn B | Swap: Child B drives. |
| 25–32 | Mid-point peer check | Each child pairs with a child from **another** table, *on the other track if possible*. They run each other's project and give "2 stars and a wish". The maker writes the wish on their planner. |
| 32–50 | **Digital citizenship micro-lesson (18 min): "Healthy Screens, Happy Me"** | Full plan below. It ends with the exit ticket. |

**Differentiation:** *Support:* the facilitator gives a "next 3 blocks" card for children who are stuck. *Stretch:* add a third act or scene, or an interactive choice.

**Common misconceptions:**
- "The wish means my project is bad." Wishes are ideas, and the maker chooses whether to use them.
- (Digital citizenship) "Screen time is only bad if it's games." Any screen needs breaks: homework videos, cartoons and coding too.

**Exit ticket:** On the "Healthy Screens" card, the child ticks the 2 habits they promise to try during exams.

**Facilitator notes:** This is the busiest build session. Watch the clock, and if children are deep in flow, shorten the micro-lesson to 15 minutes (cut step 4).

---

#### LE-C3-M9-S4 · Build 3: Test, Polish, and Practise "Walk Me Through It" (Polish)

**Objectives:** Students will be able to (1) finish all must-haves and use their mid-point wish, and (2) rehearse a 3-minute walkthrough that explains their project and one block.

**Remember Ring (5 min):**
1. [last session] "Name one healthy screen habit." *(20-20-20 eye breaks, sit up straight, screens off before bed, ask before downloading)*
2. [~4 wk, M8] "What did we do to help Robo-Raju guess better?" *(gave more varied examples)*
3. [~12 wk, M6/M7] "Name 3 items on the Story Bug Checklist." *(any 3)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Teach | Model the **"Walk me through it" talk** (3 min) with the facilitator's own capstone, using the card: (1) "My project is ___, made for ___." (2) Run it. (3) "My favourite part is ___." (4) "**This block** ___ makes ___ happen." (point at the script) (5) "Something hard was ___, and I fixed it by ___." Then demo a **live change**. The facilitator pulls a card ("Make the dancer dance 4 more times") and does it, thinking aloud: "I need to find the repeat… change 8 to 12… test!" |
| 10–22 | Build turn A | Child A finishes the must-haves and uses the wish. They run the Story Bug Checklist. |
| 22–34 | Build turn B | Swap. |
| 34–46 | Rehearsal | Partners take turns practising the walkthrough with each other, and the partner pulls a **practice live-change card**. |
| 46–50 | Share/Reflect | Back up all files. Exit ticket. |

**Live-change card deck (Class 3 level):** "Make it repeat more times." · "Change the music in Act/Scene 1." · "Make the character say a new line." · "Make a key start something." · "Change which backdrop comes first." · "Make a sprite bigger at the start." · "Make a character wait longer before speaking." · "Add a costume change to a dance."

**Differentiation:** *Support:* the walkthrough card has picture prompts, and the child may point instead of using full sentences. Practise with the easiest live-change cards. *Stretch:* explain *why* a script needs its event ("this starts when the backdrop switches, because…").

**Common misconceptions:**
- "Live change means I start again." It means one small edit, then a test.
- Memorising a speech word for word. Talking naturally with the card is better.

**Exit ticket:** "Which block will you point to in your talk?" The child shows the facilitator on screen.

**Facilitator notes:** After the session, collect all capstones and make backup screen recordings. Prepare the S5 schedule: 15 children × ~3 min, split between 2 adults where possible.

---

#### LE-C3-M9-S5 · Capstone Conversations: Walk-Me-Through-It + Live Change (Assessment)

**Objectives:** Students will be able to (1) explain their capstone to a facilitator in about 3 minutes, and (2) make one live change and test it.

**Remember Ring (5 min):** Lighter, as a confidence warm-up:
1. "What's the first thing you'll say?" *(My project is ___, made for ___.)*
2. "If the live change doesn't work at first, what do you do?" *(test, look, try again, which is debugging)*
3. [~12 wk, M6] "What do we call breaking a big job into small parts?" *(decompose)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | "Today is your **Director's Interview**. It isn't a test you can fail. It's your chance to show what *you* know." |
| 8–45 | Rotating stations | **Station 1, Interview corner** (lead facilitator, quiet table): 3 min per child for the walkthrough, then 1 live-change card and the test, with the rubric marked on the spot. About 12 children in 37 min; the co-facilitator runs a second corner for the rest. **Station 2, Showcase prep** (co-facilitator, while not interviewing): children design their **Expo stall card**, with the title, "made for ___", one picture and a QR placeholder. **Station 3, Portfolio slips:** children complete the "My Year in Code" reflection page (a drawing per term). **Station 4, Badge catch-up:** any child missing a skill badge does a 5-min targeted task (for example, the Robot Commander grid path or a Loop Dancer repeat). |
| 45–50 | Share/Reflect | Class circle: "One word for how the interview felt." Exit ticket. |

**Differentiation:** *Support:* allow home-language explanations (the facilitator or helper translates), let the child point and run instead of speaking, and give the easiest live-change card. *Stretch:* a two-step live change ("make a new key start Act 2, and change its music").

**Common misconceptions:** A child freezes. Prompt with "Show me your favourite part" and "Which block makes that happen?" Rescheduling later in the session is fine.

**Exit ticket:** The one-word feeling.

**Facilitator notes:** Record the *exact* words of each child's best explanation in the Teacher Observation Journal. Children absent today get their interview in S6 before guests arrive, or in S7. Finalise the certificate level (see Year-End) by the end of today so that certificates can be printed for S7.

---

#### LE-C3-M9-S6 · ⭐ FINAL SHOWCASE: Story Explorers Expo (Showcase)

**Objectives:** Students will be able to (1) present their capstone to families and visitors, and (2) respond to an audience question.

**Remember Ring (5 min, before guests arrive):**
1. "What's on your stall card?" *(title, made for, picture)*
2. "Visitor asks, 'How does it work?' What do you show?" *(the script, and one block)*
3. "Someone wants to take your photo but you have a green dot. What do you say?" *(Please ask my facilitator)*

**Flow (50 min, in-class version; see the run-sheet for the full event):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring + stalls ready | |
| 5–10 | Opening | Child hosts open the Expo. The facilitator gives a 2-min overview of the year. |
| 10–40 | Expo rounds | Families and visitors (and possibly a Class 1–2 audience) visit stalls in 3 rounds of 9 minutes with 1-minute changeovers. Each child presents at least 3 times. Some children present on the main screen (Dance Party performances look great on the projector). Visitors leave Glow slips. |
| 40–47 | Capstone Complete moment | Every presenter gets the **Capstone Complete** sticker. Certificates are presented in S7 (or here, if printed in time). |
| 47–50 | Reflect | Each child chooses their favourite Glow slip for the portfolio. Exit ticket: thumbs up for "I'm proud". |

**Differentiation:** *Support:* children can present as a pair at the shared stall, each showing their own project. *Stretch:* a main-screen performance, or presenting to a visiting class (counts towards Gold's external audience).

**Common misconceptions:** n/a (event).

**Exit ticket:** Thumbs up.

**Facilitator notes:** See the **Final Showcase Run-Sheet** below.

---

#### LE-C3-M9-S7 · Certification Day + Capstone Reflection (Reflect)

**Objectives:** Students will be able to (1) reflect on their capstone using Glow slips and the rubric, and (2) receive their Explorer-3 certificate and understand what it shows.

**Remember Ring (5 min):** *The Year Ring*, one question per term:
1. [Term 1, M2] "What's an algorithm like?" *(a recipe)*
2. [Term 1, M5] "Show the `repeat` hand shape." *(C-shape)*
3. [Term 2, M8] "Finish: AI makes ___, not ___." *(guesses, truths)*

**Flow (50 min):**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | The facilitator reads 5 anonymous visitor Glow slips. |
| 10–20 | Reflect | **Capstone Reflection page:** "My capstone shows I can ___. The hardest part was ___. If I made Version 2, I'd add ___." Children colour the child-friendly rubric stars for their own capstone. |
| 20–30 | Teach | "What does the certificate mean?" Explain **Bronze, Silver and Gold** in child-friendly words (see Year-End): "Every level is a real achievement. It shows what you *can do* now." Show the badge card with the 8 skill badges and 2 term badges. |
| 30–45 | **Certification ceremony** | Each child is called by first name and receives their certificate (Bronze/Silver/Gold) and the badge card. The class says "Story Explorer!" Children not yet eligible receive a **"Story Explorer in Progress"** card with their specific next steps for M10 (see Year-End: Not Yet route). |
| 45–50 | Close | "In March, we polish our portfolios and get a sneak peek at Class 4: Game Builders!" Exit ticket. |

**Differentiation:** *Support:* the reflection uses picture choices and a helper scribes. *Stretch:* write a "Version 2 plan" in 3 steps.

**Common misconceptions:** "Gold children are better than Bronze children." Script: "The levels show where you are today. Everyone grew, and everyone keeps growing in Class 4."

**Exit ticket:** "My Version 2 idea is ___." (on the reflection page)

**Facilitator notes:** Hand certificates over privately where possible (in an envelope, opened together) so there is no public ranking. Digital Open Badges are issued to the parent's email on file, not the child's. Update the skills radar for the end-of-year HPC.

---

### Monthly project brief: "My Capstone: Dance Party or My Own Story"

**For students:** *"This is YOUR project. Choose: put on a Dance Party, or tell your own story. Plan it for a real person. Use everything you've learnt: scenes, events, repeat, timing, music and resets. Test it, make it better, and show the world at the Story Explorers Expo! You'll also tell your facilitator how it works and make one change live."*

**Must-haves:** the Capstone Checklist above, the Capstone Planner with the Director's OK, the walkthrough and live change, and a showcase presentation.

**Rubric (4 criteria; the Year-End "Final Capstone Rubric" adds the oral criteria for certification)**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Fewer than half the must-haves work | Most must-haves present; 1–2 bugs remain | All must-haves work; reset works 3×; no visible bugs | Smooth, polished, interactive (audience can press keys or click) without bugs |
| **Concept use** | Uses mostly single blocks; 1 event type | Uses repeat or backdrop switching, but not both correctly | Combines sequence, 2+ event types, repeat, backdrop cues and timing correctly | Uses concepts in a clever way (synchronised dancers, choice endings, fades) and explains why |
| **Creativity / Design** | Copies an earlier class project | Familiar idea with own touches | Original idea suited to the chosen audience | Strong personal voice; audience-aware choices (e.g., gentle music for a little cousin), with local or cultural detail |
| **Process** | No plan; ignores feedback | Plan used partly; feedback noted | Plan approved and followed; wish used; tested with the Bug Checklist | Iterated several times; helped peers; kept the planner updated |

**Child-friendly "I can" stars:** I can plan a project for someone. · I can use scenes, events and repeat together. · I can test and improve my project. · I can explain my project and change it live.

### Digital citizenship micro-lesson (18 min, in S3): "Healthy Screens, Happy Me"

**Big idea:** Screens are tools. We use them well when our eyes, body, sleep and family time stay healthy. Exams and holidays are when this matters most.

1. **(4 min) Body check.** Everyone freezes in their "screen pose". "Where does your body feel tired: eyes, neck, back?" Then teach the **20-20-20** eye break: every 20 minutes, look 20 feet away for 20 seconds (the whole class does it now).
2. **(6 min) "Balance Thali" game.** Draw a big thali on the board with sections for Play outside, Family time, Sleep, Study, Reading, Screens. Children place cards to make a "healthy day plate". Discuss: screens can be one part of the plate, not the whole plate.
3. **(5 min) Scenarios, thumbs up or down:** "Watching cartoons until 11 pm before an exam." 👎 "Coding for 30 minutes, then playing outside." 👍 "Downloading a free game without asking." 👎 (This links to Stop-Ask-Tell.) "Eating dinner while watching a phone." 👎
4. **(3 min) My 2 promises.** Each child ticks 2 habits on the "Healthy Screens" card to try during exam month (screens off 1 hour before bed, the 20-20-20 break, ask before downloading, sit at a table).

### Skill Badge (M9)
No new Skill Badge this month: Part A's year list has 8 Skill Badges, M1–M8. February awards the term badge:

**Capstone Complete (term badge):** earned when the child (1) finishes a capstone that meets at least 6 of the 9 checklist must-haves, (2) completes the walk-me-through-it talk with one live change attempted, and (3) presents at the Final Showcase (or presents the recording, if genuinely absent).

**Badge catch-up:** S5 Station 4 is the last chance in the year to earn any missing Skill Badge with a short targeted task, so that children can reach "≥6 of 8".

### Parent update
> Namaste! February was **Capstone month**. Your child planned and built their **own** Scratch project, either a Dance Party or an original story, for a real audience they chose. They explained it to their facilitator and made a live change to show they really understand their code. Thank you for joining the **Story Explorers Expo**! Your child earned the **Capstone Complete** badge, and their **Explorer-3 certificate** is on its way (the digital badge comes to your email). Ask them: *"Who did you make your project for, and what would you add in Version 2?"* During exams, please help them keep our "Healthy Screens" promises.

### Final Showcase Run-Sheet: Story Explorers Expo

**Format:** a 90-minute Expo in the school hall or a large classroom. Up to 20 children and about 40–60 visitors (families, plus one visiting Class 1 or Class 2 section, which counts as the external audience for Gold). Adults: lead facilitator, co-facilitator, class teacher, and 2 volunteers. Where possible, run a joint Expo for all Explorer classes (3, 4, 5) with separate zones, which lets Class 3 see the Class 4 games.

**Countdown checklist**
| When | Task | Owner |
|---|---|---|
| T-21 days | Book the hall and date with the school (before the exam timetable starts). Invite the visiting Class 1/2 teacher. | Lead |
| T-14 days | Invitations home (children design them in S1–S2 spare time, or the facilitator prints them). Confirm photo opt-ins. Request the school assembly slot if any Gold candidates will present there. | Lead |
| T-7 days | Hall layout plan: stalls in a U-shape, main screen at the front, a "performance zone" for Dance Party projects. Book the projector, speaker and power. | Co-facilitator |
| T-3 days | Final `.sb3` files collected; **backup screen recordings of every capstone**; 2 USB sticks + 1 laptop | Lead |
| T-2 days | Print: stall cards, Glow slips, Capstone Complete stickers, certificates (if levels are finalised after S5), QR cards (private portfolio links that open only for parents), "Expo map" posters | Co-facilitator |
| T-1 day | Every project test-run on its own stall laptop. Chairs for grandparents. Water. A first-aid kit. | Both |
| Day, 60 min before | Set up the stalls, test the volume, open the projects at the title screen, run the Remember Ring with the children | All |

**Event timeline (90 min)**
| Time | Item | Notes |
|---|---|---|
| 0:00–0:08 | Arrival | Volunteers hand out the Expo map and Glow slips. Background: a loop of the "Year in 60 seconds" reel (screen-only clips). |
| 0:08–0:15 | Opening | Child hosts welcome everyone in English and Hindi or the regional language. The facilitator spends 3 min on "What a Story Explorer can do", showing the 4 CT strands with a project example of each. **No marks, no ranks, no earnings claims.** |
| 0:15–0:30 | **Main-screen Dance Party performances** (5–6 children × 2 min) | A short intro by each child, then the project on the big screen. Visitors can clap along. |
| 0:30–1:05 | **Expo rounds** (3 × 11 min) | Visitors circulate. Each child presents at their stall (intro, run, "one block", visitor question). The visiting Class 1/2 children tour with their teacher and get a **"Junior Critic" sticker** to give to their favourite project. |
| 1:05–1:15 | **Main-screen stories** (4–5 children × 2 min) | Choose a mix of tracks and levels, not only Gold candidates. |
| 1:15–1:25 | **Capstone Complete ceremony** | Every child is called by first name with their project title and gets a sticker. Certificates now, or in S7. |
| 1:25–1:30 | Close | Thank the families and the school. "In March: portfolio polish and a sneak peek at Class 4 Game Builders." Hand out the parent note about the Open Badge email and how portfolio privacy works. |

**Roles:** Lead = MC and main screen. Co-facilitator = floor support and tech fixes. Class teacher = the visiting class and families. Volunteer 1 = welcome desk and photo-policy guard (keeps the list of green-dot children). Volunteer 2 = backup videos and power.

**Contingencies:**
- **Stall laptop fails:** move the child to the "backup screen" (a spare laptop playing the recording) and the child narrates.
- **A project crashes mid-demo:** the child says "Let's debug!" and restarts from the green flag. This is a teachable moment, so cheer it.
- **Power cut:** children present their Capstone Planner as a "storyboard talk", and the main-screen performances become live re-enactments (children act out their dance plan).
- **A child is overwhelmed:** a quiet corner with a facilitator, presenting to just their family.
- **A visitor asks about fees or "what will my child earn later":** no claims. Hand over the programme brochure, and refer them to the centre coordinator.

**Privacy rules:** first names only. No public posting without separate consent. Photos only of opted-in children (green dot = no photo). QR links open private portfolios for that child's parent only. Visitors don't log in or use devices.

### Facilitator tips & troubleshooting
| Problem | Fix |
|---|---|
| Child changes track in S3 | Allowed only if the new plan is small. Otherwise start a "Version 2" list for after the showcase. |
| Pair arguing over device time | Use a visible timer for 12-minute driver turns, and check that both files get saved. |
| A capstone is a near-copy of an earlier class project | Fine for Bronze, provided the must-haves are newly built. To move up, ask "What's one thing only *you* would add?" |
| A child's walkthrough is mostly memorised | Ask an unexpected question: "What happens if I delete this wait?" Then let them predict and test. |
| Live change fails | This counts as an *attempt*. Note how the child debugs. Proficient needs the change to work with at most one hint. |
| Not enough interview time in S5 | Use the 2 interview corners, run more interviews in the S6 pre-show time, and finish in S7 before the ceremony. |
| A file got overwritten by the partner | Restore from the last USB backup. This is why we back up every session. |
| Exam-season absences | Interviews and badge catch-ups can move to M10 S1. Certificates are issued once the criteria are met, and a late certificate still counts. |

---

---

## Month 10: March — Reflect & Level Up (light)

| Month # | Calendar month | Theme | Sessions | Driving question |
|---|---|---|---|---|
| M10 | March (light, exam season) | Reflect & Level Up: portfolio video, Class 4 preview (first game) | 4 | **"What have I learned this year, and what will I make next?"** |

**Outcomes** (children will be able to):
1. Choose their best work from the year and say what they learned from each piece.
2. Record a short, screen-only portfolio video (30-60 s) with captions and no personal details.
3. Try a first simple game (a sprite that catches or dodges) as a preview of Class 4.

**Standards**
- CBSE CT&AI (Prep): reflection on computational thinking; communication of learning.
- NCERT Maths Mela Cl. 3: data handling (tally of badges), counting and comparing; NCERT TWAU Cl. 3: growing and changing over the year.
- CSTA 1B: 1B-AP-10 (events, sequences, loops), 1B-AP-12 (modify), 1B-AP-15 (debug), 1B-IC-20 (share work responsibly).
- AI4K12: Big Idea 3 (Learning): revisit "learns from examples and can be wrong" in one sentence.

**Materials:** Year-journey timeline strip (10 months); portfolio folder with all `.sb3` files and clips; badge card per child; screen-recording tool or the facilitator's recording laptop (no face, no voice unless parent opt-in); caption cards; starter `C3-M10-Catch-Starter.sb3` (a basket sprite on `when [left arrow] key pressed` / `when [right arrow] key pressed`, one falling apple); Level Up stickers; certificate-catch-up sheet for the "Not Yet" route.

**Vocabulary:** Portfolio, Reflect, Level Up, Score (a variable that counts points), Variable, Game, Preview.

**Digital citizenship micro-lesson (8 min, S2): "My Portfolio, My Choice"**
- Children decide what stays private in their video (no faces, no names beyond the Revonix name, no school).
- Rule: ask a grown-up before sharing any video outside class; share only with family.

**Skill Badge:** none new. All learners receive the **Level Up** sticker in S4 (does not count toward certification). S1 is the final catch-up window: missed Skill Badges and unfinished "walk me through it" interviews from the Year-End Not Yet route are completed here; a late certificate still counts.

**Parent update (end of March):** Namaste! We finish Story Explorers! This month your child looked back on ten months of work, picked their best projects, made a short portfolio video and got a first taste of a game for Class 4. Ask: "Which project are you proudest of and what would you add next?" Please keep the portfolio folder; we will send it home with the certificate.

**Troubleshooting**
- Exam-season absences and low attendance: S1 doubles as catch-up; record interviews in the first 10 minutes while others work.
- Child cannot choose one project: use "heart, brain, hand": the one I love, the one that taught me most, the one I made all by myself.
- Game starter feels too hard: switch off the falling apple and keep only the basket moves; add the apple on S3.

### Session plans

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LE-C3-M10-S1 | Reflect on the year; catch up missing badges | Remember Ring: ten months in 10 picture cards (8). Hook: "Guess the project" from a 10 s clip (5). Teach: year-journey timeline; stick a badge sticker on each month (7). Build: choose 3 pieces (heart, brain, hand) and write one line each; catch-up children finish badge work or interview with the facilitator (25). Share: pair-share "I learned that..." (5). | Support: draw instead of write. Stretch: write advice for Class 2 children. | Draw a heart, a brain, and a hand beside your 3 choices. |
| LE-C3-M10-S2 | Plan and record the portfolio video + "My Portfolio, My Choice" | Remember Ring (5). Micro-lesson (8). Teach: 3-shot plan: title card, 2 projects running, "what I learned" caption (7). Build: record screen clips of 2 projects; add captions with `say` or caption cards (25). Share: play clips, give a kind comment (5). | Support: facilitator operates recording. Stretch: add a "next time I will..." caption. | Tick: my video has a title / 2 projects / a caption. |
| LE-C3-M10-S3 | Class 4 preview: a first catch game with a score | Remember Ring: events, loops (5). Hook: play the starter game, ask "what is missing?" (5). Teach: `when [left arrow] key pressed`, `change x by (-10)`; falling apple with `go to x: (pick random -200 to 200) y: (180)` and `repeat until <touching [basket]>`; `set [score] to (0)` and `change [score] by (1)` (12). Build: pairs add score and a "You win!" `say` (23). Share: play each other's game (5). | Support: pre-built apple script. Stretch: add a second falling item that subtracts a point. | Draw the block that gives a point. |
| LE-C3-M10-S4 | Celebrate: Level Up and sharing | Remember Ring (5). Hook: a quick parent-visible mini-gallery or class screening of the best clips (10). Build: finalise portfolio folder (name, files, clips, reflection card) (10). Ceremony: distribute Level Up stickers, remaining certificates, and the Class 4 invitation (15). Reflect: each child gives one "thank you" (10). | Support: peer helper packs the folder. Stretch: child introduces a friend's project. | Finish: "Next, I want to make ___." |

### Monthly project brief: Portfolio video + first game
**Brief for children:** "Show the best of you! Pick three projects, record a short video about them, and try a first game for fun."
- **Must have:** 3 chosen projects with a one-line reflection each; a 30-60 s screen-only video with captions; the Catch game playable with a score.
- **Nice to have:** a game that adds a second object; advice for next year's class.
- **Portfolio entry:** the full folder (all `.sb3` files, clips, reflection card).

**Rubric**
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Video has one clip; game does not run | Video has 2 clips; game runs without score | Video with 3 parts; game runs with a working score | Game and video are polished; score resets on flag |
| **Concept use** (events, loops, variables) | Cannot say what a score does | Uses starter script unchanged | Explains `change score by 1` and the loop | Changes the speed, rules or score and says why |
| **Creativity / Design** | Titles missing | Plain captions | Clear captions and own theme | Original story, art or game twist |
| **Process** (reflection) | No reflection | One-word reflection | Reflection for each piece, with a reason | Sets a goal for next year with a plan |

*I can:* ⭐ I picked my projects. ⭐⭐ I made a video. ⭐⭐⭐ My game works. ⭐⭐⭐⭐ I can tell what I want to learn next.

# Year-End

## Explorer-3 Certification Criteria

Every child who completes the year receives an **Explorer-3 certificate**. The level shows what the child *can do now*, and every level is a real achievement. Levels are decided by the facilitator from evidence (observation journal, capstone rubric, portfolio), never by comparing children.

**Entry requirements for any level:** at least **75% attendance** (catch-up sessions count), at least **6 of the 8 skill badges** (Robot Commander, Scene Maker, Chatterbox Director, Remix Ranger, Loop Dancer, Storyboard Artist, Folk-Tale Animator, AI Explorer), a **completed capstone** (an own animated story that runs start to finish), and a **portfolio** (see checklist below).

| Level | What it means | Evidence needed |
|---|---|---|
| **Bronze** | "I can make a story move." The child meets all four entry requirements. | Capstone runs; child can name the blocks used for movement, talking and looping; 6+ badges; portfolio folder complete. |
| **Silver** | "I can plan, build and explain." Bronze, plus **Proficient on most capstone criteria** (3 of 5 rubric rows at Proficient or higher). | Storyboard matches the finished story; child explains 2 blocks in the walkthrough; completes the live-change card with help. |
| **Gold** | "I can make something for other people." Silver, plus **Advanced** on at least 2 rows and **an external audience** (parents at the Expo, another class, or a younger class). | Child presents to a real audience, collects one piece of audience feedback, and makes one change because of it. |

Children below Bronze receive a **"Keep Exploring" note** with two next steps and a catch-up plan; they are always welcome in Class 4. Facilitators record the reason for each level in one sentence for the parent update.

## Final Capstone Rubric: "My Animated Story"

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Story stops or needs help to run | Runs with 1 scene; some blocks do not work | Runs start to finish with 2-3 scenes, no stuck parts | Runs reliably with smooth scene changes and a clear ending |
| **Concept use** (events, loops, sequence, broadcast) | Blocks placed without a reason | Uses sequence and one event | Uses events, a loop and sequence; can say why each is used | Also uses `broadcast` or a variable; changes one on request in the live-change test |
| **Creativity / Design** | Backdrops and sprites copied unchanged | Some own choices (colours, sounds) | Own characters, backdrops and sounds that fit the story | Original idea with a message or twist; audience can follow without help |
| **Process** (plan, test, fix) | No storyboard | Storyboard exists but story differs | Storyboard followed; one bug found and fixed | Tested with a friend, fixed a bug and wrote what changed |
| **Communication** | Cannot say what the story does | Says what happens in the story | Tells the story and explains 2 blocks ("walk me through it") | Explains clearly to a visitor and answers one question |

*Child-friendly stars:* ⭐ My story moves. ⭐⭐ My story has a start, middle and end. ⭐⭐⭐ I can explain my blocks. ⭐⭐⭐⭐ I made it for someone and changed it after feedback.

## Portfolio Checklist

- [ ] Folder named `firstname-Class3` with all `.sb3` files saved and backed up
- [ ] Capstone story file and a 30-60 s screen clip of it running
- [ ] Storyboard (photo or scan) for the capstone
- [ ] One project from each term (for example My Day, a Panchatantra scene, an AI sorting game card)
- [ ] 8 skill badge stickers on the badge card
- [ ] "My Year in Code" reflection page (a drawing per term)
- [ ] Capstone Reflection page: "I can ___ / hardest part ___ / Version 2 ___"
- [ ] Facilitator observation notes and rubric sheet
- [ ] Credit lines for any remixed sprites or sounds
- [ ] Privacy check: first name only, no photos of faces, no personal details on public work

## Year Summary: Skills Radar

At the end of Class 3, **Proficient** on each axis looks like this:

| Axis | Proficient at Class 3 looks like |
|---|---|
| **Computational Thinking (CT)** | Breaks a story into scenes, orders steps, spots a repeating pattern and replaces it with a loop; finds and fixes a simple bug. |
| **Coding** | Uses Scratch events, motion, looks, sound, `repeat`, `wait` and `broadcast` to build a 2-3 scene project without a template. |
| **Making** | Plans on paper, builds a finished animated story, saves and backs up, and gives credit when remixing. |
| **AI** | Explains that AI learns from examples and can be wrong, using the fruit-sorting game as proof. |
| **Design** | Chooses backdrops, characters and sounds to suit a story; keeps text readable for an audience. |
| **Communication** | Presents the story, explains two blocks aloud, and gives kind Glow and Grow feedback. |

Radar scale used in reports: **1 Beginning, 2 Developing, 3 Proficient, 4 Advanced**. Parents receive the radar with one sentence per axis.

## Bridge to Class 4: Game Builders

- **Stories become games.** Events that start a story now respond to the player (arrow keys, mouse clicks).
- **Variables arrive.** The score in the Month 10 catch game becomes lives, timers and levels.
- **Loops get smarter.** `repeat` grows into `forever` with `if` conditions and `repeat until`.
- **Testing with players.** Children playtest each other's games and fix what players find confusing.

**Summer suggestion (about 20 min, 3 times a week):** remix one Scratch project and add one change; draw a game idea (hero, goal, obstacle) in a notebook; play two simple games and write what makes them fun. Screen time stays within the family's rules.
