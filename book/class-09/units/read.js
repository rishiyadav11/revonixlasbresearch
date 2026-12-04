/* Class 9 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so students read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js (and maker.js, for CODE). Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Day-One Deployer */
  { photo: "photos/u1.jpg", read: [
    { title: "Design thinking", photo: "photos/u1.jpg", caption: "Students interviewing a family in rural Gujarat. Good design starts by listening.",
      body: `<p>Most failed products are built for a problem nobody has. <b>Design thinking</b> is a method that starts with people, not technology. It has five stages:</p>
      <div class="two" style="grid-template-columns:repeat(5,1fr);font-size:10.5pt"><div class="bx"><b>Empathise</b><br>Watch and interview real users.</div><div class="bx"><b>Define</b><br>Write the real problem.</div><div class="bx"><b>Ideate</b><br>Many ideas, no judging.</div><div class="bx"><b>Prototype</b><br>Build something quick.</div><div class="bx"><b>Test</b><br>Learn from users; repeat.</div></div>
      <h3 style="margin-top:4mm">Point-of-view statement</h3>
      <div class="bx"><b>[User]</b> needs <b>[need]</b> because <b>[insight]</b>.<br><i>“A Class 6 student who takes the school bus needs to know when it will arrive because waiting in the sun makes them late and tired.”</i></div>
      <h3 style="margin-top:4mm">Interview tips</h3>
      <ul><li>Ask about past behaviour: “Tell me about the last time you…”</li><li>Ask “why?” — then ask it again.</li><li>Don’t pitch your idea. Listen.</li></ul>`,
      words: [["empathy", "understanding how someone else feels and thinks"], ["insight", "a surprising truth you learn about users"]],
      tight: true,
      know: "Design thinking was popularised by IDEO and Stanford’s d.school, and is now used by companies like Tata, Infosys and Google." },
  ]},
  /* 2 · Evidence Collector */
  { photo: "photos/u2.jpg", read: [
    { title: "From survey to decision", photo: "photos/u2.jpg", caption: "Students at a computer lab in Kolkata. Data turns opinions into evidence.",
      body: `<h3>Fair survey questions</h3>
      <div class="two"><div class="bx"><b>Biased</b><br>“Don’t you agree the canteen is too slow?”</div><div class="bx"><b>Fair</b><br>“How long do you usually wait at the canteen? 0–5 / 5–10 / 10+ min”</div></div>
      <h3 style="margin-top:4mm">Clean, then calculate</h3>
      <p>Real data is messy: “ten”, “10”, “10 min”. <b>Cleaning</b> means making every entry consistent and removing duplicates. Then use spreadsheet formulas:</p>
      ${CODE(["=SUM(B2:B41)", "=AVERAGE(B2:B41)", "=COUNTIF(C2:C41, \"Bus\")"], { file: "survey.xlsx" })}
      <h3 style="margin-top:3mm">Choose the right chart</h3>
      <ul><li><b>Bar</b> — compare groups. <b>Line</b> — change over time. <b>Pie</b> — parts of a whole (few slices only).</li></ul>`,
      words: [["bias", "a question or sample that pushes towards one answer"], ["clean data", "data made consistent and error-free"]],
      tight: true,
      know: "India’s National Sample Survey has collected household data since 1950 to guide government decisions." },
  ]},
  /* 3 · Layout Architect */
  { photo: "photos/u3.jpg", read: [
    { title: "Semantic, responsive, accessible", photo: "photos/u3.jpg", caption: "A computer lab full of learners — every one of them sees the page differently.",
      body: `<p><b>Semantic HTML</b> uses tags that describe meaning, not just looks. Screen readers, search engines and other developers all understand it better.</p>
      ${CODE(["<header> … </header>", "<nav> … </nav>", "<main>", "  <article> … </article>", "</main>", "<footer> … </footer>"])}
      <h3 style="margin-top:3mm">Layout tools</h3>
      <p><b>Flexbox</b> for one direction (a row of buttons). <b>Grid</b> for two (a page layout). <b>Media queries</b> change the layout at breakpoints, designing <b>mobile-first</b>.</p>
      <h3>Accessibility (WCAG)</h3>
      <ul><li>Text contrast at least <b>4.5 : 1</b> against its background.</li><li><b>Alt text</b> says what an image means, not “image of…”.</li><li>Everything works with a keyboard alone (Tab, Enter).</li></ul>`,
      words: [["semantic", "describing meaning"], ["mobile-first", "design for small screens, then add for larger"], ["WCAG", "the world standard for web accessibility"]],
      tight: true,
      know: "Lighthouse, built into Chrome, scores any page for accessibility in seconds — professionals aim for 90+." },
  ]},
  /* 4 · DOM Tamer */
  { photo: "photos/u4.jpg", read: [
    { title: "Rendering from data", photo: "photos/u4.jpg", caption: "A Kolkata computer lab session.",
      body: `<p>Modern apps don’t write HTML by hand for every item. They keep data in <b>arrays of objects</b> and <b>render</b> the page from it:</p>
      ${CODE(["const books = [", "  { title: \"Wings of Fire\", author: \"A.P.J. Abdul Kalam\" },", "  { title: \"Malgudi Days\", author: \"R.K. Narayan\" }", "];", "list.innerHTML = books", "  .map(b => `<li>${b.title} — ${b.author}</li>`)", "  .join(\"\");"])}
      <p style="margin-top:3mm">Change the data, render again, and the page updates. This idea — <b>UI is a function of data</b> — powers React, Svelte and every big app.</p>
      <h3>Remembering data</h3>
      <p><code>localStorage</code> saves text in the browser so it survives a refresh. Use <code>JSON.stringify</code> to save an array and <code>JSON.parse</code> to load it.</p>`,
      words: [["object", "a group of named values, like {title, author}"], ["render", "turn data into what appears on screen"]],
      tight: true,
      know: "Instagram’s web feed is built by rendering arrays of post objects, exactly like this — just much bigger." },
  ]},
  /* 5 · Code Detective */
  { photo: "photos/u5.jpg", read: [
    { title: "Reading code without AI", photo: "photos/u5.jpg", caption: "Reading code together at a workshop. Explaining it aloud shows real understanding.",
      body: `<p>Professional developers read far more code than they write. Reading well is a skill you practise — and AI can’t do it for you in an exam or an interview.</p>
      <h3>Trace tables</h3>
      <p>Write down each variable’s value after every line. Bugs appear when the table doesn’t match what you expected.</p>
      <h3>Scope</h3>
      <p>A variable made with <code>let</code> inside <code>{ }</code> only exists inside those braces. Using it outside gives a <b>ReferenceError</b>.</p>
      <h3>Code smells</h3>
      <ul><li>Names like <code>x</code>, <code>data2</code>, <code>temp</code>.</li><li>The same code copied in three places.</li><li>A function 80 lines long doing five jobs.</li></ul>
      <p><b>Refactoring</b> fixes smells without changing behaviour — test before and after to prove nothing broke.</p>`,
      words: [["scope", "where in the code a variable can be used"], ["refactor", "improve code without changing what it does"]],
      know: "Studies suggest developers spend around 60% of their time reading and understanding existing code." },
  ]},
  /* 6 · API Alchemist */
  { photo: "photos/u6.jpg", read: [
    { title: "APIs: live data from the internet", photo: "photos/u6.jpg", caption: "A NASA satellite image of haze over India. Satellite data like this is shared through APIs.",
      body: `<p>An <b>API</b> (Application Programming Interface) lets your program ask another service for data. Your app sends a <b>request</b>; the server sends a <b>response</b>, usually in JSON.</p>
      ${CODE(["async function getWeather() {", "  try {", "    status.textContent = \"Loading…\";", "    const res = await fetch(URL);", "    const data = await res.json();", "    temp.textContent = data.temperature + \"°C\";", "  } catch (err) {", "    status.textContent = \"Couldn’t load. Try again.\";", "  }", "}"])}
      <ul style="margin-top:3mm"><li><code>await</code> waits for the network without freezing the page.</li><li>Always show a <b>loading</b> state and handle <b>errors</b> — networks fail.</li><li>Never put a secret <b>API key</b> in front-end code on GitHub.</li></ul>`,
      words: [["API", "a way for programs to request data from each other"], ["request / response", "the question and the answer sent over the internet"]],
      tight: true,
      know: "India’s data.gov.in offers free open-data APIs on weather, agriculture, transport and more." },
  ]},
  /* 7 · User Whisperer */
  { photo: "photos/u7.jpg", read: [
    { title: "Testing with real users", photo: "photos/u7.jpg", caption: "A usability test: a real user tries a product while the team watches and takes notes.",
      body: `<h3>Personas from evidence</h3>
      <p>A <b>persona</b> is a realistic profile of a typical user — name, goals, frustrations — built from your interviews and survey data, not imagination.</p>
      <h3>Journey maps</h3>
      <p>Draw each step a user takes (find → open → search → book) and mark how they feel at each one. Low points are design opportunities.</p>
      <h3>Think-aloud tests</h3>
      <ol><li>Give a task: “Find a book due this week.”</li><li>Ask them to speak their thoughts as they go.</li><li>Don’t help. Write down every pause and wrong click.</li></ol>
      <h3>Rank by severity</h3>
      <table class="tbl" style="font-size:10.5pt"><tr><th>Level</th><th>Meaning</th></tr><tr><td>Critical</td><td>user cannot finish the task</td></tr><tr><td>Major</td><td>finishes, but with real difficulty</td></tr><tr><td>Minor</td><td>small annoyance</td></tr></table>`,
      words: [["persona", "a profile of a typical user, based on research"], ["think-aloud", "a test where users say their thoughts as they work"]],
      tight: true,
      know: "Fixing a problem found in a Figma prototype costs a tiny fraction of fixing it after launch." },
  ]},
  /* 8 · Component Crafter */
  { photo: "photos/u8.jpg", read: [
    { title: "Components: building with bricks", photo: "photos/u8.jpg", caption: "Small, standard pieces combine into anything — that’s the idea behind components.",
      body: `<p>Big apps like YouTube are built from small reusable pieces called <b>components</b>: a VideoCard, a LikeButton, a SearchBar. Each one is written once and reused hundreds of times.</p>
      <div class="two"><div class="bx"><b>Props</b><br>Data passed <i>into</i> a component from outside: <code>&lt;Card title="Delhi" temp={31} /&gt;</code></div><div class="bx"><b>State</b><br>Data a component owns that can change: whether a button is liked.</div></div>
      <h3 style="margin-top:4mm">Rules of thumb</h3>
      <ul><li>If you copy-paste a piece of UI, it should be a component.</li><li>Keep state in <b>one place</b> — the nearest parent that needs it.</li><li>Render lists with <code>{#each}</code> (Svelte) or <code>.map()</code>.</li><li>Show different things with conditions: loading, empty, error, success.</li></ul>`,
      words: [["component", "a reusable piece of interface"], ["props", "inputs passed into a component"], ["state", "data that changes over time"]],
      know: "Design systems like Google’s Material Design have hundreds of ready-made components used by thousands of apps." },
  ]},
  /* 9 · Full-Stack Builder */
  { photo: "photos/u9.jpg", read: [
    { title: "Databases, sign-in and safety", photo: "photos/u9.jpg", caption: "Servers in a data centre. The “back end” of an app lives here.",
      body: `<p>A <b>full-stack</b> app has a <b>front end</b> (what users see) and a <b>back end</b> (a server and <b>database</b> that store everyone’s data).</p>
      <h3>Tables and CRUD</h3>
      <p>A database table has <b>columns</b> (fields) and <b>rows</b> (records). Almost every app does four things — <b>CRUD</b>: <b>C</b>reate, <b>R</b>ead, <b>U</b>pdate, <b>D</b>elete.</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th>id</th><th>user_id</th><th>title</th><th>done</th></tr><tr><td>1</td><td>a7f…</td><td>Finish maths</td><td>false</td></tr></table>
      <h3 style="margin-top:3mm">Authentication and rules</h3>
      <p><b>Sign-in</b> proves who a user is. <b>Row-level security</b> rules make sure each user can only read and change <i>their own</i> rows. Without rules, anyone could read everyone’s data.</p>
      <h3>Scrum-lite</h3>
      <p>Teams plan short sprints, track tasks as GitHub Issues, and meet for 5 minutes each session: <i>done, doing, blocked?</i></p>`,
      words: [["database", "organised storage for an app’s data"], ["CRUD", "create, read, update, delete"], ["authentication", "proving who a user is"]],
      tight: true,
      know: "India’s DPDP Act requires apps to protect personal data — and to get a parent’s consent for users under 18." },
  ]},
  /* 10 · Ship It */
  { photo: "photos/u10.jpg", read: [
    { title: "Launch-ready", photo: "photos/u10.jpg", caption: "A student testing a build at an innovation hub in Kolkata.",
      body: `<h3>Launch checklist</h3>
      <div class="two"><div class="bx">☐ Tested on 3 real phones and 1 laptop<br>☐ Lighthouse accessibility 90+<br>☐ Loading, empty and error states<br>☐ No secret keys in the repo</div><div class="bx">☐ README: what, why, how to run<br>☐ Privacy note: what data you store<br>☐ All critical bugs fixed<br>☐ Live URL works</div></div>
      <h3 style="margin-top:4mm">The Demo Day pitch</h3>
      <ol><li><b>User and problem</b> — with one quote from your research.</li><li><b>Live demo</b> — the main task, start to finish.</li><li><b>Evidence</b> — what testing showed and what you changed.</li><li><b>Next</b> — what you’d build with more time.</li></ol>
      <h3>Answering questions calmly</h3>
      <p>Pause. Repeat the question. Answer honestly — “We didn’t test that yet” is a fine answer.</p>`,
      words: [["launch", "making a product available to real users"], ["README", "the document that explains a project"]],
      know: "Many startups launch with a “minimum viable product” — the smallest version that solves the core problem." },
  ]},
  /* 11 · Case Study */
  { photo: "photos/u11.jpg", read: [
    { title: "Writing a case study", photo: "photos/u11.jpg", caption: "A student receiving a certificate at a coding event.",
      body: `<p>A <b>case study</b> tells the story of one project — not just the final screen, but <b>how you got there</b>. Designers and developers use them to get internships and jobs.</p>
      <ol><li><b>Overview</b> — one line: what, for whom, your role.</li><li><b>Problem</b> — research evidence (quotes, data).</li><li><b>Process</b> — sketches, wireframes, tests, what failed.</li><li><b>Solution</b> — screenshots and the key feature.</li><li><b>Results</b> — test findings, numbers, feedback.</li><li><b>Reflection</b> — what you’d do differently.</li></ol>
      <h3>Next year: Class 10 AI Product Builder</h3>
      <p>You will design and build products that <b>use AI</b> inside them — responsibly, with evaluation and safety built in.</p>`,
      words: [["case study", "a story of a project from problem to result"], ["reflection", "honest thinking about what worked and what didn’t"]],
      know: "Recruiters often spend under a minute on a portfolio — a clear overview line at the top matters most." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
