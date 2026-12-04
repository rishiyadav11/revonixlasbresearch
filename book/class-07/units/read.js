/* Class 7 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js (and maker.js, for CODE). Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Hello, JavaScript */
  { photo: "photos/u1.jpg", read: [
    { title: "Meet JavaScript", photo: "photos/u1.jpg", caption: "Code in Visual Studio Code, an editor used by professional developers.",
      body: `<p>A web page has three layers. You know two of them already:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>HTML</b><br>the content — headings, text, buttons</div><div class="bx"><b>CSS</b><br>the look — colours, fonts, layout</div><div class="bx"><b>JavaScript</b><br>the brain — what happens when you click, type or play</div></div>
      <p style="margin-top:3mm">JavaScript (JS) runs inside every web browser. It powers games, maps, chat and almost every website you use.</p>
      ${CODE(["let name = \"Asha\";", "console.log(\"Hello, \" + name);"], { file: "script.js" })}
      <p style="margin-top:3mm">The <b>console</b> is a hidden panel in the browser (press F12) where code can print messages. It is a coder’s best friend for testing.</p>`,
      words: [["JavaScript", "the language that makes web pages interactive"], ["console", "a browser panel that shows messages and errors"]],
      tight: true,
      know: "JavaScript was created in just 10 days in 1995. Today it runs on billions of devices." },
    { title: "Write it first, then ask AI",
      body: `<p>AI assistants can explain code and spot bugs. In Class 7 you may use them — the honest way.</p>
      <h3>The Revonix AI rules</h3>
      <ol><li><b>Write it first.</b> Try the code yourself before asking.</li><li><b>Ask for hints, not answers.</b> “Why does line 4 give an error?”</li><li><b>Explain every line</b> you keep. If you can’t, delete it.</li><li><b>Log it.</b> Write a comment: <code>// AI explained the for loop</code></li><li><b>Never share</b> passwords, full names or private data in a prompt.</li></ol>
      <h3>A structured prompt</h3>
      <div class="bx"><b>Role:</b> You are a patient coding tutor for a 12-year-old.<br><b>Task:</b> Explain why my button does nothing.<br><b>Context:</b> Here is my HTML and JS (paste).<br><b>Format:</b> Give one hint, not the full answer.</div>`,
      words: [["prompt", "the instruction you give an AI"], ["AI log", "a record of how you used AI help"]],
      know: "Studies show students who ask AI for hints learn more than those who ask for full answers." },
  ]},
  /* 2 · JS Bridge Camp */
  { photo: "photos/u2.jpg", read: [
    { title: "From blocks to text code", photo: "photos/u2.jpg", caption: "The Scratch editor. Every block you know has a JavaScript twin.",
      body: `<p>Text code is just blocks written as words. Compare:</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th>Scratch block</th><th>JavaScript</th></tr><tr><td><span class="blk">set score to 0</span></td><td><code>let score = 0;</code></td></tr><tr><td><span class="blk">change score by 1</span></td><td><code>score = score + 1;</code></td></tr><tr><td><span class="blk">say Hello!</span></td><td><code>alert("Hello!");</code></td></tr><tr><td><span class="blk">if score &gt; 10 then</span></td><td><code>if (score &gt; 10) { … }</code></td></tr><tr><td><span class="blk">repeat 5</span></td><td><code>for (let i = 0; i &lt; 5; i++) { … }</code></td></tr></table>
      <h3 style="margin-top:4mm">Text code rules</h3>
      <ul><li>Spelling and capitals matter: <code>Score</code> and <code>score</code> are different.</li><li>Statements end with <b>;</b></li><li>Blocks of code go inside <b>{ }</b>.</li><li>Text goes in quotes: <code>"Hello"</code>. Numbers do not.</li></ul>`,
      words: [["syntax", "the exact spelling and punctuation rules of a language"], ["statement", "one instruction, ending with ;"]],
      tight: true,
      know: "Many professional programmers started with Scratch or another block language before moving to text code." },
  ]},
  /* 3 · JavaScript Basics */
  { photo: "photos/u3.jpg", read: [
    { title: "The DOM and events", photo: "photos/u3.jpg", caption: "Real web code mixes HTML and JavaScript.",
      body: `<p>When the browser loads HTML, it builds a family tree of every element called the <b>DOM</b> (Document Object Model). JavaScript can find any element in the tree and change it.</p>
      ${CODE(["<button id=\"btn\">Click me</button>", "<p id=\"msg\"></p>", "", "const btn = document.getElementById(\"btn\");", "btn.addEventListener(\"click\", () => {", "  document.getElementById(\"msg\").textContent = \"Namaste!\";", "});"])}
      <p style="margin-top:3mm">An <b>event</b> is something the user does: a click, a key press, typing in a box. <code>addEventListener</code> says: <i>when this happens, run this code.</i></p>
      <h3>let and const</h3>
      <p>Use <code>let</code> for a variable that will change (a score). Use <code>const</code> for one that won’t (a button).</p>`,
      words: [["DOM", "the browser’s tree of page elements"], ["event listener", "code that waits for an event and responds"]],
      tight: true,
      know: "Every “Like” button, search box and online game uses event listeners like these." },
  ]},
  /* 4 · Logic & Data */
  { photo: "photos/u4.jpg", read: [
    { title: "Decisions and lists", photo: "photos/u4.jpg", caption: "A busy road in Hyderabad. Every junction needs rules for who goes next.",
      body: `<p><b>else if</b> lets a program choose between many paths:</p>
      ${CODE(["if (marks >= 90) {", "  grade = \"A\";", "} else if (marks >= 75) {", "  grade = \"B\";", "} else {", "  grade = \"C\";", "}"])}
      <p style="margin-top:3mm">Combine conditions with <b>&amp;&amp;</b> (and — both must be true) and <b>||</b> (or — at least one true).</p>
      <h3>Arrays: lists of data</h3>
      <p>An <b>array</b> stores many values in one variable. Items are counted from <b>0</b>.</p>
      ${CODE(["const states = [\"Kerala\", \"Punjab\", \"Assam\"];", "for (let i = 0; i < states.length; i++) {", "  console.log(states[i]);", "}"])}
      <p style="margin-top:3mm">A <b>function</b> is a named, reusable piece of code. It can take inputs and <b>return</b> a result.</p>`,
      words: [["array", "an ordered list of values"], ["index", "the position of an item, starting at 0"], ["function", "reusable named code"]],
      tight: true,
      know: "Arrays start at 0 because the index means “how far from the start” — the first item is 0 steps away." },
  ]},
  /* 5 · Review, Debug & Remix */
  { photo: "photos/u5.jpg", read: [
    { title: "Debugging like a professional", photo: "photos/u5.jpg", caption: "Teams testing and fixing their robots between rounds of a competition.",
      body: `<p>Real programmers spend about half their time debugging. They don’t guess — they gather evidence.</p>
      <h3>1. Read the error message</h3>
      <p>The console tells you <b>what</b> went wrong and <b>which line</b>: <code>Uncaught ReferenceError: scroe is not defined (script.js:12)</code> — a typo on line 12!</p>
      <h3>2. Trace and log</h3>
      <p>Add <code>console.log(score)</code> at different places to see what the value really is.</p>
      <h3>3. Keep a debug journal</h3>
      <div class="bx"><b>Bug:</b> score doesn’t go up · <b>Guess:</b> wrong variable · <b>Test:</b> logged it — it was NaN · <b>Fix:</b> set score to 0 at the start</div>
      <h3>Staying safe online</h3>
      <p>Scam messages often say “You won a prize! Click here” or ask for an OTP. <b>Never</b> share OTPs or passwords — even with someone claiming to be from your bank or school.</p>`,
      words: [["error message", "the computer’s description of what went wrong"], ["NaN", "“Not a Number” — a sign a calculation went wrong"]],
      tight: true,
      know: "Banks in India never ask for your OTP or PIN by phone, SMS or email." },
  ]},
  /* 6 · Apps that Remember */
  { photo: "photos/u6.jpg", read: [
    { title: "Apps that remember", photo: "photos/u6.jpg", caption: "Students using an app. Good apps remember your progress.",
      body: `<p>If you close an app and your data vanishes, it is storing data only in <b>memory</b> (temporary). To keep it, the app must save it to <b>storage</b> (permanent).</p>
      <p>In App Inventor, <b>TinyDB</b> saves data on the phone using a <b>tag</b> and a <b>value</b>:</p>
      <div class="two"><div class="bx"><b>Save</b><br><span class="blk">call TinyDB1.StoreValue tag “savings” value 250</span></div><div class="bx"><b>Load</b><br><span class="blk">call TinyDB1.GetValue tag “savings”</span> — when the app starts.</div></div>
      <h3 style="margin-top:4mm">What should an app store?</h3>
      <p>Before saving anything, ask: <i>Do I really need this? Who could see it?</i> Store the least data you need. Never store passwords in plain text, and don’t collect other people’s data without permission.</p>`,
      words: [["storage", "where data stays after the app closes"], ["tag", "the name used to save and find a value"]],
      know: "UPI apps store very little on your phone — your money data is kept safely on bank servers." },
  ]},
  /* 7 · Arduino Uno */
  { photo: "photos/u7.jpg", read: [
    { title: "Meet the Arduino Uno", photo: "photos/u7.jpg", caption: "An Arduino Uno board: the chip in the middle runs your C++ program.",
      body: `<p>The <b>Arduino Uno</b> is a small board with a <b>microcontroller</b> — a tiny computer that runs one program forever. You write the program in <b>C++</b>, upload it by USB, and it controls real parts.</p>
      ${CODE(["void setup() {", "  pinMode(13, OUTPUT);   // runs once", "}", "void loop() {", "  digitalWrite(13, HIGH); // LED on", "  delay(1000);", "  digitalWrite(13, LOW);  // LED off", "  delay(1000);", "}"], { file: "blink.ino" })}
      <ul style="margin-top:3mm"><li><b>Digital pins</b> are on or off: HIGH or LOW.</li><li><b>Analog pins</b> read values from 0 to 1023, like a knob’s position.</li><li>Test in the <b>Wokwi</b> simulator before wiring real parts.</li></ul>`,
      words: [["microcontroller", "a tiny computer on one chip"], ["setup / loop", "code that runs once / runs forever"]],
      tight: true,
      know: "Arduino was created in Italy in 2005 for art students. Now it is used in schools, labs and factories worldwide." },
  ]},
  /* 8 · Sensors that React */
  { photo: "photos/u8.jpg", read: [
    { title: "Sensors, servos and screens", photo: "photos/u8.jpg", caption: "An HC-SR04 ultrasonic sensor wired to an Arduino. Its two “eyes” send and hear sound.",
      body: `<p>An <b>ultrasonic sensor</b> works like a bat: it sends a sound too high for us to hear and times the echo. Sound travels about 343 metres per second, so:</p>
      <div class="bx"><b>distance (cm) = echo time (µs) × 0.034 ÷ 2</b><br>We divide by 2 because the sound goes there <i>and</i> back.</div>
      <h3 style="margin-top:4mm">Choosing the right part</h3>
      <table class="tbl" style="font-size:11pt"><tr><th>I want to…</th><th>Use</th></tr><tr><td>measure distance</td><td>ultrasonic sensor</td></tr><tr><td>sense light</td><td>LDR (light sensor)</td></tr><tr><td>move to an exact angle</td><td>servo motor (0–180°)</td></tr><tr><td>show words</td><td>LCD screen</td></tr></table>
      <p style="margin-top:3mm">A smart dustbin combines them: <i>if distance &lt; 15 cm, turn the servo to 90° to open the lid.</i></p>`,
      words: [["ultrasonic", "sound too high for humans to hear"], ["servo", "a motor that turns to an exact angle"]],
      know: "Car parking sensors use the same ultrasonic idea to beep faster as you get closer to a wall." },
  ]},
  /* 9 · Data Capstone */
  { photo: "photos/u9.jpg", read: [
    { title: "Projects powered by data", photo: "photos/u9.jpg", caption: "A student with the report from his own project.",
      body: `<p>Your capstone either <b>collects</b> data (a gadget that logs temperature) or <b>learns</b> from data (a classifier trained in Teachable Machine).</p>
      <h3>Average and accuracy</h3>
      <div class="two"><div class="bx"><b>Average</b> = total ÷ count<br>Readings 30, 32, 34 → 96 ÷ 3 = <b>32 °C</b></div><div class="bx"><b>Accuracy</b> = correct ÷ total × 100<br>18 right out of 20 → <b>90%</b></div></div>
      <h3 style="margin-top:4mm">Plan your data</h3>
      <ul><li><b>What</b> will you collect, and how often?</li><li><b>How much</b> is enough? (At least 30 examples per class for a classifier.)</li><li><b>Is it fair?</b> Different people, places, lighting.</li><li><b>Is it safe?</b> No faces or names without permission. Delete data you no longer need.</li></ul>`,
      words: [["dataset", "a collection of data used for a project"], ["accuracy", "the percentage of correct answers"]],
      know: "Indian weather stations send millions of readings each day to help the IMD forecast monsoons." },
  ]},
  /* 10 · Final Showcase */
  { photo: "photos/u10.jpg", read: [
    { title: "Explaining every line", photo: "photos/u10.jpg", caption: "Participants presenting their project at a science museum workshop in Kolkata.",
      body: `<p>At the showcase, judges may point to any line and ask, <i>“What does this do?”</i> — then ask you to change it live.</p>
      <h3>Prepare</h3>
      <ul><li>Add <b>comments</b> to your code so each part has a short explanation.</li><li>Practise a live change: a colour in CSS, a threshold in C++, a message in JS.</li><li>Keep a <b>backup</b>: a working copy saved before the show.</li></ul>
      <h3>Your portfolio</h3>
      <p>A coder’s portfolio shows <b>3–5 best projects</b>, each with: a screenshot or photo, what it does, what you wrote, the hardest bug, and how you used AI (from your log).</p>`,
      words: [["comment", "a note in code for humans, ignored by the computer"], ["portfolio", "a collection of your best work"]],
      know: "Many companies hiring young developers ask to see a portfolio, not just marks." },
  ]},
  /* 11 · Reflect & Level Up */
  { photo: "photos/u11.jpg", read: [
    { title: "A Coder’s year", photo: "photos/u11.jpg", caption: "Hundreds of young builders at India’s national robotics championship.",
      body: `<p>This year you wrote real code in two languages:</p>
      <div class="two"><div class="bx"><b>JavaScript</b> — variables, DOM, events, if/else, arrays, loops, functions</div><div class="bx"><b>C++ (Arduino)</b> — setup/loop, pins, sensors, servos, LCD</div><div class="bx"><b>Apps</b> — lists and TinyDB storage</div><div class="bx"><b>Debugging</b> — errors, tracing, journals</div><div class="bx"><b>Data</b> — averages, accuracy, fair datasets</div><div class="bx"><b>AI honesty</b> — write first, ask, log</div></div>
      <h3 style="margin-top:4mm">Next year: Class 8 Shipper</h3>
      <p>You will learn to <b>ship</b>: save code with <b>Git</b>, put projects online in the <b>cloud</b>, and connect gadgets to the internet (<b>IoT</b>).</p>`,
      words: [["ship", "release your project for real people to use"], ["IoT", "Internet of Things: gadgets connected online"]],
      know: "GitHub, where developers share code, has more than 100 million users — and India has one of the fastest-growing communities." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
