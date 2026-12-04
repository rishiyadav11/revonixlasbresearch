/* Class 6 workbook (Maker, Builder level), Units 7–11 (November to March). Follows curriculum/class-06-maker. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Circuits 101", question: "How does electricity flow, and how do I make a light switch on safely?",
  art: ["bulb", "microbit", "shield"], badge: "Circuit Cadet",
  badgeHow: "Build simulated circuits in Tinkercad and a micro:bit reaction game.",
  learn: ["name circuit parts and symbols", "tell open circuits from closed ones", "use a resistor to protect an LED", "connect LEDs the right way round", "build a micro:bit reaction game"] });

page({ sub: "Circuit parts", title: "Parts of a circuit",
  body: `${SEC("BRIEF")}${ROW(CIRCUIT("led", 84), "justify-content:center")}
  ${EX("This circuit has a <b>battery</b> (left), a <b>resistor</b> (zig-zag, top), and an <b>LED</b> (triangle, right). Wires join them in a loop.")}
  ${SEC("CHECK")}${Q(1, "Join each part to its job.")}
  ${MATCH(["Battery", "Wire", "Resistor", "LED", "Switch"], ["Gives out light", "Opens or closes the loop", "Pushes electricity round the loop", "Slows the flow so the LED is safe", "Carries electricity between parts"])}`,
  tip: "Electricity only flows when the loop is complete.",
  ans: "Battery → pushes electricity; wire → carries it; resistor → slows the flow; LED → light; switch → opens or closes the loop." });

page({ sub: "Circuit parts", title: "Open or closed?",
  body: `${SEC("BRIEF")}${EX("A <b>closed</b> circuit is a complete loop, so electricity flows. An <b>open</b> circuit has a gap, so nothing flows.")}
  ${ROW(`<div class="lbl">${CIRCUIT("switch", 70)}Circuit A</div><div class="lbl">${CIRCUIT("open", 70)}Circuit B</div>`, "gap:8mm;justify-content:center")}
  ${SEC("CHECK")}${Q(1, `Which circuit is closed? ${OPTS(["A", "B"], 2)}`)}${Q(2, `In which circuit is the LED on? ${OPTS(["A", "B"], 2)}`)}
  ${Q(3, `What does the switch in circuit B need to do? ${ANS(70)}`)}`,
  tip: "A light switch at home works the same way, but with dangerous mains power. Never open it.",
  ans: "1 A. 2 A. 3 close, so the loop is complete." });

page({ sub: "Resistors", title: "Why a resistor?",
  body: `${SEC("BRIEF")}${ROW(`<div class="lbl">${CIRCUIT("led", 70)}With a resistor</div><div class="lbl">${CIRCUIT("nores", 70)}No resistor</div>`, "gap:8mm;justify-content:center")}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["A resistor slows down the flow of electricity.", "Without a resistor, too much electricity can burn out the LED.", "A resistor makes the LED brighter and brighter.", "In Tinkercad we can test circuits safely before building them.", "We should test a circuit with no resistor on real parts first."])}`,
  tip: "Tinkercad Circuits lets us break things safely on screen.",
  ans: "a True, b True, c False, d True, e False." });

page({ sub: "LEDs", title: "Which way round?",
  body: `${SEC("BRIEF")}${EX("An LED only works one way round. Its <b>long leg (+)</b> goes towards the battery’s + side. The flat side of the triangle points the way current flows.")}
  ${ROW(`<div class="lbl">${CIRCUIT("led", 70)}Circuit C</div><div class="lbl">${CIRCUIT("reversed", 70)}Circuit D</div>`, "gap:8mm;justify-content:center")}
  ${SEC("CHECK")}${Q(1, `In which circuit does the LED light up? ${OPTS(["C", "D"], 2)}`)}
  ${Q(2, `How do you fix the other one? ${ANS(80)}`)}
  ${Q(3, `Which LED leg is longer? ${OPTS(["+ (anode)", "− (cathode)"], 2)}`)}`,
  tip: "Look closely at a real LED: one leg is longer.",
  ans: "1 C. 2 turn the LED around. 3 + (anode)." });

page({ sub: "Safety", title: "Circuit safety rules",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["We only use 3 V or 5 V power in class.", "It is fine to test with mains electricity if we are careful.", "Loose lithium phone batteries are not allowed.", "Disconnect the battery before changing wires.", "Soldering is allowed in Class 6.", "If a part gets hot, disconnect it and tell the teacher."])}
  ${ROW(ic("shield", 30), "justify-content:center")}`,
  tip: "Soldering starts in Class 8, with an adult.",
  ans: "a True, b False, c True, d True, e False, f True." });

page({ sub: "Reaction game", title: "How fast are you?",
  body: `${SEC("BRIEF")}${ROW(`${STACK(["h:on start", "pause (random 1000 to 3000) ms", "show icon target", "set start to running time (ms)"])}${STACK(["h:on button A pressed", "show number (running time − start)"])}`, "gap:6mm;justify-content:center;align-items:flex-start")}
  ${SEC("CHECK")}${Q(1, `Why is the wait random? ${ANS(80)}`)}
  ${Q(2, `What number is shown when you press A? ${ANS(80)}`)}
  ${Q(3, `Asha’s number is 350. Vikram’s is 520. Who was faster? ${ANS(30)}`)}
  ${Q(4, `1000 ms = 1 second. How many seconds is 2000 ms? ${ANS(16)}`)}`,
  tip: "Play the real game together and compare times.",
  ans: "1 so the player cannot guess when to press. 2 how many milliseconds you took to press A (your reaction time). 3 Asha. 4 2 seconds." });

page({ sub: "Pins", title: "Connect an LED to the micro:bit",
  body: `${SEC("BRIEF")}${EX("To light an external LED, connect: pin <b>P0</b> → resistor → LED long leg; LED short leg → <b>GND</b>.")}
  ${SEC("BUILD")}${Q(1, "Draw the wires.")}
  <div class="row" style="justify-content:center;gap:16mm;align-items:center">${MB("", 60)}<div style="display:grid;gap:6mm;font-family:var(--mono);font-weight:700">${["P0", "P1", "P2", "3V", "GND"].map((p) => `<span style="border:2px solid #111;border-radius:1mm;padding:1mm 4mm">${p}</span>`).join("")}</div><div class="lbl">${CIRCUIT("led", 40)}resistor + LED</div></div>
  ${Q(2, `Which block turns the LED on? ${OPTS([B("digital write pin P0 to 1"), B("digital write pin P0 to 0"), B("show icon heart")], 1)}`)}`,
  tip: "In class we build this in the simulator first.",
  ans: "P0 → resistor → LED long leg; short leg → GND. Q2: digital write pin P0 to 1." });

page({ sub: "Debugging", title: "Why won’t it light?",
  body: `${SEC("DEBUG")}${Q(1, "Write one possible reason for each problem.")}
  ${TABLE(["Problem", "Possible reason"], 4, 18, ["The LED never lights", "The LED flashes once and then never works again", "Pressing A does nothing in the reaction game", "The LED lights even when the code says 0"])}`,
  tip: "Check one thing at a time: power, wires, direction, code.",
  ans: "1 battery flat, open loop, LED backwards, wrong pin. 2 no resistor, LED burnt out. 3 no “on button A pressed” block, or the program never started. 4 wired to 3V instead of P0." });

page({ sub: "Review", title: "Circuit words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["circuit", "resistor", "closed", "LED", "GND"], ["A complete loop that electricity flows round is a ___.", "A ___ circuit has no gaps.", "A part that slows the flow is a ___.", "A tiny light that only works one way round is an ___.", "The negative pin on the micro:bit is ___."])}
  ${Q(2, "Draw a circuit with a battery, a switch and a buzzer.")}${DRAW(54)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a circuit, b closed, c resistor, d LED, e GND." });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Term 1 Showcase", title: "Gadgets with Sensors", question: "Can my gadget sense the world and warn me when something is wrong?",
  art: ["microbit", "sun", "tree"], badge: "Sensor Scout",
  badgeHow: "Build a sensor gadget, like a room thermometer or plant alarm, and demo it at the showcase.",
  learn: ["know the micro:bit’s sensors", "use if / else if / else with sensor readings", "pick good thresholds", "log and chart sensor data", "build and demo a gadget"] });

page({ sub: "Sensors", title: "micro:bit sensors",
  body: `${SEC("CHECK")}${Q(1, "Join each sensor to what it measures.")}
  ${MATCH(["Temperature sensor", "Light sensor (the LEDs)", "Accelerometer", "Compass", "Microphone"], ["Which way is North", "How loud it is", "How hot or cold it is", "How bright it is", "Tilting, shaking and falling"])}
  ${Q(2, `Which sensor would a step counter use? ${ANS(40)}`)}`,
  tip: "The micro:bit uses its LEDs to sense light.",
  ans: "temperature → hot or cold; light → bright; accelerometer → tilt/shake; compass → North; microphone → loud. Q2: accelerometer." });

page({ sub: "Temperature", title: "Is my room too hot?",
  body: `${SEC("BRIEF")}${ROW(STACK([["c:forever", [["c:if temperature > 30 then", ["show string HOT"]], ["c:else if temperature < 15 then", ["show string COLD"]], ["c:else", ["show icon smiley"]]]]]), "justify-content:center")}
  <table class="tbl"><tr><th>Temperature (°C)</th><th>The micro:bit shows</th></tr>${[25, 34, 30, 12, 15].map((t) => `<tr style="height:10mm"><td>${t}</td><td></td></tr>`).join("")}</table>`,
  tip: "“Greater than 30” does not include 30 itself.",
  ans: "25 smiley; 34 HOT; 30 smiley; 12 COLD; 15 smiley." });

page({ sub: "Light", title: "Night light",
  body: `${SEC("BRIEF")}${EX("Light level goes from <b>0</b> (dark) to <b>255</b> (very bright).")}
  ${ROW(STACK([["c:forever", [["c:if light level < 40 then", ["digital write pin P0 to 1"]], ["c:else", ["digital write pin P0 to 0"]]]]]), "justify-content:center")}
  ${SEC("CHECK")}${TABLE(["Light level", "Is the night light on?"], 4, 10, ["10", "200", "40", "39"])}
  ${Q(1, `To switch on a little earlier as it gets dark, change 40 to… ${OPTS(["20", "60"], 2)}`)}`,
  tip: "The number we compare against is called the threshold.",
  ans: "10 on; 200 off; 40 off; 39 on. Q1: 60." });

page({ sub: "Data", title: "A day of temperatures",
  body: `${SEC("BRIEF")}<table class="tbl"><tr><th>Time</th>${["8 am", "10 am", "12 pm", "2 pm", "4 pm", "6 pm"].map((t) => `<th>${t}</th>`).join("")}</tr><tr><td>°C</td>${[24, 27, 31, 33, 30, 26].map((t) => `<td>${t}</td>`).join("")}</tr></table>
  ${SEC("CHECK")}${Q(1, "Draw the bars.")}${BARS([["8", 24], ["10", 27], ["12", 31], ["2", 33], ["4", 30], ["6", 26]], 40, true, 60, 10)}
  ${Q(2, `Hottest time: ${ANS(24)} Coolest: ${ANS(24)} Difference: ${ANS(16)} °C`)}
  ${Q(3, `How many readings were above 30 °C? ${ANS(14)}`)}`,
  tip: "This is real data science: collect, chart, then explain.",
  ans: "Bars at 24, 27, 31, 33, 30, 26. Hottest 2 pm, coolest 8 am, difference 9 °C. Above 30: 2 readings." });

page({ sub: "Design", title: "Design the case",
  body: `${SEC("BUILD")}${EX("Your gadget needs a cardboard case. Leave holes for the LEDs, the buttons and the battery wire.")}
  ${ROW(`${DRAW(70, "Front")}${DRAW(70, "Side")}`, "gap:5mm;flex-wrap:nowrap")}
  ${Q(1, `Gadget name: ${ANS(70)}`)}`,
  tip: "Recycled boxes make great cases.",
  ans: "Any design." });

page({ sub: "Testing", title: "Test the thresholds",
  body: `${SEC("CHECK")}${EX("Test your gadget in different places. Write what it reads and what it should do.")}
  ${TABLE(["Where I tested", "Reading", "What it did", "Correct?"], 5, 14)}
  ${Q(1, `Do you need to change your threshold? To what? ${ANS(70)}`)}`,
  tip: "Real engineers test in real conditions.",
  ans: "Any test notes." });

page({ sub: "Showcase", title: "My demo script",
  body: `${SEC("BUILD")}${["My gadget is called… and it helps…", "It uses the … sensor to measure…", "When the reading is …, it…", "Watch! (What I will show)", "One thing I would improve is…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "Let your child practise the demo on you.",
  ans: "Any script." });

page({ sub: "Debugging", title: "Gadget bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "It shows HOT when the room is cold.")}${ROW(STACK([["c:if temperature < 30 then", ["show string HOT"]]]), "padding-left:11mm")}${FIX}
  ${Q(2, "The night light flickers on and off at dusk.")}${FIX}
  ${Q(3, "The light reading is always about 0, even in daylight.")}${FIX}`,
  tip: "Bug 2 is a real engineering problem. Any sensible idea is good.",
  ans: "1: use > not <. 2: the reading is near the threshold; use two thresholds (on below 35, off above 45) or average several readings. 3: the LEDs are covered by the case; leave the LED grid uncovered." });

page({ sub: "Review", title: "Sensor words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["sensor", "threshold", "reading", "accelerometer", "enclosure"], ["A part that measures the world is a ___.", "The number we compare a reading with is the ___.", "One value from a sensor is a ___.", "The sensor that feels shaking is the ___.", "The case that holds the gadget is the ___."])}
  ${Q(2, "Draw your finished gadget.")}${DRAW(54)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a sensor, b reading, c threshold, d accelerometer, e enclosure." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Maker Capstone", question: "Can I solve one real problem three ways: with a gadget, an app and a web page?",
  art: ["microbit", "phone", "web"], badge: "Triple Maker",
  badgeHow: "Show one problem solved with a micro:bit gadget, a phone app and a new page on your website.",
  learn: ["pick a real problem and talk to users", "plan one idea three ways", "build each part step by step", "test and keep a log", "use AI help honestly"] });

page({ sub: "Problem", title: "Choose the problem",
  body: `${SEC("BRIEF")}${Q(1, "List 4 problems at school or home.")}${[1, 2, 3, 4].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}
  ${Q(2, "Interview two people about the one you choose.")}${TABLE(["Question", "Person 1", "Person 2"], 3, 16, ["When does it happen?", "What would help?", "Would you use a gadget or an app?"])}
  ${Q(3, `My problem: ${ANS(110)}`)}`,
  tip: "Example problems: classroom too hot, forgetting water, plants dying in holidays.",
  ans: "Any answers." });

page({ sub: "Plan", title: "One problem, three ways",
  body: `${SEC("BUILD")}${TABLE(["", "What it does", "Main blocks / tags"], 3, 26, [`${ic("microbit", 12)} Gadget`, `${ic("phone", 12)} App`, `${ic("web", 12)} Web page`])}
  ${Q(1, `How do the three parts work together? ${ANS(110)}`)}`,
  tip: "Example: a gadget beeps when hot, an app reminds you to drink water, a web page gives cool-down tips.",
  ans: "Any plan." });

page({ sub: "Web page", title: "Wireframe the page",
  body: `${SEC("BUILD")}${EX("A <b>wireframe</b> is a simple sketch of a page, with boxes for each part.")}
  ${BROWSER("", "capstone.html", 120)}
  ${Q(1, "Label each box: heading, paragraph, image, list, link.")}`,
  tip: "Wireframes use boxes and labels, not colours.",
  ans: "Any wireframe." });

page({ sub: "App", title: "Sketch the app",
  body: `${SEC("BUILD")}${ROW(`${PHONE("", "Screen1")}${PHONE("", "Screen2")}`, "gap:10mm;justify-content:center")}
  ${Q(1, "What happens when each button is clicked?")}${TABLE(["Button", "What happens"], 3, 12)}`,
  tip: "Any sketch is fine. Bring this page to the lab.",
  ans: "Any sketch." });

page({ sub: "Gadget", title: "Plan the gadget",
  body: `${SEC("BUILD")}${ROW(`<div class="lbl">${MB("", 50)}What it shows</div><div class="lbl">${DRAW(48)}Wiring sketch</div>`, "gap:8mm;justify-content:center;align-items:flex-start")}
  ${TABLE(["Sensor or button", "Threshold", "Output"], 3, 12)}`,
  tip: "Any plan is fine.",
  ans: "Any plan." });

page({ sub: "Teamwork", title: "Build board",
  body: `${SEC("BUILD")}<table class="tbl"><tr><th>To do</th><th>Doing</th><th>Done</th></tr>${Array.from({ length: 7 }, () => `<tr style="height:14mm"><td></td><td></td><td></td></tr>`).join("")}</table>`,
  tip: "Move tasks across as you finish them.",
  ans: "Any board." });

page({ sub: "Test", title: "Test log",
  body: `${SEC("CHECK")}${TABLE(["Part", "What I tested", "Worked?", "Fix"], 6, 15)}
  ${Q(1, `Bugs fixed: ${ANS(16)}`)}`,
  tip: "Bugs are clues, not failures.",
  ans: "Any test log." });

page({ sub: "Checkpoint", title: "Checkpoint gallery",
  body: `${SEC("CHECK")}${EX("Visit 3 projects. Leave one Glow and one Grow for each.")}
  ${TABLE(["Project", "Glow", "Grow"], 3, 24)}
  ${Q(1, `The best idea I got from others: ${ANS(90)}`)}`,
  tip: "Kind, specific feedback helps everyone.",
  ans: "Any feedback." });

page({ sub: "AI log", title: "My AI log",
  body: `${SEC("BRIEF")}${EX("Write down every time an AI helper explained something for your capstone.")}
  ${TABLE(["What I tried first", "What I asked", "What I learned", "Did I check it?"], 5, 18)}`,
  tip: "Honest AI logs are part of the capstone mark.",
  ans: "Any honest log." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Final Showcase", title: "Final Showcase", question: "Can I explain and change my own work, live, in front of an audience?",
  art: ["trophy", "folder", "speech"], badge: "Capstone Complete",
  badgeHow: "Finish your capstone, walk someone through it, and make a live change.",
  learn: ["get the demo ready", "explain my code line by line", "make a live change", "build my portfolio", "reflect on my year"] });

page({ sub: "Ready", title: "Demo day checklist",
  body: `${SEC("CHECK")}${OPTS(["Website opens with no broken links", "All images have alt text", "App installed and tested on the phone", "Gadget batteries are fresh", "Case is closed and labelled", "Backup video recorded", "Demo script practised twice"], 1)}
  ${Q(1, `If something breaks, I will… ${ANS(90)}`)}`,
  tip: "Even professional makers have backups.",
  ans: "Any ticks. Q1: e.g. stay calm, show the backup video, explain the fix." });

page({ sub: "Explain", title: "Explain my code",
  body: `${SEC("BRIEF")}${EX("Write what each line does, in your own words.")}
  ${CODE(['<nav><a href="index.html">Home</a></nav>', "<h1>Cool Classroom</h1>", '<img src="images/fan.png" alt="A fan drawing">', "<p>Drink water every hour.</p>"])}
  ${[1, 2, 3, 4].map((n) => Q(n, `Line ${n}: ${ANS(110)}`)).join("")}`,
  tip: "If your child can explain it, they understand it.",
  ans: "1 a nav bar with a link home. 2 the main heading. 3 a picture of a fan with alt text. 4 a paragraph with advice." });

page({ sub: "Live change", title: "Make a live change",
  body: `${SEC("BRIEF")}${EX("At the showcase, a judge may ask you to change something live. Practise here.")}
  ${CODE(["h1 { color: black; font-size: 32px; }", "p { color: gray; }"], { file: "style.css" })}
  ${[["Make the heading green.", 1], ["Make the heading 40px.", 2], ["Make paragraphs blue.", 3]].map(([t, k]) => `${Q(k, t)}${CODE(["?"])}`).join("")}`,
  tip: "Time how quickly your child can make each change.",
  ans: "1 h1 { color: green; … }. 2 font-size: 40px. 3 p { color: blue; }" });

page({ sub: "Portfolio", title: "Portfolio entries",
  body: `${SEC("BUILD")}${TABLE(["Project", "What I made", "What I learned", "Link or file"], 5, 18, ["About Me page", "My World site", "Festival app", "Sensor gadget", "Capstone"])}`,
  tip: "A portfolio shows growth, not just the best work.",
  ans: "Any entries." });

page({ sub: "Questions", title: "Judges’ questions",
  body: `${SEC("BRIEF")}${TABLE(["Question", "My answer"], 5, 18, ["Who is your project for?", "Which part was hardest to build?", "How did you test it?", "Where did you use AI help, and how did you check it?", "What would you add next?"])}`,
  tip: "Practise the answers out loud.",
  ans: "Any answers." });

page({ sub: "Explain", title: "Walk me through it",
  body: `${SEC("BUILD")}${["The problem I solved…", "My gadget does…", "My app does…", "My web page shows…", "The bug I am proudest of fixing…", "If I had more time…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "Two minutes is enough. Short and clear wins.",
  ans: "Any answers." });

page({ sub: "Feedback", title: "What visitors said",
  body: `${SEC("CHECK")}${TABLE(["Visitor", "What they liked", "Their idea"], 4, 18)}
  ${Q(1, `One change I will make: ${ANS(90)}`)}`,
  tip: "Feedback is a gift.",
  ans: "Any notes." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${[1, 2].map((n) => `<div class="gg"><b>Project ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any feedback." });

page({ sub: "Reflect", title: "After the showcase",
  body: `${Q(1, "Draw your showcase table.")}${DRAW(66)}
  ${Q(2, `What I am proudest of: ${ANS(100)}`)}${Q(3, `What I found hardest: ${ANS(100)}`)}`,
  tip: "Celebrate! Showing your work takes courage.",
  ans: "Any answers." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Reflect & Level Up", question: "What did I build this year, and what will I code next?",
  art: ["gradcap", "rocket", "laptop"], badge: "Builder-6 Certificate",
  badgeHow: "Collect 6 of 8 skill badges, finish the capstone and polish your portfolio.",
  learn: ["look back at my year of making", "review my maker words", "test myself on HTML, CSS, apps and circuits", "polish my portfolio", "preview Class 7: JavaScript and Arduino"] });

page({ sub: "My year", title: "My year of making",
  body: `${SEC("CHECK")}${Q(1, "Join each month to what you built.")}
  ${MATCH(["April", "July", "August", "October", "November", "December", "January"], ["Sensor gadget", "Gadget + app + page capstone", "micro:bit name badge", "About Me page", "Reaction game and circuits", "3-page My World site", "Festival app"])}`,
  tip: "Look through your child’s portfolio together.",
  ans: "April → name badge; July → About Me; August → My World; October → festival app; November → circuits and reaction game; December → sensor gadget; January → capstone." });

page({ sub: "Words", title: "Maker words",
  body: `${SEC("CHECK")}${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Tag", "Selector", "Padding", "Event", "Component", "Resistor", "Threshold", "Wireframe"], ["Space inside a border", "Slows electricity to protect an LED", "A simple sketch of a page", "What a CSS rule styles", "A number a reading is compared with", "An HTML label like &lt;p&gt;", "A part of an app, like a button", "Something that happens, like a click"])}`,
  tip: "Ask your child to explain each word in their own words.",
  ans: "tag → HTML label; selector → what a rule styles; padding → space inside border; event → something that happens; component → app part; resistor → protects LED; threshold → compared number; wireframe → page sketch." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[["Which tag is the biggest heading?", [T("<h1>"), T("<h6>"), T("<p>")]], ["Which attribute gives alt text?", [T("alt"), T("src"), T("href")]], ["Which CSS property makes text red?", [T("color: red;"), T("red: color;"), T("font: red;")]], ["Space outside a border is…", ["margin", "padding"]], ["In App Inventor, what the app does is in…", ["Blocks", "Designer"]], ["An LED needs a…", ["resistor", "magnet", "speaker"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 <h1>. 2 alt. 3 color: red;. 4 margin. 5 Blocks. 6 resistor." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, "Find and fix two bugs.")}${CODE(["<h1>My Kites</h2>", "<p>I fly kites in January.", 'h1 { colour: blue; }'])}${LINES(2)}
  ${Q(2, `temperature = 31. ${B("if temperature > 30 then show HOT else show smiley")} shows ${ANS(30)}`)}
  ${Q(3, "Draw a sad face on the LEDs.")}${ROW(MB("", 44), "justify-content:center")}`,
  tip: "Take one question at a time.",
  ans: "1: </h2> should be </h1>; the <p> needs </p>; and colour should be color (any two). 2 HOT. 3 any sad face." });

page({ sub: "Portfolio", title: "Polish my portfolio",
  body: `${SEC("CHECK")}${OPTS(["Every page has a title", "Every image has alt text", "No private information anywhere", "Every remix has a credit line", "Each project has one sentence about what I learned", "My AI log is complete", "All links work"], 1)}
  ${Q(1, `The one project I would show a new friend: ${ANS(80)}`)}`,
  tip: "A tidy portfolio is a great start for Class 7.",
  ans: "Any ticks." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can write an HTML page by hand.", "I can style pages with CSS.", "I can link pages with a nav bar.", "I can build a 2-screen app.", "I can build a safe LED circuit.", "I can use a sensor with if / else.", "I can explain my own code.", "I use AI help honestly."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Class 7: Coder",
  body: `${SEC("BRIEF")}${EX("In Class 7 you become a <b>Coder</b>: real JavaScript, apps that remember data, and Arduino circuits that sense and react.")}
  ${Q(1, "Join each Class 7 tool to what it lets you do.")}
  ${MATCH(["JavaScript", "App Inventor TinyDB", "Arduino Uno", "Teachable Machine"], ["Make an app remember data after it closes", "Make web pages interactive", "Train an AI image classifier", "Build circuits with sensors and motors"])}
  ${CODE(["let score = 0;", "score = score + 1;", "console.log(score);"], { file: "sneak-peek.js" })}
  ${Q(2, `Guess what number this JavaScript prints: ${ANS(16)}`)}`,
  tip: "Look at the sneak peek together and guess.",
  ans: "JavaScript → interactive pages; TinyDB → remember data; Arduino → circuits with sensors and motors; Teachable Machine → AI classifier. Q2: 1." });

page({ sub: "Next build", title: "My next build",
  body: `${SEC("BUILD")}${Q(1, `Something I want to build in Class 7: ${ANS(100)}`)}${Q(2, `Who would it help? ${ANS(100)}`)}
  ${Q(3, "Sketch it.")}${DRAW(80)}`,
  tip: "Keep this page for the first Class 7 lesson.",
  ans: "Any answers." });

page({ sub: "Summer challenge", title: "Summer maker challenge",
  body: `${SEC("BUILD")}${Q(1, "Write an HTML page about your summer holiday: a heading, a paragraph and a list.")}${CODE(["?", "?", "?", "?", "?", "?"])}
  ${Q(2, "Design a summer icon for the micro:bit.")}${ROW(MB("", 44), "justify-content:center")}
  ${Q(3, "Find 3 gadgets at home that use sensors. Write them.")}${LINES(1)}`,
  tip: "Keep making over the holidays. Paper code counts too!",
  ans: "1 e.g. <h1>My Summer</h1> <p>…</p> <ul><li>…</li></ul>. 2 any icon. 3 e.g. automatic tap, phone screen brightness, fridge thermostat." });
