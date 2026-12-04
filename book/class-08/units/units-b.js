/* Class 8 workbook (Shipper, Builder level), Units 7–11 (November to March). Follows curriculum/class-08-shipper. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Connect Everything", question: "How do a gadget, an app and a website share the same data?",
  art: ["esp32", "cloud", "phone"], badge: "Integrator",
  badgeHow: "Build a prototype where an ESP32, an app and a website share data.",
  learn: ["draw a system diagram", "follow data from sensor to screen", "read JSON data", "find which part of a system is broken", "define my capstone problem"] });

page({ sub: "Systems", title: "Draw the system",
  body: `${SEC("BRIEF")}${EX("A <b>system diagram</b> shows every part and the arrows that data travels along.")}
  ${ROW(`<div class="lbl">${ic("esp32", 26)}Gadget</div><div class="lbl">${ic("cloud", 30)}Cloud database</div><div class="lbl">${ic("phone", 24)}App</div><div class="lbl">${ic("web", 28)}Website</div>`, "justify-content:space-around")}
  ${SEC("CHECK")}${Q(1, "Draw arrows to show: the gadget sends readings to the cloud; the app and the website read from the cloud; the app can send a command back to the gadget.")}${DRAW(60)}`,
  tip: "Arrows show which way data moves.",
  ans: "Gadget → cloud; cloud → app; cloud → website; app → cloud → gadget (commands)." });

page({ sub: "Data flow", title: "From sensor to screen",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 6.")}
  ${ORDER([[null, "The website shows 31 °C on its dashboard"], [null, "The sensor measures 31 °C"], [null, "The ESP32 sends the reading over Wi-Fi"], [null, "The cloud database saves it"], [null, "The ESP32 reads the sensor value"], [null, "The app gets a DataChanged event and updates"]], 1)}`,
  tip: "Trace it with a finger on the system diagram.",
  ans: "Sensor measures (1), ESP32 reads it (2), sends over Wi-Fi (3), cloud saves (4), app updates (5) and website shows it (6) (5 and 6 can swap)." });

page({ sub: "JSON", title: "Reading JSON",
  body: `${SEC("BRIEF")}${EX("Gadgets, apps and websites often share data as <b>JSON</b>: names and values in curly brackets.")}
  ${CODE(["{", '  "room": "8B",', '  "temp": 31,', '  "fanOn": true,', '  "readings": [29, 30, 31]', "}"], { file: "data.json" })}
  ${SEC("CHECK")}${[[`${T("data.room")}`], [`${T("data.temp")}`], [`${T("data.fanOn")}`], [`${T("data.readings[0]")}`], [`${T("data.readings.length")}`]].map(([q], k) => Q(k + 1, `${q} = ${ANS(30)}`)).join("")}`,
  tip: "JSON looks like a JavaScript object.",
  ans: "1 \"8B\". 2 31. 3 true. 4 29. 5 3." });

page({ sub: "Problem", title: "Define my capstone problem",
  body: `${SEC("BUILD")}<div class="credit" style="line-height:2.6"><b>${ANS(40)}</b> have a problem with <b>${ANS(55)}</b> because <b>${ANS(80)}</b>.</div>
  ${TABLE(["Question", "My answer"], 4, 15, ["Who did I interview?", "What surprised me?", "How will gadget + app + site help?", "How will I know it worked?"])}`,
  tip: "A clear problem statement makes a better capstone.",
  ans: "Any problem statement." });

page({ sub: "Testing", title: "Which part is broken?",
  body: `${SEC("BRIEF")}${EX("Check one link at a time to find where the system breaks.")}
  ${SEC("CHECK")}${TABLE(["What you see", "Most likely broken part"], 4, 16, ["Serial Monitor shows readings, but the cloud never updates", "Cloud updates, but the app never changes", "App works, website shows an old number", "Nothing anywhere: Serial Monitor is empty too"])}`,
  tip: "This is how engineers debug big systems: one link at a time.",
  ans: "1 ESP32 → cloud (Wi-Fi or key). 2 app not listening (no DataChanged / wrong tag). 3 website not refreshing. 4 the gadget or sensor itself (power, wiring, code)." });

page({ sub: "Timing", title: "How often?",
  body: `${SEC("BRIEF")}${CODE(["delay(5000);   // send a reading every 5 seconds"])}
  ${SEC("CHECK")}${[["How many readings per minute?"], ["How many per hour?"], ["How many per day?"], ["If we send every 60 seconds instead, how many per hour?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(30)}`)).join("")}
  ${Q(5, `Why not send a reading every 0.1 seconds? ${ANS(90)}`)}`,
  tip: "Too much data costs battery, internet and storage.",
  ans: "1 12. 2 720. 3 17,280. 4 60. 5 it wastes power, data and storage, and the temperature does not change that fast." });

page({ sub: "Project", title: "Plan the prototype",
  body: `${SEC("BUILD")}${TABLE(["Part", "What it does", "Data it sends or reads"], 3, 20, [`${ic("esp32", 12)} Gadget`, `${ic("phone", 12)} App`, `${ic("web", 12)} Website`])}
  ${Q(1, "Write the JSON your gadget will send.")}${CODE(["{", "?", "?", "}"])}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Debugging", title: "Integration bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The website always shows “undefined”. The gadget sends {\"Temp\": 31}; the website reads data.temp.")}${FIX}
  ${Q(2, "The app shows 3100 instead of 31.")}${FIX}
  ${Q(3, "Readings stop after 10 minutes, every time.")}${FIX}`,
  tip: "Names, units and limits are the usual suspects.",
  ans: "1: names are case-sensitive; use the same key (temp vs Temp). 2: units mismatch (sending hundredths, or multiplying twice); agree on units. 3: a limit is hit (free quota, battery, or a loop that stops); check the code and service limits." });

page({ sub: "Review", title: "Integration words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["system diagram", "JSON", "key", "integration", "units"], ["A drawing of all parts and data arrows is a ___.", "Data written like {\"temp\": 31} is ___.", "In {\"temp\": 31}, \"temp\" is the ___.", "Making separate parts work together is ___.", "°C, cm and seconds are ___."])}
  ${Q(2, "Draw your capstone system diagram.")}${DRAW(50)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a system diagram, b JSON, c key, d integration, e units." });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Term 1 Showcase", title: "Blueprint & Solder", question: "How do engineers plan a build on paper, and make solid connections?",
  art: ["book", "solder", "shield"], badge: "Blueprint & Solder",
  badgeHow: "Write a capstone design doc and complete a supervised soldering task.",
  learn: ["write a design document", "sort requirements by importance", "cost a bill of materials", "solder safely with an adult", "present at the Term 1 Showcase"] });

page({ sub: "Design doc", title: "Parts of a design doc",
  body: `${SEC("CHECK")}${Q(1, "Number the sections in the order they usually appear.")}
  ${ORDER([[null, "Test plan: how we will know it works"], [null, "Problem and users"], [null, "System diagram and parts"], [null, "Requirements: what it must do"], [null, "Risks and safety"], [null, "Timeline"]], 1)}`,
  tip: "Engineers plan on paper before spending money on parts.",
  ans: "Problem and users (1), requirements (2), system diagram (3), risks and safety (4), test plan (5), timeline (6). Small changes in order are fine if explained." });

page({ sub: "Requirements", title: "Must, should, could",
  body: `${SEC("BRIEF")}${EX("Sort features: <b>Must</b> have (or it fails), <b>Should</b> have (important), <b>Could</b> have (nice extra).")}
  ${SEC("BUILD")}${TABLE(["Feature of my capstone", "Must / Should / Could"], 6, 12)}
  ${Q(1, `Why build the Musts first? ${ANS(90)}`)}`,
  tip: "This is called MoSCoW prioritisation.",
  ans: "Any sorted list. Q1: so the project works even if we run out of time." });

page({ sub: "Costs", title: "Bill of materials",
  body: `${SEC("BRIEF")}<table class="tbl"><tr><th>Part</th><th>Qty</th><th>Price each (₹)</th><th>Total (₹)</th></tr>${[["ESP32 board", 1, 450], ["Temperature sensor", 1, 250], ["LEDs", 5, 10], ["Cardboard case and glue", 1, 100]].map(([p, q, c]) => `<tr style="height:10mm"><td>${p}</td><td>${q}</td><td>${c}</td><td></td></tr>`).join("")}<tr><td colspan="3"><b>Grand total</b></td><td></td></tr></table>
  ${SEC("CHECK")}${Q(1, `If the budget is ₹1000, how much is left? ${ANS(20)}`)}
  ${Q(2, `Which part could you borrow from the school lab to save money? ${ANS(60)}`)}`,
  tip: "Real engineers always cost their designs.",
  ans: "450, 250, 50, 100. Grand total ₹850. Q1: ₹150. Q2: e.g. the ESP32 or sensor." });

page({ sub: "Soldering", title: "Soldering safety",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["We only solder with an adult supervising.", "The iron tip can reach over 300 °C.", "It is fine to touch the tip to see if it is hot.", "Wear safety glasses and keep the room ventilated.", "Put the iron back in its stand every time.", "Wash your hands after soldering."])}
  ${ROW(ic("solder", 36), "justify-content:center")}`,
  tip: "Soldering starts in Class 8, always supervised.",
  ans: "a True, b True, c False, d True, e True, f True." });

page({ sub: "Soldering", title: "How to solder a joint",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "Feed solder into the joint (not onto the iron)"], [null, "Put on safety glasses and check the iron is in its stand"], [null, "Remove the solder, then the iron"], [null, "Heat the pad and the wire together for 2–3 seconds"], [null, "Let it cool without moving, then check it is shiny"]], 1)}`,
  tip: "Heat the joint, not the solder.",
  ans: "Glasses and stand (1), heat pad and wire (2), feed solder (3), remove solder then iron (4), let it cool and check (5)." });

page({ sub: "Soldering", title: "Good joint or bad?",
  body: `${SEC("CHECK")}${Q(1, "Join each joint to what it means.")}
  ${MATCH(["Shiny, smooth cone shape", "Dull, grey and lumpy", "A big round blob", "Solder joining two pads that should be apart"], ["Too much solder: redo it", "A good joint", "A bridge: will cause a short circuit", "A cold joint: may not conduct"])}`,
  tip: "A magnifying glass helps check joints.",
  ans: "shiny cone → good; dull lumpy → cold joint; blob → too much solder; joining pads → bridge/short circuit." });

page({ sub: "Showcase", title: "Showcase pitch",
  body: `${SEC("BUILD")}${["The problem my capstone will solve…", "Who it is for…", "How gadget, app and website work together…", "What I have built so far…", "What I need help with…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "This showcase is a progress check, not the final.",
  ans: "Any answers." });

page({ sub: "Risks", title: "What could go wrong?",
  body: `${SEC("BUILD")}${TABLE(["Risk", "How likely?", "My plan if it happens"], 5, 16, ["Part arrives late or breaks", "Wi-Fi at school is blocked", "", "", ""])}`,
  tip: "Planning for problems is a sign of a good engineer.",
  ans: "Any risk list." });

page({ sub: "Review", title: "Blueprint words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["design doc", "requirement", "bill of materials", "cold joint", "bridge"], ["A written plan for a build is a ___.", "Something the project must do is a ___.", "A list of parts and costs is a ___.", "A dull, lumpy solder joint is a ___.", "Solder that joins two pads by mistake is a ___."])}
  ${Q(2, "Draw your capstone gadget, labelling each part.")}${DRAW(50)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a design doc, b requirement, c bill of materials, d cold joint, e bridge." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Ship It", question: "Can I build a gadget, app and website that really work together for real users?",
  art: ["esp32", "phone", "web"], badge: "Ship It",
  badgeHow: "Get gadget, app and site working together, make a live change on request, and test with 3 users.",
  learn: ["plan sprints", "build each part to a checklist", "test with real users", "track bugs with Issues", "review privacy, accessibility and commits"] });

page({ sub: "Sprints", title: "Sprint plan",
  body: `${SEC("BUILD")}${EX("A <b>sprint</b> is a short burst of work with one clear goal.")}
  ${TABLE(["Sprint", "Goal", "Done ✔"], 4, 18, ["Week 1", "Week 2", "Week 3", "Week 4"])}`,
  tip: "Small goals are easier to finish.",
  ans: "Any sprint plan." });

page({ sub: "Gadget", title: "Gadget checklist",
  body: `${SEC("CHECK")}${OPTS(["Reads its sensor correctly", "Connects to Wi-Fi reliably", "Sends data to the cloud", "Wi-Fi password kept in secrets.h", "Case closed, labels added", "Soldered joints checked"], 1)}
  ${Q(1, `Biggest gadget problem so far: ${ANS(100)}`)}${ROW(ic("esp32", 30), "justify-content:center")}`,
  tip: "Tick only what really works.",
  ans: "Any ticks." });

page({ sub: "App", title: "App checklist",
  body: `${SEC("CHECK")}${OPTS(["Shows live data from the cloud", "Sends a command back to the gadget", "Clear button labels", "Works on a real phone", "No private data stored"], 1)}
  ${ROW(PHONE("", "Capstone app"), "justify-content:center")}`,
  tip: "Tick only what really works.",
  ans: "Any ticks." });

page({ sub: "Website", title: "Website checklist",
  body: `${SEC("CHECK")}${OPTS(["Live on GitHub Pages", "Responsive at 360 px and 1280 px", "Lighthouse Accessibility 90 or more", "Shows data or explains the project", "README updated"], 1)}
  ${BROWSER("", "username.github.io/capstone", 60)}`,
  tip: "Tick only what really works.",
  ans: "Any ticks." });

page({ sub: "Users", title: "3-user test",
  body: `${SEC("CHECK")}${TABLE(["User", "Task they tried", "Succeeded?", "What confused them?"], 3, 20)}
  ${Q(1, `The change I made after testing: ${ANS(100)}`)}`,
  tip: "Watch, don’t help.",
  ans: "Any test notes." });

page({ sub: "Issues", title: "Bug tracker",
  body: `${SEC("CHECK")}${TABLE(["Issue #", "Bug", "Fixed in commit", "Closed?"], 6, 14)}`,
  tip: "Link each fix with “Fixes #…” in the commit message.",
  ans: "Any issue list." });

page({ sub: "Review", title: "Privacy and access check",
  body: `${SEC("CHECK")}${Q(1, "Tick when true.")}${OPTS(["No names, faces, addresses or phone numbers anywhere", "Only the data we need is collected", "Every image has alt text", "Text has strong contrast", "Buttons work with the keyboard", "Users are told what data is collected"], 1)}
  ${Q(2, `One thing I changed to protect users: ${ANS(100)}`)}`,
  tip: "Privacy and accessibility are part of “done”.",
  ans: "Any ticks." });

page({ sub: "Commits", title: "Commit history check",
  body: `${SEC("CHECK")}${Q(1, "Copy your last 6 commit messages. Circle any that are unclear.")}${CODE(["?", "?", "?", "?", "?", "?"], { file: "git log --oneline" })}
  ${Q(2, `Rewrite one unclear message: ${ANS(100)}`)}`,
  tip: "Clear history shows how you built it.",
  ans: "Any answers." });

page({ sub: "AI log", title: "Capstone AI log",
  body: `${SEC("BRIEF")}${TABLE(["Part", "My prompt", "What I kept / rejected", "How I tested it"], 5, 20)}`,
  tip: "Honest AI logs are part of the capstone mark.",
  ans: "Any honest log." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Final Demo Day", title: "Demo Day", question: "Can I show, explain and change my capstone, live, in 2 minutes?",
  art: ["trophy", "film", "speech"], badge: "Capstone Complete",
  badgeHow: "Finish the capstone, record a 2-minute demo, and pass the oral walkthrough and live change.",
  learn: ["plan a 2-minute demo", "record a clear demo video", "explain my code", "make live changes", "publish my portfolio"] });

page({ sub: "Demo", title: "Fit it in 2 minutes",
  body: `${SEC("BRIEF")}<table class="tbl"><tr><th>Part</th><th>Seconds</th></tr>${[["Hook", 10], ["Problem", 20], ["Live demo", ""], ["How it works", 20], ["What’s next", 10]].map(([p, s]) => `<tr style="height:10mm"><td>${p}</td><td>${s}</td></tr>`).join("")}<tr><td><b>Total</b></td><td><b>120</b></td></tr></table>
  ${SEC("CHECK")}${Q(1, `Seconds left for the live demo: ${ANS(16)}`)}${Q(2, `Write your hook: ${ANS(110)}`)}`,
  tip: "Practise with a stopwatch.",
  ans: "1: 60 seconds. 2: any hook." });

page({ sub: "Video", title: "Record the demo",
  body: `${SEC("CHECK")}${OPTS(["Quiet room, phone held still (landscape)", "Show all three parts working together", "Speak clearly; no names or faces of others", "Under 2 minutes", "Title card with the project name", "Uploaded to my portfolio (with permission)"], 1)}
  ${Q(1, "Storyboard your video in 4 shots.")}${BOARD(4, 34, ["Shot 1", "Shot 2", "Shot 3", "Shot 4"])}`,
  tip: "Record two takes and choose the best.",
  ans: "Any plan." });

page({ sub: "Explain", title: "Explain the code",
  body: `${CODE(["WiFi.begin(WIFI_NAME, WIFI_PASS);", "float t = readTemp();", 'String json = "{\\"temp\\": " + String(t) + "}";', "sendToCloud(json);", "delay(5000);"])}
  ${[1, 2, 3, 4, 5].map((n) => Q(n, `Line ${n}: ${ANS(110)}`)).join("")}`,
  tip: "If your child can explain it, they understand it.",
  ans: "1 joins Wi-Fi with the secret name and password. 2 reads the temperature. 3 builds JSON like {\"temp\": 31}. 4 sends it to the cloud. 5 waits 5 seconds before the next reading." });

page({ sub: "Live change", title: "Live changes",
  body: `${[["Send a reading every 10 seconds instead of 5."], ["Make the website heading say “Room 8B Monitor”."], ["Turn the fan on when temp is above 32 instead of 30."]].map(([t], k) => `${Q(k + 1, t)}${CODE(["?"])}`).join("")}
  ${Q(4, `Which file would you open for each change? ${ANS(100)}`)}`,
  tip: "Time how fast your child can make each change.",
  ans: "1 delay(10000);. 2 <h1>Room 8B Monitor</h1>. 3 if (temp > 32). 4 the .ino sketch, index.html, and the sketch (or app blocks)." });

page({ sub: "Questions", title: "Judges’ questions",
  body: `${TABLE(["Question", "My answer"], 5, 18, ["Who did you test with, and what changed?", "How is user data kept safe?", "What was the hardest integration bug?", "Where did AI help, and how did you check it?", "What would version 2 add?"])}`,
  tip: "Practise the answers out loud.",
  ans: "Any answers." });

page({ sub: "Feedback", title: "What judges said",
  body: `${TABLE(["Judge or visitor", "Strength", "Suggestion"], 4, 18)}${Q(1, `My next improvement: ${ANS(90)}`)}`,
  tip: "Feedback is a gift.",
  ans: "Any notes." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${[1, 2].map((n) => `<div class="gg"><b>Project ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any feedback." });

page({ sub: "Portfolio", title: "Publish my portfolio",
  body: `${SEC("CHECK")}${OPTS(["Parent consent given for a public portfolio", "At least 3 projects with descriptions", "Demo video linked", "No private information anywhere", "Every borrowed idea credited", "Works on phone and laptop"], 1)}
  ${Q(1, `My portfolio address: ${ANS(110)}`)}`,
  tip: "A public portfolio is a powerful thing to show in future.",
  ans: "Any ticks." });

page({ sub: "Reflect", title: "After Demo Day",
  body: `${Q(1, "Draw your Demo Day moment.")}${DRAW(64)}
  ${Q(2, `What I am proudest of: ${ANS(100)}`)}${Q(3, `What I would do differently: ${ANS(100)}`)}`,
  tip: "Celebrate! Shipping a real product takes courage.",
  ans: "Any answers." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Level Up to Creator", question: "What have I shipped as a Builder, and what will I create next?",
  art: ["gradcap", "rocket", "cloud"], badge: "Portfolio Publisher",
  badgeHow: "Pass the public portfolio checklist and complete the Builder Level certificate (6 of 8 badges, capstone, portfolio).",
  learn: ["look back at my year of shipping", "review my shipper words", "test myself on Git, CSS, cloud and IoT", "reflect on three Builder years", "preview the Creator level"] });

page({ sub: "My year", title: "My year of shipping",
  body: `${SEC("CHECK")}${Q(1, "Join each month to what you shipped.")}
  ${MATCH(["April", "May", "July", "August", "October", "January"], ["Community app with CloudDB", "ESP32 dashboard", "First live page on GitHub Pages", "Integrated capstone", "README and branches", "Responsive portfolio v1"])}`,
  tip: "Look through your child’s public portfolio together.",
  ans: "April → first live page; May → README and branches; July → portfolio v1; August → community app; October → ESP32 dashboard; January → capstone." });

page({ sub: "Words", title: "Shipper words",
  body: `${SEC("CHECK")}${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Commit", "Pull request", "Media query", "CloudDB", "Hallucination", "IP address", "JSON", "Sprint"], ["A device’s number on a network", "Data like {\"temp\": 31}", "A short burst of work with one goal", "CSS that changes at some screen sizes", "A request to merge a branch", "A shared cloud database for apps", "A saved snapshot of code", "A made-up AI answer"])}`,
  tip: "Ask your child to explain each word in their own words.",
  ans: "commit → snapshot; pull request → merge request; media query → CSS at screen sizes; CloudDB → shared app database; hallucination → made-up AI answer; IP address → network number; JSON → data format; sprint → short burst of work." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[["Which command sends commits to GitHub?", [T("git push"), T("git add"), T("git clone")]], [`${T("@media (max-width: 600px)")} applies on…`, ["small screens", "big screens"]], ["Text on a background needs strong…", ["contrast", "padding"]], ["To add to a shared list without wiping it, use…", ["AppendValueToList", "StoreValue"]], ["The ESP32 can…", ["join Wi-Fi", "only blink"]], ["A good solder joint is…", ["shiny and cone-shaped", "dull and lumpy"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 git push. 2 small screens. 3 contrast. 4 AppendValueToList. 5 join Wi-Fi. 6 shiny and cone-shaped." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, "Fix two bugs in this CSS.")}${CODE([".cards { display: grid; grid-template-columns: repeat(3 1fr) }", "@media (max-width: 600px) { .card { grid-template-columns: 1fr; } }"])}${LINES(2)}
  ${Q(2, `In ${T('{"city": "Pune", "aqi": 88}')}, what is data.aqi? ${ANS(20)} What status (Good ≤50, Moderate ≤100)? ${ANS(30)}`)}
  ${Q(3, `Readings every 15 seconds. How many per hour? ${ANS(20)}`)}`,
  tip: "Take one question at a time.",
  ans: "1: repeat(3, 1fr) needs a comma (and a semicolon); the media query must target .cards, not .card. 2: 88, Moderate. 3: 240." });

page({ sub: "Portfolio", title: "Public portfolio checklist",
  body: `${SEC("CHECK")}${OPTS(["Parent consent recorded", "Pseudonymous username only", "Three best projects with clear descriptions", "Each project links to its repo and live site", "Demo video with no faces of others", "Accessibility checked", "AI use described honestly"], 1)}
  ${Q(1, `The one project I would show a college or employer one day: ${ANS(80)}`)}`,
  tip: "This is the Portfolio Publisher checklist.",
  ans: "Any ticks." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can use Git: add, commit, push, branch, PR.", "I can build responsive, accessible sites.", "I can share data between phones in the cloud.", "I can test with real users and act on it.", "I can use AI critically and spot fakes.", "I can build an ESP32 Wi-Fi gadget.", "I can connect gadget, app and website.", "I can solder safely and plan with a design doc."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Three years", title: "My Builder journey",
  body: `${TABLE(["Class", "Year name", "Best thing I built", "Biggest thing I learned"], 3, 26, ["6", "7", "8"]).replace("<td>6</td><td></td>", "<td>6</td><td>Maker</td>").replace("<td>7</td><td></td>", "<td>7</td><td>Coder</td>").replace("<td>8</td><td></td>", "<td>8</td><td>Shipper</td>")}
  ${Q(1, `How have I changed as a builder? ${ANS(120)}`)}`,
  tip: "Look at a Class 6 project next to a Class 8 one together.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Next: the Creator level",
  body: `${SEC("BRIEF")}${EX("In Class 9 you become a <b>Creator</b>: full-stack web apps with logins and databases, AI tools through safe APIs, and real product design with users.")}
  ${Q(1, "Join each Creator tool to what it does.")}
  ${MATCH(["APIs and fetch", "Figma prototypes", "Supabase", "Revonix AI Gateway"], ["Database and logins for web apps", "Safe, monitored access to AI models", "Clickable designs tested with users", "Get live data like weather or air quality"])}
  ${Q(2, `A real problem I want to build a full web app for: ${ANS(100)}`)}`,
  tip: "Look at a weather or AQI website together and wonder how it gets its data.",
  ans: "APIs → live data; Figma → clickable designs; Supabase → database and logins; AI Gateway → safe AI access." });

page({ sub: "Summer challenge", title: "Summer shipper challenge",
  body: `${SEC("BUILD")}${Q(1, "Write the 3 Git commands to save and publish a change.")}${CODE(["?", "?", "?"], { file: "terminal" })}
  ${Q(2, "Write CSS for 2 equal columns that become 1 column below 500 px.")}${CODE(["?", "?", "?", "?", "?"])}
  ${Q(3, "Find one IoT gadget in your city (smart meter, signal, AQI board). What does it measure?")}${LINES(1)}`,
  tip: "Keep shipping over the holidays. Paper code counts too!",
  ans: "1 git add . / git commit -m \"…\" / git push. 2 .grid { display: grid; grid-template-columns: 1fr 1fr; } @media (max-width: 500px) { .grid { grid-template-columns: 1fr; } }. 3 any real example." });
