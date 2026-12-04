# Class 6: Maker. Months 6–10 (November–March) + Year-End

*Revonix Labs Curriculum 2.0 · Builder level · Part B (Agent B). Part A (Class Overview + Months 1–5) is in `months-01-05.md` in this folder.*
*Follows `00-framework.md` (v1, Oct 2026). Session length: **70 minutes**. Batch: ≤24 in-school (≤10 online). 1 device per student; kits shared 1 per 2–3.*

---

## How to read this file

| Item | Convention used here |
|---|---|
| Lesson ID | `LB-C6-M[month]-S[session]` (L**B** = Builder level). Example: `LB-C6-M6-S3` = Builder, Class 6, Month 6 (November), Session 3. |
| Remember Ring | 5-minute warm-up, 3 questions. Tagged **[1w]** (about 1 week / 2 sessions back), **[4w]** (about 4 weeks back) and **[12w]** (about 12 teaching weeks back, i.e. Months 2–5). Asked orally, on mini-whiteboards or as a show-of-fingers quiz. Not graded individually; counts toward the 15% exit ticket/Remember Ring component as participation. |
| Flow | Minutes always sum to **70**. Rough Builder split: instruction/demo ~20%, guided ~30%, independent/team ~35%, share/reflect ~15%. |
| Code | micro:bit code is shown as **MakeCode Blocks** (named in bold, e.g. **on button A pressed**) and, where useful, the matching **MakeCode JavaScript** (what students see if they click the JavaScript tab). Class 6 students build in Blocks; JS is shown for facilitators and as a "peek" stretch. |
| AI | **No individual chatbot accounts in Class 6. No student ever logs into a chatbot.** AI appears only through the "AI explains my code" protocol in Part A §8: the facilitator runs a Revonix-approved assistant on their own account, on the projector, pasting only pseudonymous code (Maker Names) and using the standard class prompt ("Explain… do NOT rewrite or fix it… one hint as a question"). Every student keeps an **AI log page** in their Maker Journal for each project: *What I asked · What AI said · What I already knew · What I learned · One thing AI got wrong or I wasn't sure about.* |
| Electrical safety | **5V/3.3V only.** micro:bit runs at 3V. Power only from a laptop USB port, a USB power bank, or a 2×AAA battery pack. **No mains (230V), no loose Li-ion cells, no soldering in Class 6.** Every real-hardware session starts with the 30-second **"Plug Check"** (see Month 6). |

### Skill Badges for the year (8 skill badges + 2 term badges)

> Badge names match Part A (`months-01-05.md` §7). Part B defines the criteria for M6–M8 and the term badges.

| Month | Skill Badge | Notes |
|---|---|---|
| M1 Apr | Maker Spark | (defined in Part A) |
| M2 Jul | Tag Tamer | (defined in Part A) |
| M3 Aug | Style Smith | (defined in Part A) |
| M4 Sep | Remix Ranger | (defined in Part A) |
| M5 Oct | App Igniter | (defined in Part A) |
| **M6 Nov** | **Circuit Cadet** | Defined below |
| **M7 Dec** | **Sensor Scout** | Defined below; plus term badge **Showcase Star** |
| **M8 Jan** | **Triple Maker** | Defined below (site + app + gadget on one theme) |
| M9 Feb | *(term badge)* **Capstone Complete** | Term badge, not one of the 8 skill badges |
| M10 Mar | *(bonus)* **Level-Up Portfolio** | Recognition only; does not count toward the "6 of 8" rule |

---

# MONTH 6: NOVEMBER · Circuits 101

| | |
|---|---|
| **Month #** | M6 |
| **Calendar month** | November |
| **Theme** | Circuits 101: Tinkercad Circuits (LED, resistor, switch) → micro:bit inputs and outputs |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How does electricity make a light turn on, and how can a tiny computer decide WHEN it turns on?"* |
| **Project / artifact** | A set of 4 simulated circuits in Tinkercad + a **micro:bit Reaction Game** (simulator and real board) |

### 6.1 Learning outcomes
Students will be able to:
1. Build and explain a complete (closed) circuit with a battery, LED, resistor and switch in Tinkercad Circuits, and say why the LED needs a resistor.
2. Tell series from parallel wiring by predicting and then testing LED brightness.
3. Sort parts of a system into **input → process → output**, and name the micro:bit's built-in inputs (buttons A/B, touch logo, accelerometer/shake) and outputs (5×5 LED display, speaker).
4. Program a micro:bit reaction game in MakeCode Blocks using events, a variable, a random pause and the running-time timer.
5. Wire an external LED to a micro:bit pin with crocodile clips and follow the Plug Check safety routine.

### 6.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI framework (Classes 6–8, 2026-27) | CT: decomposition (input/process/output), algorithms (game logic), debugging. AI foundations: "machines sense and respond" (precursor to perception in M7). *(Verify strand names against cbseacademic.nic.in/ct-ai.html.)* |
| CBSE skill modules (Classes 6–8) | Coding module: events, variables, conditionals; links to AI module "how machines take input". |
| NCERT Science | Previews NCERT *Curiosity* (Class 7) "Electricity: Circuits and their Components" (closed/open circuit, switch, cell symbol). *(Verify chapter number.)* Links to Class 6 *Curiosity* "Exploring Magnets"/"Materials Around Us" (conductors vs insulators). |
| NEP 2020 / NCF-SE 2023 | Vocational Education, Middle Stage: **work with machines and materials** (safe use of tools, simple electrical systems). Kaushal Bodh 6 project skills. |
| CSTA (Level 2) | 2-CS-02 (combine hardware and software), 2-CS-03 (systematic troubleshooting), 2-AP-13 (decompose), 2-AP-11 (variables), 2-AP-17 (test), 2-IC-20 (impacts, via digital-citizenship lesson). |
| AI4K12 | Big Idea 1 *Perception* (seeded: computers sense via sensors). |

### 6.3 Materials & tech
| Item | Ratio | Approx. cost (INR) | Notes |
|---|---|---|---|
| Laptop/desktop with Chrome/Edge | 1 per student | (school) | |
| **Tinkercad Circuits** – https://www.tinkercad.com/circuits | 1 per student | Free | Use a **Tinkercad Classroom** with class code + nickname login (no student email needed). Nickname = the student's **Maker Name** from April (e.g., PixelTiger). |
| **MakeCode for micro:bit** – https://makecode.microbit.org | 1 per student | Free | No login. Projects save in the browser; students also **download the .hex** into their portfolio folder. Do **not** use public "Share" links in Class 6. |
| BBC micro:bit V2.2 (with USB cable) | 1 per 2–3 students | ~1,999 + cable ~100 | 10 boards for a batch of 24 (8 groups + 2 spares) |
| 2×AAA battery pack with switch + 2 AAA cells | 1 per kit | ~150–250 + ~40 | For untethered use. No Li-ion. |
| Crocodile-clip leads (set of 10) | 1 per kit | ~80–120 | |
| 5 mm LEDs (red/green/yellow), 220 Ω and 100 Ω resistors | 1 small packet per kit | ~50 + ~30 | |
| Piezo buzzer (optional; V2 has a built-in speaker) | 1 per kit | ~20 | |
| Cardboard, masking tape, markers, sticky notes | Shared | ~200 per class | |
| Unplugged: rope loop (~6 m), small ball, printed "part cards" | 1 per class | ~150 | For the human circuit activity |
| **Kit subtotal** | per kit of 2–3 | **≈ ₹2,400–2,600** | **≈ ₹800–1,250 per student** at 1:2–1:3. Batch of 24: ~₹25,000 for 10 kits (reused M7–M9). |

**Offline fallback:** MakeCode offline app (Windows) or the in-browser simulator once loaded; if Tinkercad is down, do the **paper circuit** version: CR2032 3V coin cell + LED + aluminium-foil "wires" on card (facilitator holds and counts coin cells, see safety). Printed Tinkercad screenshots for "spot the mistake" drills.

### 6.4 Key vocabulary
circuit (closed/open) · current · voltage (V) · battery/cell · LED (anode +, long leg / cathode −, short leg) · resistor (Ω, ohm) · switch / push button · series · parallel · short circuit · conductor / insulator · input · output · process · pin (P0, P1, P2, 3V, GND) · event · variable · random · timer (running time, milliseconds)
*Hindi gloss (optional):* परिपथ (circuit), धारा (current), प्रतिरोधक (resistor), स्विच, निवेश/निर्गम (input/output).

### 6.5 Electrical safety notes for November
- **Tinkercad first, always.** Every circuit is built in the simulator before any real part is touched. In Tinkercad, a burnt LED shows an "exploded" warning: that is the *point*; we break things virtually, never physically.
- **Voltage limits:** micro:bit = 3V. Battery packs = 2×AAA (3V). No 9V batteries in the room this month (keeps the rule simple: "3 volts, no more").
- **Coin cells (paper circuit fallback only):** facilitator hands out and **counts back in** every CR2032. Swallowed button cells are dangerous; they never go in pockets or bags.
- **The Plug Check (30 seconds, before every power-on):** (1) no metal clip touching another clip it shouldn't; (2) 3V and GND are never clipped directly to each other (that is a short circuit); (3) USB cable from laptop or power bank only; (4) partner says "checked" out loud. Unplug before changing any wire.
- **No soldering, no mains plugs, no opening laptop chargers.** If a board gets hot, unplug and call the facilitator.
- Hands dry; no water bottles on the build table.

---

### Session plans: Month 6

#### LB-C6-M6-S1 · The Human Circuit & My First LED (Hook & Learn)
**Objectives:** Students will be able to (1) explain that current flows only in a closed loop; (2) build a battery–resistor–LED circuit in Tinkercad; (3) identify LED polarity.
**Remember Ring:**
1. [1w] In App Inventor, which block runs code when a user taps a button? (*when Button1.Click*)
2. [4w] What did the "AI explains my code" demo get right, and what did we have to check ourselves?
3. [12w] Which HTML tag makes a link, and which attribute holds the address? (`<a>`, `href`)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Warm-up / Remember Ring | 3 questions on mini-whiteboards. |
| 5–10 | Hook | Lights off. Facilitator shows a torch. "There's no computer inside this torch. So how does it know to light up?" Show a festival *diya*-style LED light from Diwali: "Last month you made a Diwali app. This month we make the lights." |
| 10–22 | Teach (unplugged) | **Human Circuit:** students stand in a ring holding a rope loop (the wire). One student is the "battery" who pushes the rope; one holds a bell (the "LED") that rings when rope moves past. Open the loop (one student lets go): nothing moves. Add a "resistor" student who grips the rope gently (slows it). Discuss: closed vs open circuit; resistor slows the current. |
| 22–40 | Guided build | Join Tinkercad Classroom with class code + nickname. Facilitator models on the projector: add **2×AA battery pack (3V)** + **LED** + **220 Ω resistor**; wire + to resistor → LED anode (bent/long leg) → cathode → −. Click **Start Simulation**. Then deliberately flip the LED: it stays off (polarity). Then remove the resistor and use a **9V battery** in the *simulator only*: LED "explodes". Say: "That's why we never do this in real life, and why the resistor is there." |
| 40–60 | Independent build | **4-LED challenge** in Tinkercad: (a) red LED on; (b) green LED that only lights if wired the right way round (students annotate which leg is which); (c) find the bug in a starter circuit (facilitator-shared copy with the LED reversed); (d) stretch: change the resistor to 1 kΩ and describe brightness. |
| 60–70 | Share & Reflect | 2 pairs show their screens. **Exit ticket.** Save/rename circuit as "M6-S1-FirstLED-[nickname]". |

**Differentiation:** *Support:* pre-built "almost done" circuit with one missing wire; colour-coded wires (red = +, black = −). *Stretch:* add a second LED of a different colour; predict whether the same resistor works.
**Common misconceptions:** "Electricity is used up in the bulb, so the return wire isn't needed" (show: remove return wire → off). "LEDs work either way round" (they don't; they are one-way valves). "Bigger resistor = brighter" (opposite).
**Exit ticket:** Draw a closed circuit with battery, resistor and LED; mark the LED's long leg. *One-line answer:* What happens if you open the loop?
**Facilitator notes:** Set up the Tinkercad Classroom and nicknames list **before** S1 (allow 20 min). Keep the nickname ↔ real-name list offline with the facilitator only (DPDP). The 9V "explosion" is simulator-only; say so explicitly. If Tinkercad is slow, pair students on one screen for the guided part.

---

#### LB-C6-M6-S2 · Switches, Series & Parallel (Hook & Learn)
**Objectives:** Students will be able to (1) add a slide switch and a push button to control an LED; (2) predict and test brightness in series vs parallel; (3) design a two-LED "torch" with one switch.
**Remember Ring:**
1. [1w] Why does an LED need a resistor? (*limits current so the LED isn't damaged*)
2. [4w] In App Inventor, what is the difference between the Designer and the Blocks editor?
3. [12w] Write the CSS to make all `h1` headings dark blue. (`h1 { color: darkblue; }`)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show a string of Diwali fairy lights (unplugged, low-voltage USB type). "When one bulb in some old strings goes out, ALL go dark. In others, only one goes dark. Why?" Students vote. |
| 10–22 | Teach (PRIMM-style predict) | On the projector: two LEDs in **series** vs two LEDs in **parallel** (each with its own resistor). Students **predict** which is brighter and what happens if one LED is removed, *then* run. Introduce **slide switch** and **push button** (momentary): "A switch is a door in the loop." |
| 22–40 | Guided build | Build together: battery → slide switch → resistor → LED. Then swap for a push button. Discuss: when would you want a push button (doorbell) vs a slide switch (torch)? |
| 40–60 | Independent build | **Torch design brief:** "Design a 2-LED torch for a power-cut night in your town. One switch must turn both LEDs on. If one LED fails, the other must stay lit." (Answer: parallel.) Students label their circuit with text notes in Tinkercad. Stretch: add a push-button "SOS" LED. |
| 60–70 | Share & Reflect | Pairs compare: series vs parallel; one "Glow" each. Exit ticket. |

**Differentiation:** *Support:* printed wiring diagram to copy. *Stretch:* 3 LEDs in parallel with one switch each (like a switchboard at home).
**Common misconceptions:** "Current goes to the first LED and runs out" (series LEDs dim *equally*). "A switch makes electricity" (it only opens/closes the path). "Push button and slide switch are the same."
**Exit ticket:** "Your fairy lights all go off when one breaks. Series or parallel?" + one reason.
**Facilitator notes:** Tinkercad's push button has 4 legs; legs on the same side are internally connected in pairs, which confuses students. Teach the rule "wire across the gap (diagonal legs)". Keep the real fairy-light string **unplugged** or USB-powered; never mains in class.

---

#### LB-C6-M6-S3 · Resistors and the "LED Survival" Challenge (Practice & Modify)
**Objectives:** Students will be able to (1) explain resistance with a water-pipe analogy; (2) use the Tinkercad multimeter to measure current; (3) choose a safe resistor so an LED "survives".
**Remember Ring:**
1. [1w] Series or parallel: which keeps other LEDs on when one fails?
2. [4w] In your Diwali app, how did you switch from Screen1 to Screen2? (*open another screen block*)
3. [12w] What does `alt` text do for an image, and who does it help? (*describes the image; screen-reader users, slow internet*)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Pour water through a wide straw and a narrow straw into two cups (or show video). "The narrow straw is a resistor." |
| 10–24 | Teach | Voltage = push, current = flow, resistance = narrowness. Show Tinkercad **multimeter** in current mode wired *in series*. Measure current with 100 Ω, 220 Ω, 1 kΩ. Students record in a table. Introduce the safe zone: "about 20 mA or less for our LEDs" (Tinkercad flags overcurrent). No formulas required; Ohm's law (V = I × R) shown as a **stretch** only. |
| 24–42 | Guided build | **LED Survival:** Facilitator gives 3V and 9V (sim-only) batteries. Students find the smallest resistor that keeps the LED safe for each and fill a 2-row table. Resistor colour bands introduced with a printed chart (red-red-brown = 220 Ω). |
| 42–60 | Independent build | **Mystery boxes:** 3 starter circuits shared via Tinkercad class (one has a short circuit, one has a reversed LED, one has a missing resistor). Students diagnose and fix each, and write the bug in their **debug journal** using "I noticed… I think… I tried… It worked/didn't". |
| 60–70 | Share & Reflect | "Debug detectives": 3 students explain one fix each. Exit ticket. |

**Differentiation:** *Support:* table pre-filled with resistor values; students only fill "LED OK? Yes/No". *Stretch:* use V = I × R to predict current before measuring; compare prediction vs reading.
**Common misconceptions:** "The multimeter goes across the LED for current" (current = in series; voltage = across). "Resistor direction matters" (it doesn't; LEDs do). "Short circuit means a short wire" (it means a path with almost no resistance from + to −).
**Exit ticket:** Name one bug you fixed today and how you found it.
**Facilitator notes:** Start the **debug journal** today (a page per bug, in a notebook or the portfolio folder); it feeds the Process criterion all term. Have the 3 "mystery box" circuits ready in the Tinkercad class as copies.

---

#### LB-C6-M6-S4 · Input → Process → Output on the micro:bit + Digital Citizenship (Practice & Modify)
**Objectives:** Students will be able to (1) sort everyday devices into input/process/output; (2) program the micro:bit's buttons, touch logo and shake to produce display and sound outputs; (3) check an AI answer against a simulator instead of trusting it.
**Remember Ring:**
1. [1w] Where does the multimeter go to measure current: in series or across?
2. [4w] App Inventor: name one *event* and one *output* component from your Diwali app.
3. [12w] Back in April's name badge: which MakeCode block showed scrolling text? (**show string**)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show a lift (elevator) button, an auto-rickshaw meter, a water purifier light. "Every gadget does three things: notices, decides, does." |
| 10–18 | Teach (unplugged) | **I-P-O sort:** card sort in pairs (mobile phone camera, traffic signal, ceiling fan regulator, microwave timer, school bell). Map micro:bit parts: inputs (buttons A/B, logo touch, accelerometer, light, temperature, microphone), process (the chip), outputs (LED grid, speaker, pins). |
| 18–34 | Guided build (MakeCode) | Build together in the simulator: **on button A pressed** → **show icon** (heart); **on button B pressed** → **play tone Middle C for 1 beat**; **on shake** → **show number (pick random 1 to 6)** (a dice for Ludo). Download to real boards in groups; run Plug Check first. |
| 34–52 | **Digital citizenship micro-lesson (18 min)** | **"Is the AI always right about my circuit?"** (see 6.8). |
| 52–64 | Independent build | **Mini-remix:** add **on logo pressed** (V2) to show a custom 5×5 pattern; make A+B together clear the screen. |
| 64–70 | Share & Reflect | Exit ticket. Save .hex as "M6-S4-IPO-[nickname].hex". |

**Differentiation:** *Support:* starter project with the A-button event already placed. *Stretch:* make the dice show dots like a real die using **if … then … else if** on the random number.
**Common misconceptions:** "The micro:bit 'knows' it was shaken because it can see" (it feels movement with an accelerometer). "Code runs only once" (event blocks run every time the event happens). "Downloading = running on the board" (must copy .hex to the MICROBIT drive or use WebUSB pairing).
**Exit ticket:** For a traffic signal, write one input, one process, one output.
**Facilitator notes:** Practise **WebUSB pairing** (Chrome/Edge: "Connect device") before class; the fallback is drag-and-drop of the .hex onto the MICROBIT drive. Label boards and cables with group numbers. This is the first real-hardware day: model the Plug Check out loud.

---

#### LB-C6-M6-S5 · Build the Reaction Game (Create)
**Objectives:** Students will be able to (1) use a variable and the **running time (ms)** block to measure time; (2) add a random wait so the game can't be predicted; (3) test the game and record reaction times.
**Remember Ring:**
1. [1w] Which micro:bit input feels movement? (*accelerometer*)
2. [4w] In App Inventor, what does a Label do vs a Button?
3. [12w] What's the difference between `padding` and `margin` in CSS?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Ruler-drop reaction test in pairs (catch a falling 30 cm ruler; read cm). "Cricketers facing a 140 km/h ball have about 0.4 seconds. Can a micro:bit measure *your* reaction time more precisely than a ruler?" |
| 10–22 | Teach (Use → Predict) | Show the finished game running. Students **predict** what each block does before the facilitator explains. Key ideas: a **variable** is a labelled box (`start`); **running time (ms)** is a stopwatch that started when the board switched on; difference = reaction time. |
| 22–42 | Guided build | Build step by step (Blocks), test in simulator: |
| 42–62 | Independent build | Students play 5 rounds each, record times in a table, and **modify** one thing: icon, tone, wait range, or show time in a friendlier way. |
| 62–70 | Share & Reflect | Fastest average in class (celebrate *improvement*, not just speed). Exit ticket. |

Guided build code (MakeCode JavaScript view; students build the Blocks version):
```javascript
let start = 0
let waiting = false
basic.showString("R")
basic.pause(randint(1000, 4000))   // random wait: 1 to 4 seconds
basic.showIcon(IconNames.Heart)    // GO signal
start = input.runningTime()
waiting = true

input.onButtonPressed(Button.A, function () {
    if (waiting) {
        basic.showNumber(input.runningTime() - start)  // reaction time in ms
        waiting = false
    } else {
        basic.showIcon(IconNames.No)   // pressed too early!
    }
})
```
*Blocks names:* **on start**, **show string**, **pause (ms)** with **pick random 1000 to 4000**, **show icon**, **set start to running time (ms)**, **set waiting to true**, **on button A pressed**, **if … then … else**, **show number (running time − start)**.

**Differentiation:** *Support:* "Parsons blocks" (all blocks given, jumbled; students order them). *Stretch:* convert ms to seconds with one decimal place; or restart a new round when B is pressed (move the start sequence into a **function** named `newRound`).
**Common misconceptions:** "running time = time since I pressed start" (it's since power-on; that's why we subtract). "The random number is the same every time" (test it 5 times). "`=` in `set waiting to true` means 'is equal to'" (it means *store*).
**Exit ticket:** If `start` = 5200 and you press at 5650, what number appears? (*450*)
**Facilitator notes:** Long numbers scroll slowly on the 5×5 display; tell students to wait for the full number. Simulator times are not reliable for real reaction tests; use real boards for the data table.

---

#### LB-C6-M6-S6 · Leaving the Board: External LED & 2-Player Mode (Create, mid-point peer check)
**Objectives:** Students will be able to (1) wire an LED to pin P0 and GND with crocodile clips (simulated first in Tinkercad's micro:bit); (2) use **digital write pin** to switch it on/off; (3) give and use structured peer feedback at the mid-point.
**Remember Ring:**
1. [1w] Why do we subtract `start` from `running time`?
2. [4w] In your Diwali app, how did you play a sound? (*Sound/Player component + .Play block*)
3. [12w] Name two ways to make a web page easier to read for everyone (font size, contrast, headings…).

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "A quiz show buzzer: two players, one light. Who pressed first?" |
| 10–20 | Teach | Pins as "doors" the micro:bit can open: **digital write pin P0 to 1** (3V on) / **0** (off). In **Tinkercad Circuits**, place a micro:bit, an LED and a 100 Ω resistor; wire P0 → resistor → LED long leg; LED short leg → GND. Simulate with blocks. |
| 20–35 | Guided build (real hardware) | Plug Check → crocodile clips on real board: P0 → resistor → LED (+), LED (−) → GND. Add to reaction game: GO signal also turns the external LED on; LED off after the press. |
| 35–50 | Independent build | **2-player mode:** A = Player 1, B = Player 2; whoever presses first after GO wins; show "1" or "2". Early press = that player loses the round. |
| 50–62 | **Mid-point peer check** | Pairs swap games. Feedback card: "It works when… / It breaks when… / I'd add…". Each group writes 2 fixes on sticky notes. |
| 62–70 | Share & Reflect | Exit ticket. Clips off, boards back in labelled boxes (unplug first). |

**Differentiation:** *Support:* use the on-board display only (skip external LED) and focus on 2-player logic. *Stretch:* a second LED on P1 (green = Player 1, red = Player 2).
**Common misconceptions:** "Pins are always on" (they're off until you write 1). "The LED goes from P0 straight to 3V" (no: P0 is the supply, GND is the return). "Clipping 3V to GND makes it work faster" (that's a short circuit; Plug Check catches it).
**Exit ticket:** Draw the wiring P0 → ? → LED → ?
**Facilitator notes:** Crocodile clips touching each other across the edge connector is the #1 fault; keep clips flat and spread out. Some LEDs in cheap packets are dead; keep a tested spare per table.

---

#### LB-C6-M6-S7 · Polish: Cheat-Proofing, Testing & Best Score (Polish)
**Objectives:** Students will be able to (1) write and run a 3-case test plan; (2) fix at least one bug found by a peer; (3) store and display a "best time" using a second variable.
**Remember Ring:**
1. [1w] Which block turns an LED on pin P0 on?
2. [4w] What is one thing you would improve in your October app, and why?
3. [12w] What does the CSS `border` property need to show? (*width, style, colour*)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show a "cheater": a student who holds the button down from the start. "Does your game catch them?" |
| 10–20 | Teach | **Test plan** table: Test / What I do / What should happen / What happened / Pass? Three required cases: (1) normal press after GO, (2) press before GO, (3) holding the button down. |
| 20–35 | Guided build | Add `best` variable: `if (time < best) { best = time }` and show best on **button B**. Set `best` to 9999 at start (explain why a big starting number). |
| 35–58 | Independent build | Run the test plan; fix 2 sticky-note bugs from S6; decorate a cardboard "game console" (masking tape, markers, labels A/B). Write the **AI log** entry if the facilitator class prompt was used (see notes). |
| 58–70 | Share & Reflect | Each group reads one "Fail → Fix" from their test plan. Exit ticket. |

**Differentiation:** *Support:* test plan pre-printed with cases 1–2; students only add case 3. *Stretch:* 3-round match that shows the winner after best of 3.
**Common misconceptions:** "If it worked once, it's tested." "best should start at 0" (then no time is ever smaller).
**Exit ticket:** Why does `best` start at 9999 and not 0?
**Facilitator notes:** **Facilitator-led AI moment (optional, 5 min):** on the projector, paste one group's (anonymised) code into the facilitator's approved AI assistant with the class prompt *"Explain what this micro:bit code does in 3 simple steps for a Class 6 student. Do not rewrite it."* Students compare the explanation with their own; they note in their AI log what was right and what they had to check.

---

#### LB-C6-M6-S8 · Circuit Gallery & Badge Day (Showcase)
**Objectives:** Students will be able to (1) demo their reaction game and one Tinkercad circuit and explain them; (2) give Glow & Grow feedback; (3) complete a portfolio entry and self-assessment.
**Remember Ring:**
1. [1w] Name the 3 test cases for the reaction game.
2. [4w] (Spiral back to M5) What is an *event*? Give one from App Inventor and one from MakeCode.
3. [12w] (Spiral to M2/M3) How do you link Page 2 of your site from Page 1?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Today you are museum guides for your own invention." Explain gallery rules and Glow & Grow cards. |
| 10–35 | Gallery walk | Half the groups stay at stations (demo + 1-minute explanation); half visit with Glow & Grow cards. Swap at 22 min. Facilitator does **1-minute oral checks**: "Point to the block that measures time." / **Live mini-mod**: "Make the GO icon a smiley." |
| 35–50 | Rubric self-assessment | Students score themselves on the M6 rubric (6.7), then facilitator confirms. |
| 50–64 | Portfolio entry | Add to portfolio folder: screenshot of 4 Tinkercad circuits, `.hex` file, photo of the console (hands/board only, **no faces** unless photo opt-in), test plan, 3-line reflection: "I learned… I struggled with… Next time…" |
| 64–70 | Badge & close | **Circuit Cadet** badges awarded. Preview: "Next month the micro:bit gets senses." |

**Differentiation:** *Support:* sentence starters on the station card. *Stretch:* students who finish early become "bug doctors" for other groups.
**Common misconceptions:** Students rate "Creativity" only by decoration; remind them it includes a new feature/idea.
**Exit ticket:** The reflection lines double as the exit ticket.
**Facilitator notes:** Photos: check the photo opt-in list before any camera comes out. Keep the gallery under 2 minutes per visit or the second half runs short.

---

### 6.6 Monthly project brief: "Reaction Game + Circuit Set"
**Brief:** Build a micro:bit Reaction Game that measures how fast a player reacts after a random wait, catches early presses, and lights an external LED on GO. Show 4 working Tinkercad circuits (first LED, switch, series vs parallel torch, fixed mystery circuit). Keep a test plan and at least 2 debug-journal entries.
**Team:** pairs/trios share a board; each student has their **own** MakeCode project and Tinkercad circuits.
**Deliverables:** `.hex` file, Tinkercad screenshots, test plan, debug journal entries, AI log page (from the class AI moment), console photo (no faces), reflection.

### 6.7 Rubric (4 criteria + Responsible AI use)
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Game or circuits don't run without help | Game runs; early-press or LED part missing | Game runs reliably, catches early presses, external LED works; all 4 circuits work | All of Proficient + extra feature (2-player, best score, best-of-3) that passes testing |
| **Concept use** (circuits, I-P-O, variables, events) | Can't name parts of the circuit or what the variable does | Names parts; explains with prompting | Explains closed loop, resistor role, polarity, and how `start` + running time work | Explains series vs parallel with a prediction, and could change the game logic live without help |
| **Creativity / Design** | Uses the demo unchanged | One cosmetic change | Own icons/sounds + a designed cardboard console with clear labels | Original twist (theme, mode, accessibility, e.g., sound cues for a player who can't see the screen well) |
| **Process** (testing, debugging, teamwork) | No test plan; no journal | Test plan partly filled; 1 journal entry | 3-case test plan run; 2+ journal entries with "I noticed / I tried"; Plug Check followed | Fixed peer-reported bugs and documented before/after; helped another group debug |
| **Responsible AI & privacy** | Used AI output without checking, or PII (real name/face/school) appears in work | AI log exists but thin; no PII | AI log entry: what was asked, what came back, what was checked against the simulator | Spotted and corrected an AI mistake, explained why it was wrong |

### 6.8 Digital citizenship micro-lesson (S4, 18 min): "Is the AI always right about my circuit?"
1. **(3 min)** Facilitator asks the approved AI assistant (facilitator account, projector): *"Can I connect an LED straight to a 9V battery without a resistor?"* and then a second, deliberately tricky question: *"Which leg of an LED is positive: the shorter one?"*
2. **(5 min)** Class reads the answers. Ask: "Does this sound confident? Is it correct?" (If the AI answers correctly, the facilitator shows a pre-saved screenshot of a wrong AI answer from a test run.)
3. **(6 min)** **Verify, don't trust:** pairs test the claim in Tinkercad and report back. Teach the rule: **"AI can be confidently wrong. Check it with a test, a book, or an expert."**
4. **(4 min)** AI log entry #1 of the month: "The AI said… I checked by… The truth is…".
**Takeaway line on the board:** *Confident ≠ Correct.*

### 6.9 Skill Badge: **Circuit Cadet**
Criteria (all required): (1) 4 working Tinkercad circuits including one fixed bug; (2) reaction game that catches early presses; (3) explains closed loop + resistor role in the oral check; (4) follows the Plug Check every hardware session; (5) portfolio entry completed. Rubric: Proficient or above on Function and Concept use.

### 6.10 Parent update (send home, end of November)
> This month your child built electric circuits safely in a free online simulator (Tinkercad) before touching any real parts, then programmed a BBC micro:bit to make a **reaction-time game**. Ask them: "Why does an LED need a resistor?" and "How does your game catch someone pressing too early?" All hardware runs on 3 volts from a laptop or AA/AAA batteries; there is no mains electricity and no soldering. If your child wants to practise at home, makecode.microbit.org works in any browser with no login.

### 6.11 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Tinkercad LED won't light | Reversed LED; wire ends not snapped to a terminal; simulation not started | Hover over LED legs (anode/cathode label); click wire ends until they turn red; press **Start Simulation** |
| "My LED exploded" (Tinkercad) | No/low resistor with high voltage | Celebrate: lesson learned for free. Add 220 Ω. |
| Push button does nothing | Wired across the same internal pair | Wire diagonally across the button |
| micro:bit not detected | Charge-only USB cable; WebUSB not paired; old firmware | Swap cable (keep data cables marked with tape); use drag-and-drop .hex; update firmware via microbit.org |
| Board shows a sad face + number (e.g., 020) | Out of memory / error code | Simplify code; re-download; reset button |
| External LED dim/off | LED reversed; clip on the wrong pin; dead LED | Check long leg to resistor side; test LED on 3V/GND briefly *with* resistor; swap LED |
| Random wait always the same | Students used **pause 2000** not **pick random** | Point to the random block; test 5 rounds |
| Time display unreadable | Long numbers scrolling | Show seconds (÷1000, round) or use **show number** then pause |
| Group conflict over one board | 1:3 sharing | Rotate roles every 10 min: **Driver** (mouse), **Navigator** (reads plan), **Safety Officer** (Plug Check) |
| Tinkercad blocked by school firewall | Domain filtering | Request whitelisting of `tinkercad.com`, `autodesk.com` in advance; paper-circuit fallback |

---

# MONTH 7: DECEMBER · Gadget & Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 |
| **Calendar month** | December |
| **Theme** | Gadget & Term 1 Showcase: micro:bit sensors (temperature, light; soil wetness via pins) |
| **Sessions** | 7 × 70 min (S6 = Term 1 Showcase / Demo Day, aligned with the school annual day where possible) |
| **Driving question** | *"Can a gadget notice something about our world and warn us before it becomes a problem?"* |
| **Project / artifact** | Choice of **"Is my room too hot?" thermometer** OR **Plant Thirst Alarm**, in a cardboard enclosure, demoed at the Term 1 Showcase |

### 7.1 Learning outcomes
Students will be able to:
1. Explain a sensor as a machine "sense" that turns something in the world (heat, light, wetness) into a number.
2. Read and record sensor values, and choose a **threshold** from their own data rather than guessing.
3. Program a sensor → decision (**if/else**) → output gadget in MakeCode and test it against a 3-case test plan.
4. Build a safe, labelled enclosure and explain their gadget in a 1-minute demo, including one live modification.
5. Explain why photos and videos of people at a showcase need consent, and that pictures can be faked.

### 7.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI framework | CT: abstraction (a number stands for "hot"), algorithms with conditionals, testing. AI foundations: **how machines perceive** (sensors are the first step of any AI system); collecting data. *(Verify strand names.)* |
| NCERT Science / Maths | Class 6 *Curiosity* "Temperature and its Measurement" (°C, thermometers, room vs body temperature); "A Journey through States of Water" (evaporation → dry soil). *(Verify chapter numbers.)* Maths: reading tables, comparing numbers, averages (stretch). |
| CBSE skill modules | Coding (conditionals); AI (data and sensors) |
| NEP / NCF-SE 2023 | Vocational: **work with machines and materials** + **work with life forms** (plant alarm for the school or kitchen garden). Showcase builds communication. |
| CSTA | 2-CS-01 (improve device design from user feedback), 2-CS-02, 2-CS-03, 2-DA-08 (collect data with tools), 2-AP-12 (conditionals), 2-AP-17, 2-IC-23 (consent for images) |
| AI4K12 | Big Idea 1 *Perception*; Big Idea 3 *Learning* (seeded: "we chose the rule from data") |

### 7.3 Materials & tech
| Item | Ratio | Approx. INR | Notes |
|---|---|---|---|
| M6 kits (micro:bit V2.2, USB, 2×AAA pack, croc clips, LEDs, resistors) | 1 per 2–3 | (reused) | |
| 2 blunt galvanised nails (or foil strips on ice-cream sticks) | per plant-alarm group | ~10 | Soil probes |
| Small potted plant or 2 cups of soil (one dry, one watered) | per plant group | ~30–60 (or school garden) | |
| Ordinary room thermometer (glass spirit or digital) | 1–2 per class | ~150–250 each | To calibrate the micro:bit |
| Zip-lock pouches | 1 per plant group | ~5 | Keep the board dry |
| Cardboard boxes (shoe/sweet boxes), child-safe scissors, glue, masking tape, markers | shared | ~300 per class | Enclosures |
| A3/A4 chart paper for posters | 1 per group | ~10 | |
| USB power banks (for showcase; or use AAA packs) | 4–6 per class | ~500 each if bought | No extension boards on student tables |
| **New spend this month** | | **≈ ₹1,000–1,500 per class** | |

**Software:** MakeCode (the simulator has a temperature slider and a light-level slider; drag them). Tinkercad Circuits micro:bit + soil-moisture sensor for rehearsing pin wiring.
**Offline fallback:** MakeCode offline app; printed data tables; if a board fails on showcase day, demo in the simulator with the sliders.

### 7.4 Key vocabulary
sensor · reading / value · unit (°C) · light level (0–255) · analog (a range of values) vs digital (on/off) · analog read (0–1023) · threshold · calibration / offset · condition (if/else) · forever loop · test plan · enclosure · prototype · user · consent · deepfake
*Hindi gloss (optional):* संवेदक (sensor), तापमान (temperature), सीमा-मान (threshold), नमी (moisture), सहमति (consent).

### 7.5 Electrical safety notes for December
- **Water + electronics:** in the Plant Thirst Alarm only the **nails** go in the soil. The micro:bit stays outside the pot in a zip pouch or box. Never pour water near the board. 3V is too low to hurt a person, but water damages the board and battery pack.
- **Showcase power:** gadgets run on **USB power banks or 2×AAA packs only**. No extension boards on student tables; laptops stay on the facilitator table. Tape cables down (trip hazard).
- **Nails:** blunt galvanised nails only; carry them in a cup, points down. Unplug when not testing (wet nails corrode under constant current).
- **Warming the temperature sensor:** cupped hands or near a warm (not hot) cup for 30 seconds. **No hair dryers, candles, diyas, matchsticks or irons near boards.**
- Plug Check (Month 6) before every power-on; unplug before re-clipping. No soldering, no mains.

---

### Session plans: Month 7

#### LB-C6-M7-S1 · Machine Senses & the micro:bit Thermometer (Hook & Learn)
**Objectives:** Students will be able to (1) compare human senses with machine sensors; (2) read the micro:bit temperature and compare it with a real thermometer; (3) work out and apply a calibration offset.
**Remember Ring:**
1. [1w] Why did `best` start at 9999 in the reaction game?
2. [4w] What does a resistor do in an LED circuit?
3. [12w] In App Inventor, what is a *property* (e.g., `BackgroundColor`) vs an *event*?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | Mini-whiteboards. |
| 5–10 | Hook | Show a newspaper-style headline: "Heat-wave: north India crosses 45 °C". "Our classrooms get hot before exams. Could a ₹2,000 board remind us to drink water or switch on the fan?" |
| 10–20 | Teach (unplugged) | **Senses table:** eyes → light sensor; skin → temperature sensor; ears → microphone; sense of balance → accelerometer. Key line: "A sensor turns the world into a number. The computer only ever sees the number." (AI systems "see" the same way.) |
| 20–35 | Guided build | **on button A pressed** → **show number (temperature °C)**. Drag the simulator slider. Download to boards (Plug Check). Each group reads the micro:bit and the room thermometer side by side, 3 times. |
| 35–55 | Independent build | **Calibration:** the micro:bit measures its own chip, often 1–3 °C warmer than the room. Groups compute `offset = room thermometer − micro:bit` and add a variable `offset`; show `temperature + offset`. Record before/after in the Maker Journal. |
| 55–70 | Share & Reflect | Class table of offsets on the board: "Are all boards the same? Why not?" Exit ticket. Introduce the two project choices for the month. |

```javascript
let offset = -2   // our calibration: room 29 °C, micro:bit 31 °C
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature() + offset)
})
```
**Differentiation:** *Support:* offset pre-set; students test only. *Stretch:* take 5 readings and average the offset.
**Common misconceptions:** "The micro:bit measures air directly" (it measures its processor; hence calibration). "The sensor is the computer" (sensor collects; chip decides). "A negative offset is an error" (it just means subtract).
**Exit ticket:** micro:bit says 33, the room thermometer says 30. What is the offset? (*−3*)
**Facilitator notes:** Let boards rest on the table for 2 minutes before reading; holding them or long USB use warms them. Keep glass thermometers with the facilitator.

---

#### LB-C6-M7-S2 · Light Level, Thresholds & Data (Hook & Learn)
**Objectives:** Students will be able to (1) collect light-level readings in different places; (2) choose a threshold from their data; (3) write an if/else that reacts to it.
**Remember Ring:**
1. [1w] Why do we calibrate the micro:bit temperature?
2. [4w] Series or parallel: which did your power-cut torch use, and why?
3. [12w] CSS: how do you style only elements with `class="card"`? (`.card { … }`)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Many city street lights switch on by themselves at dusk. How do they know it's evening?" |
| 10–20 | Teach (predict first) | The **light level** block uses the LED grid as a sensor: 0 = dark, 255 = very bright. Students **predict** readings for: under the desk, by the window, under a phone torch, inside a closed hand. |
| 20–38 | Guided build + data | **on button A pressed → show number (light level)**. Groups measure 4 spots and fill a data table. Then decide: "Which number means *dark* for us?" (a value between the dark and bright readings). |
| 38–58 | Independent build | **Auto night-light:** in **forever**: if light level < threshold → external LED on P0 + custom moon icon; else LED off + clear screen. Test with a hand over the board. |
| 58–70 | Share & Reflect | Groups share thresholds and data. "Different thresholds: is that OK?" Exit ticket. |

```javascript
let threshold = 40   // chosen from our data table
basic.forever(function () {
    if (input.lightLevel() < threshold) {
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.showIcon(IconNames.Diamond)
    } else {
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.clearScreen()
    }
    basic.pause(500)
})
```
**Differentiation:** *Support:* threshold given (40). *Stretch:* three levels (dark/dim/bright) with **else if**.
**Common misconceptions:** "Dark means 0" (rooms are rarely fully dark). "The light sensor is a camera" (brightness only; it cannot see faces). "if/else checks once" (inside **forever** it keeps checking).
**Exit ticket:** Light level = 25, threshold = 40. LED on or off? (*on*)
**Facilitator notes:** Showing icons briefly disturbs light sensing; the pause helps. AI link to say aloud: "We chose the rule *from data*. Machine learning does this with thousands of examples."

---

#### LB-C6-M7-S3 · Choose Your Gadget + Digital Citizenship (Practice & Modify)
**Objectives:** Students will be able to (1) write a design card (user, problem, input, decision, output); (2) read soil wetness with **analog read pin P0** (plant track) or write a hot/OK/cold rule (thermometer track); (3) explain photo consent and recognise that images can be faked.
**Remember Ring:**
1. [1w] What range does **light level** give? (*0–255*)
2. [4w] Say 2 of the 4 Plug Check steps.
3. [12w] Why does our website use a Maker Name instead of our real name?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Two stories: "Dadi's tulsi plant dried up while the family went to a wedding in the village." / "Our classroom reaches 35 °C in April." Groups choose a track. |
| 10–20 | Design card | Maker Journal: **Who is it for? What problem? Input (sensor)? Decision (rule)? Output (icon/sound/LED)?** Facilitator signs off each card. |
| 20–38 | Guided build (two tracks) | **Plant track:** croc clip **3V → nail 1**, **P0 → nail 2**; nails 3 cm apart in soil. **show number (analog read pin P0)** in the dry cup vs the wet cup (wet soil conducts better, so the number is higher; values vary). **Thermometer track:** if `temp + offset ≥ 32` → sad face + tone; else if `≤ 20` → "cold" icon; else happy face. |
| 38–56 | **Digital citizenship micro-lesson (18 min)** | **"Photos, Consent & Fake Pictures"** (see 7.8). |
| 56–66 | Independent build | Continue the track; record dry/wet or hot/OK readings in the data table. |
| 66–70 | Exit ticket | |

```javascript
// Plant Thirst Alarm: dryLimit comes from OUR dry/wet test
let dryLimit = 300
basic.forever(function () {
    let moisture = pins.analogReadPin(AnalogPin.P0)
    if (moisture < dryLimit) {
        basic.showIcon(IconNames.Sad)
        music.playTone(262, music.beat(BeatFraction.Half))
    } else {
        basic.showIcon(IconNames.Happy)
    }
    basic.pause(3000)
})
```
**Differentiation:** *Support:* track starter file with the if/else shell. *Stretch:* plant: **plot bar graph of moisture up to 1023** as a wetness bar; thermometer: arrow showing hotter/cooler than the last reading.
**Common misconceptions:** "The nails taste water" (wet soil lets more current through; the number rises). "Higher = drier" (check *your* data). "3V on nails is dangerous" (safe to touch; keep the board dry anyway).
**Exit ticket:** Write your gadget's rule: "IF ___ THEN ___ ELSE ___."
**Facilitator notes:** Prepare one dry and one well-watered cup per plant group before class. Send the showcase **photo opt-in slip** home today.

---

#### LB-C6-M7-S4 · Build the Gadget: Enclosure & Alerts (Create)
**Objectives:** Students will be able to (1) build an enclosure that protects the board and makes signals easy to see and hear; (2) add a user-friendly alert that sounds once per change; (3) run the gadget on battery safely.
**Remember Ring:**
1. [1w] What does **analog read pin P0** give? (*a number 0–1023*)
2. [4w] How did your reaction game catch early presses?
3. [12w] HTML: difference between `<ul>` and `<ol>`?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show 3 real gadgets (water purifier indicator, digital fever thermometer, gas lighter). "What makes them easy and safe to use?" |
| 10–18 | Teach | Enclosure rules: window for the display; A/B buttons reachable; battery pack accessible; slot for nail wires; labels in English + one regional language (e.g., Hindi "पानी दो!", Tamil "தண்ணீர் வேண்டும்"). |
| 18–30 | Guided build | Switch to battery: Plug Check → 2×AAA pack → run away from the laptop. Add a **"polite alert"**: variable `alerted` so the sound plays once when the state changes, not every loop. |
| 30–60 | Independent build | Build and decorate; finish code. Roles: Builder, Coder, Tester (rotate every 10 min). |
| 60–70 | Share & Reflect | 30-second "elevator demo" to the next group. Exit ticket. |

**Differentiation:** *Support:* printed enclosure net to cut out. *Stretch:* button B shows the raw reading; touch logo mutes the sound.
**Common misconceptions:** "Battery power changes the code" (only the power source changes). "Louder = better design" (users switch off annoying gadgets).
**Exit ticket:** One design choice that makes your gadget easier for your user.
**Facilitator notes:** Battery pack switches OFF before packing away. Collect used cells for e-waste/battery recycling and mention the school e-waste bin.

---

#### LB-C6-M7-S5 · Test, Rehearse & Live-Mod Practice (Polish)
**Objectives:** Students will be able to (1) run a 3-case test plan; (2) deliver a 1-minute demo with the script frame; (3) make a live modification on request in ≤3 minutes.
**Remember Ring:**
1. [1w] Why does the alarm sound only once until the state changes?
2. [4w] What is the Safety Officer's job in a group?
3. [12w] What is alt text, and who does it help?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Facilitator acts out a "bad demo" (mumbles, gadget fails, no explanation) then a "good demo". Class lists differences. |
| 10–25 | Test plan | Thermometer: (1) normal room → happy; (2) warmed in hands past threshold → alarm once; (3) A shows calibrated reading. Plant: (1) dry cup → sad + sound; (2) wet cup → happy; (3) nails pulled out → what happens? (decide and document). |
| 25–40 | Demo script + poster | **1-minute script frame:** "We're [Maker Names]. Our gadget is for ___ who have the problem ___. It senses ___ and when ___ it ___. Watch… One bug we fixed was ___. Next we'd add ___." Poster: problem, I-P-O diagram, data table, hands-only build photo. |
| 40–58 | **Live-mod drill** | Facilitator draws cards; each student does one alone in ≤3 min: "Alarm at 30 °C" / "Different OK icon" / "Higher-pitched sound" / "Check every 1 second, not 3" / "Swap happy and sad". |
| 58–70 | Share & Reflect | Two groups rehearse in front of class; Glow & Grow. Pack gadgets in labelled boxes. Exit ticket. |

**Differentiation:** *Support:* script with blanks; "easy" live-mod cards. *Stretch:* add a "how we chose our threshold" chart to the poster.
**Common misconceptions:** "Live modification means starting again" (find the one block that controls it).
**Exit ticket:** Which block would you change so the gadget reacts at a different value?
**Facilitator notes:** Confirm showcase logistics today (see run-sheet 7.9).

---

#### LB-C6-M7-S6 · TERM 1 SHOWCASE / DEMO DAY
**Objectives:** Students will be able to (1) demo their gadget to visitors; (2) explain it in their own words; (3) handle a visitor question or live-mod request.
**Remember Ring (as a "Maker Quiz" parents join, 5 min):**
1. [1w] What is a threshold?
2. [4w] What does an LED need so it doesn't burn out?
3. [12w] Name the three kinds of things we've made since April. (*web pages/site, an app, circuits/gadgets*)

**Flow (70 min, in-session version; the run-sheet in 7.9 covers an annual-day slot):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Maker Quiz | Parents and students answer together. |
| 5–10 | Welcome | Facilitator explains Class 6 Maker, Maker Names and the photo policy to visitors. |
| 10–50 | Stalls (2 rounds × 20 min) | Round 1: groups A present, groups B + visitors review with Glow & Grow cards; Round 2: swap. Facilitator + 1 guest judge do a 1-minute oral + live-mod at each stall. |
| 50–60 | Showcase Star stage | 3 groups (chosen for growth, design, teamwork; not only "best") give 2-minute stage demos. |
| 60–70 | Close + pack-down | Thank visitors; collect cards; unplug, batteries out, kit count. |

**Differentiation:** Shy students co-present and own the live-mod. Confident students act as "stall guides" for younger visitors.
**Common misconceptions:** Visitors may call the gadget "AI". Students explain: "It follows our rule; we chose the rule from our data."
**Exit ticket:** Collected in S7 (reflection).
**Facilitator notes:** No faces in photos/videos without opt-in; never pair Maker Names with real names on posters.

---

#### LB-C6-M7-S7 · Reflect, Badge & Problem Hunt (Wrap-up)
**Objectives:** Students will be able to (1) sort visitor feedback and act on one item; (2) self-assess and complete a portfolio entry; (3) list real problems at home/school for the January capstone.
**Remember Ring:**
1. [1w] What question did a visitor ask you?
2. [4w] Difference between **digital write** and **analog read**?
3. [12w] Name the 2 screens of your October app and what each did.

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–15 | Feedback sort | Glow & Grow cards into "Do now / Do later / Not for us (why)". |
| 15–30 | Quick improvement | Make and test one "Do now" change. |
| 30–42 | Rubric + portfolio | Self-assess (7.7); facilitator confirms. Portfolio: `.hex`, data table photo, test plan, poster photo, AI log page, 3-line reflection. |
| 42–52 | Badges | **Sensor Scout** + **Showcase Star**. |
| 52–66 | **Problem Hunt** | "What bugs you at home or school?" (tank overflow, hot classroom, noisy library, dying garden plants, forgetting water during exams, too much screen time, younger sibling's homework). 3 sticky notes each; cluster on the wall. |
| 66–70 | Winter-break task (≤20 min) | Ask 2 family members: "What small problem at home could a gadget or app help with?" Write answers **without names** in the Maker Journal. |

**Differentiation:** *Support:* problem-prompt list. *Stretch:* sketch a first gadget idea for one problem.
**Common misconceptions:** "Every Grow must be fixed" (designers choose and justify).
**Exit ticket:** "One thing a visitor taught me about my gadget was…"
**Facilitator notes:** Photograph the problem wall (no faces) for M8-S1.

---

### 7.6 Monthly project brief: "A Gadget That Warns"
**Brief:** Build either the **"Is my room too hot?" thermometer** (calibrated temperature, hot/OK/cold rule, polite alert) or the **Plant Thirst Alarm** (nail probes on P0/3V, dry threshold from your own dry/wet data, alert). House it in a labelled enclosure running on battery. Demo it at the Term 1 Showcase with a poster and a 1-minute script, and do a live modification when asked.
**Team:** 2–3 per gadget; every student keeps their own MakeCode copy and must do a live-mod individually.
**Deliverables:** gadget + enclosure, `.hex`, data table, test plan, poster, AI log page, reflection.

### 7.7 Rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Gadget doesn't react to its sensor | Reacts, but threshold wrong or alert unreliable | Reacts correctly in all 3 test cases, on battery, inside its enclosure | Plus an extra feature (trend, mute, wetness bar, 3 levels) that passes testing |
| **Concept use** (sensor, threshold, if/else, calibration) | Can't say what the sensor measures | Explains the sensor; unsure why the threshold is that number | Explains sensor → number → rule → output, and how their data set the threshold | Also explains a sensor limit (chip temperature, soil type) and proposes a better test |
| **Creativity / Design** | No enclosure or labels | Basic box; signals hard to see | Enclosure protects the board; clear signals; bilingual labels | Designed for a named user type (e.g., grandparent: big icons, polite sound) using feedback |
| **Process** | No data table or test plan | Partial data or test plan | Data table + 3-case test plan + 2 journal entries; Plug Check followed | Improved the gadget from showcase feedback with documented before/after |
| **Responsible AI & privacy** | PII on poster/photos, or AI output used unchecked | AI log page thin; no PII | AI log page complete; Maker Names on poster; photo rules followed | Explains how a sensor or AI could be wrong or unfair and how they would check |

### 7.8 Digital citizenship micro-lesson (S3, 18 min): "Photos, Consent & Fake Pictures"
1. **(4 min) Scenario:** "At the showcase someone films you and posts it on a family WhatsApp group with your full name and school." Thumbs up/down: OK? Why not?
2. **(4 min) Our rules:** only the Revonix/school photographer takes photos; only opt-in students appear; posters use Maker Names; **ask before you photograph anyone**.
3. **(6 min) Teacher-run demo (no student tool use):** two pre-prepared images of a classroom gadget, one real and one AI-edited (e.g., smoke added, an extra person who wasn't there). "Which is real?" Discuss: pictures can be changed or invented by AI (**deepfakes**), which is one more reason consent matters.
4. **(4 min) Commitment card:** "Before I share a photo of someone, I will…"
**Takeaway:** *My face, my choice. Your face, your choice.*

### 7.9 Term 1 Showcase run-sheet (Demo Day)
**When:** M7-S6, ideally in the school annual-day week (mid-December). **Where:** lab or activity hall; 1 table per group, posters behind.
| Time | What | Who | Checklist |
|---|---|---|---|
| T−10 days | Invitations home (date, time, what to expect, photo policy) + photo opt-in slip | Facilitator + class teacher | Opt-in list final by T−3 days |
| T−2 days | Charge power banks; spare AAA cells; print Glow & Grow cards (3 per visitor), stall numbers, judge sheets | Facilitator | Spare micro:bit + simulator laptop ready |
| T−60 min | Tables set, cables taped, posters up, every gadget tested on battery | Facilitator + 2 student volunteers | All gadgets ticked green |
| T−15 min | Student briefing: roles (Presenter, Live-mod Coder, Stall Host), Plug Check, photo rules, "if it breaks, explain what it *should* do and show the simulator" | Facilitator | Role sticky notes on each table |
| T+0 | Welcome + Maker Quiz | 2 student MCs + facilitator | Mic if in hall |
| T+10 | Stall round 1 (20 min) | Groups A | Judge sheet per stall |
| T+30 | Stall round 2 (20 min) | Groups B | |
| T+50 | Showcase Star stage demos (3 × 2 min) + guest remarks (principal / ATL in-charge) | Selected groups | |
| T+60 | Thank-you, feedback box | Facilitator | Cards collected |
| T+60–70 | Pack-down: unplug, batteries out, boxes labelled | All students | Kit count = register |
| T+1 day | Thank-you note + 2 opt-in photos (no names) on the official school/Revonix channel only | Facilitator | |

**Judge sheet (1 min/stall):** Works? (Y / partly / N) · Explained sensor → rule → output? · Live-mod done? · One Glow, one Grow.
**Backups:** dead board → simulator demo; flat cells → spares; absent member → partner presents, absent student does the live-mod next session.

### 7.10 Skill Badge: **Sensor Scout** (+ term badge **Showcase Star**)
**Sensor Scout:** (1) gadget passes its 3-case test plan; (2) threshold chosen from the student's own data; (3) student explains sensor → number → rule → output and does one live-mod alone; (4) enclosure + safe battery use; (5) portfolio entry. Proficient or above on Function and Concept use.
**Showcase Star:** presented at the Term 1 Showcase (or a make-up demo to another class within 2 weeks), followed the photo/consent rules, and wrote at least 2 Glow & Grow cards for peers.

### 7.11 Parent update (mid/late December)
> Thank you for coming to our Term 1 Showcase! This month your child programmed a micro:bit to *sense* the world (a room thermometer or a plant "thirst alarm") and chose the warning level from data they collected. Ask them: "Why did your micro:bit need calibrating?" Over the winter break they have one small task: ask family members about a small problem at home (no names needed). It seeds the January capstone, where they will build a website, an app and a gadget on one theme.

### 7.12 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Temperature reads 4–5 °C high | Board warmed by USB, hands, long running | Rest 2 min; recalibrate; use battery power |
| Light level 0 or jumpy | First reading after start is 0; display busy | Add pause; ignore first reading; average 3 readings |
| Soil reading barely changes | Nails too far apart/shallow; very dry potting mix; clip on wrong pin | 3 cm apart, 3–4 cm deep; water one cup well; check P0 and 3V |
| Groups get very different numbers | Different soil, nails, boards | Expected: each threshold comes from that group's own data |
| Alarm beeps nonstop | No `alerted` flag | Sound only when the state changes |
| Works on laptop, not on battery | Pack switch off; flat cells; loose plug | Fresh cells; push the battery plug fully in |
| Simulator temperature never changes | Slider not dragged | Show the slider on the simulator board |
| Showcase nerves | First public demo | Pair presenting; cue cards; rehearse with the script frame |

---

# MONTH 8: JANUARY · Maker Capstone

| | |
|---|---|
| **Month #** | M8 |
| **Calendar month** | January |
| **Theme** | Maker Capstone: one theme across **site + app + gadget** |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"How can one idea become a website, an app and a gadget that help a real person at my home or school?"* |
| **Project / artifact** | Capstone build (finished and defended in February): a micro:bit gadget + a 2-screen App Inventor app + a new `project.html` page on the "My World" site, all on one theme |

### How the three strands connect in Class 6
In Class 6 the three artefacts are linked **by theme and story, not by wires or Wi-Fi** (wireless links come in Class 8). The **gadget** senses and warns; the **app** helps the user act (tips, checklist, quiz, log of what to do); the **website page** tells the story (problem, how it works, screenshots, credits, AI log). The **stretch** for advanced teams is a micro:bit **radio** link between two boards (e.g., a garden sensor that sends "DRY" to a board on the classroom desk).

**Capstone theme menu** (teams may propose their own, facilitator approves):
| Theme | Gadget (micro:bit) | App (App Inventor, 2 screens) | Website page |
|---|---|---|---|
| **Heat-Wave Helper** | Calibrated room thermometer with polite alarm | "Stay Cool" tips + water-drinking checklist (tick buttons) | Why heat matters, our data, how to use it |
| **Plant Buddy (school garden)** | Plant thirst alarm (+ radio stretch) | Plant care cards: which plant needs how much water | Garden map (drawn), our dry/wet data |
| **Quiet Library** | Noise meter with **sound level** (V2 microphone) + "Shh" icon | "Library rules" quiz app | Why noise matters for focus; our readings |
| **Exam Calm Corner** | Breathing light: LED pattern for 4-second in / 4-second out, button to start | Study-break timer tips + motivational flashcards (bilingual) | How to use it before exams |
| **Water Watch** | Tank-full alarm model (two foil strips in a cup: water touches → alarm) | "Save water at home" checklist + facts | Water-saving story of our town |
| **Step-Up Fitness** | Step counter (**on shake** → steps + 1) | Daily activity ideas (yoga, kho-kho, skipping) | Our class step challenge results (no names) |
| **Night-Safe Lamp** | Auto night-light (light level + LED) for a child's room | Bedtime routine app | How the lamp decides when to switch on |

### 8.1 Learning outcomes
Students will be able to:
1. Define a user and a problem from interviews, and write a one-line problem statement ("___ needs a way to ___ because ___").
2. Plan a project that spans three artefacts with a design card, a storyboard and a task board, and divide work fairly in a team.
3. Build a working micro:bit gadget, a 2-screen App Inventor app and a hand-coded HTML/CSS page that tell one consistent story.
4. Run a user test with a peer team and improve the product from the feedback.
5. Credit every image, sound and remixed idea correctly and keep an AI log for the capstone.

### 8.2 Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI framework | Full CT cycle: decomposition (3 artefacts → tasks), abstraction (what the user really needs), algorithms, evaluation. AI: responsible use, AI as an explainer, attribution. *(Verify strand names.)* |
| CBSE skill modules | Coding module project evidence (web + app); AI module (responsible use) |
| NEP 2020 / NCF-SE 2023 | Vocational project integrating **work with machines and materials** + **human services**; project-based, inter-disciplinary (Science: heat, water, plants; Social Science: community resources; Languages: bilingual content). Fits the 10-day bagless period if the school schedules it now. |
| CSTA | 2-AP-10 (plan with storyboards/flowcharts), 2-AP-13 (decompose), 2-AP-15 (seek user feedback), 2-AP-16 (attribute others' work), 2-AP-17, 2-AP-18 (distribute tasks in a team), 2-AP-19 (document), 2-CS-01/02/03, 2-IC-21 (accessibility), 2-IC-23 |
| AI4K12 | Big Idea 5 *Societal impact* (who benefits, who might be left out) |

### 8.3 Materials & tech
| Item | Ratio | Approx. INR | Notes |
|---|---|---|---|
| M6–M7 kits (micro:bit V2.2 etc.) | 1 per team of 2–3 | (reused) | 2 spare boards with the facilitator |
| Extra parts box: LEDs, croc clips, foil, nails, ice-cream sticks, cups | shared | ~400 per class | For theme-specific builds |
| Lab Android tablets with MIT AI2 Companion (or emulator) | 1 per 2 | (school) | Same set-up as M5 |
| App Inventor: https://code.appinventor.mit.edu ("Continue without an account", revisit code in Maker Journal) or Revonix class accounts | 1 per student | Free | |
| Text editor (Notepad++/VS Code) + browser; the student's M3 "My World" folder | 1 per student | Free | |
| Free media with clear licences: Openverse (https://openverse.org, filter "Use commercially / modify" optional), Pixabay, Wikimedia Commons; or students' own drawings | — | Free | Credits required |
| Chart paper, sticky notes (3 colours), A3 task boards | shared | ~300 per class | |
| **New spend this month** | | **≈ ₹700–1,000 per class** | |

**Offline fallback:** gadget in MakeCode offline/simulator; website is fully offline (local files); App Inventor needs internet, so on outage days teams do paper prototypes of app screens and the website page instead (swap session order).

### 8.4 Key vocabulary
user · problem statement · interview · design card · storyboard · prototype · task board (To do / Doing / Done) · team role · integration · user test · feedback · iteration · credit / attribution · Creative Commons (CC BY) · licence · AI log
*Hindi gloss (optional):* उपयोगकर्ता (user), समस्या (problem), प्रोटोटाइप, श्रेय (credit).

### 8.5 Electrical safety notes for January
- Same rules: **3V micro:bit, USB or 2×AAA only, no mains, no soldering, no Li-ion.** Plug Check before every power-on.
- **Water Watch** builds use a cup of water and foil strips: board in a zip pouch, at least 30 cm from the cup, tray under the cup; wipe spills immediately.
- **No mains-powered devices** inside any model (no real fans, pumps or lamps connected to the gadget). If a team wants to "control a fan", the fan is a paper fan or a drawing plus an LED that stands for it.
- Hot glue guns: **not used** in Class 6 (use masking tape, glue sticks, rubber bands).
- Step-counter teams: test by shaking the board in a hand or in a sock on an ankle; no running inside the lab.

---

### Session plans: Month 8

#### LB-C6-M8-S1 · Problem Hunt to Problem Statement (Hook & Learn)
**Objectives:** Students will be able to (1) interview a classmate about a problem using 3 open questions; (2) write a problem statement; (3) form a team and choose a capstone theme.
**Remember Ring:**
1. [1w] (Before the break) What is a threshold, and how did you choose yours?
2. [4w] What does the `best` variable store in your reaction game?
3. [12w] Name one rule from our "Photos, Consent & Fake Pictures" lesson. (*[4w]-[12w] spiral: also accept M2/M3 Maker Name rule*)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook | Show the photo of the December Problem Wall + students' winter-break family answers (read aloud, no names). "This month you'll solve ONE of these with everything you've learned: a site, an app and a gadget." Show a facilitator-made sample capstone (Heat-Wave Helper) in 2 minutes. |
| 12–22 | Teach | **Who is it for? What problem?** Good vs weak problem statements: weak = "make a cool gadget"; good = "Students in our Class 6 room need a way to know when it's too hot to concentrate, because the room reaches 35 °C in April." Interview tips: ask "Tell me about a time…", "What do you do now?", "What's hard about it?"; never ask for names or addresses. |
| 22–40 | Guided activity | **Pair interviews** (2 × 6 min): each student interviews a partner about one problem from the wall; notes in the Maker Journal. |
| 40–58 | Team formation + theme | Teams of 2–3 (facilitator balances skills using M6–M7 rubric data). Teams pick a theme from the menu or propose one; write the problem statement on an A4 "Theme Card". Facilitator approves (must be doable with our tools in ~10 sessions). |
| 58–70 | Share & Reflect | Each team reads its problem statement aloud (20 s). Exit ticket. |

**Differentiation:** *Support:* sentence frame for the problem statement; teams with a support learner get a menu theme. *Stretch:* teams write a "who might be left out?" line (e.g., a grandparent who can't read English).
**Common misconceptions:** "The problem is the gadget" (the problem is the person's need). "Bigger is better" (one small, real problem done well beats a huge one).
**Exit ticket:** Write your team's problem statement using "___ needs a way to ___ because ___."
**Facilitator notes:** Keep teams of 2–3 so every student can own one strand while understanding all three. Each student **individually** owns: their own website page, their own app copy, and their own MakeCode copy of the gadget code (so each can defend and live-modify alone in February).

---

#### LB-C6-M8-S2 · Plan It: Design Card, Storyboard & Task Board (Hook & Learn)
**Objectives:** Students will be able to (1) complete a capstone design card linking the three artefacts; (2) storyboard the user's journey; (3) set up a task board with fair roles.
**Remember Ring:**
1. [1w] What makes a good problem statement?
2. [4w] What does **analog read** return and what range? (*0–1023*)
3. [12w] In App Inventor, how do you move from Screen1 to Screen2?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Architects draw before they build. Film-makers storyboard before they shoot." Show a 4-panel storyboard example. |
| 10–20 | Teach | **Capstone Design Card** (A3): Problem statement · User · **Gadget**: input → rule → output · **App**: Screen1 / Screen2 purpose · **Website page**: sections (Problem, How it works, Our data, App, Credits, AI log) · Materials · Risks ("What might go wrong?"). **Task board:** To do / Doing / Done columns with sticky notes; every note has an owner's Maker Name. |
| 20–40 | Guided build | Teams fill the design card and a **4-panel user storyboard** (1: the problem happens; 2: the gadget notices; 3: the app helps; 4: the problem is solved). |
| 40–55 | Independent build | Break work into ≥9 sticky-note tasks (3 per strand). Assign leads: Gadget lead, App lead, Web lead (in teams of 2, one person leads two strands). **Everyone** still builds their own website page and app copy. |
| 55–65 | **Facilitator AI moment (10 min)** | With the class prompt adapted for planning: *"You are a patient tutor for 11-year-olds. Here is a project plan [one team's design card, Maker Names only]. Ask 3 questions that would help them find problems in their plan. Do not give them answers or code."* Class discusses which questions are useful. Every team writes an **AI log page**: what AI asked, which question they will act on. |
| 65–70 | Exit ticket | |

**Differentiation:** *Support:* half-filled design card for menu themes. *Stretch:* a flowchart for the gadget logic.
**Common misconceptions:** "The leader does everything" (lead ≠ only builder). "Planning wastes build time" (it saves debugging time).
**Exit ticket:** Write your gadget as INPUT → RULE → OUTPUT.
**Facilitator notes:** Photograph each design card (cards only) for the portfolio. Check that no team plans anything needing mains power or a camera pointed at people.

---

#### LB-C6-M8-S3 · Gadget Sprint (Create)
**Objectives:** Students will be able to (1) build the gadget in the simulator then on hardware; (2) collect data to set its threshold; (3) log at least one bug in the Maker Journal.
**Remember Ring:**
1. [1w] Who owns which task on your task board?
2. [4w] Why do we calibrate the temperature sensor?
3. [12w] CSS: which property changes the space *inside* a box's border? (*padding*)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook / stand-up | 1-minute team stand-up: "Yesterday we… Today we will… We're stuck on…" (becomes routine for the month). |
| 10–20 | Teach (mini-clinics, choose one) | 3 parallel 8-min mini-clinics at the front: (a) **sound level** (0–255) for the noise meter; (b) **on shake → change steps by 1** for the step counter; (c) **radio set group / radio send string / on radio received** for the radio stretch. |
| 20–60 | Team build | Simulator first, then hardware (Plug Check). Collect 3+ readings for the threshold. Each student saves their own `.hex` copy with Maker Name. |
| 60–70 | Share & Reflect | Each team moves sticky notes on the task board; one bug shared per team. Exit ticket. |

Sample snippets for clinics:
```javascript
// Quiet Library noise meter (V2 microphone)
basic.forever(function () {
    if (input.soundLevel() > 128) {   // threshold from our readings
        basic.showString("SHH")
    } else {
        basic.showIcon(IconNames.Happy)
    }
})

// Radio stretch: garden board sends, desk board receives
radio.setGroup(17)                       // pick a unique group per team
// sender (garden):  if (moisture < dryLimit) radio.sendString("DRY")
radio.onReceivedString(function (msg) {  // receiver (desk)
    if (msg == "DRY") {
        basic.showIcon(IconNames.Umbrella)
        music.playTone(523, music.beat(BeatFraction.Whole))
    }
})
```
**Differentiation:** *Support:* menu themes have starter `.hex` files with the shell only. *Stretch:* radio link; or a "calibration mode" on button A+B.
**Common misconceptions:** "Radio needs Wi-Fi/internet" (micro:bit radio talks board-to-board directly, like walkie-talkies). "Same radio group for all teams is fine" (messages will cross; use team numbers).
**Exit ticket:** What number did you choose as your threshold, and what data supports it?
**Facilitator notes:** Assign each team a radio group number (team number + 10) on the board. Watch for one student dominating the board; enforce Driver/Navigator/Safety rotation.

---

#### LB-C6-M8-S4 · App Sprint + Digital Citizenship: Credit It! (Create)
**Objectives:** Students will be able to (1) build a 2-screen App Inventor app that matches the theme; (2) find and correctly credit a Creative Commons image or sound; (3) explain why copying without credit is unfair.
**Remember Ring:**
1. [1w] What is your gadget's rule (IF … THEN … ELSE)?
2. [4w] What does **light level** measure and what's the range?
3. [12w] In App Inventor, where do you upload an image or sound so the app can use it? (*Media panel*)

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Stand-up | |
| 10–28 | **Digital citizenship micro-lesson (18 min)** | **"Credit It! Copyright, Creative Commons & Fair Remixing"** (see 8.8). |
| 28–36 | Teach (quick recap) | App plan: **Screen1** = welcome + 2 buttons (e.g., "Tips", "Checklist"); **Screen2** = content (labels, images, a CheckBox list or a quiz with **if** blocks), with a **Back** button (**close screen**). Bilingual option: a "हिंदी / English" button that swaps **Label.Text**. |
| 36–62 | Individual build | Each student builds their **own** app (team agrees on the theme and colours). Test on tablets via AI2 Companion. Add credits line on Screen1 (e.g., "Image: 'Sunflower' by ___, CC BY, via Openverse"). |
| 62–70 | Share & Reflect | Swap tablets with a teammate: one Glow, one Grow. Exit ticket. |

App Inventor block pattern (Heat-Wave Helper Screen2 checklist):
- **when CheckBoxWater.Changed → if CheckBoxWater.Checked then set LabelMsg.Text to "Great! Drink again in 1 hour 💧" else set LabelMsg.Text to "Remember to drink water"**
- **when ButtonBack.Click → close screen**
- **when ButtonHindi.Click → set LabelTip.Text to "खूब पानी पिएँ और छाँव में रहें"**

**Differentiation:** *Support:* reuse the October app as a template (rename, new theme). *Stretch:* add a **Clock** timer on Screen2 that shows a reminder label every 60 seconds; or a TextToSpeech button for users who can't read well (accessibility).
**Common misconceptions:** "Images on Google are free" (most are copyrighted). "Credit makes copying OK always" (only if the licence allows; CC BY does, "All rights reserved" doesn't).
**Exit ticket:** Write a correct credit line for an image you used (title, creator, licence, source).
**Facilitator notes:** Openverse results can include anything; pre-check search terms or provide a curated folder of CC images/sounds per theme. Students' own drawings (photographed, no faces) are the best option.

---

#### LB-C6-M8-S5 · Website Sprint: The Project Page (Create)
**Objectives:** Students will be able to (1) add a `project.html` page to their My World site with the shared stylesheet and nav; (2) write clear sections with headings, a list, an image with alt text and a data table; (3) include a credits section and an AI log section.
**Remember Ring:**
1. [1w] What is CC BY and what must you do if you use a CC BY image?
2. [4w] How did your Showcase poster explain your gadget?
3. [12w] Write the HTML for a link from `index.html` to `project.html`.

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Stand-up | |
| 10–20 | Teach | Page structure (show on projector; students type it by hand, no copy-paste from the screen except their own skeleton). New tag this month: a simple **`<table>`** for data (`<tr>`, `<th>`, `<td>`). Add **Project** to the nav on all 4 pages. |
| 20–60 | Individual build | Each student writes their own `project.html`. Screenshots of the app and photos of the gadget (hands-only) go in `images/` with lowercase names. |
| 60–70 | Share & Reflect | Partner clicks every nav link on every page (4 × 3 = 12 clicks). Exit ticket. |

```html
<h1>Heat-Wave Helper</h1>
<p>By PixelTiger and ChaiCoder (Class 6 Makers)</p>

<h2>The problem</h2>
<p>Our classroom gets very hot in April. It is hard to concentrate.</p>

<h2>Our gadget</h2>
<img src="images/gadget.jpg" alt="micro:bit in a cardboard box showing a sad face because it is hot">
<ul>
  <li>Input: temperature sensor</li>
  <li>Rule: if it is 32 °C or more, warn us</li>
  <li>Output: sad face and one beep</li>
</ul>

<h2>Our data</h2>
<table>
  <tr><th>Time</th><th>Room (°C)</th></tr>
  <tr><td>9 am</td><td>27</td></tr>
  <tr><td>1 pm</td><td>33</td></tr>
</table>

<h2>Credits</h2>
<p>Sun icon: "Sun" by ___, CC BY 4.0, via Openverse.</p>

<h2>How we used AI</h2>
<p>Our facilitator asked AI to question our plan. We changed our alarm so it beeps only once.</p>
```
```css
table { border-collapse: collapse; }
th, td { border: 1px solid #333; padding: 8px; }
th { background-color: #ffe08a; }
```
**Differentiation:** *Support:* page skeleton with headings already typed (by the student last session as homework). *Stretch:* style the table; add a `<figure>` + `<figcaption>`; check contrast with the WebAIM checker.
**Common misconceptions:** "The nav only needs to be on the new page" (every page needs the updated nav). "Images with spaces in names are fine" (use `gadget-box.jpg`). "Bylines with real names are OK" (Maker Names only).
**Exit ticket:** Write one `<tr>` row for your data table.
**Facilitator notes:** Sites stay **offline/local or on the Revonix-managed class host behind a login**; Class 6 sites are not published publicly. Check `alt` text quality on 3 random pages.

---

#### LB-C6-M8-S6 · Integration & User Test (Create, mid-point peer check)
**Objectives:** Students will be able to (1) check that the three artefacts tell one consistent story; (2) run a structured user test with another team; (3) record feedback as actionable fixes.
**Remember Ring:**
1. [1w] Which new HTML tag did you use for your data? (`<table>`)
2. [4w] Why must the photo opt-in list be checked before photos?
3. [12w] Why do we write a test plan before demos?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Does your story hang together?" Facilitator shows a sample with a mismatch (gadget warns at 32 °C, website says 35 °C, app says 30 °C). Students spot it. |
| 10–22 | **Integration check** | Teams use the **Consistency Checklist**: same name/logo on all three; same threshold number everywhere; the app's advice matches what the gadget warns about; website explains the gadget and app; credits complete. Fix mismatches. |
| 22–50 | **User test (critical friend)** | Team A tests Team B's product as the "user" (12 min), then swap (12 min). Script: "Pretend you are [user]. Without help, try to use the gadget and the app." Testers fill: *I could… / I got confused when… / I wish…* Builders only watch and note; no explaining until the end. |
| 50–64 | Fix list | Each team turns feedback into ≤5 fix sticky notes on the task board (owner + priority). |
| 64–70 | Share & Reflect | One surprising thing a tester did. Exit ticket. |

**Differentiation:** *Support:* checklist with tick boxes; facilitator sits with 1 team during testing. *Stretch:* test with a younger student (Class 4/5 buddy) as a real user, with teacher permission.
**Common misconceptions:** "If the tester is confused, the tester is wrong" (it's usually the design). "We'll explain it to them" (in real life users are alone with the product).
**Exit ticket:** Write the most important fix from your user test and who owns it.
**Facilitator notes:** This is the **mid-point check**: record each team's status (on track / at risk) and which students need support before S7.

---

#### LB-C6-M8-S7 · Iterate, Debug & Live-Mod Practice (Polish)
**Objectives:** Students will be able to (1) fix the top-priority feedback items; (2) document bugs with hypothesis → test → fix; (3) make live modifications to any of their three artefacts.
**Remember Ring:**
1. [1w] What did your user tester get confused by?
2. [4w] What's the difference between a slide switch and a push button?
3. [12w] What does `href` hold in a link?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Stand-up | |
| 10–15 | Teach | Debug journal reminder: **I noticed… I think the cause is… I tried… Result…** Show one great example. |
| 15–50 | Team build | Work through the fix list. Facilitator circulates with "bug doctor" questions (not fixes): "What did you expect? What happened? What changed last?" |
| 50–64 | **Live-mod round robin** | Each student draws 1 card per strand and does it alone (≤3 min each): *Gadget:* "Change the threshold by 2." *App:* "Change Screen2's background colour" / "Make Back button text Hindi." *Web:* "Add one more row to the data table" / "Change the heading colour in CSS." |
| 64–70 | Share & Reflect | Exit ticket. |

**Differentiation:** *Support:* live-mod cards marked easy; a "where is it?" map (which file/block controls what). *Stretch:* harder cards ("add a third level to the gadget", "add a new list item via CSS class").
**Common misconceptions:** "Fixing one thing can't break another" (re-test everything after a fix: **regression check**).
**Exit ticket:** One bug you fixed today, written in the 4-step journal format.
**Facilitator notes:** Note students who struggle with any live-mod strand; they get targeted practice in M9-S2.

---

#### LB-C6-M8-S8 · Capstone Checkpoint Gallery & Triple Maker Badge (Showcase)
**Objectives:** Students will be able to (1) present the capstone-in-progress in a gallery walk; (2) self-assess against the capstone rubric (formative); (3) set personal goals for February.
**Remember Ring:**
1. [1w] What is a regression check?
2. [4w] Name the three Showcase roles from December.
3. [12w] In App Inventor, what's the difference between a Label and a TextBox?

**Flow (70 min):**
| Min | Phase | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "February is Demo Day and your certification. Today is the dress-preview." |
| 10–35 | Gallery walk | Half the teams present (2-min walk-through: problem → gadget → app → website), half visit with Glow & Grow cards; swap at 22 min. Facilitator does a 1-minute oral check per student ("Show me where your threshold is in code / the nav in HTML / the Back button block"). |
| 35–50 | Formative rubric | Students self-assess on the **Year-End Capstone Rubric** (see Year-End §Y.2) with coloured dots; facilitator adds a dot. Gaps become February goals. |
| 50–62 | Portfolio + AI log | Save `.hex`, `.aia` (Project → Export selected project), website folder; update AI log page; photo of task board. |
| 62–70 | Badge + goals | **Triple Maker** badges. Each student writes 2 goals for February on a "Demo Day Goals" card. |

**Differentiation:** *Support:* presenting with a script card. *Stretch:* become a "peer coach" for another team in February S1.
**Common misconceptions:** "A checkpoint score is final" (it's a map of what to improve).
**Exit ticket:** The 2 February goals card.
**Facilitator notes:** Keep exported `.aia` and `.hex` files in two places (lab server + facilitator drive). Revisit codes for App Inventor anonymous mode must be in each Maker Journal; check today.

---

### 8.6 Monthly project brief: "One Idea, Three Makes"
**Brief:** In a team of 2–3, choose a real problem from home or school. Build (1) a micro:bit **gadget** that senses and warns, (2) a 2-screen **App Inventor app** that helps the user act, and (3) a **project.html** page on your My World site that tells the story with data, credits and an AI log. All three must use the same name, the same numbers and the same message. Test it with another team and improve it.
**Individual ownership:** each student has their own website page, their own app copy, and their own gadget code copy, and must be able to explain and live-modify all three.
**Deliverables (January checkpoint):** design card, storyboard, task board photo, `.hex`, `.aia`, website folder, user-test notes, ≥3 debug-journal entries, AI log page, credits.

### 8.7 Rubric (January checkpoint; final capstone rubric is in Year-End §Y.2)
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | One or more artefacts missing or not working | All three exist; one has major bugs | Gadget, app (on a device) and web page all work; nav links all work | All work reliably after user-test fixes; a stretch feature (radio, timer, TTS) works |
| **Concept use** | Can't explain how the artefacts work | Explains own strand only | Explains sensor → rule → output, app events/screens, and HTML/CSS structure | Explains choices and trade-offs ("we used parallel because…", "a table because…") |
| **Creativity / Design** | Copies the sample capstone | Theme from menu with small changes | Clear user focus; consistent look and message across all three; bilingual or accessible touch | Original problem or twist with real user insight; elegant, consistent design |
| **Process** | No plan or task board | Plan made but not followed; few journal entries | Design card + task board used; user test done; ≥3 journal entries; fair roles | Fix list completed with regression checks; helped another team |
| **Responsible AI & privacy** | PII present or uncredited media | Credits incomplete; AI log thin | All media credited with licence; Maker Names only; AI log page shows what was asked and acted on | Explains why a credit/licence choice mattered and one limit of the AI's advice |

### 8.8 Digital citizenship micro-lesson (S4, 18 min): "Credit It! Copyright, Creative Commons & Fair Remixing"
1. **(3 min) Story:** "Ria drew a beautiful rangoli and posted it. Next week she sees it on a shop's poster without her name." How does she feel? Is that fair?
2. **(5 min) Teach:** Everything someone creates is **copyrighted** automatically. **Creative Commons** licences let creators share: **CC BY** = use it, but credit me; **CC BY-NC** = credit me, not for selling; **CC0** = free to use. "All rights reserved" = ask first.
3. **(6 min) Practice:** pairs search Openverse (facilitator-curated terms such as "sunflower", "water drop") for 1 image, find the licence and write a credit line: **Title – Creator – Licence – Source**.
4. **(4 min) Code and AI too:** remixing a classmate's code needs credit (we did this in September); AI answers are built from other people's work; if AI helped, we say so in the AI log.
**Takeaway:** *Use it fairly, say who made it.*

### 8.9 Skill Badge: **Triple Maker**
Criteria: (1) working gadget, 2-screen app and project page on one theme; (2) consistency checklist passed; (3) user test done and ≥2 fixes made; (4) all media credited; (5) student explains all three artefacts and completes 1 live-mod per strand; (6) portfolio files saved. Proficient or above on Function and Process.

### 8.10 Parent update (end of January)
> This month your child started their **Maker Capstone**: one real problem solved three ways, with a micro:bit gadget, a phone app and a new page on their website. They interviewed classmates, planned in a team, tested their product with another team and fixed what confused users. Ask them: "Who is your project for, and what problem does it solve?" In February they present it at Demo Day and explain it in a short one-to-one "walk me through it" conversation for their Builder-6 certificate.

### 8.11 Facilitator tips & troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Team picks a problem that's too big ("solve pollution") | Enthusiasm | Shrink it: "pollution in our classroom → a dust reminder card app + light-level window alarm"? Ask "what can a micro:bit actually sense?" |
| One student does everything | Strong personalities | Individual ownership rule + task board with owner names; rotate Driver |
| App Inventor project lost | Anonymous mode revisit code not written down | Check codes in S1–S2; export `.aia` at the end of every app session |
| AI2 Companion won't connect | Tablet and PC on different networks; school Wi-Fi isolation | Use USB connection or the emulator; ask IT to allow device-to-device traffic |
| Website images don't show | Wrong path or capital letters | `images/gadget.jpg`, all lowercase, no spaces; open the image path directly in the browser |
| Radio messages from other teams | Same radio group | Unique group per team |
| Sound-level meter always high | Lab is noisy; threshold too low | Measure a quiet minute and a loud minute; set threshold between |
| Step counter double-counts | **on shake** fires on wobbles | Add `pause 300` after each count; test 20 steps and compare |
| Team falls behind | Absence, conflict | Use S7 to cut scope: the "minimum viable capstone" = gadget + 1-screen-plus-back app + page with 3 sections |

---

# MONTH 9: FEBRUARY · Final Showcase + Builder-6 Certification

| | |
|---|---|
| **Month #** | M9 |
| **Calendar month** | February |
| **Theme** | Finish, explain and present the capstone; earn the Builder-6 certificate |
| **Sessions** | 7 × 70 min (S6 = Final Demo Day, S7 = orals catch-up + certification) |
| **Driving question** | *"Can I show my work to strangers, explain every part of it, and change it live when asked?"* |
| **Project / artifact** | Finished "One Idea, Three Makes" capstone (gadget + 2-screen app + project page), poster, portfolio, 5-min oral with a live modification |

### 9.1 Learning outcomes
1. Finish and freeze the capstone after fixing the user-test list, with a regression check after every fix.
2. Explain sensor → rule → output, app events and HTML/CSS structure in a clear 5-minute oral, and complete one live modification.
3. Present to visitors, receive feedback kindly and assemble a complete portfolio with credits and an AI log.

### 9.2 Standards mapping
- **CBSE CT & AI (Class 6 skill module):** testing and debugging, documenting a project, sharing with an audience.
- **CSTA 1B-AP-15 / 1B-AP-17:** test and debug; describe choices made during development. **1B-IC-20/21/22:** responsible sharing, credit, privacy. **1B-AP-14:** decomposition into modules.
- **NEP 2020:** experiential learning, communication, reflective assessment.

### 9.3 Materials & tech (INR)
- Everything from Month 8; spare AAA cells and a spare micro:bit (about ₹600 consumables per batch).
- Chart paper, markers, sticky notes, tape (₹400). Printed judge sheets, Glow & Grow cards, certificates (₹500).
- Power banks charged; one spare laptop with the simulator for failed gadgets. Photo opt-in list checked.

### 9.4 Key vocabulary
**Freeze** (stop adding features) · **regression** (a fix that breaks something else) · **walkthrough** (explaining a project step by step) · **live modification** · **pitch** · **portfolio** · **credit line**.

### 9.5 Digital citizenship micro-lesson (S3, 15 min): "Sharing My Work Safely"
1. Before sharing a poster, page or photo, run the 3-S check: **Safe** (no names, faces, school address, phone, class code), **Shown with permission** (partners, opt-in photos) and **Source credited**.
2. Share only on the official school or Revonix channel. Never post a class project on personal social media.
3. Receiving feedback: say "thank you", ask one question, choose one change. Giving feedback: one Glow, one Grow, about the work and never the person.

### 9.6 Skill Badge, term badge and parent update
- **Skill Badge:** no new skill badge this month. Students finalise the six-of-eight check and earn the term badge **Capstone Complete** (capstone + oral + live modification, Year-End §Y.2).
- **Parent update (end of Feb):** "This month your child finished their Maker Capstone and presented it at Demo Day. They also explained how it works to their facilitator and changed a part of it live. Ask them: 'What would you build next?' Any photos shared will show hands and gadgets only, no faces, unless you opted in."

### 9.7 Troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Gadget worked yesterday, dead today | Flat battery or loose lead | Plug Check; spare cells; re-flash `.hex`; show the simulator as backup |
| A fix broke another feature | No regression test | Re-run the 5-step test card after every change; keep the last working `.hex`/`.aia` copy |
| Student freezes in the oral | Nerves | Use the 3-card prompt (What / How / Why), allow a notes card and a second try on S7 |

### Session plans: Month 9
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LB-C6-M9-S1** · Fix List & Freeze | Close the top 3 fixes from user testing; set a feature freeze | Remember Ring 5 · Fix-list triage (Must / Should / Later) 10 · Fix sprint, one strand at a time 30 · Regression check with test card 10 · Pair retest, swap devices 10 · Freeze signature and goal card 5 | S: fix list pre-ranked by facilitator. X: add a data log or a second screen state | "The fix I made, and one thing I re-tested afterwards, was..." |
| **LB-C6-M9-S2** · Poster, Credits & AI Log | Finish the project page, poster and a complete credits/AI-log page | Remember Ring 5 · Poster anatomy (title, problem, how it works, results, credits) 8 · Build poster and finalise `project.html` 30 · Credit-line audit with partner 12 · AI log page: what was asked, what was used, what was wrong 10 · Photo of poster (no faces) 5 | S: poster template with boxes. X: alt-text and accessibility check of the page | "One thing the AI got wrong or could not know was..." |
| **LB-C6-M9-S3** · The 5-Minute Oral (+ Digital Citizenship) | Plan and rehearse a clear walkthrough | Remember Ring 5 · Model oral by facilitator, with deliberate gaps 8 · Citizenship micro-lesson 15 (9.5) · Write What/How/Why cue cards 10 · Triads rehearse: speaker, timer, feedback 25 · Reflect 7 | S: sentence starters. X: add a "what I would change" closing line | "My weakest part to explain is... so tonight I will..." |
| **LB-C6-M9-S4** · Live-Mod Drills & Mock Orals | Make a small change to own code on request, narrating the plan | Remember Ring 5 · Live-mod menu demo (change threshold, text, colour, a pin) 10 · Drill in pairs: ask, predict, change, test 25 · Mock orals with a peer using the Year-End §Y.2 rubric 25 · Oral fix-list 5 | S: facilitator picks easy modifications. X: modify a strand that is not the student's favourite | "Prediction before my live change was... Result was..." |
| **LB-C6-M9-S5** · Dress Rehearsal | Run the Demo Day set-up with timings and backups | Remember Ring 5 · Roles briefing (Presenter, Live-mod Coder, Stall Host) 7 · Set up stalls and full run, 2 rounds of 12 min 24 · Glow & Grow from peers 12 · Backup drill (dead board, no Wi-Fi) 12 · Pack-down and kit count 10 | S: script card for visitor greeting. X: handle a tough question politely | "Our backup plan if X fails is..." |
| **LB-C6-M9-S6** · FINAL DEMO DAY | Present to visitors; explain and live-mod when asked | Run-sheet (9.8): welcome 5 · stall round 1, 20 · round 2, 20 · stage demos 3 × 2 min plus guest remarks 10 · thanks and feedback box 5 · pack-down 10 | S: partner stands with student. X: stage demo or teaching a visitor | "A visitor question I could not answer yet was..." |
| **LB-C6-M9-S7** · Orals Catch-up & Certification | Finish remaining orals; confirm badge counts; award certificates | Remember Ring 5 · Orals for students not yet seen, in 3 corners 25 · Others: portfolio check against Year-End §Y.3 25 · Badge and certificate ceremony 10 · Reflection card 5 | S: second oral attempt allowed. X: help portfolio-check a peer | "I am proudest that I..." |

### 9.8 Final Demo Day run-sheet (S6, compact)
| Time | What | Who | Check |
|---|---|---|---|
| T−7 days | Invites via school channel; photo opt-in slips | Facilitator + class teacher | List final by T−3 |
| T−1 day | Power banks, spare cells, judge sheets, certificates printed | Facilitator | Spare board ready |
| T−30 min | Tables, posters, battery test of every gadget | Facilitator + volunteers | All green |
| T−10 min | Roles briefing, Plug Check, photo rules | Facilitator | Role notes on tables |
| T+0 | Welcome by 2 student MCs | MCs | |
| T+5 / T+25 | Stall rounds A and B (20 min each) | Groups | Judge sheet per stall |
| T+45 | Stage demos and guest remarks | Chosen teams | |
| T+55 | Thanks, feedback box | Facilitator | Cards collected |
| T+60–70 | Pack-down, kit count | All | Count equals register |

Judge sheet (1 min/stall): Works? · Explains sensor → rule → output? · Live-mod done? · One Glow, one Grow. Backups: simulator demo for dead boards; partner presents for absence; absent student does the oral on S7.

### 9.9 Monthly project brief
Finish the capstone as a complete product: gadget, app and project page share one story, the numbers match everywhere, and credits and the AI log are on the page. Present it in a 5-minute oral and complete one live modification chosen by the facilitator. Keep a portfolio folder with every file named clearly. Individual ownership: each student explains the strand they built and one strand built by a partner.

### 9.10 Rubric (identical to the final capstone rubric, Year-End §Y.2)
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Parts missing; frequent failure | All present; one needs a restart or workaround | Gadget, app and page all work on Demo Day | Works reliably, with a stretch feature and a backup plan |
| **Concept use** | Cannot explain own part | Explains own part with hints | Explains all three parts accurately and completes the live modification | Explains trade-offs, limits and what would change at scale |
| **Design** | Inconsistent or unclear | Some consistency | Consistent look and message; clear for the user | Original, accessible, shows real user insight |
| **Process** | No evidence of plan | Plan or journal incomplete | Design card, task board, test notes, journal complete | Regression checks and helping others documented |
| **Responsible AI use** | PII or uncredited media | Credits or AI log thin | All credits and an honest AI log; Maker Names only | Explains where AI advice was wrong and how it was checked |

*Facilitator reminder:* AI use in Month 9 stays facilitator-led; the AI log records the class prompts and what students did with the answers.

---

# MONTH 10: MARCH · Reflect & Level Up

| | |
|---|---|
| **Month #** | M10 |
| **Calendar month** | March |
| **Theme** | Reflect on the year, polish the portfolio, preview Class 7 (light) |
| **Sessions** | 4 × 70 min |
| **Driving question** | *"What have I learned as a maker, and what do I want to make next?"* |
| **Project / artifact** | Polished portfolio + a one-page "Year in Making" reflection + a Class 7 starter sketch |

### 10.1 Learning outcomes
1. Review a year of work, choose the best three pieces and justify each choice with evidence.
2. Repair and organise portfolio files (working links, named folders, credits, AI log) so another person can open them.
3. Try a Class 7 preview task (a first Python-style text instruction idea, unplugged, plus one extra micro:bit sensor) and set goals for next year.

### 10.2 Standards mapping
- **CBSE CT & AI:** reflection on learning; computational thinking review (sequence, loop, condition, event, variable).
- **CSTA 1B-AP-11 to 1B-AP-17:** review of algorithms, programs and testing; **1B-IC-20/22:** credit and privacy in a public-facing portfolio.
- **NEP 2020:** self-assessment, career awareness, joyful learning.

### 10.3 Materials & tech (INR)
- Lab laptops, the portfolio folders from each month, printed badge sheets (₹200).
- Sticky notes, chart paper, markers (₹250). Optional: spare micro:bit kits for the Class 7 preview station (no extra purchase).
- No new accounts. Class 7 previews are facilitator-led and unplugged or simulator-based.

### 10.4 Key vocabulary
**Reflection** · **evidence** · **growth** · **portfolio** · **goal (SMART)** · **preview** · **variable** (revisit) · **text code** (preview).

### 10.5 Digital citizenship micro-lesson (S2, 12 min): "Cleaning My Footprint"
1. Check each portfolio file: any names, faces, phone numbers, school gate photos or class codes? Replace with Maker Names or remove.
2. Ask: "Would I be fine if a stranger saw this in five years?" If not, edit it or leave it out of the shared version.
3. Keep a private copy and a shareable copy; share only through the official school or Revonix channel.

### 10.6 Skill Badge and parent update
- **Skill Badge:** bonus recognition **Level-Up Portfolio** (does not count toward the six-of-eight rule). Criteria: a complete, clean portfolio, three chosen pieces with reasons, a reflection page and two goals for next year.
- **Parent update (mid-March):** "Your child has finished Class 6 Maker. They reviewed a year of projects, picked their best three and wrote about what they learned. Their portfolio folder is ready. Next year (Class 7) they move toward text-based coding and richer projects. Ask: 'Which project would you show a stranger, and why?'"

### 10.7 Troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Missing files from earlier months | Browser storage cleared, lost USB | Re-export from MakeCode or App Inventor recent projects; rebuild screenshots from the Maker Journal |
| Reflections are one-liners | Unsure what to write | Use the prompt frame: I made... It was hard when... I fixed it by... Next I want to... |
| Students feel the preview is "too hard" | Fear of text code | Keep it unplugged; stress that mistakes are expected and Class 7 starts gently |

### Session plans: Month 10
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| **LB-C6-M10-S1** · Year in Review | Choose the best three pieces and give evidence | Remember Ring 5 · Timeline walk: badges and projects on the wall 10 · Skills-radar self-check (CT, Coding, Making, AI, Design, Communication) 12 · Pick top three; evidence cards 25 · Gallery walk "I notice" 13 · Exit 5 | S: three-piece template. X: link each piece to a skill that grew most | "My best piece is... because the evidence is..." |
| **LB-C6-M10-S2** · Portfolio Polish (+ Digital Citizenship) | Clean and organise files so another person can open them | Remember Ring 5 · Checklist demo (Year-End §Y.3) 8 · Digital citizenship 12 · File repair: names, links, credits, AI log 30 · Partner opens portfolio cold and notes problems 10 · Fix and save two copies 5 | S: facilitator checks folders in pairs. X: create an `index.html` portfolio page linking all work | "A file I fixed that would have confused a visitor was..." |
| **LB-C6-M10-S3** · Class 7 Preview (light) | Experience a glimpse of next year without pressure | Remember Ring 5 · Class 7 map: text code, variables, data, sensors 8 · Unplugged "human interpreter" with 5 text commands 15 · Simulator station: add one new sensor or the radio block to an old gadget 22 · Rotate and share 12 · Questions I have 8 | S: pre-written commands. X: invent a new command and test it on a partner | "One thing I am excited or nervous about for Class 7 is..." |
| **LB-C6-M10-S4** · Year in Making & Level-Up Ceremony | Write the reflection, set goals, close the year | Remember Ring 5 · Reflection page: I made / hard / fixed / proud 20 · Goals: two SMART goals plus one question for the facilitator 10 · Badge and certificate wrap-up (Year-End §Y.1) 15 · Thank-you notes to a teammate 10 · Class photo (hands and gadgets, opt-in only) and pack-down 10 | S: sentence frame. X: write advice for next year's Class 6 | "The one word that describes my year is..." |

### 10.8 Monthly project brief
Build a clean portfolio (folder plus a simple `index.html` page if time allows) with your best three pieces, each with a screenshot, a one-line description, a credit line and what you learned. Add a one-page "Year in Making" reflection and two goals. Individual ownership: each student prepares their own folder; partners only review.

### 10.9 Rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Many files missing or unopenable | Most files open; some broken links | All chosen files open; folders named clearly | Navigable portfolio page; works on another computer |
| **Concept use** | Cannot say what the pieces do | Describes what, not how | Explains how each piece works in one or two lines | Links pieces to concepts and shows growth over the year |
| **Design** | Messy, unlabeled | Some labels | Clear titles, consistent layout, readable | Welcoming, accessible, shows personality |
| **Process** | No reflection | Short reflection | Reflection with evidence and two goals | Goals are specific and linked to evidence |
| **Responsible AI use** | PII or uncredited media | Partial credits | Maker Names only; credits and AI log complete | Explains what AI helped with, what it did not, and how it was checked |

*Facilitator note:* Class 7 content here is a preview only. Do not assess it; focus on confidence and curiosity.

---

# YEAR-END: Certification, Final Capstone & Bridge to Class 7

## Y.1 Builder-6 Certification (Bronze / Silver / Gold)
**Eligibility for any level:** attendance of at least 75%, a completed capstone with oral walkthrough, and a portfolio that meets §Y.3. Skill badges are the eight listed in the badge table at the top of this file (Maker Spark through Triple Maker). Term badges (Showcase Star, Capstone Complete) and the bonus Level-Up Portfolio are recognition only.

| Level | Skill badges | Capstone (§Y.2 score) | Portfolio | Other |
|---|---|---|---|---|
| **Bronze** | 6 of 8 | Proficient in at least 3 of 5 rows, none Beginning in Responsible AI use | All must-have items | Demo Day attended and presented |
| **Silver** | 7 of 8 | Proficient in all 5 rows | Must-have items plus 2 should-have items | Completed one live modification on first or second try |
| **Gold** | 8 of 8 | Advanced in at least 2 rows, Proficient in the rest | All items, including a reflection with evidence | Helped a peer or presented on stage; orally explained a trade-off |

**Notes for facilitators:** a missing badge can be made up through a short re-submission (a smaller version of the original project) before the end of March. Certificates are awarded for demonstrated skills, not for being first. Students who miss the 75% attendance mark receive a Certificate of Participation and a make-up plan. No percentage marks are shown; the report card shows the skills radar at Emerging / Developing / Proficient / Advanced.

## Y.2 Final capstone rubric (5 criteria × 4 levels, with oral and live modification)
**Oral walkthrough (5 min):** What problem and who for (1 min) · Gadget: sensor → rule → output (1 min) · App: screens, events and a test result (1 min) · Page: structure, style, credits and AI log (1 min) · What I would change (1 min). Then **live modification (3 to 5 min):** the facilitator picks one small change from the menu (for example, raise a threshold, change a message in the app, change a colour in the stylesheet, swap a pin). The student predicts, changes, tests and explains. A second attempt is allowed. Facilitator uses a one-page score sheet and writes one Glow and one Grow.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | One or more artefacts missing or not working | All three exist; one has major bugs or needs a workaround | Gadget, app (on a device) and page all work on Demo Day | Reliable after user-test fixes; stretch feature and backup plan |
| **Concept use (oral and live modification)** | Cannot explain own part; live change not attempted | Explains own part only; live change needs heavy hints | Explains all three parts; completes live modification, predicting the result | Explains choices and trade-offs; completes the change quickly and tests it; connects to a concept from another month |
| **Design** | Inconsistent; hard to use | Some consistency; the user is not clear | Clear user; consistent theme and message; readable | Original, accessible, shows user insight and refinement |
| **Process** | No plan or journal | Plan and journal partial | Design card, task board, user test, at least 3 journal entries | Regression checks, fix list completed and helped others |
| **Responsible AI use** | PII visible, media uncredited, AI use hidden | Credits or AI log incomplete | Maker Names only; media credited with licence; AI log shows what was asked, used and rejected | Explains one limit of the AI's advice and how they verified it; teaches a peer the 3-S sharing check |

**Scoring:** Capstone and showcase carry 20% of the year (Part A §8). The oral and live modification contribute to Concept use; they are not a separate mark. Accommodations: written cue card, extra time, partner present, oral in a home language.

## Y.3 Portfolio checklist
**Must-have:** (1) Folder named with Maker Name · (2) `.hex` files for Month 1, Month 6, Month 7 and capstone · (3) HTML/CSS folders for About Me, My World site and capstone page, opening locally with working links · (4) `.aia` files for Month 5 and capstone app, plus screenshots · (5) Maker Journal pages (photos with no faces) · (6) Credits page with licences · (7) AI log page · (8) Capstone design card, test notes and fix list · (9) Reflection page (Year in Making).
**Should-have:** (10) Badge sheet with dates · (11) Poster photo · (12) `index.html` page linking all work · (13) Two goals for Class 7.
**Privacy check:** no real names, faces, phone numbers, addresses, school codes or class codes in any file. Two copies kept (private and shareable). Shared only via the official school or Revonix channel.

## Y.4 Bridge to Class 7 (Builder, next level)
| Class 6 strength | What Class 7 builds on it |
|---|---|
| Blocks in MakeCode and App Inventor (events, loops, conditions, variables) | First text-based code (for example, Python-style syntax) with block-to-text bridges |
| Hand-written HTML/CSS | More CSS layout, small interactive pages and a first taste of JavaScript |
| Sensors: temperature, light, soil pin | More sensors, data logging, charts and simple data stories |
| Gadget + app + page on one theme | Larger team projects, with radio links and clearer user research |
| Facilitator-led AI explanation and AI log | Continued facilitator-led AI; structured, supervised AI practice only if the school policy and the Revonix framework allow, and never an individual account for under-13 students |

**Summer or break tasks (optional, 20 min a week, no purchase needed):** keep a Maker Journal page of "things that could be better with a sensor"; revisit an old project and add one improvement; read two web pages' source with the browser's view-source tool (public pages only).
**Hand-off to Class 7 facilitators:** pass on (1) the badge and certification level, (2) the capstone score sheet, (3) the Class 7 preview reflection, (4) notes on students who need extra support with text coding or typing, and (5) the photo opt-in list. Student portfolios remain with the student and the school's Revonix-managed drive.

*End of Class 6 Maker curriculum.*
