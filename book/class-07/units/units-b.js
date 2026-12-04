/* Class 7 workbook (Coder, Builder level), Units 7–11 (November to March). Follows curriculum/class-07-coder. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Arduino Uno", question: "How do I write C++ that controls lights and reads buttons?",
  art: ["arduino", "bulb", "keyboard"], badge: "Circuit Coder",
  badgeHow: "Build a traffic light and an input project (button or knob) on Arduino, written in C++.",
  learn: ["know the parts of an Arduino Uno", "simulate in Wokwi first", "use setup() and loop()", "write digital output and input", "read an analog knob"] });

page({ sub: "Arduino", title: "Meet the Arduino Uno",
  body: `${SEC("BRIEF")}${ROW(ic("arduino", 60), "justify-content:center")}
  ${SEC("CHECK")}${Q(1, "Join each part to its job.")}
  ${MATCH(["Digital pins 0–13", "Analog pins A0–A5", "5V and GND", "USB socket", "Reset button"], ["Restarts the program", "Upload code and give power", "Power for parts in a circuit", "Read values from 0 to 1023, like a knob", "On/off: HIGH or LOW"])}`,
  tip: "In class we always build in the Wokwi simulator before using real boards.",
  ans: "digital → on/off HIGH/LOW; analog → 0 to 1023; 5V/GND → power; USB → upload and power; reset → restarts." });

page({ sub: "Wokwi", title: "Simulate first",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["A simulator lets us test circuits without breaking real parts.", "If it works in Wokwi, it will always work on the real board.", "We can try a wrong circuit in Wokwi safely.", "Real parts can have loose wires that the simulator does not have.", "We still need resistors with LEDs on real boards."])}
  ${Q(2, `One thing that can go wrong on a real board but not in the simulator: ${ANS(90)}`)}`,
  tip: "Simulators are how real engineers test ideas cheaply.",
  ans: "a True, b False, c True, d True, e True. Q2: loose wire, flat battery, LED in backwards, broken part." });

page({ sub: "C++", title: "setup() and loop()",
  body: `${SEC("BRIEF")}${CODE(["void setup() {", "  pinMode(13, OUTPUT);", "}", "", "void loop() {", "  digitalWrite(13, HIGH);", "  delay(1000);", "  digitalWrite(13, LOW);", "  delay(1000);", "}"], { file: "blink.ino" })}
  ${SEC("CHECK")}${[["Which function runs only once, at the start?"], ["Which runs again and again forever?"], ["How long is the LED on each time?"], ["How many times does it blink in 1 minute?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}`,
  tip: "1000 milliseconds = 1 second.",
  ans: "1 setup(). 2 loop(). 3 1 second. 4 30 times (each blink takes 2 seconds)." });

page({ sub: "Blocks to C++", title: "Blocks become C++",
  body: `${SEC("CHECK")}${Q(1, "Join each block to its C++.")}
  ${MATCH([B("set pin 13 to HIGH"), B("wait 500 ms"), B("read digital pin 2"), B("read analog pin A0"), B("repeat forever")], [T("analogRead(A0)"), T("void loop() { }"), T("digitalWrite(13, HIGH);"), T("delay(500);"), T("digitalRead(2)")])}
  ${Q(2, `What ends almost every C++ line? ${ANS(30)}`)}`,
  tip: "C++ is fussy about semicolons and brackets.",
  ans: "HIGH → digitalWrite(13, HIGH); wait → delay(500); read digital → digitalRead(2); read analog → analogRead(A0); forever → void loop(). Q2: a semicolon ;" });

page({ sub: "Traffic light", title: "Traffic light timing",
  body: `${SEC("BRIEF")}${CODE(["void loop() {", "  digitalWrite(RED, HIGH);    delay(5000);", "  digitalWrite(RED, LOW);", "  digitalWrite(GREEN, HIGH);  delay(4000);", "  digitalWrite(GREEN, LOW);", "  digitalWrite(YELLOW, HIGH); delay(1000);", "  digitalWrite(YELLOW, LOW);", "}"], { file: "traffic.ino" })}
  ${SEC("CHECK")}${[["How long is red on?"], ["How long is one full cycle?"], ["How many full cycles in 1 minute?"], ["Which colour comes straight after green?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}
  ${Q(5, `To make green last 6 seconds, change ${ANS(30)} to ${ANS(30)}`)}`,
  tip: "Watch a real traffic light and time it.",
  ans: "1 5 seconds. 2 10 seconds. 3 6. 4 yellow. 5 delay(4000) to delay(6000)." });

page({ sub: "Input", title: "Press the button",
  body: `${SEC("BRIEF")}${CODE(["void setup() {", "  pinMode(2, INPUT);", "  pinMode(13, OUTPUT);", "}", "void loop() {", "  if (digitalRead(2) == HIGH) {", "    digitalWrite(13, HIGH);", "  } else {", "    digitalWrite(13, LOW);", "  }", "}"])}
  ${SEC("CHECK")}${Q(1, `The button is pressed. The LED is ${OPTS(["on", "off"], 2)}`)}${Q(2, `The button is let go. The LED is ${OPTS(["on", "off"], 2)}`)}
  ${Q(3, `Why do we use ${T("==")} and not ${T("=")} in line 6? ${ANS(80)}`)}`,
  tip: "== compares; = stores a value.",
  ans: "1 on. 2 off. 3 == checks if two things are equal; = would set a value." });

page({ sub: "Analog", title: "Turn the knob",
  body: `${SEC("BRIEF")}${CODE(["int value = analogRead(A0);          // 0 to 1023", "int bright = map(value, 0, 1023, 0, 255);", "analogWrite(9, bright);              // LED brightness"])}
  ${SEC("CHECK")}${TABLE(["Knob position", "value", "bright"], 3, 11, ["All the way left", "All the way right", "Exactly half way (512)"])}
  ${Q(1, `What does ${T("map()")} do? ${ANS(90)}`)}`,
  tip: "map() changes a number from one range to another, like converting marks out of 50 to marks out of 100.",
  ans: "Left: 0, 0. Right: 1023, 255. Half: 512, about 127. Q1: it converts a number from one range (0–1023) to another (0–255)." });

page({ sub: "Debugging", title: "C++ bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The code will not upload: “expected ; before }”.")}${CODE(["digitalWrite(13, HIGH)", "delay(1000);"])}${FIX}
  ${Q(2, "The LED never lights, though the wiring is right.")}${CODE(["void setup() {", "}", "void loop() { digitalWrite(13, HIGH); }"])}${FIX}
  ${Q(3, "The LED is always on, even when the button is not pressed.")}${CODE(["if (digitalRead(2) = HIGH) {"])}${FIX}`,
  tip: "The compiler’s error message usually points to the line just after the mistake.",
  ans: "1: add ; after digitalWrite(13, HIGH). 2: add pinMode(13, OUTPUT); in setup(). 3: use == not =." });

page({ sub: "Review", title: "Arduino words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["setup()", "loop()", "delay", "digitalWrite", "analogRead"], ["Code that runs once at the start goes in ___.", "Code that repeats forever goes in ___.", "To wait, we use ___.", "To switch a pin on or off, we use ___.", "To read a knob, we use ___."])}
  ${Q(2, "Write the line that turns pin 7 off.")}${CODE(["?"])}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a setup(), b loop(), c delay, d digitalWrite, e analogRead. Q2: digitalWrite(7, LOW);" });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Demo Day", title: "Sensors that React", question: "How can my gadget sense distance and light, and move on its own?",
  art: ["ultrasonic", "servo", "lcd"], badge: "Sensor Scout",
  badgeHow: "Build a sensor-reacts gadget: a parking sensor or a smart dustbin lid.",
  learn: ["choose the right sensor", "use an ultrasonic distance sensor", "move a servo motor", "show messages on an LCD", "demo a gadget on Demo Day"] });

page({ sub: "Sensors", title: "Pick the part",
  body: `${SEC("CHECK")}${Q(1, "Join each part to what it does.")}
  ${MATCH([`${ic("ultrasonic", 14)} Ultrasonic sensor`, "LDR (light sensor)", `${ic("servo", 14)} Servo motor`, `${ic("lcd", 14)} LCD screen`, "Buzzer"], ["Turns to an exact angle (0° to 180°)", "Shows words and numbers", "Measures distance with sound echoes", "Makes a beep", "Senses how bright it is"])}
  ${Q(2, `Which are <b>inputs</b>? ${ANS(80)}`)}`,
  tip: "Bats find their way with echoes, just like the ultrasonic sensor.",
  ans: "ultrasonic → distance; LDR → brightness; servo → turns to an angle; LCD → words and numbers; buzzer → beep. Inputs: ultrasonic sensor and LDR." });

page({ sub: "Distance", title: "Parking sensor",
  body: `${SEC("BRIEF")}${ROW(`${CODE(["if (distance < 10) {", '  lcd.print("STOP!");', "  tone(8, 1000);", "} else if (distance < 30) {", '  lcd.print("Slow...");', "  tone(8, 500, 100);", "} else {", '  lcd.print("Clear");', "  noTone(8);", "}"])}${ic("car", 30)}`, "gap:6mm;align-items:center;flex-wrap:nowrap")}
  ${SEC("CHECK")}${TABLE(["distance (cm)", "LCD shows", "Sound"], 5, 10, ["5", "25", "60", "10", "30"])}`,
  tip: "This is how real car parking sensors work.",
  ans: "5 STOP! long tone; 25 Slow... short beep; 60 Clear, silent; 10 Slow... short beep; 30 Clear, silent." });

page({ sub: "Servo", title: "The smart dustbin lid",
  body: `${SEC("BRIEF")}${ROW(`${CODE(["if (distance < 15) {", "  lid.write(90);   // open", "  delay(3000);", "} else {", "  lid.write(0);    // closed", "}"])}${ic("dustbin", 32)}`, "gap:6mm;align-items:center;flex-wrap:nowrap")}
  ${SEC("CHECK")}${[["A hand is 8 cm away. The lid is"], ["No hand (distance 100 cm). The lid is"], ["How long does the lid stay open at least?"], ["To open the lid wider, change 90 to"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}`,
  tip: "A touch-free bin is more hygienic: no hands on the lid.",
  ans: "1 open (90°). 2 closed (0°). 3 3 seconds. 4 a bigger angle, e.g. 120 (up to 180)." });

page({ sub: "Light", title: "Automatic street light",
  body: `${SEC("BRIEF")}${CODE(["int light = analogRead(A0);   // LDR: 0 dark … 1023 bright", "if (light < 300) {", "  digitalWrite(LAMP, HIGH);", "} else {", "  digitalWrite(LAMP, LOW);", "}"])}
  ${SEC("CHECK")}${TABLE(["light reading", "Lamp on or off?"], 4, 10, ["120", "800", "300", "299"])}
  ${Q(1, `Where would you put this gadget to save electricity? ${ANS(80)}`)}`,
  tip: "Many cities use automatic street lights like this.",
  ans: "120 on; 800 off; 300 off; 299 on. Q1: streets, gardens, corridors." });

page({ sub: "LCD", title: "Design the screen",
  body: `${SEC("BRIEF")}${EX("A 16×2 LCD shows 2 rows of 16 characters. Plan your messages, one letter per box.")}
  ${[1, 2, 3].map((n) => `<div style="margin:2mm 0"><b class="small">Screen ${n}</b><div style="display:grid;grid-template-columns:repeat(16,9mm);grid-template-rows:repeat(2,10mm);border:2px solid #111;width:max-content">${"<div style='border:1px solid #bbb'></div>".repeat(32)}</div></div>`).join("")}
  ${Q(1, `How many characters fit on one screen in all? ${ANS(16)}`)}`,
  tip: "Short messages are easier to read quickly.",
  ans: "Any messages. Q1: 32." });

page({ sub: "Project", title: "Plan my sensor gadget",
  body: `${SEC("BUILD")}${Q(1, `I will build: ${OPTS(["parking sensor", "smart dustbin lid", "my own idea"], 3)}`)}
  ${TABLE(["Reading", "What the gadget does"], 3, 14)}
  ${Q(2, "Wiring sketch")}${DRAW(60)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Demo Day", title: "My demo script",
  body: `${SEC("BUILD")}${["My gadget is… and it solves…", "It senses… using the… sensor.", "When the reading is…, it…", "Watch! (what I will show)", "One bug I fixed was…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "Let your child practise the demo on you.",
  ans: "Any script." });

page({ sub: "Debugging", title: "Gadget bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The lid opens and never closes.")}${CODE(["if (distance < 15) {", "  lid.write(90);", "}"])}${FIX}
  ${Q(2, "The buzzer never stops beeping.")}${FIX}
  ${Q(3, "The servo shakes and buzzes.")}${FIX}`,
  tip: "Bug 3 is often about power, not code.",
  ans: "1: add else { lid.write(0); }. 2: call noTone() when the distance is clear. 3: give the servo enough power (5V from a good supply) and check the wires; don’t keep sending new angles every loop." });

page({ sub: "Review", title: "Sensor words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["ultrasonic", "servo", "LDR", "LCD", "threshold"], ["A sensor that measures distance with echoes is ___.", "A motor that turns to an exact angle is a ___.", "A sensor for light is an ___.", "A screen that shows text is an ___.", "The number a reading is compared with is the ___."])}
  ${Q(2, "Draw your finished gadget.")}${DRAW(50)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a ultrasonic, b servo, c LDR, d LCD, e threshold." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Data Capstone", question: "Can my project learn from data, or collect data that tells a story?",
  art: ["brain", "chart", "camera"], badge: "Data Detective",
  badgeHow: "Build a capstone that collects or learns from data: an AI classifier app or a sensor data logger.",
  learn: ["choose a data project", "plan what data to collect", "train and test a classifier", "work out averages and accuracy", "handle data fairly and safely"] });

page({ sub: "Choose", title: "Pick a track",
  body: `${ROW(`<div class="track">${ic("camera", 30)}<b>AI classifier app</b><span>Train Teachable Machine to sort objects, then use it in an app.</span>${BOX(12)}</div><div class="track">${ic("chart", 30)}<b>Sensor data logger</b><span>Record readings over time with Arduino and chart them.</span>${BOX(12)}</div>`, "gap:6mm;flex-wrap:nowrap")}
  ${Q(1, `The problem my project helps with: ${ANS(100)}`)}${Q(2, `Who will use it? ${ANS(100)}`)}`,
  tip: "Help your child pick a problem they care about.",
  ans: "Any choice." });

page({ sub: "Plan", title: "Data plan",
  body: `${SEC("BUILD")}${TABLE(["Question", "My plan"], 5, 16, ["What data will I collect?", "How much? How often?", "Where will it be stored?", "Is any of it private?", "How will I show what I found?"])}`,
  tip: "Good data projects start with a clear plan.",
  ans: "Any plan." });

page({ sub: "Classifier", title: "Train it well",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Each class needs many example pictures.", "Classes should have about the same number of examples.", "We train with objects only, never people’s faces.", "Testing with the same pictures we trained on is enough.", "A “Nothing” class helps when no object is in view."])}
  ${TABLE(["Class name", "Number of examples"], 3, 11)}`,
  tip: "Balanced, varied examples make a fairer model.",
  ans: "a True, b True, c True, d False (test with new pictures), e True." });

page({ sub: "Data logger", title: "Average reading",
  body: `${SEC("BRIEF")}${CODE(["int readings[] = {28, 30, 32, 30};", "int total = 0;", "for (int i = 0; i < 4; i++) {", "  total = total + readings[i];", "}", "float average = total / 4.0;"])}
  ${SEC("CHECK")}${Q(1, `total = ${ANS(20)}`)}${Q(2, `average = ${ANS(20)}`)}
  ${Q(3, `Why divide by 4.0 and not 4? ${ANS(90)}`)}`,
  tip: "Average = total ÷ how many.",
  ans: "1 120. 2 30. 3 4.0 keeps decimals; with whole numbers C++ would cut off any decimal part." });

page({ sub: "Chart", title: "Chart my data",
  body: `${SEC("BUILD")}${Q(1, "Draw a bar chart of your readings (or of: 28, 30, 32, 30).")}${BARS([["1", 0], ["2", 0], ["3", 0], ["4", 0], ["5", 0], ["6", 0]], 40, true, 70, 10)}
  ${Q(2, `What does your chart show? ${ANS(110)}`)}`,
  tip: "Every chart needs a title and labelled axes.",
  ans: "Any honest chart." });

page({ sub: "Accuracy", title: "How good is it?",
  body: `${SEC("BRIEF")}${EX("<b>Accuracy</b> = right answers ÷ total tests × 100%.")}
  ${TABLE(["Correct", "Tests", "Accuracy"], 4, 10, ["18", "8", "45", "7"]).replace(/<tr style="height:10mm"><td>18<\/td><td><\/td>/, '<tr style="height:10mm"><td>18</td><td>20</td>').replace(/<tr style="height:10mm"><td>8<\/td><td><\/td>/, '<tr style="height:10mm"><td>8</td><td>10</td>').replace(/<tr style="height:10mm"><td>45<\/td><td><\/td>/, '<tr style="height:10mm"><td>45</td><td>50</td>').replace(/<tr style="height:10mm"><td>7<\/td><td><\/td>/, '<tr style="height:10mm"><td>7</td><td>20</td>')}
  ${Q(1, `The last model is weak. Name two ways to improve it. ${ANS(100)}`)}`,
  tip: "Use a calculator if needed.",
  ans: "90%, 80%, 90%, 35%. Q1: more and more varied examples, balanced classes, better lighting, test again." });

page({ sub: "Ethics", title: "Fair and safe data",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["I should ask before collecting data about people.", "It is fine to store classmates’ names with their marks in a public app.", "Data should only be collected for a clear reason.", "If my model works worse for some objects, I should say so.", "I can keep data forever, just in case."])}`,
  tip: "Collect only what you need, and keep it safe.",
  ans: "a True, b False, c True, d True, e False." });

page({ sub: "Test", title: "Test log",
  body: `${SEC("CHECK")}${TABLE(["Test", "Expected", "Got", "Fix"], 6, 15)}`,
  tip: "Bugs are clues, not failures.",
  ans: "Any test log." });

page({ sub: "AI log", title: "Capstone AI log",
  body: `${SEC("BRIEF")}${TABLE(["What I tried first", "My prompt", "What I learned", "How I checked it"], 5, 20)}`,
  tip: "Honest AI logs are part of the capstone mark.",
  ans: "Any honest log." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Final Showcase", title: "Final Showcase", question: "Can I explain every line of my project and change it live?",
  art: ["trophy", "folder", "speech"], badge: "Capstone Complete",
  badgeHow: "Finish the capstone, pass the oral walkthrough, and make a live change.",
  learn: ["get the demo ready", "explain my code line by line", "make a live change in JavaScript or C++", "build my portfolio", "reflect on my year"] });

page({ sub: "Ready", title: "Demo checklist",
  body: `${SEC("CHECK")}${OPTS(["Code saved, with comments", "Tested with new examples", "Hardware wired and checked", "Backup video recorded", "Poster ready", "AI log complete", "Demo practised twice"], 1)}
  ${Q(1, `If something breaks, I will… ${ANS(90)}`)}`,
  tip: "Even professional makers have backups.",
  ans: "Any ticks." });

page({ sub: "Explain", title: "Explain each line",
  body: `${CODE(["let score = 0;", 'btn.addEventListener("click", function () {', "  score = score + 1;", "  out.textContent = score;", "});"])}
  ${[1, 2, 3, 4].map((n) => Q(n, `Line ${n}: ${ANS(110)}`)).join("")}`,
  tip: "If your child can explain it, they understand it.",
  ans: "1 makes a score variable starting at 0. 2 runs the function when the button is clicked. 3 adds 1 to score. 4 shows the score on the page." });

page({ sub: "Live change", title: "Live change: JavaScript",
  body: `${CODE(['if (answer === "Jaipur") {', '  out.textContent = "Correct!";', "}"])}
  ${[["Also accept “jaipur” in small letters."], ["Show “Try again” when the answer is wrong."], ["Add 10 points to score when correct."]].map(([t], k) => `${Q(k + 1, t)}${CODE(["?", "?"])}`).join("")}`,
  tip: "Time how fast your child can make each change.",
  ans: "1 if (answer.toLowerCase() === \"jaipur\"). 2 add else { out.textContent = \"Try again\"; }. 3 score = score + 10; inside the if." });

page({ sub: "Live change", title: "Live change: C++",
  body: `${CODE(["if (distance < 10) {", "  digitalWrite(LED, HIGH);", "}", "delay(500);"])}
  ${[["Make it react at 20 cm instead of 10."], ["Turn the LED off when it is far away."], ["Check twice as often."]].map(([t], k) => `${Q(k + 1, t)}${CODE(["?", "?"])}`).join("")}`,
  tip: "Small, careful changes win.",
  ans: "1 distance < 20. 2 add else { digitalWrite(LED, LOW); }. 3 delay(250);" });

page({ sub: "Portfolio", title: "Portfolio entries",
  body: `${SEC("BUILD")}${TABLE(["Project", "What I made", "What I learned"], 6, 17, ["Fortune teller", "Quiz page", "Logic site", "Budget app", "Arduino gadget", "Capstone"])}`,
  tip: "A portfolio shows growth, not just the best work.",
  ans: "Any entries." });

page({ sub: "Questions", title: "Judges’ questions",
  body: `${TABLE(["Question", "My answer"], 5, 18, ["Who is it for?", "How does it use data?", "What was your hardest bug?", "Where did AI help, and how did you check it?", "Is it fair for everyone who uses it?"])}`,
  tip: "Practise the answers out loud.",
  ans: "Any answers." });

page({ sub: "Feedback", title: "What visitors said",
  body: `${TABLE(["Visitor", "What they liked", "Their idea"], 4, 18)}${Q(1, `One change I will make: ${ANS(90)}`)}`,
  tip: "Feedback is a gift.",
  ans: "Any notes." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${[1, 2].map((n) => `<div class="gg"><b>Project ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any feedback." });

page({ sub: "Reflect", title: "After the showcase",
  body: `${Q(1, "Draw your showcase table.")}${DRAW(66)}
  ${Q(2, `What I am proudest of: ${ANS(100)}`)}${Q(3, `What I want to learn next: ${ANS(100)}`)}`,
  tip: "Celebrate! Showing your work takes courage.",
  ans: "Any answers." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Reflect & Level Up", question: "What can I code now, and what will I ship next?",
  art: ["gradcap", "rocket", "laptop"], badge: "Level-Up Ready",
  badgeHow: "Collect 6 of 8 skill badges, finish the capstone and polish your portfolio for the Builder-7 certificate.",
  learn: ["look back at my year of coding", "review my coder words", "test myself on JavaScript and C++", "polish my portfolio", "preview Class 8: Git, the cloud and IoT"] });

page({ sub: "My year", title: "My year of coding",
  body: `${SEC("CHECK")}${Q(1, "Join each month to what you built.")}
  ${MATCH(["April", "May", "July", "August", "October", "November", "December"], ["Interactive quiz page", "Festival budget app", "Console fortune teller", "Parking sensor or smart lid", "Mango price calculator", "Traffic light on Arduino", "Recipe scaler or monsoon checklist"])}`,
  tip: "Look through your child’s portfolio together.",
  ans: "April → fortune teller; May → mango calculator; July → quiz page; August → recipe scaler/checklist; October → budget app; November → traffic light; December → sensor gadget." });

page({ sub: "Words", title: "Coder words",
  body: `${SEC("CHECK")}${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Variable", "Array", "Loop", "Function", "DOM", "Event", "TinyDB", "loop()"], ["Code that repeats", "Saves app data on the phone", "Something that happens, like a click", "A named box for a value", "The Arduino code that runs forever", "A named, reusable block of code", "The page that JavaScript can change", "A list of values"])}`,
  tip: "Ask your child to explain each word in their own words.",
  ans: "variable → named box; array → list; loop → repeats; function → reusable code; DOM → page JS can change; event → something happens; TinyDB → saves data; loop() → Arduino forever code." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[[`${T("[10, 20, 30][1]")} is…`, ["20", "10", "30"]], [`${T("5 > 3 && 2 > 4")} is…`, ["false", "true"]], ["Which changes the page text?", [T(".textContent"), T(".length"), T(".push")]], ["App Inventor lists start at…", ["1", "0"]], [`${T("delay(2000)")} waits…`, ["2 seconds", "2000 seconds"]], [`${T("analogRead")} gives values from…`, ["0 to 1023", "0 to 1"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 20. 2 false. 3 .textContent. 4 1. 5 2 seconds. 6 0 to 1023." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, "Predict the output.")}${CODE(["let t = 0;", "for (let i = 2; i <= 6; i = i + 2) {", "  t = t + i;", "}", "console.log(t);"])}${OUT(1)}
  ${Q(2, "Find and fix the bug.")}${CODE(['if (lives = 0) { console.log("Game over"); }'])}${FIX}
  ${Q(3, "Write a function that returns the bigger of two numbers.")}${CODE(["?", "?", "?", "?", "?"])}`,
  tip: "Take one question at a time.",
  ans: "1: 12 (2 + 4 + 6). 2: use === (lives === 0). 3: function bigger(a, b) { if (a > b) { return a; } else { return b; } }" });

page({ sub: "Portfolio", title: "Polish my portfolio",
  body: `${SEC("CHECK")}${OPTS(["Every project has a short description", "Code has comments", "No private information", "Every borrowed idea is credited", "AI log is complete", "Videos or screenshots of hardware projects", "One sentence about what I learned for each"], 1)}
  ${Q(1, `The project I would show a new friend: ${ANS(80)}`)}`,
  tip: "A tidy portfolio is a great start for Class 8.",
  ans: "Any ticks." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can use variables, strings and numbers.", "I can change a web page with the DOM.", "I can use if / else, arrays and loops.", "I can write functions that return values.", "I can debug with errors, logs and a journal.", "I can make an app remember data.", "I can write Arduino C++ for lights and buttons.", "I can use sensors and a servo."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Class 8: Shipper",
  body: `${SEC("BRIEF")}${EX("In Class 8 you become a <b>Shipper</b>: your work goes live on the internet, apps share data in the cloud, and gadgets connect over Wi-Fi.")}
  ${Q(1, "Join each Class 8 tool to what it does.")}
  ${MATCH(["Git and GitHub", "GitHub Pages", "Firebase / CloudDB", "ESP32"], ["A board with Wi-Fi for internet gadgets", "Keeps every version of your code safe", "Puts your website live on the internet", "Lets apps share data online"])}
  ${Q(2, `What would you put live on the internet first? ${ANS(80)}`)}`,
  tip: "Look at a GitHub page together if you can.",
  ans: "Git/GitHub → keeps versions; GitHub Pages → website live; Firebase/CloudDB → apps share data; ESP32 → Wi-Fi gadgets." });

page({ sub: "Next build", title: "My next build",
  body: `${SEC("BUILD")}${Q(1, `Something I want to ship in Class 8: ${ANS(100)}`)}${Q(2, `Who would use it? ${ANS(100)}`)}${Q(3, "Sketch it.")}${DRAW(80)}`,
  tip: "Keep this page for the first Class 8 lesson.",
  ans: "Any answers." });

page({ sub: "Summer challenge", title: "Summer coder challenge",
  body: `${SEC("BUILD")}${Q(1, "Write a JavaScript loop that prints the 5 times table (5, 10, … 50).")}${CODE(["?", "?", "?"])}
  ${Q(2, "Write Arduino code to blink an LED on pin 8 every half second.")}${CODE(["?", "?", "?", "?", "?", "?"])}
  ${Q(3, "Find 2 gadgets at home that use a servo or motor.")}${LINES(1)}`,
  tip: "Keep coding over the holidays. Paper code counts too!",
  ans: "1 for (let i = 1; i <= 10; i++) { console.log(5 * i); }. 2 setup: pinMode(8, OUTPUT); loop: digitalWrite(8, HIGH); delay(500); digitalWrite(8, LOW); delay(500);. 3 e.g. fan, washing machine, toy car." });
