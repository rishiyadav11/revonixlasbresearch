/* Class 8 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js (and maker.js, for CODE). Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · First Push */
  { photo: "photos/u1.jpg", read: [
    { title: "Version control with Git", photo: "photos/u1.jpg", caption: "A student programming his robot at India’s national robotics championship.",
      body: `<p>Have you ever saved files called <i>project-final.html</i>, <i>project-final-2.html</i>, <i>project-REAL-final.html</i>? Professional developers solve this with <b>version control</b>: a tool that remembers every saved version of every file.</p>
      <p>The most popular tool is <b>Git</b>. Your project folder becomes a <b>repository</b> (repo). Each time you finish a small step, you save a snapshot called a <b>commit</b>.</p>
      ${CODE(["git add index.html", "git commit -m \"Add contact section\"", "git push"], { file: "terminal" })}
      <ul style="margin-top:3mm"><li><b>add</b> — choose which changes go into the next snapshot.</li><li><b>commit</b> — save the snapshot with a message.</li><li><b>push</b> — upload your commits to <b>GitHub</b>, a website that stores repos online.</li></ul>
      <p>With <b>GitHub Pages</b>, your repo can become a live website with its own web address.</p>`,
      words: [["repository", "a project folder tracked by Git"], ["commit", "a saved snapshot with a message"], ["push", "upload commits to GitHub"]],
      tight: true,
      know: "Git was created in 2005 by Linus Torvalds to manage the code of Linux, which runs most of the world’s servers and every Android phone." },
  ]},
  /* 2 · Git & Design Basics */
  { photo: "photos/u2.jpg", read: [
    { title: "Branches, READMEs and wireframes", photo: "photos/u2.jpg", caption: "Sketching a wireframe: plan the layout before writing code.",
      body: `<h3>Branches</h3>
      <p>A <b>branch</b> is a safe copy of the project where you can try a new feature without breaking the main version. When it works, you open a <b>pull request</b> (PR) so a teammate can review it before it is <b>merged</b> into <code>main</code>. If two people change the same line, Git shows a <b>merge conflict</b> and you choose which version to keep.</p>
      <h3>README</h3>
      <p>Every repo needs a <code>README.md</code>, written in <b>Markdown</b>: what the project is, how to use it, who made it. <code># Heading</code>, <code>**bold**</code> and <code>- list item</code> are Markdown.</p>
      <h3>Wireframes</h3>
      <p>A <b>wireframe</b> is a simple black-and-white sketch of a screen: boxes for images, lines for text, rectangles for buttons. Tools like Figma make it easy to share and test a layout before you build it.</p>`,
      words: [["branch", "a separate line of work in a repo"], ["pull request", "asking for your branch to be reviewed and merged"], ["wireframe", "a simple layout sketch"]] },
  ]},
  /* 3 · Responsive Portfolio */
  { photo: "photos/u3.jpg", read: [
    { title: "Responsive and accessible design", photo: "photos/u3.jpg", caption: "One website, many screen sizes.",
      body: `<p>More than 3 out of 4 web visits in India come from phones. A <b>responsive</b> site rearranges itself to fit any screen.</p>
      <div class="two"><div class="bx"><b>Flexbox</b> — lays items in a row or column: <code>display: flex;</code></div><div class="bx"><b>Grid</b> — lays items in rows <i>and</i> columns: <code>display: grid;</code></div></div>
      ${CODE(["@media (max-width: 600px) {", "  .cards { grid-template-columns: 1fr; }", "}"], { file: "style.css" })}
      <p style="margin-top:2mm">A <b>media query</b> applies CSS only on small screens — here, cards stack in one column on phones.</p>
      <h3>Design for everyone</h3>
      <ul><li><b>alt text</b> on every image, for screen readers.</li><li>Strong <b>contrast</b> between text and background.</li><li>Text size of at least 16px; buttons big enough to tap.</li><li>Don’t use colour alone to show meaning.</li></ul>`,
      words: [["responsive", "adapts to any screen size"], ["media query", "CSS that applies only at certain screen sizes"], ["accessibility", "usable by people with disabilities"]],
      tight: true,
      know: "Over 60 million people in India have a visual impairment — accessible websites let them use the web with screen readers." },
  ]},
  /* 4 · Cloud Apps */
  { photo: "photos/u4.jpg", read: [
    { title: "Sharing data in the cloud", photo: "photos/u4.jpg", caption: "People testing an app together at a workshop in Maharashtra.",
      body: `<p>In Class 7, TinyDB saved data on <b>one</b> phone. But a community app — a lost-and-found board or a library tracker — needs <b>many</b> phones to see the same data. That needs the <b>cloud</b>: data stored on a server on the internet.</p>
      <div class="two"><div class="bx"><b>Local (TinyDB)</b><br>On this phone only · works offline · private</div><div class="bx"><b>Cloud (CloudDB)</b><br>Shared by all users · needs internet · must be protected</div></div>
      <h3 style="margin-top:4mm">Keeping shared data safe</h3>
      <ul><li>Never store passwords, phone numbers or addresses.</li><li>Check what users type before saving it (no empty or rude posts).</li><li>Keep your cloud <b>key</b> secret — it’s like a password for your database.</li></ul>
      <h3>Test with 5 real users</h3>
      <p>Watch 5 people use your app <b>without helping</b>. Note where they get stuck. Five users find most of the big problems.</p>`,
      words: [["cloud", "servers on the internet that store data and run apps"], ["usability test", "watching real users try your app"]],
      know: "Research by Jakob Nielsen showed that testing with just 5 users finds about 85% of usability problems." },
  ]},
  /* 5 · Truth, Prompts & Code Review */
  { photo: "photos/u5.jpg", read: [
    { title: "Getting good answers from AI", photo: "photos/u5.jpg", caption: "A newspaper stall in Goa. Trusted news is checked before it is printed. AI answers are not.",
      body: `<p>AI chatbots predict likely words — they don’t <i>know</i> facts. Sometimes they confidently invent things. This is called a <b>hallucination</b>.</p>
      <h3>Better prompts</h3>
      <div class="bx"><b>Weak:</b> “Explain CSS grid.”<br><b>Strong:</b> “Explain CSS grid to a Class 8 student in 5 steps with one code example for a 3-column photo gallery. Say if you are unsure of anything.”</div>
      <h3 style="margin-top:4mm">Check before you trust</h3>
      <ul><li>Ask two different AIs, or the same AI twice. Do the answers match?</li><li>Test code yourself. Look facts up in trusted sources (MDN, NCERT, official sites).</li><li>Ask for sources — then check they really exist.</li></ul>`,
      words: [["hallucination", "a confident but false AI answer"], ["prompt", "the instruction you give an AI"]] },
    { title: "Spotting fakes and reviewing code",
      body: `<h3>Fake images and news</h3>
      <p>Before sharing a shocking photo or message, do the <b>SIFT</b> check:</p>
      <ol><li><b>S</b>top — don’t share in a hurry.</li><li><b>I</b>nvestigate the source — who posted it first?</li><li><b>F</b>ind better coverage — do trusted news sites report it?</li><li><b>T</b>race the original — use reverse image search to find where a photo really came from.</li></ol>
      <h3>Kind, useful code review</h3>
      <p>In a pull request, teammates comment on each other’s code. Good reviews are <b>specific</b>, <b>kind</b> and <b>helpful</b>:</p>
      <div class="two"><div class="bx"><b>Helpful</b><br>“Line 14: the image has no alt text — can you add one?”</div><div class="bx"><b>Not helpful</b><br>“This is messy.”</div></div>
      <p style="margin-top:3mm">Use <b>GitHub Issues</b> to log bugs and ideas so nothing is forgotten.</p>`,
      words: [["reverse image search", "finding where a photo appeared before"], ["code review", "teammates checking code before it is merged"]],
      know: "India’s PIB Fact Check unit regularly debunks viral fake messages and edited images." },
  ]},
  /* 6 · IoT with ESP32 */
  { photo: "photos/u6.jpg", read: [
    { title: "The Internet of Things", photo: "photos/u6.jpg", caption: "An ESP32 module: a tiny computer with Wi-Fi and Bluetooth built in.",
      body: `<p>The <b>Internet of Things</b> (IoT) means everyday objects connected to the internet: smart lights, water-tank alarms, air-quality meters, fitness bands.</p>
      <table class="tbl" style="font-size:11pt"><tr><th></th><th>Arduino Uno</th><th>ESP32</th></tr><tr><td>Wi-Fi</td><td>No</td><td>Yes, built in</td></tr><tr><td>Speed</td><td>16 MHz</td><td>240 MHz</td></tr><tr><td>Pin voltage</td><td>5 V</td><td>3.3 V</td></tr></table>
      <p style="margin-top:3mm">An ESP32 can join your Wi-Fi and run a tiny <b>web server</b>. Any phone on the same network can open its IP address and see a <b>dashboard</b> of live readings — or press buttons to switch an LED or fan.</p>
      <h3>Keep IoT safe</h3>
      <ul><li>Never put your Wi-Fi password in code you push to GitHub.</li><li>Keep dashboards on the local network unless an adult helps you secure them.</li><li>Change default passwords on any smart device.</li></ul>`,
      words: [["IoT", "everyday things connected to the internet"], ["dashboard", "a screen that shows live data"]],
      tight: true,
      know: "The ESP32 is made by Espressif, and is used in millions of smart plugs, lights and sensors worldwide." },
  ]},
  /* 7 · Connect Everything */
  { photo: "photos/u7.jpg", read: [
    { title: "Systems and JSON", photo: "photos/u7.jpg", caption: "New Town, Kolkata — a smart city where sensors, apps and websites share data.",
      body: `<p>A <b>system</b> is many parts working together. In your capstone, data flows like this:</p>
      <div class="bx" style="text-align:center;font-weight:800">Sensor → ESP32 → Wi-Fi → Cloud → App &amp; Website</div>
      <p style="margin-top:3mm">To share data, the parts need a common format. The most popular is <b>JSON</b>:</p>
      ${CODE(["{", "  \"room\": \"7B\",", "  \"temp\": 31.5,", "  \"fan\": true", "}"], { file: "reading.json" })}
      <p style="margin-top:3mm">JSON uses <b>keys</b> (names in quotes) and <b>values</b> (text, numbers, true/false).</p>
      <h3>When something breaks</h3>
      <p>Test each link in the chain: does the sensor read? Does the ESP32 print it? Does it reach the cloud? Does the app load it? The first link that fails is where the bug is.</p>`,
      words: [["system diagram", "a drawing of parts and how data flows"], ["JSON", "a text format for sharing data"]],
      tight: true,
      know: "Most apps on your phone talk to servers using JSON thousands of times a day." },
  ]},
  /* 8 · Blueprint & Solder */
  { photo: "photos/u8.jpg", read: [
    { title: "Design docs and soldering", photo: "photos/u8.jpg", caption: "An electronics workbench with a breadboard, multimeter, power supply and parts drawers.",
      body: `<p>Engineers plan before they build. A <b>design document</b> answers:</p>
      <ul><li><b>Problem</b> and <b>users</b> — who is this for?</li><li><b>Requirements</b> sorted by <b>MoSCoW</b>: Must have, Should have, Could have, Won’t have (this time).</li><li><b>Bill of materials</b> (BOM) — every part, how many, and the cost in ₹.</li><li><b>Diagrams</b> — system diagram and circuit.</li></ul>
      <h3>Soldering: permanent connections</h3>
      <p>A breadboard is great for testing, but wires fall out. <b>Soldering</b> melts a metal alloy to join parts permanently.</p>
      <div class="bx"><b>Safety — always with an adult:</b> the iron tip is about 350 °C. Wear safety glasses, work in a ventilated space, always return the iron to its stand, and wash hands afterwards.</div>
      <p style="margin-top:3mm">A good joint is shiny and shaped like a small volcano.</p>`,
      words: [["requirement", "something the product must do"], ["BOM", "bill of materials: list of parts and costs"], ["solder", "metal melted to join electronic parts"]],
      tight: true,
      know: "The MoSCoW method was invented by a software engineer to help teams decide what to build first when time is short." },
  ]},
  /* 9 · Ship It */
  { photo: "photos/u9.jpg", read: [
    { title: "Sprints: shipping in small steps", photo: "photos/u9.jpg", caption: "Teams building and testing side by side.",
      body: `<p>Big projects fail when teams try to build everything at once. Professionals work in short <b>sprints</b> — usually 1 or 2 weeks — each ending with something that works.</p>
      <ol><li><b>Plan</b> — pick the most important tasks from your list.</li><li><b>Build</b> — each person owns a task; commit often.</li><li><b>Test</b> — with real users, using your checklist.</li><li><b>Review</b> — what went well? What will we change next sprint?</li></ol>
      <h3>Ship checklist</h3>
      <div class="two"><div class="bx">☐ Works on phone and laptop<br>☐ Alt text and contrast checked<br>☐ No passwords in the repo</div><div class="bx">☐ README explains how to use it<br>☐ All bugs logged in Issues<br>☐ Clear commit messages</div></div>`,
      words: [["sprint", "a short, fixed period of work"], ["ship", "release a working product to real users"]],
      know: "Many Indian startups release updates to their apps every week or two using sprints." },
  ]},
  /* 10 · Demo Day */
  { photo: "photos/u10.jpg", read: [
    { title: "A 2-minute demo", photo: "photos/u10.jpg", caption: "A judge watching a team’s robot run at a national competition.",
      body: `<p>On Demo Day you have <b>2 minutes</b>. Plan every second:</p>
      <table class="tbl" style="font-size:11pt"><tr><th>Time</th><th>Show</th></tr><tr><td>0:00–0:20</td><td>The problem and who has it</td></tr><tr><td>0:20–1:20</td><td>Live demo: gadget → app → website</td></tr><tr><td>1:20–1:45</td><td>One piece of code that you’re proud of</td></tr><tr><td>1:45–2:00</td><td>What users said and what’s next</td></tr></table>
      <h3 style="margin-top:4mm">Plan B</h3>
      <p>Wi-Fi fails at demos. Record a short <b>demo video</b> in advance, and keep screenshots ready.</p>
      <h3>Live changes</h3>
      <p>Judges may ask: “Make the alert trigger at 30 °C instead of 35.” Know exactly which file and line to change — and commit it.</p>`,
      words: [["demo", "a live showing of your product working"], ["backup plan", "what you do if something fails"]],
      know: "Steve Jobs used to rehearse product demos for weeks so that every click was planned." },
  ]},
  /* 11 · Level Up to Creator */
  { photo: "photos/u11.jpg", read: [
    { title: "Three Builder years", photo: "photos/u11.jpg", caption: "Hundreds of young builders at a national championship.",
      body: `<p>You have finished the <b>Builder</b> level. Look at what you can now ship:</p>
      <div class="two"><div class="bx"><b>Class 6 · Maker</b><br>HTML, CSS, apps, circuits, micro:bit</div><div class="bx"><b>Class 7 · Coder</b><br>JavaScript, Arduino C++, data</div>
      <div class="bx"><b>Class 8 · Shipper</b><br>Git, responsive design, cloud, IoT, sprints</div><div class="bx"><b>Next · Creator (Class 9–10)</b><br>full-stack design and AI products</div></div>
      <h3 style="margin-top:4mm">What makes a Shipper</h3>
      <ul><li>Your work is <b>live</b>, not just on your laptop.</li><li>Your code has a <b>history</b> in Git.</li><li>You <b>test</b> with real users and fix what they find.</li><li>You can <b>explain</b> every line, including the AI-assisted ones.</li></ul>`,
      words: [["full-stack", "building both the front (what users see) and back (servers, data)"], ["Creator", "the next Revonix level, Classes 9–10"]],
      know: "Your GitHub profile is a public record of everything you’ve shipped — a portfolio that grows with you." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
