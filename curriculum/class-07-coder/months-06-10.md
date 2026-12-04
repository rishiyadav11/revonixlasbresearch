# Class 7: Coder, Part B: Months 6–10 + Year-End

*Revonix Labs Curriculum 2.0 · Builder level · Class 7 "Coder" · Facilitator guide · Version 1, October 2026*
*Companion file: `months-01-05.md` (Class Overview + Months 1–5). This file follows `00-framework.md` §2.1, §3, §4, §5, §6, §7 (Class 7 table) and §8.*

---

## How to use this file

| Item | Rule for every session in this file |
|---|---|
| Session length | **70 minutes**, 2 sessions per week |
| Batch | ≤24 in-school (≤10 online); 1 device per student; **Arduino kits 1 per 2–3 students** (groups of 3 named "Pin Pods") |
| Time split (Builder) | ~20% instruction/demo · ~30% guided build · ~35% independent/team build · ~15% share/reflect |
| Text coding | Always **PRIMM**: Predict → Run → Investigate → Modify → Make. AI is allowed at *Investigate* and *Modify* only, never at *Predict*. |
| Remember Ring | First 5 minutes of every session: three questions tagged **[1w]** (about one week back), **[4w]** (about four weeks back) and **[12w]** (about twelve teaching weeks back). Vacation weeks are not counted. Answers go on mini-whiteboards or a 3-column slip; quick show-of-boards, no marks. |
| Lesson IDs | `LB-C7-M[month]-S[session]` (L = level code, B = Builder) |
| AI rule | **"Write it, then ask AI."** Class 7 uses the **Revonix Helper** (moderated, consented, no PII stored, logs reviewed) or **Gemini via the school's Google Workspace for Education** where the school admin has enabled it. No personal chatbot accounts. Class 7 prompt pattern: **Role + Task + Constraints + Example** ("You are a tutor. Explain this Arduino error in two sentences. Don't fix my code."). Every student keeps an **AI log**. |
| Electrical safety | 5V/3.3V only (USB or USB power bank). No mains, ever. No loose Li-ion cells. **Unplug before rewiring.** Peer "short-circuit check" before every power-on. No soldering in Class 7. |
| Privacy (DPDP) | First name or pseudonym on all public work. No faces in image-classifier datasets. Photo/video at showcases only for students with opt-in consent on file. |

### AI log format (used all year, assessed under "Responsible AI use")

| Date | What I wrote first (paste or describe) | My prompt (Role + Task + Constraints) | What AI said (1–2 lines) | What I kept / changed / rejected, and why | Can I explain it? (Y/N + one line) |
|---|---|---|---|---|---|

### Badge names

Badge names match the year list in `months-01-05.md` (Class Overview).

| Month | Skill Badge | Counted toward the 8? |
|---|---|---|
| M1 Apr | Console Cadet | Yes |
| M2 Jul | DOM Dynamo | Yes |
| M3 Aug | Logic Weaver | Yes |
| M4 Sep | Bug Hunter | Yes |
| M5 Oct | Memory Keeper | Yes |
| **M6 Nov** | **Circuit Coder** | Yes |
| **M7 Dec** | **Sensor Scout** (+ term badge *Showcase Star*) | Yes |
| **M8 Jan** | **Data Detective** | Yes |
| **M9 Feb** | Term badge **Capstone Complete** | Term badge (required for certificate) |
| **M10 Mar** | Recognition **Level-Up Ready** (portfolio complete) | Not counted; recognition only |

### Shared Class 7 hardware kit (one per Pin Pod of 3)

| Item | Qty per kit | Approx. ₹ |
|---|---|---|
| Arduino Uno R3 compatible (CH340 USB chip) + USB-B cable | 1 | 450–900 |
| 830-point breadboard + 40 male-male + 20 male-female jumpers | 1 | 150–200 |
| Component pack: 10 LEDs (R/Y/G/W), 10 × 220 Ω, 5 × 10 kΩ, 4 push-buttons, 2 × 10 kΩ potentiometers, 2 LDRs, 1 active buzzer | 1 | 200–250 |
| HC-SR04 ultrasonic sensor | 1 | 80–120 |
| SG90 micro servo | 1 | 100–150 |
| 16×2 LCD with I2C backpack | 1 | 180–250 |
| DHT11 temperature/humidity module | 1 | 80–120 |
| Sound sensor module (KY-037 or similar) | 1 | 60–100 |
| Labelled zip-pouch / tiffin-box organiser | 1 | 50 |
| **Kit total** | | **≈ ₹1,350–2,140 (≈ ₹450–715 per student at 1:3)** |
| Shared per class: 2 USB power banks (5V), 2 spare Unos, spare servo/LCD, multimeter (facilitator only), cardboard, glue gun (facilitator only), masking tape, markers | | ≈ ₹2,500 |

**Offline/no-kit fallback (whole year):** Wokwi (https://wokwi.com) and Tinkercad Circuits (https://www.tinkercad.com/circuits) run every circuit in this file in a browser. If the internet is down, use the installed Arduino IDE 2.x to compile (verifies code) and do the "Human Arduino" unplugged version of the activity. ATL schools: the Uno, HC-SR04, servo, LDR and LCD are standard ATL inventory, so check the ATL cupboard before buying.

---

# Month 6: November · "Arduino Uno: From Blocks to C++"

| | |
|---|---|
| **Month #** | M6 |
| **Calendar month** | November |
| **Theme** | Arduino Uno: Wokwi first, then hardware; digital/analog I/O; blocks → C++ |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"The signal at the big junction near our school makes people wait even when the road is empty. Can we code a smarter one?"* |
| **Project / artifact** | **"Smart Junction"**: a traffic light with a pedestrian button and a potentiometer that sets green-light time (simulated in Wokwi, then built on a real Uno) |

### Month 6 learning outcomes
Students will be able to:
1. Explain what a microcontroller is and trace the `setup()` → `loop()` cycle of an Arduino sketch.
2. Translate a Tinkercad block program into C++ and write C++ sketches using `pinMode`, `digitalWrite`, `digitalRead`, `analogRead`, `analogWrite`, `delay`, `if/else` and variables.
3. Build a safe LED/button/potentiometer circuit on a breadboard (correct resistor, correct polarity) and pass a peer short-circuit check.
4. Debug hardware and code systematically using the Serial Monitor and a debug journal.
5. Use the "Write it, then ask AI" routine and record each AI interaction in their AI log.

### Standards mapping

| Framework | Mapping |
|---|---|
| CBSE CT & AI framework (2026–27, Classes 6–8) | Algorithms and sequencing, decomposition, abstraction (functions/pins as named things), input→process→output systems *(verify strand codes at cbseacademic.nic.in/ct-ai.html)* |
| CBSE skill module | Coding (Class 7); links to ATL Arduino Module, Level 1 |
| NEP 2020 / NCF-SE 2023 | Vocational Education: *work with machines and materials*; project-based learning |
| NCERT cross-links | Science Class 7 (electricity: circuits, current, heating effect of current); Maths: ratio and proportion (`map()`), number range 0–1023 |
| CSTA (Level 2) | 2-CS-02 (hardware + software), 2-CS-03 (troubleshooting), 2-AP-11 (variables), 2-AP-12 (control structures), 2-AP-17 (testing), 2-AP-19 (documenting code) |

### Materials and tech
- **Software:** Tinkercad Circuits (teacher-managed class, nicknames only), https://www.tinkercad.com/circuits · Wokwi Arduino Uno simulator, https://wokwi.com/projects/new/arduino-uno (no login needed to run; projects saved by facilitator account or exported as .zip) · Arduino IDE 2.x (installed) or Arduino Cloud Editor · Revonix Helper / Workspace Gemini.
- **Kit per Pin Pod (1:3):** Uno + cable, breadboard, jumpers, 3 LEDs (R/Y/G) + 1 white, 4 × 220 Ω, 1 push-button, 1 × 10 kΩ pot. (≈ ₹900–1,400 of the shared kit is used this month.)
- **Printables:** "Human Arduino" role cards, breadboard map sheet, short-circuit checklist (below), debug journal page, AI log page.
- **Offline fallback:** Arduino IDE compiles locally; unplugged traffic-light role-play; paper breadboard map.

### Key vocabulary
| Term | Kid-friendly meaning (Hindi gloss optional) |
|---|---|
| Microcontroller | A tiny computer on one chip that runs one program forever (सूक्ष्म नियंत्रक) |
| Sketch | An Arduino program |
| Pin | A numbered metal connection the program can switch on/off or read |
| Digital | Only two values: HIGH (5V) or LOW (0V) |
| Analog | A range of values; the Uno reads 0–1023 |
| PWM | Switching a pin on/off very fast to fake "half power" (`analogWrite` 0–255) |
| Resistor | Limits current so the LED doesn't burn out (प्रतिरोधक) |
| Breadboard | Board for building circuits without solder; rows of 5 holes are connected |
| Serial Monitor | A window where the Uno can print messages to the laptop |
| Upload / compile | Turn C++ into machine code (compile) and send it to the board (upload) |

### The peer short-circuit checklist (print and laminate one per Pin Pod)
1. USB is **unplugged** while I wire.
2. Every LED has a resistor in series. Long leg (+) faces the pin side.
3. No wire goes straight from 5V to GND.
4. Nothing is touching across the top/bottom power rails by mistake.
5. My partner traced every wire with a finger and said "checked".
6. Only now: plug in USB. If anything gets hot or the board's power LED goes off → **unplug immediately** and call the facilitator.

---

### LB-C7-M6-S1 · Meet the Microcontroller (Tinkercad blocks → text)

**Objectives:** Students will be able to (1) describe a microcontroller as input → process → output; (2) explain `setup()` runs once and `loop()` runs forever; (3) build a Blink program in Tinkercad blocks and read its C++ in "Blocks + Text" view.

**Remember Ring (5 min)**
1. [1w] In your Festival Hack App Inventor app, what does `TinyDB.StoreValue` need: a tag, a value, or both? *(both)*
2. [4w] Spot the bug: `let total = 0; for (let i = 1; i < 5; i++) { total = total + i }` is meant to add 1 to 5. *(should be `i <= 5`)*
3. [12w] In JavaScript, what is the difference between `=` and `===`? *(assign vs compare)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | Three questions on mini-whiteboards; reveal answers |
| 5–10 | Hook | Show a 30-second phone video (facilitator's own) of a local traffic signal. Ask: "What is the 'brain' inside? Is it thinking or following a list?" List gadgets with microcontrollers at home: washing machine, mixer-grinder timer, AC remote, digital weighing scale at the kirana shop |
| 10–22 | Teach (unplugged) | **"Human Arduino"**: one student is the Uno holding a card with `setup: stand up once`, `loop: raise right hand, wait 1 sec, lower it, wait 1 sec`. Another is the "LED". Class predicts what happens after 10 seconds. Ask: "When does it stop?" (*never*, until power off) |
| 22–40 | Guided build | Tinkercad: drag Arduino Uno + LED + 220 Ω resistor onto canvas; wire pin 13 → resistor → LED long leg; LED short leg → GND. Code panel in **Blocks**: `set built-in LED HIGH, wait 1 s, set LOW, wait 1 s`. Run simulation. Switch to **Blocks + Text** and read the C++ together line by line |
| 40–60 | Independent build | Challenge cards: (a) make the LED blink like a heartbeat (two quick, one pause); (b) SOS in Morse; (c) change it to pin 8. Each time, predict the C++ before switching to text view |
| 60–70 | Share & reflect | Two volunteers show their heartbeat pattern; exit ticket |

**Blocks → C++ the class reads together**
```cpp
// Tinkercad generates something like this from the blocks
void setup()
{
  pinMode(13, OUTPUT);     // runs ONCE: pin 13 will send power out
}

void loop()
{
  digitalWrite(13, HIGH);  // LED on (5 volts)
  delay(1000);             // wait 1000 ms = 1 second
  digitalWrite(13, LOW);   // LED off (0 volts)
  delay(1000);
}
```
**Differentiation:** *Support:* pre-wired Tinkercad starter circuit (shared link); students only edit blocks. *Stretch:* use a variable block `speed` for all waits; predict what the text view will show.
**Common misconceptions:** "The code runs once like a JS page script" (no, `loop()` repeats forever); "LED works either way round" (it's a diode: one way only); "delay(1000) is 1000 seconds" (milliseconds).
**Exit ticket:** Write the C++ line that waits half a second. *(`delay(500);`)* And: which function runs only once?
**Facilitator notes:** Set up the Tinkercad Classroom with nicknames beforehand (no surnames). Keep the Human Arduino to 8 minutes; it is the anchor image for the whole month, so refer back to it. Script line: *"An Arduino is a very obedient, very fast student who reads the same page again and again."*

---

### LB-C7-M6-S2 · Wokwi and the Three-Light Signal (PRIMM in C++)

**Objectives:** (1) Open and run an Arduino sketch in Wokwi; (2) predict, run and modify a three-LED traffic-light sequence written in C++; (3) explain why each LED needs a resistor.

**Remember Ring (5 min)**
1. [1w] Which Arduino function runs forever? *(`loop()`)*
2. [4w] In App Inventor, what block gets item 2 from a list? *(`select list item` list, index 2)*
3. [12w] What does this JS print? `let x = 5; if (x > 3) { console.log("big") } else { console.log("small") }` *(big)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Why does a 5V LED need a resistor?" Quick demo in Tinkercad: remove the resistor and watch the LED "burn" warning appear. Link to NCERT: too much current = heating |
| 10–25 | Teach (PRIMM: Predict → Run → Investigate) | Project the starter sketch below. **Predict** (pairs, on paper, no running): "In what order do lights come on and how long does each stay?" **Run** in Wokwi. **Investigate** questions: Why three `pinMode` lines? What would happen if we delete `digitalWrite(RED, LOW)`? Students may ask the Revonix Helper to *explain* one line they're unsure of (log it) |
| 25–45 | Guided build (Modify) | Modify 1: Indian signals often flash amber before red; add a blinking-yellow phase (3 blinks). Modify 2: replace the numbers with named constants (already in starter) and change pins |
| 45–62 | Independent build (Make) | "Night mode": for 5 cycles normal, then yellow blinks forever (hint: a `for` loop inside `loop()`, just like JS) |
| 62–70 | Share & reflect | Swap Wokwi links with the next pair; each pair writes one Glow on a sticky note; exit ticket |

**Starter sketch (Wokwi)**
```cpp
// Smart Junction v0.1: fixed-time signal
const int RED = 10;
const int YELLOW = 9;
const int GREEN = 8;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  digitalWrite(GREEN, HIGH);
  delay(5000);              // green for 5 s
  digitalWrite(GREEN, LOW);

  digitalWrite(YELLOW, HIGH);
  delay(2000);
  digitalWrite(YELLOW, LOW);

  digitalWrite(RED, HIGH);
  delay(5000);
  digitalWrite(RED, LOW);
}
```
**Modify 1 solution sketch:**
```cpp
  for (int i = 0; i < 3; i++) {   // same for-loop shape as JavaScript!
    digitalWrite(YELLOW, HIGH);
    delay(300);
    digitalWrite(YELLOW, LOW);
    delay(300);
  }
```
**Differentiation:** *Support:* Wokwi link with circuit already wired; fill-in-the-blank sketch. *Stretch:* add a fourth "right-turn arrow" LED that comes on with green for the first 2 seconds only.
**Common misconceptions:** "`const int RED = 10` makes the LED red" (it's just a name for pin 10); C++ needs `int` before variables, unlike JS `let`; forgetting semicolons (Wokwi shows a red error; read the line number).
**Exit ticket:** Write the C++ `for` loop that blinks pin 9 five times. Compare to JS: what word replaces `let`?
**Facilitator notes:** Make one Wokwi starter project, then share as "Save a copy" link. Students without login can still run and download. Blocks → C++ bridge: explicitly put JS `for (let i = 0; i < 3; i++)` beside C++ `for (int i = 0; i < 3; i++)` on the board; students love that they "already know" it.

---

### LB-C7-M6-S3 · Real Hardware Day: From Simulation to Breadboard

**Objectives:** (1) Wire the three-light signal on a real breadboard following the short-circuit checklist; (2) upload a sketch from Arduino IDE to an Uno; (3) fix at least one real-world fault (wrong polarity, wrong row, wrong COM port).

**Remember Ring (5 min)**
1. [1w] In C++, what word do we write before a whole-number variable? *(`int`)*
2. [4w] In your festival budget app, what happens to data stored in a normal variable when the app closes? *(lost; TinyDB keeps it)*
3. [12w] Name one JS event, e.g. `onclick`. Name an Arduino "event" we could detect. *(a button press)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–15 | Hook + safety briefing | Hand out kits like "surgery trays". **Electrical safety talk (5 min):** USB 5V only; never mains; unplug before rewiring; hot component = unplug and tell; no putting components in mouths; return every resistor. Show the short-circuit checklist |
| 15–25 | Teach | Breadboard anatomy on projector (rows of 5 connected, rails along the side, the middle gap). Reading resistor bands: red-red-brown = 220 Ω. Assign Pod roles, rotated every session: **Builder** (hands on parts), **Checker** (reads circuit diagram aloud and runs the checklist), **Coder** (laptop) |
| 25–50 | Guided build | Build the three-LED signal; Checker signs the checklist; Coder pastes their Wokwi sketch into Arduino IDE → Tools → Board "Arduino Uno" → Port (COMx) → Upload. Celebrate the first real blink |
| 50–62 | Independent build | Rotate roles. Pod upgrades to their "night mode" version from S2. Any fault → write it in the debug journal: *What I saw / What I guessed / What I tried / What fixed it* |
| 62–70 | Share & reflect | "Bug of the day" award: the Pod with the most interesting fault explains it. Pack-down checklist: count components back into pouch |

**Differentiation:** *Support:* colour-coded jumper wires (red = 5V, black = GND, others = signals) and a printed 1:1 breadboard overlay. *Stretch:* use the Uno's built-in LED on pin 13 as a "system OK" heartbeat while the signal runs. (They'll find `delay()` makes this hard: a teaser for `millis()` later.)
**Common misconceptions:** Placing the LED across the same row (both legs connected = no light); thinking "upload failed" means the board is broken (usually wrong COM port or the CH340 driver isn't installed); reversing the LED.
**Exit ticket:** Draw a breadboard row with an LED and resistor connected correctly. Circle which leg is long.
**Facilitator notes:** **Before the session:** install the CH340 driver on every lab PC (most compatible Unos need it) and test one upload per PC. Keep 2 spare Unos for 10-second swaps so a Pod isn't stuck. Budget 10 extra minutes the first time; if behind, skip the independent upgrade. Count kits out and in.

---

### LB-C7-M6-S4 · The Pedestrian Button (digital input, if/else) + Digital Citizenship: Code You Didn't Write

**Objectives:** (1) Read a button with `digitalRead` using `INPUT_PULLUP`; (2) use `if/else` to change the signal when the button is pressed; (3) explain open-source licences and how to credit code from Wokwi, the Arduino site or AI.

**Remember Ring (5 min)**
1. [1w] Which breadboard holes are connected to each other? *(the 5 in a row on each side of the gap; rails along the length)*
2. [4w] What does "debugging" mean, and what's your first step? *(find & fix errors; reproduce / read the error)*
3. [12w] Write a JS `if/else` that prints "Pass" when `marks >= 33`. 

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "At a zebra crossing near a school, should a child wait 2 minutes? How does a 'press to cross' button work?" |
| 10–20 | Teach (PRIMM) | Predict the sketch below: "What happens if nobody presses? If someone presses?" Run in Wokwi (click the button). Investigate: why does pressed = `LOW`? Explain `INPUT_PULLUP` with a "rope pulled up by a spring" picture |
| 20–35 | Guided build | Wokwi then hardware: add the button (one leg to pin 2, opposite leg to GND). Modify: when pressed, the signal goes to red immediately for pedestrians |
| 35–50 | Independent build | Make: add a white "walk" LED that blinks during the pedestrian phase. Write it first; then, if stuck >5 min, use the Helper with the prompt pattern and log it |
| 50–67 | **Digital citizenship micro-lesson (17 min)** | See "M6 Digital citizenship" below |
| 67–70 | Exit ticket | |

**Sketch to predict**
```cpp
const int BUTTON = 2;
const int RED = 10, GREEN = 8;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP); // pin reads HIGH until button connects it to GND
  pinMode(RED, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {   // pressed
    digitalWrite(GREEN, LOW);
    digitalWrite(RED, HIGH);
    delay(5000);                      // 5 s to cross
    digitalWrite(RED, LOW);
  } else {
    digitalWrite(GREEN, HIGH);        // cars keep going
  }
}
```
**Differentiation:** *Support:* button already wired in Wokwi starter; only add the `if`. *Stretch:* count how many pedestrians pressed (`int presses = 0; presses++;`) and print it with `Serial.println(presses);`. Notice the count jumps by many for one press, and research "debounce".
**Common misconceptions:** "Pressed should be HIGH" (with pull-up it's LOW; it's a design choice); a floating input without pull-up gives random readings, so show it live, it's memorable; `=` vs `==` again (C++ won't always warn you!).
**Exit ticket:** (1) With `INPUT_PULLUP`, what does `digitalRead` return when the button is pressed? (2) Write one line crediting a sketch you remixed from Wokwi.
**Facilitator notes:** The `=` inside `if` bug compiles silently in C++. Plant it deliberately on the board and let them find it. The digital citizenship segment is fixed at 17 min; if the build overruns, move the Make task to homework in Wokwi.

---

### LB-C7-M6-S5 · Turn the Knob: Analog Input, Serial Monitor and map()

**Objectives:** (1) Read a potentiometer with `analogRead` (0–1023) and print values to the Serial Monitor; (2) use `map()` to convert a reading into a useful range; (3) dim an LED with `analogWrite` (PWM, 0–255).

**Remember Ring (5 min)**
1. [1w] Why must you credit code you remix? Give one way to credit it. *(respect/licence; comment with author + link)*
2. [4w] App Inventor: which block repeats for every item in a list? *(`for each item in list`)*
3. [12w] JS: what does `Math.round(7.6)` give? *(8)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Fan regulator and volume knob: "Not just ON/OFF. How does a computer read 'a bit more'?" |
| 10–22 | Teach (PRIMM) | Predict: "What numbers appear when I turn the knob fully left, middle, right?" Run sketch A; open Serial Monitor (9600 baud). Investigate: 1023 = 2¹⁰ − 1 (link to binary bead bracelet from earlier years). Teach `map(value, 0, 1023, 0, 255)` as a ratio, like NCERT unitary method |
| 22–40 | Guided build | Wire pot (outer legs 5V and GND, middle leg A0). Run sketch A on hardware, then sketch B (brightness knob). Modify: knob controls blink speed instead (100–1000 ms) |
| 40–60 | Independent build | **Smart Junction preview:** knob sets green time 3–15 s; print "Green time: X s" to Serial. Write it first, then the AI check |
| 60–70 | Share & reflect | Each Pod reads one interesting Serial value aloud; exit ticket |

```cpp
// Sketch A: read and print
void setup() { Serial.begin(9600); }
void loop() {
  int knob = analogRead(A0);          // 0..1023
  Serial.println(knob);
  delay(200);
}
```
```cpp
// Sketch B: knob controls LED brightness (LED on PWM pin 9, marked ~)
void setup() { pinMode(9, OUTPUT); }
void loop() {
  int knob = analogRead(A0);
  int brightness = map(knob, 0, 1023, 0, 255);
  analogWrite(9, brightness);
}
```
**Differentiation:** *Support:* table worksheet: knob position → reading → mapped value (fill in 5 rows). *Stretch:* open **Tools → Serial Plotter** and draw a "wave" by turning the knob; screenshot for portfolio.
**Common misconceptions:** `analogWrite` works on every pin (only the `~` PWM pins: 3, 5, 6, 9, 10, 11); `analogRead` and `analogWrite` ranges are the same (0–1023 vs 0–255); PWM LED is "really" at half voltage (it's flickering fast).
**Exit ticket:** If `analogRead` gives 512, what does `map(512, 0, 1023, 0, 255)` give, roughly? *(≈127)*
**Facilitator notes:** Serial Monitor baud must match `Serial.begin(9600)`, or garbage appears; this will happen, so make it a teachable moment. Wokwi has a potentiometer part (drag the knob with the mouse) for no-kit Pods.

---

### LB-C7-M6-S6 · Build Day: Smart Junction v1 (mid-point peer check)

**Objectives:** (1) Combine digital output, digital input and analog input in one sketch; (2) plan code with a flowchart before writing; (3) give and use structured peer feedback.

**Remember Ring (5 min)**
1. [1w] What range does `analogRead` return? `analogWrite` accepts? *(0–1023; 0–255)*
2. [4w] In a JS function `function area(l, b) { return l * b; }`, what are `l` and `b` called? *(parameters)*
3. [12w] Name one way AI can be biased (from the September bias lesson). *(trained on unbalanced/unfair data)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Read the Project Brief aloud (below). Show the rubric. "Today you build; next session you polish." |
| 10–18 | Teach | Flowchart on the board: loop → read knob → green for knob-time, but check button → yellow → red. Introduce **functions in C++** (`void showGreen() { … }`) as the twin of JS functions |
| 18–35 | Guided build | Pods draw their flowchart (Checker approves) and write the skeleton with three functions: `phaseGreen()`, `phaseYellow()`, `phaseRed()` in Wokwi |
| 35–55 | Independent build | Fill in functions; move to hardware once Wokwi works. **Write it, then ask AI:** each student makes at most 2 Helper requests today, both logged |
| 55–65 | Mid-point peer check | "Two Stars and a Wish": Pod A tests Pod B's junction using a test card (press button during green? during red? knob at both ends?). Write results |
| 65–70 | Reflect | Each Pod writes the next 3 fixes on a sticky note |

**Example skeleton (shared only as a hint card after 15 min of independent work)**
```cpp
const int RED = 10, YELLOW = 9, GREEN = 8, BUTTON = 2, KNOB = A0;
bool walkRequested = false;

void setup() {
  pinMode(RED, OUTPUT); pinMode(YELLOW, OUTPUT); pinMode(GREEN, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void phaseGreen() {
  int greenSecs = map(analogRead(KNOB), 0, 1023, 3, 15);
  Serial.print("Green for "); Serial.println(greenSecs);
  digitalWrite(GREEN, HIGH);
  for (int t = 0; t < greenSecs * 10; t++) {   // check button every 0.1 s
    if (digitalRead(BUTTON) == LOW) { walkRequested = true; break; }
    delay(100);
  }
  digitalWrite(GREEN, LOW);
}

void phaseYellow() { digitalWrite(YELLOW, HIGH); delay(2000); digitalWrite(YELLOW, LOW); }

void phaseRed() {
  digitalWrite(RED, HIGH);
  delay(walkRequested ? 8000 : 4000);  // longer red if someone is crossing
  walkRequested = false;
  digitalWrite(RED, LOW);
}

void loop() { phaseGreen(); phaseYellow(); phaseRed(); }
```
**Differentiation:** *Support:* skeleton card given at minute 18, with blanks. *Stretch:* add a buzzer "beep-beep" during the walk phase (accessibility for visually impaired pedestrians, like real audible signals).
**Common misconceptions:** "The button is checked while `delay(5000)` runs" (no, the Uno is asleep inside `delay`; this is why the loop checks every 100 ms); functions must be defined before `loop()` (not in Arduino; the IDE handles it, but keep it tidy).
**Exit ticket:** In one sentence: why does the sketch check the button inside a `for` loop with `delay(100)` instead of one `delay(5000)`?
**Facilitator notes:** Expect uneven progress. Pods that finish early do the stretch, or become "roaming debuggers" (they may point, not touch). Keep the hint card hidden until minute 33 to protect productive struggle.

---

### LB-C7-M6-S7 · Polish, Test and Document

**Objectives:** (1) Run a written test plan and fix failures; (2) comment code so a classmate can understand it (2-AP-19); (3) complete the debug journal and AI log for the project.

**Remember Ring (5 min)**
1. [1w] Why can't the Uno notice a button press during `delay(5000)`? 
2. [4w] What does `map()` do? Give an example. 
3. [12w] In JS, what's an array? Write one with three Indian city names.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show a sketch with zero comments and single-letter names. "Can you fix this in 2 minutes?" Then the same sketch, commented. Discuss |
| 10–18 | Teach | What a **test plan** looks like: *Test / Steps / Expected / Actual / Pass?* Three required tests: button during green; knob min/max; 5 full cycles with no stuck LED |
| 18–38 | Guided build | Pods run their test plan, record results, and fix failures |
| 38–58 | Independent build | Each student comments the code (header comment with name/pseudonym, date, what it does, credits); updates AI log; tidies wiring (short wires, colour code). **Live-modification practice:** partner gives a small change ("make yellow 3 s", "swap red and green pins"); student does it in <3 min |
| 58–70 | Share & reflect | Portfolio entry: photo of the board (hands only, no faces), Wokwi link, 3-line reflection "What I'm proud of / What broke / What I'd add" |

**Header comment template**
```cpp
/*  Smart Junction v1
    By: PixelTiger (coder name, Pin Pod 4) · November
    What it does: traffic light; knob sets green time (3–15 s);
                  pedestrian button gives a longer red.
    Credits: blink pattern idea from Wokwi example "traffic-light" (link);
             Revonix Helper explained the for-loop button check (see AI log, 18 Nov).
*/
```
**Differentiation:** *Support:* test plan pre-filled with tests; student only writes Actual/Pass. *Stretch:* replace `delay` in the green phase with `millis()` timing.
**Common misconceptions:** "It worked once, so it works" (test edge cases, e.g. knob fully left); comments are for the teacher (they're for future-you).
**Exit ticket:** Write one test case for your project that you have NOT tried yet.
**Facilitator notes:** Photos: hands and boards only. Use the class device, not personal phones. Start informal rubric observations today (Process criterion).

---

### LB-C7-M6-S8 · Gallery Walk, Assessment and Badge

**Objectives:** (1) Demonstrate Smart Junction and explain one line of code on request; (2) give Glow & Grow feedback; (3) self-assess against the rubric.

**Remember Ring (5 min)**
1. [1w] What three columns does a test plan need, minimum? *(steps, expected, actual)*
2. [4w] What is a pull-up? *(keeps input HIGH until pressed)*
3. [12w] In JS, `document.getElementById("score").textContent = 10;` does what? *(sets the text of the element with id "score")*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Setup | Pods set up stations: board running, laptop with code + Wokwi link, test plan printed |
| 10–40 | Gallery walk | Half the Pods present while half visit (15 min), then swap. Visitors fill a **Glow & Grow** card per station and try the "press the button mid-green" test |
| 40–58 | Assessment | Facilitator rotates for 2-min checks per Pod: each student explains one line chosen by the facilitator + one live modification ("make the walk phase 10 seconds"). Others do rubric self-assessment |
| 58–65 | Reflect | Read Glow & Grow cards; write one "Grow" to act on in December |
| 65–70 | Badge + pack-down | Announce **Circuit Coder** badges; full kit count |

**Exit ticket:** Self-assessment slip: circle your level for each rubric row.
**Facilitator notes:** Keep a printed class list to note each student's oral explanation (Y / partly / N). It feeds the Responsible AI and Concept rows. Students who missed sessions can finish in Wokwi at home and present early in M7-S1.

---

### Month 6 project brief: "Smart Junction"
**Problem:** Fixed-time signals waste time when roads are empty and make pedestrians, especially children and elders, wait too long.
**Build:** An Arduino traffic light (R/Y/G) that (a) uses a potentiometer to set green time, (b) has a pedestrian button that triggers a safe red phase, (c) prints status to the Serial Monitor. Simulate in Wokwi, then build on a real Uno.
**Deliverables:** working circuit, commented sketch, Wokwi link, test plan, debug journal entry, AI log, 3-line reflection, photo (hands/board only).
**Teams:** Pin Pods of 3 build one circuit together; **each student submits their own commented code, AI log and reflection.**

### Month 6 rubric

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Some LEDs light; sequence incomplete or stuck | Full R/Y/G cycle works; button or knob not working | Cycle + knob + button all work; passes all 3 required tests | Also handles edge cases (button held, knob at 0) and adds a feature (buzzer, walk LED, `millis()`) |
| **Concept use** | Copies code; can't say what `setup`/`loop` do | Explains digital output; unsure about input or `map()` | Correctly uses `digitalRead`, `analogRead`, `map()`, `if/else`, functions; explains each | Explains *why* (pull-up, PWM, delay blocking) and suggests a better design |
| **Creativity / Design** | Starter design only | Small change to timing | Thoughtful design (sensible timings, tidy colour-coded wiring) | Original, user-centred idea (audible signal, night-mode, rush-hour mode) |
| **Process** | Debug journal empty | 1 entry, vague | Test plan done; ≥2 debug entries with guess → test → fix | Systematic testing; helps other Pods; clear commit-style version notes (v0.1, v1) |
| **Responsible AI use** | No AI log, or AI code pasted without understanding | Log incomplete; explains AI-suggested line only partly | Wrote first, then asked; log complete; can explain every AI-assisted line | Uses Role+Task+Constraints prompts; rejects or improves AI suggestions with reasons |

### Month 6 digital citizenship micro-lesson (17 min, in S4): "Code You Didn't Write"
1. **(3 min) Story:** Riya finds a cool Arduino sketch on a website, changes two numbers and shows it at Demo Day as "my code". Is that OK? Thumbs up/down/sideways.
2. **(5 min) Teach:** Open source means others *may* use it, under a **licence** with rules (usually "give credit"). Show a real Arduino library licence line (MIT/LGPL) for 30 seconds. AI-generated code is also "code you didn't write": it goes in the AI log and gets credited.
3. **(6 min) Sort activity:** cards: "copied a Wokwi example and changed pins", "AI wrote my for-loop and I understand it", "AI wrote the whole sketch", "my friend fixed my wiring", "I used a YouTube video's idea". Pods place each card on *Fine as-is / Fine with credit / Not OK* and justify.
4. **(3 min) Commit:** every student writes a credit line in their sketch header today.

### Month 6 Skill Badge: **Circuit Coder**
Awarded when the student: (1) builds or co-builds a working Smart Junction that passes the 3 required tests (or the Wokwi equivalent, if absent for hardware days); (2) explains one facilitator-chosen line and completes one live modification; (3) submits commented code with credits and a complete AI log; (4) has signed the short-circuit checklist at least twice.

### Month 6 parent update (send home)
> This month your child moved from screens to circuits! They programmed an Arduino Uno, a small computer chip used in real gadgets, first in a free online simulator (wokwi.com) and then on real hardware, using safe 5-volt USB power only. Their project, "Smart Junction", is a traffic light with a pedestrian button and a speed knob, written in real C++ code. Ask them: *"Why does an LED need a resistor?"* and *"What does `loop()` do?"*. They can show you their project in the simulator at home without any kit.

### Month 6 facilitator tips and troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| "Port greyed out" / upload fails | CH340 driver missing; charge-only USB cable; wrong board selected | Install CH340 driver; swap to a data cable; Tools → Board → Arduino Uno |
| `avrdude: stk500_recv(): programmer is not responding` | Wrong COM port, or something wired to pins 0/1 | Choose the right port; keep pins 0 and 1 free |
| LED never lights | Reversed LED; both legs in one row; resistor in wrong row | Flip LED; re-seat across the gap; trace with finger |
| Button reads random values | No pull-up; button legs on the same side | Use `INPUT_PULLUP`; place button across the middle gap, use diagonal legs |
| Serial Monitor shows gibberish | Baud mismatch | Match 9600 in code and monitor |
| Code compiles but `if` always true | `=` instead of `==` | Teach students to read their `if` lines aloud: "is equal to" |
| Pod has no working kit | Breakage | Continue in Wokwi; swap from spare kit next session |

**Electrical safety for M6:** USB 5V only. Unplug before rewiring, every time. Every LED gets a 220 Ω resistor. Peer checklist before power-on. A board that gets warm = unplug, check for 5V→GND short. Facilitator keeps the only multimeter. No component leaves the lab.

---

# Month 7: December · "Sensors that React" + Term 1 Showcase

| | |
|---|---|
| **Month #** | M7 |
| **Calendar month** | December |
| **Theme** | Sensors that React: ultrasonic (HC-SR04), LDR, servo, 16×2 I2C LCD; Term 1 Showcase / Demo Day |
| **Sessions** | 7 × 70 min (S7 = Showcase) |
| **Driving question** | *"How can a machine 'notice' the world (distance, light) and do something helpful about it?"* |
| **Project / artifact** | A choice of **Parking Sensor** (ultrasonic + buzzer + LEDs + LCD) for a crowded apartment basement, or **Smart Dustbin Lid** (ultrasonic + servo + LCD counter) for a Swachh school corridor. Demonstrated at the Term 1 Showcase |

### Month 7 learning outcomes
Students will be able to:
1. Measure distance with an ultrasonic sensor and calculate centimetres from echo time (speed of sound).
2. Read light levels with an LDR in a voltage divider and make threshold decisions from measured data.
3. Move a servo to a chosen angle and show live values on an I2C LCD using an Arduino library, credited.
4. Combine a sensor, a decision and an actuator into a working, enclosed gadget for a named user.
5. Present the gadget in 2 minutes, explain their code aloud, and make a live modification in front of an audience.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI (2026–27) | Sense → decide → act systems; patterns and thresholds; how machines perceive (a step towards AI perception in M8) *(verify strand codes)* |
| CBSE skill module | Coding / AI (Class 7); ATL Arduino Module levels 1–2 |
| NEP / NCF-SE 2023 | Vocational: *work with machines and materials*; community-facing design (*human services*); public showcase |
| NCERT cross-links | Science Class 7: light, sound and echoes, electricity; Maths: speed = distance ÷ time, data handling; Swachh Bharat (social science/EVS) |
| CSTA | 2-CS-02, 2-CS-03, 2-AP-12, 2-AP-13, 2-AP-16 (libraries, with attribution), 2-AP-17, 2-IC-20 |

### Materials and tech
- **Software:** Wokwi parts `HC-SR04`, `Servo`, `Photoresistor (LDR) sensor`, `LCD1602 (I2C)`, `Buzzer` · Arduino IDE 2.x with libraries **Servo** (built in) and **LiquidCrystal I2C** (Frank de Brabander; Library Manager) · Revonix Helper / Workspace Gemini.
- **Kit per Pin Pod (1:3):** Uno, breadboard, HC-SR04 (₹80–120), SG90 servo (₹100–150), LDR + 10 kΩ (₹10), 16×2 I2C LCD (₹180–250), active buzzer (₹20), 3 LEDs + 220 Ω. **Showcase extras:** cardboard (shoe box or sweet box), masking tape, markers, class-shared USB power banks (₹500–700 each) so gadgets run without laptops.
- **Offline fallback:** Wokwi lets you set the ultrasonic distance and light level by clicking the part; unplugged "Bat echo" activity; I2C scanner sketch on a pen drive.

### Key vocabulary
| Term | Meaning |
|---|---|
| Ultrasonic | Sound too high for humans to hear; bats and the HC-SR04 use it |
| Trigger / echo | Trigger sends a sound pulse; the echo pin stays HIGH until the sound returns |
| `pulseIn()` | Measures how long a pin stays HIGH, in microseconds |
| LDR | Light Dependent Resistor: its resistance falls as light rises |
| Voltage divider | Two resistors sharing 5V; the middle point changes with light |
| Threshold | The cut-off number where a decision flips ("below 300 = dark") |
| Hysteresis | Two thresholds (one to switch on, one to switch off) to stop flickering |
| Servo | A motor that turns to an exact angle, 0–180° |
| Library | Ready-made code by someone else, added with `#include` (credit it) |
| I2C | A two-wire conversation (SDA, SCL) between the Uno and the LCD |
| Actuator | The part that *does* something: LED, buzzer, servo |

---

### LB-C7-M7-S1 · Bat Vision: the Ultrasonic Sensor

**Objectives:** (1) Explain how echo time becomes distance; (2) read the HC-SR04 and print centimetres; (3) use thresholds to light green/yellow/red LEDs by distance.

**Remember Ring (5 min)**
1. [1w] What does `map(analogRead(A0), 0, 1023, 3, 15)` give with the knob fully right? *(15)*
2. [4w] Why does a button need `INPUT_PULLUP`? *(otherwise the pin "floats" and reads random values)*
3. [12w] Recall September's AI bias example in one sentence.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook (unplugged) | **"Bat echo"**: how do bats and dolphins "see" in the dark? Two students act it out: the trigger says "ping", the "sound" walks to the wall and back while the class times it. Move the wall-walker farther: longer time = farther |
| 12–24 | Teach (PRIMM) | Board maths: sound ≈ 343 m/s = 0.0343 cm per microsecond; it goes **there and back**, so divide by 2. Predict: 1,000 µs → ? cm *(≈17 cm)*. Run in Wokwi and drag the distance slider. Investigate: why the 10 µs pulse? Why a 30 ms timeout? |
| 24–42 | Guided build | Hardware: VCC→5V, GND→GND, TRIG→9, ECHO→10. Hold a notebook at 10, 20 and 30 cm (ruler) and record *actual vs measured* in a table: our first real dataset |
| 42–60 | Independent build | Modify: green LED > 30 cm, yellow 10–30 cm, red < 10 cm. Write it first; the Helper may explain an error, not write the logic |
| 60–70 | Share & reflect | Pods report "How far off was our sensor?"; exit ticket |

```cpp
const int TRIG = 9, ECHO = 10;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

long readDistanceCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);   // 10 µs "ping"
  digitalWrite(TRIG, LOW);
  long duration = pulseIn(ECHO, HIGH, 30000);        // µs; 0 if no echo in 30 ms
  return duration * 0.0343 / 2;                       // there and back
}

void loop() {
  long cm = readDistanceCm();
  Serial.print("Distance: "); Serial.print(cm); Serial.println(" cm");
  delay(200);
}
```
**Differentiation:** *Support:* threshold logic given as a flowchart; fill in the `if / else if / else`. *Stretch:* average 5 readings to smooth jumpy values (a `for` loop and a sum, like the JS average in August).
**Common misconceptions:** forgetting to halve the time; expecting accuracy on cloth, sponge or angled surfaces (show that soft things absorb sound); reading 0 as "touching" (it means *no echo received*, so handle it).
**Exit ticket:** Echo time is 2,000 µs. How far away is the object? Show working. *(2000 × 0.0343 ÷ 2 ≈ 34 cm)*
**Facilitator notes:** Ask the science teacher to mention this in the next lesson on sound. Cheap HC-SR04s sometimes return 0, which is why `pulseIn` has a timeout. Keep the accuracy table: it is early "data" evidence for January.

---

### LB-C7-M7-S2 · Light and Motion: LDR and Servo

**Objectives:** (1) Wire an LDR voltage divider and read light levels; (2) choose a threshold from real measurements; (3) move a servo with the Servo library.

**Remember Ring (5 min)**
1. [1w] Why do we divide the echo time by 2?
2. [4w] Which Uno pins can do `analogWrite`? *(the ~ pins: 3, 5, 6, 9, 10, 11)*
3. [12w] In App Inventor, how do you keep a high score after the app closes? *(TinyDB.StoreValue)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Why do some street lights in our colony stay on all afternoon?" Show a solar garden light that switches itself on at dusk |
| 10–20 | Teach (PRIMM) | Predict: if I cover the LDR, does the number go up or down? Run in Wokwi (light slider). Investigate the divider: LDR from 5V to A1, 10 kΩ from A1 to GND |
| 20–35 | Guided build A | **Auto street light:** measure the room's "bright" and "hand-covered" values; set a threshold halfway; LED on when dark |
| 35–50 | Guided build B | **Servo:** orange→pin 6, red→5V, brown→GND. Run the sweep example, then a knob-to-angle sketch (reuse `map()`) |
| 50–63 | Independent build | Make: **window shade**: dark → servo to 0°, bright → 90°. Combine LDR + servo |
| 63–70 | Share & reflect | Exit ticket |

```cpp
#include <Servo.h>      // credit: Arduino Servo library
Servo arm;
const int LDR = A1;
int threshold = 400;    // set from YOUR measurements

void setup() {
  arm.attach(6);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(LDR);
  Serial.println(light);
  if (light < threshold) {
    arm.write(0);       // dark: close the shade
  } else {
    arm.write(90);      // bright: open it
  }
  delay(300);
}
```
**Differentiation:** *Support:* threshold given; students only wire and run. *Stretch:* add **hysteresis** (switch at 350 going dark, 450 going bright) so the servo doesn't jitter at the boundary, and explain why it helps.
**Common misconceptions:** "dark = high number" (it depends on which way round the divider is wired: measure, don't assume); "the servo spins like a fan" (an SG90 goes to an angle); "the Uno is faulty" when it resets as the servo moves (it is a current spike: one servo per board, good cable or power bank).
**Exit ticket:** Your bright reading is 700 and covered is 150. Pick a threshold and explain why.
**Facilitator notes:** Lighting varies between classrooms, and that is the lesson: thresholds come from data, not guesses. Fingers away from a powered servo horn. Some jitter is normal with cheap SG90s.

---

### LB-C7-M7-S3 · Talking Back: the I2C LCD + Digital Citizenship: Photos, Consent and Fakes

**Objectives:** (1) Install and credit a library; (2) display live sensor values on a 16×2 I2C LCD; (3) decide which showcase photos are OK to share and spot edited or AI-faked images.

**Remember Ring (5 min)**
1. [1w] What does `arm.write(90)` do?
2. [4w] What is a test plan for? Name its columns.
3. [12w] Name two JS data types. *(number, string, boolean, array…)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Hook | Petrol pump and ATM displays: "Many of these are 16×2 LCDs just like ours" |
| 8–18 | Teach | Libraries: Sketch → Include Library → Manage Libraries → "LiquidCrystal I2C". Wiring: SDA→A4, SCL→A5, VCC→5V, GND→GND. Address usually `0x27` (sometimes `0x3F`). Predict what `lcd.setCursor(0, 1)` does |
| 18–38 | Guided build | Show "Namaste! Pod 4" on line 1, then live `Dist: 23 cm` on line 2 |
| 38–50 | Independent build | Make: line 2 also shows a word: "SAFE", "CLOSE" or "STOP". Hint card about old digits staying behind |
| 50–68 | **Digital citizenship micro-lesson (18 min)** | See "M7 digital citizenship" below |
| 68–70 | Exit ticket | |

```cpp
#include <Wire.h>
#include <LiquidCrystal_I2C.h>   // credit: LiquidCrystal I2C library (Frank de Brabander)
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Namaste! Pod 4");
  // plus the pinMode lines for TRIG/ECHO from S1
}

void loop() {
  long cm = readDistanceCm();      // function from S1
  lcd.setCursor(0, 1);
  lcd.print("Dist: ");
  lcd.print(cm);
  lcd.print(" cm    ");            // trailing spaces wipe leftover digits
  delay(250);
}
```
**Differentiation:** *Support:* library pre-installed; do the "Namaste" step only, then add distance. *Stretch:* design a custom character (heart or ₹ sign) with `lcd.createChar`.
**Common misconceptions:** "blank LCD = broken" (usually the contrast screw or the wrong address: run the I2C scanner); old digits remain ("100" then "99" shows "990"); "using a library is cheating" (it's sharing; credit it and know how to use it).
**Exit ticket:** (1) Which two Uno pins carry I2C? (2) Write one photo rule for our showcase.
**Facilitator notes:** Keep an **I2C scanner** sketch in the shared folder. The facilitator holds the tiny screwdriver for contrast. Send the showcase photo-consent reminder to parents today.

---

### LB-C7-M7-S4 · Project Launch: Parking Sensor or Smart Dustbin Lid

**Objectives:** (1) Pick a project for a real user and write a problem statement; (2) decompose it into Sense → Decide → Act → Show; (3) get the core (sensor + main actuator) running in Wokwi.

**Remember Ring (5 min)**
1. [1w] Why do we print spaces after the number on the LCD?
2. [4w] Write the first line of a C++ function that returns nothing. *(`void phaseGreen() {`)*
3. [12w] In JS, what does `array.length` tell you?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook | Two 30-second stories: (A) Mr. Iyer scrapes his car in a tight Bengaluru basement every week; (B) the corridor dustbin lid is touched by 500 hands a day. "Who is the user? What is the problem?" |
| 12–20 | Teach | Project brief + rubric. **Decomposition sheet:** Sense (what, where?) → Decide (thresholds) → Act (buzzer/servo) → Show (LCD). Walk through both reference flowcharts |
| 20–30 | Guided planning | Pods choose (or propose a third idea for approval, e.g. a "too close to the TV" warner or a hand-wash 20-second timer); fill the decomposition sheet; sketch the cardboard enclosure |
| 30–60 | Independent build | Core in Wokwi: sensor + main actuator. Write it first; up to 2 logged AI requests per student |
| 60–70 | Share & reflect | Each Pod states user + problem in one sentence; exit ticket |

**Reference: Parking Sensor core**
```cpp
const int BUZZER = 7, GREEN = 4, YELLOW = 3, RED = 2;

void allLedsOff() {
  digitalWrite(GREEN, LOW); digitalWrite(YELLOW, LOW); digitalWrite(RED, LOW);
}

void loop() {
  long cm = readDistanceCm();
  allLedsOff();
  if (cm == 0 || cm > 50) {             // nothing near
    digitalWrite(GREEN, HIGH); noTone(BUZZER);
  } else if (cm > 20) {                 // getting close: slow beeps
    digitalWrite(YELLOW, HIGH);
    tone(BUZZER, 1000, 100); delay(400);
  } else {                              // STOP
    digitalWrite(RED, HIGH);
    tone(BUZZER, 1500);                 // continuous tone
  }
  showOnLcd(cm);                        // student writes this function
}
```
**Reference: Smart Dustbin Lid core**
```cpp
#include <Servo.h>
Servo lid;
int uses = 0;                           // how many times the lid has opened

void loop() {
  long cm = readDistanceCm();
  if (cm > 0 && cm < 15) {              // a hand is near
    lid.write(100);                     // open
    uses++;
    showUses(uses);                     // LCD: "Used: 12 times"
    delay(3000);                        // stay open 3 s
    lid.write(0);                       // close
    delay(1000);                        // ignore readings while the lid moves
  }
}
```
**Differentiation:** *Support:* assign a reference project with a half-finished Wokwi file. *Stretch:* parking beeps that speed up as the car gets closer (`delay(map(cm, 5, 50, 50, 600))`); dustbin "FULL" alert from a second sensor looking down into the bin.
**Common misconceptions:** "more features = better" (core first); the lid re-triggers itself (the sensor sees the moving lid, which is why the 1 s ignore delay exists).
**Exit ticket:** "Our user is ___. Their problem is ___. Our gadget senses ___ and responds by ___."
**Facilitator notes:** Check whether your buzzers are active (beep at one pitch with `digitalWrite`) or passive (need `tone()`). If a student is often absent, give them the Coder role in Wokwi so they still contribute.

---

### LB-C7-M7-S5 · Build, Enclose and Peer Check

**Objectives:** (1) Move the build onto hardware and add the LCD; (2) make an enclosure that protects wires and keeps the sensor clear; (3) act on structured peer feedback.

**Remember Ring (5 min)**
1. [1w] Name the four parts of the decomposition sheet. *(Sense, Decide, Act, Show)*
2. [4w] What does `bool walkRequested = false;` store?
3. [12w] Explain "Write it, then ask AI" to a Class 5 student in one sentence.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Two enclosures side by side: wires hanging out vs tidy, labelled, "on" LED visible. "Which would a user trust?" |
| 10–15 | Teach | Enclosure rules: sensor "eyes" poke out; USB port reachable; nothing pinched; label with project and Pod; hot glue by facilitator only |
| 15–45 | Team build | Hardware transfer, LCD, enclosure. Short-circuit checklist before every power-on |
| 45–57 | Mid-point peer check | **Critical friend protocol** (Pods pair up, 6 min each): demo (2 min) → friend tests with a user-test card (*Works at the edges? Clear what it's doing? Safe?*) → 1 Glow + 1 Grow → presenter says what they'll change |
| 57–67 | Team build | Act on the Grow |
| 67–70 | Reflect | Debug journal; exit ticket |

**Differentiation:** *Support:* printable A4 enclosure net. *Stretch:* a power-on self-test in `setup()` that lights every LED and sweeps the servo once, as real products do.
**Common misconceptions:** taping over the ultrasonic "eyes"; assuming hardware behaves like Wokwi (real sensors are noisier, so retest thresholds).
**Exit ticket:** Write the Grow you received and the exact change you made.
**Facilitator notes:** This session overruns: a working gadget beats a pretty box. Name one "Showcase captain" per Pod for logistics.

---

### LB-C7-M7-S6 · Showcase Rehearsal: Pitch, Explain, Modify Live

**Objectives:** (1) Give a 2-minute demo: user → problem → demo → one line of code → what's next; (2) answer "walk me through this line"; (3) make a live modification in under 3 minutes.

**Remember Ring (5 min)**
1. [1w] One reason a real sensor behaves differently from Wokwi.
2. [4w] Write the line that reads a knob on A0 into a variable. *(`int knob = analogRead(A0);`)*
3. [12w] Name one thing you must never type into an AI tool. *(full name, address, school, phone, photos of people, passwords)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook + model | Facilitator models a bad pitch (mumbles, starts with code) then a good one (starts with Mr. Iyer's scratched car). Class lists the differences |
| 12–20 | Teach | Pitch frame: **Who → Problem → Demo → How it works (1 line) → What's next**. Every Pod member speaks |
| 20–40 | Guided rehearsal | Cue cards; rehearse twice with a timer |
| 40–60 | Mock judging | Pods pair up. The judging Pod asks (a) "walk me through this line" (points anywhere) and (b) a live modification card: *"Warn at 30 cm instead of 20"*, *"Keep the lid open 5 s"*, *"Show your coder name on line 1"*. Swap |
| 60–67 | Final fixes | Fix what broke; charge power banks; finish the A4 poster (user, problem, how it works, credits, AI-use statement) |
| 67–70 | Exit ticket | |

**Differentiation:** *Support:* sentence-starter cue cards; a shy student may demo while a partner talks, but **answers one code question privately** with the facilitator. *Stretch:* add a "what we'd do with ₹5,000 more" improvement idea to the poster.
**Common misconceptions:** pitching = reading code aloud; "we'll just show a video in case it fails" (live demo with a backup video is the professional move).
**Exit ticket:** Write your one-sentence opening line.
**Facilitator notes:** Record a 30-second backup video of each working gadget (hands and board only) on the class device. Print posters. Confirm the photo opt-in list.

---

### LB-C7-M7-S7 · TERM 1 SHOWCASE / DEMO DAY

**Objectives:** (1) Demonstrate the gadget to parents, juniors and teachers; (2) answer audience questions about code and design; (3) collect real-user feedback for the portfolio.

**Remember Ring (5 min, before guests arrive, standing circle)**
1. [1w] Say your opening line in 10 seconds.
2. [4w] What is step 1 of the short-circuit checklist? *(USB unplugged while wiring)*
3. [12w] What does TinyDB do? *(saves app data on the phone)*

**Flow (70 min; full run-sheet below)**
| Min | Segment |
|---|---|
| 0–5 | Remember Ring + final power-on checks |
| 5–10 | Welcome + "how to visit a station" for guests |
| 10–50 | Stations open: rotations, visitor feedback cards, judge's live-modification visits |
| 50–60 | Mini-awards + Showcase Star |
| 60–70 | Pack-down, kit count, reflection slip |

**Exit ticket (reflection slip):** "One thing a visitor said / one thing I'd change / one thing I learned about explaining my work."
**Facilitator notes:** Sensor Scout is assessed during the station visits (facilitator plus optional guest judge), using a class list to tick "explained a line" and "live modification done".

---

### Term 1 Showcase run-sheet (December, at or near the school's annual day)

**Goal:** every student demos, explains and modifies live; parents see real code and real hardware. **Format:** science-fair stations, one per Pin Pod (≈8 for 24 students), plus a "Wokwi corner" on the projector.

| When | What | Who |
|---|---|---|
| **2 weeks before** | Book a room (8 tables, power points, 1 projector); send the invitation with a **photo/video consent reminder**; invite 1 guest judge (ATL in-charge, science teacher or alumnus) and one junior class (Class 5 or 6) | Facilitator + school coordinator |
| **1 week before** | Print posters, station numbers, visitor cards ("I liked… / I wonder…"), judge cards, consent stickers (green = photos OK, red = no photos) | Facilitator |
| **Day before** | Charge power banks; test each gadget; confirm backup videos; check the extension boards for the facilitator table | Showcase captains |
| **T – 45 min** | Set up stations: gadget, poster, laptop with code open; consent sticker on every student's name card (coder name only) | Pods |
| **T – 15 min** | Safety walk: no trailing cables across walkways, power banks only on student tables, no mains near gadgets | Facilitator |
| **T + 0–5** | Remember Ring circle; pep talk | Facilitator |
| **T + 5–10** | Welcome (2 min, English + Hindi/regional language): what Class 7 learned, how to visit, "please ask them *how* it works", photo rules (green stickers only, no faces on social media) | Facilitator + student MC |
| **T + 10–50** | **Station rotations.** Parents circulate freely. Juniors move in groups of 4, 4 min per station, on a bell. The judge spends 4 min per station: pitch (2 min) → "walk me through this line" → live modification card | All |
| **T + 50–60** | Non-competitive awards: *Best User Story*, *Cleanest Wiring*, *Best Live Fix*, *Juniors' Choice*. Everyone receives **Showcase Star** | Facilitator + judge |
| **T + 60–70** | Pack-down, kit count, reflection slip; visitor cards into each Pod folder | Pods |
| **Same evening** | Parent update + consented photos only via the school channel; no surnames in captions | Facilitator |

**Contingencies:** gadget fails → play the backup video, then try a live fix (judges love it); power cut → Wokwi demo on a battery-powered laptop; student absent → their Pod presents and the student does a 5-minute oral make-up in M8-S1.

---

### Month 7 project brief: "Sensors that React"
**Choose:** (A) **Parking Sensor**: ultrasonic + LEDs + buzzer + LCD distance readout, for a tight basement or a two-wheeler stand; (B) **Smart Dustbin Lid**: ultrasonic + servo opens the lid hands-free, LCD counts uses, for a school corridor; or (C) a facilitator-approved alternative with ≥1 sensor, ≥1 actuator and the LCD.
**Must include:** a named user and problem; thresholds chosen from real measurements; cardboard enclosure; A4 poster with credits and an AI-use statement.
**Deliverables:** working gadget at the Showcase, commented code, Wokwi link, decomposition sheet, threshold/accuracy table, debug journal, AI log, visitor feedback cards, reflection. Pods build together; each student submits their own code commentary, AI log and reflection.

### Month 7 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Sensor reads, but nothing reacts reliably | Core reaction works; LCD or enclosure missing | Sense → decide → act → show all work inside the enclosure, reliably at the Showcase | Handles noisy readings (averaging, hysteresis, 0-readings) and adds a thoughtful extra (self-test, full-bin alert, faster beeps) |
| **Concept use** | Cannot explain how distance is measured | Explains the sensor or the actuator, not both | Explains echo maths, thresholds, library use and one function | Justifies design choices (why 15 cm, why the 1 s ignore) with their own data |
| **Creativity / Design** | No clear user | User named but design ignores them | Design fits the user: clear signals, safe, labelled enclosure | Tested with a real user and improved from that feedback |
| **Process** | No journal; peer feedback ignored | Some journal entries | Decomposition sheet, threshold table, ≥2 debug entries, acted on the peer Grow | Systematic versions (v0.1, v1); helps other Pods debug |
| **Responsible AI use** | AI-written code they can't explain | Log partial | Wrote first; log complete; explains every AI-assisted line at the live check | Honest AI-use statement on the poster; shows a rejected AI suggestion and why |

### Month 7 digital citizenship micro-lesson (18 min, in S3): "Photos, Consent and Fakes"
1. **(4 min) Scenario:** after last year's annual day, a video of a student tripping on stage was forwarded to many family WhatsApp groups. How did they feel? Whose permission was needed?
2. **(5 min) Teach:** your face and voice are *your personal data*. In kid words, DPDP says "my data belongs to me, and my parents decide for me until I'm 18." Showcase rules: green/red stickers, coder names only, ask before photographing a friend.
3. **(6 min) Fake or real?** Four facilitator-prepared images from news-literacy sources: one real, one cropped to mislead, one AI-generated, one with a false caption. Pods vote and give one clue each. Introduce **deepfake**: an AI-made video or voice of a real person. Rules: never make one of a real person; pause and check before forwarding anything shocking.
4. **(3 min) Pledge card:** "I will only photograph green-sticker friends, and I'll ask first."

### Month 7 Skill Badge: **Sensor Scout** (+ term badge *Showcase Star*)
**Sensor Scout** is awarded when the student (1) contributes to a working gadget with ≥1 sensor, ≥1 actuator and the LCD; (2) explains how the sensor measures (echo maths or LDR divider) and justifies a threshold with their own data; (3) completes a live modification at the Showcase or the M8-S1 make-up; (4) submits code with library credits and a complete AI log.
**Showcase Star:** presented at the Term 1 Showcase (or a recorded make-up demo for a documented absence).

### Month 7 parent update
> This month your child's team built a real gadget: a parking sensor or a hands-free dustbin lid that uses an ultrasonic "bat-ear" sensor, a small motor and a display, all coded in C++. At the Term 1 Showcase they demonstrated it, explained their code and changed it live for the judges. Thank you for attending, and for your photo choices, which we follow strictly. Ask them: *"How does your sensor know how far away something is?"* Over the holidays they can keep experimenting for free at wokwi.com, no kit needed.

### Month 7 facilitator tips and troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| Distance always 0 | TRIG/ECHO swapped; no echo within timeout; loose GND | Swap pins in code; aim at a flat, hard surface; reseat GND |
| Distance jumps wildly | Soft or angled targets; reflections; cheap sensor | Average 5 readings; ignore 0; mount the sensor firmly |
| Uno resets when the servo moves | Current spike pulls 5V down | One servo per board; short, good USB cable or a power bank; don't let the servo stall against the lid |
| LCD lit but blank | Contrast screw; wrong address | Turn the contrast screw (facilitator); run the I2C scanner; try `0x3F` |
| LCD shows blocks | Missing `lcd.init()` or wrong library | Use "LiquidCrystal I2C" (Frank de Brabander); call `init()` then `backlight()` |
| LDR logic upside down | Divider wired the other way | Flip the `if`; measure, don't assume |
| "Library not found" | Not installed on that PC | Library Manager; in Wokwi add it from the Library Manager tab |

**Electrical safety for M7:** USB or power bank 5V only. One SG90 from the Uno's 5V pin; no battery packs without facilitator approval. Fingers away from moving servo horns. Hot glue gun: facilitator only. At the Showcase: no mains extension boards on student tables; tape down cables across walkways.

---

# Month 8: January · "Data Capstone"

| | |
|---|---|
| **Month #** | M8 |
| **Calendar month** | January |
| **Theme** | Data Capstone: an AI image classifier (Teachable Machine / MIT Personal Image Classifier) inside an App Inventor app, **or** an Arduino sensor data logger |
| **Sessions** | 8 × 70 min |
| **Driving question** | *"What question about our school or home can we answer with data, and can we trust the answer?"* |
| **Project / artifact** | **Capstone build** (finished and defended in February). Track A: *"Sort-It" classifier app*. Track B: *"Classroom Climate" data logger*. Both end with a data story page |

### The two capstone tracks
| | **Track A: AI Classifier App** | **Track B: Sensor Data Logger** |
|---|---|---|
| Strands joined | AI + App Inventor (M5) + JS data page (M2–M3) | Arduino (M6–M7) + spreadsheet/chart + JS data page (M2–M3) |
| Example problems | Dry vs wet waste sorter for the school's Swachh drive; healthy vs spotted leaf for the school garden; "Which coin is this?" helper that speaks the value in Hindi for a grandparent with weak eyesight; plastic vs paper vs metal | "Is our classroom too hot after lunch?" (DHT11); "Which corner is too dark for reading?" (LDR); "How noisy is the canteen at recess vs in class?" (sound sensor); "Does the school garden soil dry out by Friday?" (optional soil sensor) |
| Data | Image dataset the team collects (objects only, ≥30 images per class, balanced) | Time-stamped CSV readings the device collects (≥2 days or ≥200 rows) |
| AI / data concept | Training, testing, confidence, bias from unbalanced data | Sampling, outliers, averages, min/max, trends, "correlation is not cause" |
| Output | App that classifies via camera and gives an action (bin colour, spoken coin value) + accuracy table | Logger on LCD (live + min/max) + chart + "answer to our question" |
| Teams | Pairs or trios (1 Android device per team for testing) | Pin Pods of 3 (1 kit) |

**Capstone rule:** whichever track, every capstone has (1) a real user and question, (2) data the team collected themselves, (3) a test showing how well it works, (4) a data story page made with JavaScript, (5) a full AI log. In February each student defends it alone (5-minute oral + live modification).

### Month 8 learning outcomes
Students will be able to:
1. Frame a question or problem that can be answered with data, and plan how to collect that data safely and fairly.
2. **Track A:** train, test and improve an image classifier and use it inside an App Inventor app. **Track B:** log time-stamped sensor readings as CSV with `millis()` and analyse them in a spreadsheet.
3. Measure how trustworthy their system is (accuracy table, or comparison with a reference thermometer/meter) and explain one source of bias or error.
4. Present findings as a data story on a JavaScript page that renders an array.
5. Manage a 4-week build with a task board and keep a complete AI log and debug journal.

### Standards mapping
| Framework | Mapping |
|---|---|
| CBSE CT & AI (2026–27) | AI: learning from examples, training vs testing data, bias; Data: collect, represent, interpret; CT: decomposition and abstraction *(verify strand codes)* |
| CBSE skill modules | AI (Class 7) project evidence; Coding; Data Science preview (Class 8 module) |
| NEP / NCF-SE 2023 | Vocational project in *human services* (Track A) or *machines and materials* (Track B); experiential, inquiry-based learning |
| NCERT cross-links | Maths Class 7 data handling (mean, range, bar graphs); Science: heat and temperature, light, sound; EVS/Swachh Bharat waste segregation |
| CSTA | 2-DA-07 (represent data), 2-DA-08 (collect data with tools), 2-DA-09 (refine models from data), 2-CS-02, 2-AP-13, 2-AP-17, 2-AP-18 (team roles), 2-IC-21 (bias, accessibility) |
| ATL | AIoT integration preview |

### Materials and tech
- **Track A:** Teachable Machine (https://teachablemachine.withgoogle.com, no login; Image Project) for first exploration; **MIT Personal Image Classifier** trainer (https://classifier.appinventor.mit.edu) + **PersonalImageClassifier (PIC) extension** for App Inventor (http://ai2.appinventor.mit.edu, school/Revonix-managed accounts). *(Tech team: if the Revonix-validated Teachable Machine extension for App Inventor is approved for 2026–27, students may export their Teachable Machine model instead; otherwise use the PIC trainer, which works the same way: labels, examples, train, test, export a model file.)* MIT AI2 Companion app on 1 Android test phone/tablet per team (school devices, ratio 1:2–1:3). Objects only: **no faces, no classmates, no people in any image.**
- **Track B:** Pin Pod kit + DHT11 (₹80–120) or sound sensor (₹60–100) + LCD; Arduino library "DHT sensor library" (Adafruit) + "Adafruit Unified Sensor"; Arduino IDE Serial Monitor (copy) or Serial Plotter; Google Sheets via the school's Workspace, or LibreOffice Calc offline. One USB power bank per Pod for logging away from a laptop (the laptop must be attached to record serial data, so Track B Pods log during class or use a facilitator laptop left in the room under supervision).
- **Both:** shared JS data-story starter (HTML file), Coder Notebook, Kanban sheet (To do / Doing / Done), Revonix Helper / Workspace Gemini.
- **Offline fallback:** Track A: the PIC/Teachable Machine trainer needs internet; prepare a facilitator-downloaded sample model and sample image set on a pen drive. Track B: works offline (Arduino IDE + LibreOffice); Wokwi DHT22 part for simulation at home.

### Key vocabulary
| Term | Meaning |
|---|---|
| Dataset | A collection of examples (images or readings) |
| Label / class | The category name a model learns ("dry waste") |
| Training data / test data | Examples the model learns from / *new* examples kept aside to check it |
| Confidence | How sure the model is (0–100%); not the same as being right |
| Accuracy | Correct answers ÷ total tests |
| Bias (in data) | When the data over-represents some cases so the model fails on others |
| CSV | "Comma-separated values": a text table the spreadsheet can open |
| Sample rate | How often you take a reading (every 10 s) |
| Outlier | A reading far from the rest (often a mistake or a special event) |
| `millis()` | Milliseconds since the Uno started; a clock that doesn't block like `delay()` |

---

### LB-C7-M8-S1 · Capstone Launch: Questions Worth Asking

**Objectives:** (1) Explain what makes a good data question; (2) choose a track, team and user; (3) write a one-page capstone proposal.

**Remember Ring (5 min)**
1. [1w] *(after the winter break, "last teaching week")* What did one visitor say about your Showcase gadget?
2. [4w] How does `pulseIn` help us measure distance?
3. [12w] In App Inventor, which component lets your app speak text aloud? *(TextToSpeech)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–12 | Hook | Two quick demos: (A) facilitator's sample classifier app tells a banana from an apple via the tablet camera; (B) a sample logger graph showing the classroom getting hotter from 9 am to 2 pm. "Both use data. One learns from it, one measures with it." |
| 12–24 | Teach | Good vs bad data questions sort: "Is the canteen noisier than the library?" (good: measurable) vs "Is the canteen fun?" (not measurable). Data privacy rules: no faces, no names, no recording voices (sound sensor gives a number only; it never records speech) |
| 24–40 | Guided planning | Track fair: two stations with track sheets and example problems. Students choose a track and form teams (facilitator balances); each team picks a user and question |
| 40–62 | Team work | **Capstone proposal** (one page): User · Question/problem · Data we'll collect (what, how much, how) · What success looks like · Risks (privacy, safety, fairness) · Roles · Kanban first 6 cards |
| 62–70 | Share & reflect | 30-second proposal pitches; facilitator approves or asks for a tweak; exit ticket |

**Make-up slot:** students who missed the Showcase do their 5-minute oral + live modification with the facilitator during minutes 24–62.
**Differentiation:** *Support:* proposal template with example answers; facilitator-assigned "starter problems". *Stretch:* teams may combine tracks (e.g. a logger whose readings are shown in an App Inventor app over Bluetooth) only with facilitator approval and a fallback plan.
**Common misconceptions:** "AI is always the better choice" (a thermometer answers temperature questions better than AI); "more data is always better" (balanced, relevant data matters more).
**Exit ticket:** Write your data question. Underline the part you will *measure* or *classify*.
**Facilitator notes:** Aim for roughly half the class in each track; Track B is better for students who loved hardware, Track A for those who loved apps. Check device availability: Track A needs Android devices with cameras; Track B needs kits with DHT11/sound sensors. Approve proposals that involve photographing people only if the people are removed.

---

### LB-C7-M8-S2 · Track Workshops 1: Train It / Log It

**Objectives:** *Track A:* collect a balanced image dataset and train a first model; observe confidence. *Track B:* print time-stamped CSV readings using `millis()` and a sensor library.

**Remember Ring (5 min)**
1. [1w] What is your team's data question?
2. [4w] Why do we pick thresholds from measurements instead of guesses?
3. [12w] Write a JS array of 4 temperatures. *(`let temps = [31, 33, 34, 32];`)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Machines learn from examples, like you learned to recognise a mango, by seeing many mangoes." (Links to Class 4–5 Teachable Machine work) |
| 10–20 | Teach (split room) | Facilitator 5 min per track, the other track starts reading its workshop card. **A:** classes, examples, train, preview; **rule of 30** (≥30 images per class, different angles, backgrounds and lighting). **B:** why `millis()` beats `delay()` for logging; CSV format |
| 20–45 | Guided build | **A:** Teachable Machine image project with 2 classes using real objects brought from home/canteen (e.g. dry waste: paper, wrapper; wet waste: peel, leaves *in a sealed clear bag*). Train; test with new objects; note confidence. **B:** wire DHT11 (or sound sensor); run the logger sketch below; watch CSV lines appear |
| 45–62 | Independent build | **A:** add a third class or "nothing/background" class; retrain; record what changed. **B:** modify the sample rate; add a header row; add the LCD showing the latest reading |
| 62–70 | Share & reflect | Cross-track pairs explain to each other what "data" means in their track; exit ticket |

**Track B logger (DHT11, CSV every 10 s)**
```cpp
#include <DHT.h>                 // credit: Adafruit DHT sensor library
#define DHTPIN 4
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

const unsigned long INTERVAL = 10000;   // 10 s between readings
unsigned long lastLog = 0;

void setup() {
  Serial.begin(9600);
  dht.begin();
  Serial.println("seconds,temp_c,humidity_pct");   // CSV header
}

void loop() {
  unsigned long now = millis();
  if (now - lastLog >= INTERVAL) {               // no delay(): the Uno stays responsive
    lastLog = now;
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (isnan(t) || isnan(h)) {                  // sensor misread: skip, don't log rubbish
      Serial.println("# read error");
      return;
    }
    Serial.print(now / 1000); Serial.print(",");
    Serial.print(t);          Serial.print(",");
    Serial.println(h);
  }
}
```
*(Sound-sensor version: replace the DHT lines with `int level = analogRead(A0);`, take the max of 50 quick readings to catch loud moments, and log `seconds,sound_level`.)*

**Differentiation:** *Support:* A: facilitator image starter set for one class; B: pre-wired DHT11 module (3-pin breakout). *Stretch:* A: deliberately train an *unbalanced* model (10 vs 60 images) and compare; B: add a "RECORDING" LED that blinks each time a row is logged.
**Common misconceptions:** A: "high confidence = correct" (it can be confidently wrong); B: "the DHT11 is a precise thermometer" (±2 °C; that's why Track B compares with a reference thermometer in S6).
**Exit ticket:** *A:* Why must test images be different from training images? *B:* Why use `millis()` instead of `delay(10000)` here?
**Facilitator notes:** Wet waste must stay in sealed clear bags. No faces, no hands with rings or identifying features in Track A images (backgrounds: plain desks). Keep Track A cameras pointed at the desk. DHT11 needs ~2 s between reads; 10 s is safe.

---

### LB-C7-M8-S3 · Track Workshops 2: Into the App / Into the Chart + Digital Citizenship: Whose Data, Whose Bias?

**Objectives:** *Track A:* run their trained model inside an App Inventor app and act on the result. *Track B:* move CSV data into a spreadsheet and make a line chart. *All:* identify bias and missing data in their own dataset.

**Remember Ring (5 min)**
1. [1w] What does "rule of 30" mean / what does a CSV header row do?
2. [4w] Name the four Sense → Decide → Act → Show parts of your December gadget.
3. [12w] In App Inventor, what does a `when Button1.Click` block do? *(runs code when the button is tapped: an event)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "A model trained only on Mumbai monsoon photos of leaves: will it work in dry Jaipur?" Think-pair |
| 10–20 | Teach (split) | **A:** retrain the dataset in the PIC trainer (or validated TM extension), export model file, import extension + model in App Inventor; key components. **B:** copy from Serial Monitor (or save log), paste into Sheets/Calc, *Data → Split text to columns*, Insert → Chart (line) |
| 20–42 | Guided build | **A:** build the app skeleton (blocks below). **B:** chart 30+ minutes of class data collected since S2; add axis titles and units |
| 42–50 | Independent build | **A:** add an action: big coloured label (blue bin = dry, green bin = wet) and TextToSpeech ("Dry waste. Blue bin." / Hindi: "सूखा कचरा, नीला डिब्बा"). **B:** compute min, max, average with spreadsheet formulas (`=MIN()`, `=MAX()`, `=AVERAGE()`) |
| 50–68 | **Digital citizenship micro-lesson (18 min)** | See "M8 digital citizenship" below |
| 68–70 | Exit ticket | |

**Track A app: components and blocks (described)**
- Components: `WebViewer1` (required by the PIC extension to show the camera), `PersonalImageClassifier1` (Model property = your uploaded model file, WebViewer = WebViewer1), `Button_Classify`, `Label_Result`, `Label_Action`, `TextToSpeech1`.
- Blocks (names as in the PIC extension; check the extension's help page for your version):
```text
when PersonalImageClassifier1.ClassifierReady
    set Button_Classify.Enabled to true

when Button_Classify.Click
    call PersonalImageClassifier1.ClassifyVideoData

when PersonalImageClassifier1.GotClassification (result)
    // result is a list of [label, confidence] pairs, best first
    set topLabel to  select list item (select list item result 1) 1
    set topConf  to  select list item (select list item result 1) 2
    if topConf < 0.6
        set Label_Result.Text to "Not sure. Try again closer."
    else if topLabel = "dry"
        set Label_Result.Text to join "Dry waste " (round topConf*100) "%"
        set Label_Action.BackgroundColor to Blue
        call TextToSpeech1.Speak "Dry waste. Blue bin."
    else
        ... wet waste, Green ...
```
*(The "not sure" rule is a design decision students must justify: what's worse, a wrong bin or asking again?)*

**Differentiation:** *Support:* A: starter .aia with components placed; B: pre-made spreadsheet template with formulas. *Stretch:* A: store each classification in TinyDB to count how many items were sorted (links to M5); B: add a second chart comparing two days or two rooms.
**Common misconceptions:** "AI sees like we do" (it sees pixel patterns: a blue background may be what it actually learned); "the chart proves the cause" (hotter after lunch could be the sun, the fan being off, or 40 bodies).
**Exit ticket:** Name one group of examples *missing* from your dataset and what might go wrong because of it.
**Facilitator notes:** Test the PIC/extension workflow on the lab's App Inventor server and devices **before** January; extension versions change. Have the facilitator's sample model ready as a fallback so no team is blocked by a failed training upload.

---

### LB-C7-M8-S4 · Build Sprint 1: Core Working

**Objectives:** (1) Plan the sprint on a Kanban board; (2) get the core feature working end to end; (3) apply "Write it, then ask AI" on a real bug and log it.

**Remember Ring (5 min)**
1. [1w] Give one example of bias in a dataset.
2. [4w] How does the I2C LCD connect to the Uno? *(SDA A4, SCL A5, 5V, GND)*
3. [12w] What does `for each item in list` do in App Inventor?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "Definition of Done" for today: A: app classifies live and gives an action; B: logger runs 20+ minutes unattended with LCD and CSV |
| 10–17 | Teach | 5-minute stand-up format (Yesterday / Today / Blocker); Kanban cards, one owner each. Model a good AI prompt for a bug: *"You are a patient tutor. My App Inventor app says 'model not loaded'. Here are my component settings. In 3 steps, tell me what to check. Don't build it for me."* |
| 17–60 | Team build | Stand-up (3 min), then build. Facilitator does 5-min team check-ins with a checklist |
| 60–70 | Reflect | Move Kanban cards; each student writes one AI log row and one debug journal entry; exit ticket |

**Differentiation:** *Support:* "core-first" checklist per track; facilitator pairs a struggling team with a "consultant" from another team for 10 min. *Stretch:* A: 4 classes, or a "how to use" help screen; B: LCD shows live + min/max since start, and a button to reset min/max.
**Common misconceptions:** "We'll test at the end" (test every small step); "AI fixed it, done" (you must be able to explain the fix in the oral).
**Exit ticket:** Write your team's blocker (or "none") and who can help.
**Facilitator notes:** Track B teams should start a **long log** today (the whole session) for real data; protect that laptop from being unplugged with a sign: "LOGGING, DO NOT TOUCH".

---

### LB-C7-M8-S5 · Build Sprint 2 + Mid-Point Peer Check

**Objectives:** (1) Add the user-facing features; (2) give and receive structured critique; (3) adjust the plan based on feedback.

**Remember Ring (5 min)**
1. [1w] What are the three stand-up questions?
2. [4w] What does the test card from December check? *(edges, clarity, safety)*
3. [12w] What's a "planted bug" (from the September bug-hunt pack)?

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–8 | Stand-ups | |
| 8–32 | Team build | User-facing features: A: clear result screen, "not sure" handling, speech in a regional language; B: logging session in the target location (corridor, canteen, reading corner, with permission of that teacher) |
| 32–56 | **Mid-point peer check (gallery of prototypes)** | Each team gets one "critical friend" team for 2 × 12 min. Friend team tries it as the *user* (A: classifies 5 objects they choose; B: reads the LCD and the chart and must answer the question without help). Feedback form: *What worked / What confused me / One thing I'd test that you haven't* |
| 56–66 | Team re-plan | Turn feedback into Kanban cards; drop one "nice to have" if behind |
| 66–70 | Exit ticket | |

**Differentiation:** *Support:* feedback form with sentence starters. *Stretch:* teams estimate how many sessions each remaining card needs and compare at the end of the month (estimation practice for Class 8).
**Common misconceptions:** feedback = criticism of me (it's about the product); "our friend used it wrong" (if a user gets confused, the design needs fixing).
**Exit ticket:** The most useful piece of feedback you got, and the card you made from it.
**Facilitator notes:** Track A teams: when friends choose test objects, watch for "trick" objects (a green paper cup); these are great for the S6 test table, not failures. Get a corridor/canteen teacher's OK before Track B logs there.

---

### LB-C7-M8-S6 · Can We Trust It? Testing and Improving

**Objectives:** (1) Run a fair test (A: accuracy table on new test items; B: comparison with a reference instrument and an outlier check); (2) make one data-driven improvement; (3) report results honestly, including failures.

**Remember Ring (5 min)**
1. [1w] Name one card your team added after the peer check.
2. [4w] Why can't the Uno notice a button during `delay(5000)`? Which function fixes that? *(`millis()`)*
3. [12w] In JS, what is `Math.max(...[3, 9, 4])`? *(9)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | "A company says its waste-sorting AI is '99% accurate'. What would you ask them?" *(On what test data? Which items fail?)* |
| 10–20 | Teach | **A:** test table: 10 new items per class the model has *never* seen; count correct; accuracy = correct ÷ total; a mini "mix-up table" (which class gets confused with which). **B:** reference check (school lab thermometer or a phone weather app for the same place and time: how far off is the DHT11?), outliers (a 0 or a sudden spike), averages per hour |
| 20–45 | Guided test | Teams run their tests and fill tables |
| 45–62 | Improve | Make **one** change based on the results (A: add images of the confused items, retrain, retest; B: fix an offset `t = t - 1.5` *only if justified by the reference check*, remove error rows, or add averaging), then re-measure |
| 62–70 | Share & reflect | "Before vs after" numbers on the board, per team; exit ticket |

**Track A test table (example)**
| Class | Tested | Correct | Mixed up with |
|---|---|---|---|
| Dry | 10 | 8 | wet (2: banana-yellow paper, wet tissue) |
| Wet | 10 | 9 | dry (1: dried leaf) |
| **Accuracy** | 20 | 17 | **85%** |

**Differentiation:** *Support:* pre-printed tables. *Stretch:* A: test under different lighting (tube light vs window) and report the difference; B: calculate how much the room warmed per hour (rate), and present it as "°C per hour".
**Common misconceptions:** retesting with training images to "get a better score" (that's cheating your own test); hiding bad results (honest reporting is graded under Process and Responsible AI).
**Exit ticket:** Your before/after number, and in one sentence: why did it change?
**Facilitator notes:** Praise honest low numbers. The point is the improvement loop, not a high score. Keep tables for the February oral; examiners will ask "how do you know it works?"

---

### LB-C7-M8-S7 · The Data Story Page (JavaScript)

**Objectives:** (1) Store their results in a JS array of objects; (2) render a simple bar chart with DOM code (no libraries); (3) write a 4-part data story: Question → Data → Finding → Limits.

**Remember Ring (5 min)**
1. [1w] Your team's accuracy or reference-check result.
2. [4w] What is a library, and how do we credit one?
3. [12w] Write the JS to add a `<p>` with text "Hi" inside an element with id `box`.

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Hook | Show two charts of the same data: one honest, one with a cut-off y-axis making a 1 °C change look huge. "Which one is lying?" |
| 10–22 | Teach (PRIMM) | Predict what the starter code below draws; run it in the browser; investigate `style.width`; modify the data |
| 22–42 | Guided build | Put their own numbers into the `data` array; style bars; add title, units, and source line ("Data: collected by Team Neem, 14–21 Jan, Class 7B corridor") |
| 42–62 | Independent build | Write the data story text on the page: **Question / How we collected / What we found / Limits and what we'd do next**. Add a "How this was made" section with an AI-use statement |
| 62–70 | Share & reflect | Pairs read each other's story and check: can a parent understand it? Exit ticket |

**Starter `story.html` (shared file; opens offline in any browser)**
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Our Data Story</title>
  <style>
    body { font-family: sans-serif; max-width: 640px; margin: 20px auto; padding: 0 16px; }
    .row { display: flex; align-items: center; margin: 6px 0; }
    .label { width: 90px; }
    .bar { background: #2a9d8f; color: white; padding: 4px; min-width: 24px; }
  </style>
</head>
<body>
  <h1>Is our classroom too hot after lunch?</h1>
  <div id="chart"></div>
  <p id="note"></p>

  <script>
    // Our averages per hour (from our spreadsheet)
    const data = [
      { label: "9 am",  value: 29.5 },
      { label: "11 am", value: 31.0 },
      { label: "1 pm",  value: 33.8 },
      { label: "2 pm",  value: 34.6 }
    ];
    const unit = "°C";
    const maxValue = Math.max(...data.map(d => d.value));
    const chart = document.getElementById("chart");

    for (const d of data) {
      const row = document.createElement("div");
      row.className = "row";
      const width = (d.value / maxValue) * 100;      // percent of the longest bar
      row.innerHTML = `<span class="label">${d.label}</span>
                       <span class="bar" style="width:${width}%">${d.value} ${unit}</span>`;
      chart.appendChild(row);
    }

    const avg = data.reduce((sum, d) => sum + d.value, 0) / data.length;
    document.getElementById("note").textContent =
      "Average: " + avg.toFixed(1) + " " + unit;
  </script>
</body>
</html>
```
*(Track A teams use `{ label: "Dry", value: 80 }` style rows for accuracy per class, unit "%".)*

**Differentiation:** *Support:* students only change the `data` array and the headings. *Stretch:* add a button that toggles between two datasets (day 1 / day 2, or before/after retraining) using an event listener (M2 skills).
**Common misconceptions:** bars starting from a non-zero baseline (misleading); confusing the array index with the label; `reduce` is magic (offer a plain `for` loop version for support).
**Exit ticket:** Write one honest "limit" of your data.
**Facilitator notes:** Host pages on the Revonix/teacher-managed static space or keep as offline HTML in the portfolio folder (Class 7 does not publish to GitHub; that's Class 8). Coder names only on the page.

---

### LB-C7-M8-S8 · Capstone Checkpoint: Gallery Walk and Data Detective Badge

**Objectives:** (1) Present the capstone-so-far (product + data story); (2) self-assess against the capstone rubric draft; (3) write a February "finish list".

**Remember Ring (5 min)**
1. [1w] What are the four parts of a data story?
2. [4w] What is a deepfake, and what is our rule about them?
3. [12w] Name the two Arduino functions that read inputs. *(`digitalRead`, `analogRead`)*

**Flow (70 min)**
| Min | Segment | What happens |
|---|---|---|
| 0–5 | Remember Ring | |
| 5–10 | Setup | Stations: device/app running, data story page open, test table printed |
| 10–40 | Gallery walk | Two rounds of 15 min (half present, half visit). Glow & Grow cards; visitors must answer the team's question using only the station |
| 40–58 | Assessment | Facilitator 2-min checks per team: each student explains one block/line and their test result; **Data Detective** criteria checklist. Others: self-assess on the capstone rubric (Year-End section) |
| 58–66 | Finish list | Each team writes the February finish list (max 5 items, ranked) |
| 66–70 | Badges | Award **Data Detective**; kit count |

**Exit ticket:** "The one thing that must be finished before Demo Day is ___."
**Facilitator notes:** Students who aren't yet at Data Detective standard get a named, specific gap ("finish your test table") and can earn it in M9-S1/S2.

---

### Month 8 project brief: Data Capstone (build phase)
**Problem:** choose a real question or problem at school or home that data can help with.
**Build (choose a track):**
- **Track A, "Sort-It" classifier app:** train an image classifier on objects (≥2 classes, ≥30 images each, balanced), use it in an App Inventor app that gives a clear action (bin colour, spoken value) and handles "not sure".
- **Track B, "Classroom Climate" logger:** Arduino logs time-stamped readings as CSV (≥200 rows or ≥2 sessions in the target place), shows live + min/max on the LCD, and the data is charted.
**Both:** a test of trustworthiness (accuracy table or reference check), one data-driven improvement, a JS data story page, AI log, debug journal, Kanban board.
**Finished and defended in February** (see Year-End capstone rubric). The January rubric below is for the build-phase checkpoint.

### Month 8 rubric (build checkpoint)
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Core doesn't run end to end | Core runs but is unreliable | A: app classifies live and acts; B: logger runs ≥20 min and charts correctly | Robust ("not sure" handling, error rows skipped, extra feature like TinyDB counts or reset button) |
| **Concept use** | Can't say what training/test data or CSV is | Explains one concept | Explains training vs testing, confidence, bias **or** sampling, `millis()`, outliers; reads their own test numbers | Uses data to justify a design change and explains the limit of their evidence |
| **Creativity / Design** | No clear user | User named, design generic | Output clearly useful to the user (colours, speech, units, plain language) | Accessible design (regional language, large text, audio) tested with the user |
| **Process** | No Kanban, no journal | Some planning; sporadic notes | Kanban kept, stand-ups done, test table + one improvement loop documented | Honest before/after, estimates vs actuals, helps other teams |
| **Responsible AI use** | Copies AI output; dataset includes people or private data | Log partial; dataset unbalanced without comment | Log complete; dataset objects-only and balanced; can explain AI-assisted code | Names a bias in their own data and shows how they reduced it |

### Month 8 digital citizenship micro-lesson (18 min, in S3): "Whose Data, Whose Bias?"
1. **(4 min) Story:** a phone filter works well for some skin tones and badly for others. Why? *(Its training photos weren't varied enough.)* Link to Class 5 "Bias Detective" and the September bias lesson.
2. **(5 min) Live demo:** facilitator's unbalanced model (60 images of steel tiffin boxes on wooden desks vs 10 of plastic boxes on a plain floor) misclassifies a plastic box on a wooden desk. "What did it *actually* learn?" *(the background!)*
3. **(6 min) Audit your own dataset** with a checklist: equal numbers per class? Different lighting, angles, backgrounds? Any people, faces, names or school logos? (Remove them.) Track B: is our data from one day only? One corner only? Is anyone's voice recorded? *(No, the sensor only gives a loudness number.)*
4. **(3 min) Write one "bias risk" line** in the capstone proposal and one action to reduce it.

### Month 8 Skill Badge: **Data Detective**
Awarded when the student: (1) helped collect a team dataset (images or readings) that follows the privacy rules; (2) can explain training vs testing **or** sampling and outliers, using their own data; (3) has a completed test table with one data-driven improvement; (4) has a draft data story page and an up-to-date AI log.

### Month 8 parent update
> Your child has started their Class 7 capstone, a "data project". Some teams are training an AI model to recognise objects, such as dry vs wet waste, and putting it into a phone app. Others built an Arduino device that records classroom temperature, light or noise and turns it into a chart. They are learning to ask: "Can we trust this answer?" No photos of people are used, and no voices are recorded. Ask them: *"How did you test whether your project is right?"* Final Demo Day is in February; an invitation will follow.

### Month 8 facilitator tips and troubleshooting
| Problem | Likely cause | Fix |
|---|---|---|
| A: model won't load in the app | Model file not uploaded as media / wrong extension version / WebViewer not linked | Re-upload model; set PIC's WebViewer property; use the version matching the trainer; fall back to the facilitator's sample model |
| A: camera black in Companion | Camera permission not granted | Allow camera permission in Android settings for the Companion |
| A: always predicts one class | Unbalanced data or same background in one class | Balance counts; vary backgrounds; add a "nothing" class |
| A: training page slow/crashes | Too many large images on old PCs | Fewer, smaller images; train on the facilitator PC |
| B: `nan` readings | DHT read too fast / loose data wire / wrong type (DHT11 vs DHT22) | ≥2 s between reads; reseat wire; match `DHTTYPE` |
| B: CSV pastes into one column | Not split | Sheets: Data → Split text to columns (comma) |
| B: log stops when laptop sleeps | Power settings | Set "never sleep" on the logging laptop during class; label it |
| Teams fall behind | Scope too big | Cut to the core + test table; extras go in "What's next" |

**Electrical safety for M8:** same 5V rules. Track B loggers placed in corridors or the canteen stay **within sight of an adult**, off the floor, cables taped, and never near water taps or the canteen kitchen. No sensor near cooking gas or flames. Track A: wet-waste samples in sealed clear bags, washed hands after handling, nothing near devices.

---

# Month 9: February · "Final Showcase + Builder-7 Certification"

| | |
|---|---|
| **Sessions** | 7 × 70 min |
| **Driving question** | *"Can I finish, explain, defend and improve my own project in front of real people?"* |
| **Project** | Capstone finished and presented at the **February Demo Day** |

### Month 9 learning outcomes
1. Finish the capstone (Track A classifier app or Track B data logger) to the Year-End capstone rubric, closing the February finish list.
2. Give a 3-minute demo, explain one block or line of code, and complete a **live modification** under observation.
3. Reflect honestly on the year using the AI log, debug journal and portfolio.

### Standards mapping
| Standard | How |
|---|---|
| CBSE CT&AI | Capstone project, data and AI model evaluation, communication of results |
| CSTA | 2-AP-17/18 (testing, debugging), 2-AP-19 (documentation), 2-DA-09 (data to support a claim), 2-IC-20 (impact of computing), 2-AP-15 (feedback) |

### Materials and tech
Capstone devices and kits (kit count in/out); projector, extension boards and table numbers; printed oral-walkthrough checklists; certificate stock; visitor feedback cards. Cost: printing ~₹300 per batch. Fallback: demo via screen recording or Wokwi/Companion emulator if hardware fails.

### Key vocabulary
demo · pitch · live modification · walkthrough · evidence · limitation · iteration · portfolio · certification

### Digital citizenship micro-lesson (S4, 12 min): "Showing My Work Safely"
What may go on a demo poster or video: first name or pseudonym only, no faces in datasets, no school ID numbers, credit libraries and helpers. Practise a polite answer to "Did AI write this?" (honest, with log in hand).

### Skill Badge: term badge **Capstone Complete**
Awarded for a finished capstone (Proficient or above on Function and Concept use), a passed oral walkthrough and a passed live modification. Together with at least 6 of 8 Skill Badges it leads to the **Builder-7 Certificate**.

### Parent update (send home after S7)
> February is our Demo Day. Your child finished their capstone, such as a waste-sorting app or a classroom data logger, and presented it to visitors. They also answered questions about their code and made a small live change to prove they understand it. Ask them to walk you through what the project does, what it got wrong, and how they tested it.

### Troubleshooting
- Hardware fails on the day: use the backup kit, then the Wokwi/emulator or screen recording; practise this in S5.
- Student only memorised a script: ask a "what if" in the live modification (change a threshold, a class label or a delay).
- Teams over-build: freeze features at S3; extras go in "What's next".

### Session plans
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-M9-S1 | Close the finish list (build) | 0-5 Remember Ring; 5-15 Stand-up: ranked finish list, owner and estimate; 15-60 Build sprint (Data Detective gaps first); 60-66 test one critical path; 66-70 exit | *Support:* facilitator pairs students with a clear gap. *Stretch:* add a robustness feature. | Finish-list item I closed today. |
| LB-C7-M9-S2 | Test and improve | 0-5 RR; 5-15 Mini-lesson: reading a test table honestly; 15-50 Run trust tests (A: accuracy table; B: reference check, 20+ minute run); 50-66 Fix the worst failure; log before and after; 66-70 exit | *Support:* test-table template. *Stretch:* explain why the limit exists. | Our biggest failure and our fix. |
| LB-C7-M9-S3 | Feature freeze + data story page | 0-5 RR; 5-15 Freeze announcement; 15-55 Finish the JS data story page (question, evidence, chart, limits); 55-66 peer read: "Can you find the evidence?"; 66-70 exit | *Support:* data-story template. *Stretch:* interactive filter. | Write your one-sentence claim. |
| LB-C7-M9-S4 | Pitch and explain | 0-5 RR; 5-17 Digital citizenship: "Showing My Work Safely"; 17-37 Write a 3-minute pitch (problem, build, test, limit, next); 37-60 Pair practice with timer; 60-66 pick "explain-a-line" targets; 66-70 exit | *Support:* pitch sentence frames. *Stretch:* answer a hard visitor question. | Which block or line will you explain? |
| LB-C7-M9-S5 | Dress rehearsal + live-modification drill | 0-5 RR; 5-15 Station setup and kit check; 15-45 Rehearsal, 2 rounds of 15 min; 45-62 Live-mod drill: peer names a change, builder does it in 5 min; 62-66 backup plan (recording/emulator); 66-70 exit | *Support:* change cards (easy tier). *Stretch:* two changes in 5 min. | The change I could do live. |
| LB-C7-M9-S6 | **FEBRUARY DEMO DAY** | See run-sheet below | *Support:* buddy at station. *Stretch:* present to guests. | Visitor feedback card (one Glow, one Grow). |
| LB-C7-M9-S7 | Walkthroughs, certification and reflection | 0-5 RR; 5-25 Recognition circle and review of Demo Day feedback; 25-50 Oral walkthrough and live-mod checks for students who haven't completed (others write year reflection); 50-60 Portfolio and badge audit (6 of 8 plus term badges); 60-67 Certificate and badge ceremony; 67-70 exit | *Support:* walkthrough prompts. *Stretch:* mentor a classmate's check. | "The thing I'm proudest of is ___ because ___." |

### February Demo Day run-sheet (S6; one 70-min session, with a 2-hour guest window if the school allows)
| Time | What | Who | Notes |
|---|---|---|---|
| T-60 min | Room set, stations numbered, power and spare kits, projector on | Facilitator + 2 student helpers | Table cards with project name, track, first name only |
| T-30 | Final run of every station; backup recordings open | Teams | Anyone with a failing demo switches to the backup plan now |
| 0-5 | Welcome, safety and photo rules (opt-in list checked) | Facilitator | No photos of faces without consent on file; photograph screens |
| 5-30 | Round 1: half the teams present at stations, half visit | All | Visitors use feedback cards; teams answer one "what if" |
| 30-35 | Break and swap | | Kit count |
| 35-60 | Round 2: roles swap | All | Facilitator does 2-min oral checks at stations |
| 60-66 | Live modifications (2-3 volunteers on projector) | Volunteers | A visitor picks the change |
| 66-70 | Thanks, feedback cards collected, kit pack-up | All | Count Unos, servos, LCDs |

### Month 9 project brief: Capstone Final
**Brief:** Present the finished capstone (Track A or B) with a working demo, a trust test, one improvement, a data story page and a 3-minute pitch. Defend it with an oral walkthrough and a live modification.
**Deliverables:** working project, test table, data story page, AI log and debug journal, pitch notes.

### Month 9 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Core fails in demo | Core works with help | Runs live; handles a "not sure" or error case | Robust under visitor testing; extra feature works |
| **Concept use** | Can't explain own code | Explains one part | Explains training/testing or sampling, and one block or line | Passes the live modification and explains the result |
| **Design** | Unclear purpose | User named; output generic | Output useful to the named user; clear poster and pitch | Accessible, tested with the user, polished story |
| **Process** | No evidence | Some tests | Test table, Kanban, journal and one before/after | Honest limits, estimates vs actuals, helps others |
| **Responsible AI use** | Copied AI work; privacy broken | Log partial | Complete log; privacy rules kept; explains AI-assisted code | Names a bias or limit and shows how it was reduced |

---

# Month 10: March · "Reflect & Level Up"

| | |
|---|---|
| **Sessions** | 4 × 70 min |
| **Driving question** | *"What have I become as a coder, and what do I want to build next?"* |
| **Project** | Portfolio + reflection + Class 8 preview |

### Month 10 learning outcomes
1. Curate a portfolio of 4-5 best pieces with a "what I learnt, what I'd change" note for each.
2. Reflect on the AI log: when AI helped, when I stopped it, and my own rules for next year.
3. Try a taste of Class 8 (publishing and connecting) and set one learning goal.

### Standards mapping
- **CBSE CT&AI:** reflection, portfolio, communication. **CSTA:** 2-AP-19 (documentation), 2-IC-21 (perspectives), 2-NI-05 (safe online sharing).

### Materials and tech
Portfolio folders (digital) and Coder Notebook; reflection prompts; one demo of publishing a static page; printed Class 8 preview card. No cost. Offline: print-and-paste portfolio.

### Key vocabulary
portfolio · reflection · evidence · growth · goal · publish · repository (preview) · hosting (preview)

### Digital citizenship micro-lesson (S3, 12 min): "My Digital Footprint, Next Year"
Before publishing anything: first name only, no phone/school/address, check every file for private information, and ask a parent. Students draft a one-page "what I will and won't put online" agreement.

### Skill Badge: recognition **Level-Up Ready** (not counted toward the 8)
Awarded for a complete portfolio, a reflection on the AI log, and a Class 8 goal.

### Parent update (send home after S4)
> Class 7 ends with a portfolio of the best projects and a reflection on what your child learnt, including how they used AI responsibly. We also gave a short preview of Class 8, where students will publish and connect their work. Please ask to see the portfolio and talk about the goal they set for next year.

### Troubleshooting
- Students list everything, not best work: choose 4-5 pieces using "most learning" as the filter.
- Reflection is vague ("it was fun"): use the stems "I used to ___, now I can ___ because ___".
- Missing evidence: use screenshots, photos of notebook pages and the AI log rows.

### Session plans
| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-M10-S1 | Audit and choose portfolio pieces | 0-5 Remember Ring; 5-20 Year timeline wall: place each project and badge; 20-45 Choose 4-5 pieces; checklist (code, screenshot, AI log, reflection); 45-66 Start "what I learnt / what I'd change" notes; 66-70 exit | *Support:* piece-choice grid. *Stretch:* add a project that failed and what it taught. | My top piece and why. |
| LB-C7-M10-S2 | Reflect on AI use and growth | 0-5 RR; 5-20 Read your first and latest AI log rows; 20-40 Reflection: "When AI helped / when I stopped it / when it was wrong"; 40-60 Write 3 personal AI rules for next year; 60-66 share in pairs; 66-70 exit | *Support:* sentence stems. *Stretch:* advise Class 6 on AI rules. | One AI rule I will keep. |
| LB-C7-M10-S3 | Polish portfolio + footprint | 0-5 RR; 5-17 Digital citizenship: "My Digital Footprint, Next Year"; 17-50 Polish portfolio (privacy check, titles, short intros); 50-66 Peer review with a checklist; 66-70 exit | *Support:* layout template. *Stretch:* write a one-page portfolio home page. | One privacy check I made. |
| LB-C7-M10-S4 | Class 8 preview and celebration | 0-5 RR; 5-25 Class 8 taste: publish a static page demo (facilitator) and a "connect two things" idea (API preview, unplugged); 25-40 Set one goal for Class 8; 40-60 Portfolio showcase in pairs; 60-66 Recognition and **Level-Up Ready**; 66-70 final reflection | *Support:* goal template. *Stretch:* sketch a Class 8 project idea. | My Class 8 goal in one sentence. |

### Month 10 project brief: Portfolio + Reflection
**Brief:** Assemble a portfolio of 4-5 best pieces, each with a screenshot or link, a short "what I learnt / what I'd change" note, and AI log evidence. Add a one-page year reflection and a Class 8 goal.
**Deliverables:** portfolio folder, reflection page, goal card.

### Month 10 rubric
| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Portfolio incomplete | 2-3 pieces with evidence | 4-5 pieces, all with evidence | Also a published-ready index page |
| **Concept use** | Can't say what was learnt | Names topics | Explains 3 concepts with examples from own work | Connects concepts across projects (variables to TinyDB to Arduino) |
| **Design** | Disorganised | Basic order | Clear titles and order; easy to scan | Designed for a reader outside the class |
| **Process** | No reflection | Brief reflection | Specific reflection with a change noted | Names failures and what they taught; sets a measurable goal |
| **Responsible AI use** | No log reflection | Generic reflection | Cites log rows; names own rules | Gives advice others can use; privacy check complete |

---

# Year-End

## Builder-7 Certification Criteria

Every student who completes the year receives a **Builder-7 certificate** at Bronze, Silver or Gold. Levels are decided by the facilitator from evidence (observation journal, capstone rubric, oral check, portfolio).

**Entry requirements for any level:** at least **75% attendance** (catch-up sessions count), at least **6 of the 8 skill badges** (Console Cadet, DOM Dynamo, Logic Weaver, Bug Hunter, Memory Keeper, Circuit Coder, Sensor Scout, Data Detective), a **completed capstone** (AI image classifier in an app, or a sensor data logger), and a **portfolio** (see checklist below).

| Level | What it means | Evidence needed |
|---|---|---|
| **Bronze** | Meets all four entry requirements and passes the oral check at a basic level. | Capstone works for the main case; student explains one line of code; AI log has entries; portfolio has 4 pieces. |
| **Silver** | Bronze, plus **Proficient on most rubric criteria** (4 of 6 rows at Proficient or higher, including Responsible AI use). | Live modification completed correctly with one hint at most; explains how data moves from sensor or model to screen. |
| **Gold** | Silver, plus **Advanced on at least 2 rows** and **an external audience** (parents at Demo Day, another class, or a community user). | Presents to a real audience, records feedback, and shows one change made because of it; live modification done without help. |

Students below Bronze receive a written **"Next Steps" plan** (two skills to practise, one catch-up task) and continue to Class 8 with support. The reason for each level is recorded in one sentence for the parent report.

## Final Capstone Rubric: Data Capstone

Assessed in the Month 9 showcase and during the oral check.

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| **Function** | Does not run, or runs only with help | Runs for one test case; crashes on others | Works for the main use case with sensible handling of bad input or missing data | Reliable across many tests; handles edge cases and shows clear results |
| **Concept use** (variables, arrays, loops, TinyDB, sensors, model output) | Concepts copied without understanding | Uses 1-2 concepts correctly | Uses 3+ concepts correctly and can say why each is needed | Combines app, data and hardware cleanly; explains trade-offs (for example sample rate or model confidence) |
| **Design / Usability** | Hard to follow; unlabelled | Basic layout, some labels | Clear screens or serial output; a new user can use it with a short instruction | Designed for a named user; tested with a real person |
| **Process** (plan, testing, debug journal) | No plan or test record | Partial plan; few tests | Plan, 5+ test rows and a debug journal with fixes | Iterated from test results; documents what failed and why |
| **Responsible AI use** | No AI log, or work copied from AI unchecked | Log exists; generic comments | Log cites prompts, what was kept or rejected, and one AI mistake found; privacy respected (no real faces or personal data) | Explains bias and limits of the data or model; gives advice for others; privacy check complete |
| **Oral + live modification (5 min)** | Cannot explain the code | Explains one line chosen by the facilitator | Explains the data flow and completes one live modification (for example change a threshold or a label) | Completes the modification without help, explains why it works, and answers one "what if" question |

## Portfolio Checklist

- [ ] 4-5 best pieces across the year (at least one JavaScript, one App Inventor / TinyDB, one Arduino)
- [ ] Capstone: code or blocks export, screenshots, 60 s demo clip, and the data sheet or test table
- [ ] AI log: first and latest rows, plus the "3 personal AI rules" page
- [ ] Debug journal from Bug Hunter with at least 5 bugs
- [ ] Circuit diagram or photo of the Arduino build (hands and boards only)
- [ ] "What I learnt / what I'd change" note for each piece
- [ ] Year reflection page and Class 8 goal card
- [ ] Rubric sheet and oral-check record signed by the facilitator
- [ ] Privacy check: coder name only, no faces, no school or address details
- [ ] Optional: one-page index (home page) listing all pieces

## Year Summary: Skills Radar

**Proficient** at the end of Class 7 looks like this:

| Axis | Proficient at Class 7 looks like |
|---|---|
| **Computational Thinking (CT)** | Decomposes a problem into sense, decide, act and show; writes a flowchart before coding; uses conditions, arrays and loops; reads test results to find a bug. |
| **Coding** | Writes working JavaScript (DOM, functions, arrays), App Inventor logic with TinyDB, and Arduino C++ (digital and analog input, serial output) without a full template. |
| **Making** | Builds a reliable gadget or app end to end: wiring, code, testing, and a clear data story. |
| **AI** | Trains or uses an image classifier, reads its confidence, explains training data, bias and limits, and logs AI help honestly. |
| **Design** | Makes screens and outputs a new user can follow; labels and arranges data so the story is clear. |
| **Communication** | Gives a 5 min walkthrough, explains code on request, keeps a debug journal and gives specific peer feedback. |

Radar scale: **1 Beginning, 2 Developing, 3 Proficient, 4 Advanced**; shown to students and parents with one evidence line per axis.

## Bridge to Class 8: Shipper

- **From project to product.** Your capstone becomes something other people can open and use: publishing static pages and sharing a link.
- **Connect two things.** The API preview moves from unplugged to real: your app talks to a web service and your data lives outside one device.
- **Working in a team.** Version history, issue lists and code review replace the single-author project.
- **User feedback loops.** You gather feedback from real users and ship version 2.

**Summer suggestion (about 3 hours a week, at your own pace):** keep the debug journal going; add one feature to your capstone (a new class, a chart, or a second sensor); build one tiny page in HTML and JavaScript; and keep logging AI help with the same rules.
