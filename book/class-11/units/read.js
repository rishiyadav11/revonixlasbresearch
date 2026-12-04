/* Class 11 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so students read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js. Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Studio Onboarding */
  { photo: "photos/u1.jpg", read: [
    { title: "How a studio works", photo: "photos/u1.jpg", caption: "A coworking studio in Bengaluru. Agencies build websites and apps for clients.",
      body: `<p>A <b>digital studio</b> (or agency) builds websites, apps and designs for <b>clients</b> who pay for them. Revonix Studio is a supervised student studio: <b>Revonix signs every contract</b> and an adult <b>Studio Lead</b> owns all client contact.</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th>Role</th><th>Job</th></tr><tr><td>Studio Lead (adult)</td><td>contracts, client contact, safeguarding, final review</td></tr><tr><td>Project Manager</td><td>plan, track, status updates, risks</td></tr><tr><td>Designer</td><td>research, wireframes, visual design</td></tr><tr><td>Developer</td><td>build, test, deploy</td></tr><tr><td>QA</td><td>test cases, bug reports, sign-off</td></tr></table>
      <h3 style="margin-top:3mm">The PR workflow</h3>
      <p>Nobody pushes straight to <code>main</code>. Work on a branch → open a <b>pull request</b> → a teammate reviews → fix → merge. Every change is checked by a second pair of eyes.</p>
      <h3>Hours log</h3>
      <p>Write down real time spent, honestly, every session. Clients are billed from it, and it teaches you how long work really takes.</p>`,
      words: [["client", "the person or organisation paying for the work"], ["Studio Lead", "the adult responsible for the studio and its clients"]],
      tight: true },
  ]},
  /* 2 · Template Smith */
  { photo: "photos/u2.jpg", read: [
    { title: "Reusable starter kits", photo: "photos/u2.jpg", caption: "A founder presenting at a coworking space. Studios reuse proven parts to move fast.",
      body: `<p>Studios don’t start every site from zero. They keep a <b>starter kit</b>: a tested template with layout, components, accessibility and speed already handled.</p>
      <h3>Separate content from layout</h3>
      <p>Put text, images and prices in a content file (Markdown or JSON). The layout reads from it. Then a client’s change is a content edit, not a code change.</p>
      <h3>Audit before you ship</h3>
      <ul><li><b>Lighthouse</b>: performance, accessibility, SEO — aim for 90+.</li><li>Images compressed (WebP), fonts limited, no unused code.</li></ul>
      <h3>Open-source licences</h3>
      <p>Free code still has rules. <b>MIT</b> lets you reuse with credit. <b>GPL</b> requires sharing your changes. Fonts and images have licences too. Keep a <code>CREDITS.md</code> listing everything you reused.</p>`,
      words: [["template", "a reusable starting point"], ["licence", "the legal rules for reusing someone’s work"]],
      know: "Most professional websites are built from open-source parts — honouring their licences is a basic professional duty." },
  ]},
  /* 3 · Client Craft */
  { photo: "photos/u3.jpg", read: [
    { title: "From fuzzy wish to clear proposal", photo: "photos/u3.jpg", caption: "A bookshop owner in Kolkata — exactly the kind of small client a student studio might serve.",
      body: `<p>Clients rarely know exactly what they need. <i>“I want a website”</i> could mean one page or a full online shop. Your job is to make it clear.</p>
      <h3>1. Discovery call</h3>
      <p>Ask about goals, customers, what exists now, deadline and budget. Listen far more than you talk.</p>
      <h3>2. Scope: in and out</h3>
      <div class="two"><div class="bx"><b>In scope</b><br>5-page site, contact form, Google Maps, mobile-friendly.</div><div class="bx"><b>Out of scope</b><br>Online payments, logo design, writing all the text.</div></div>
      <h3 style="margin-top:4mm">3. Estimate</h3>
      <p>Break work into small tasks (a <b>work breakdown</b>), estimate each in hours, then add <b>20–30% buffer</b> — things always take longer.</p>
      <h3>4. Proposal</h3>
      <p>Problem, solution, scope, timeline, price (within Studio bands), and what the client must provide.</p>`,
      words: [["scope", "exactly what will and won’t be delivered"], ["estimate", "a careful prediction of time and cost"], ["scope creep", "extra work added without agreement"]],
      tight: true },
  ]},
  /* 4 · Discovery Pro */
  { photo: "photos/u4.jpg", read: [
    { title: "Discovery, IA and wireframes", photo: "photos/u4.jpg", caption: "Sketching wireframes — fast, cheap and easy to change.",
      body: `<h3>Team charter</h3>
      <p>Before client work, the team agrees: roles, meeting times, how decisions are made, how to raise problems, and what happens if someone misses work.</p>
      <h3>Information architecture (IA)</h3>
      <p>IA is how content is organised so people can find it. Draw a <b>sitemap</b>: Home → About, Services, Gallery, Contact. Use the words <i>customers</i> use, not the client’s internal jargon.</p>
      <h3>Wireframes for content</h3>
      <p>Wireframe with <b>real content</b> where possible. Lorem ipsum hides problems: the real “About” text might be 5 times longer.</p>
      <h3>Handling feedback</h3>
      <ul><li>Ask “what problem does this change solve?”</li><li>Write every request down and confirm it in writing.</li><li>New requests outside scope → the Studio Lead discusses a change.</li></ul>`,
      words: [["IA", "information architecture: how content is organised"], ["sitemap", "a map of all pages and how they connect"]] },
  ]},
  /* 5 · Sprint Keeper */
  { photo: "photos/u5.jpg", read: [
    { title: "Sprints, contracts and IP", photo: "photos/u5.jpg", caption: "A kanban board: To do, Doing, Done.",
      body: `<h3>Plan around exams</h3>
      <p>Studio work must never hurt your studies. Plan <b>lighter sprints</b> during exams, tell the Studio Lead early, and never promise dates you can’t keep.</p>
      <h3>Working async</h3>
      <p>Not everyone works at the same time. Good <b>handoffs</b> say: what I did, where it is, what’s next, what’s blocked.</p>
      <h3>Contracts and minors</h3>
      <p>In India, a contract signed by someone under 18 is generally <b>not legally enforceable</b>. That’s why Revonix — an adult organisation — signs every client contract, not students.</p>
      <h3>Intellectual property (IP)</h3>
      <p><b>IP</b> is ownership of creative work: code, designs, text. A contract usually <b>assigns</b> IP to the client after payment. Know what you can show in your portfolio — and get permission.</p>
      <h3>Estimate vs actual</h3>
      <p>Compare your estimates with your hours log. Most beginners underestimate by 50% or more. Use the difference to estimate better next time.</p>`,
      words: [["handoff", "passing work to a teammate with clear notes"], ["IP", "intellectual property: who owns creative work"]],
      tight: true },
  ]},
  /* 6 · QA Guardian */
  { photo: "photos/u6.jpg", read: [
    { title: "Quality you can prove", photo: "photos/u6.jpg", caption: "Two developers reviewing work together before it reaches the client.",
      body: `<p><b>Quality Assurance</b> (QA) means proving the product works — not just hoping. Write <b>test cases</b> before testing:</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th>ID</th><th>Steps</th><th>Expected</th><th>Result</th></tr><tr><td>TC-04</td><td>Submit contact form with empty email</td><td>Error: “Please enter your email”</td><td>Pass / Fail</td></tr></table>
      <h3 style="margin-top:3mm">A good bug report</h3>
      <ul><li><b>Title</b>: “Menu doesn’t open on iPhone Safari”</li><li><b>Steps</b> to reproduce, <b>expected</b> vs <b>actual</b></li><li><b>Device</b>, browser, screenshot, and <b>severity</b></li></ul>
      <h3>Test on real devices</h3>
      <p>Emulators miss real problems. Test on at least one cheap Android phone — that’s what most Indian users have.</p>
      <h3>Client demo</h3>
      <p>Show progress, not perfection. Agree what feedback is in scope before the demo.</p>`,
      words: [["QA", "quality assurance: proving the product works"], ["test case", "steps with an expected result"], ["severity", "how serious a bug is"]],
      tight: true },
  ]},
  /* 7 · Shipped & Handed Over */
  { photo: "photos/u7.jpg", read: [
    { title: "Launch, handover, case study", photo: "photos/u7.jpg", caption: "A workspace café — where many small businesses and freelancers work.",
      body: `<h3>UAT: the client’s test</h3>
      <p><b>User Acceptance Testing</b> is when the client checks the product against the agreed scope and signs off. No sign-off, no launch.</p>
      <h3>Launch checklist</h3>
      <p>Domain connected · HTTPS working · forms deliver · analytics privacy-friendly · backups made · 404 page · tested on phones.</p>
      <h3>Handover pack</h3>
      <ul><li>How to edit content (with screenshots).</li><li>Where it’s hosted and who has the logins (given to the client directly, via the Studio Lead).</li><li>Licences, credits and a support contact.</li></ul>
      <h3>Testimonials — ethically</h3>
      <p>Ask the client for honest words; never write it for them or edit their meaning. Get written permission to quote them.</p>
      <h3>Case study</h3>
      <p>Problem → process → solution → result → reflection, with the client’s permission.</p>`,
      words: [["UAT", "user acceptance testing by the client"], ["handover", "giving the client everything needed to run the product"]] },
  ]},
  /* 8 · User Whisperer */
  { photo: "photos/u8.jpg", read: [
    { title: "30 problem interviews", photo: "photos/u8.jpg", caption: "A shopkeeper in an Indian market. Founders learn most by talking to people like him.",
      body: `<p>Now you test <b>your own</b> idea. Most startups fail because they build something nobody needs. Before building, talk to <b>30 people</b> who might have the problem.</p>
      <h3>Write hypotheses first</h3>
      <div class="bx">We believe <b>small shop owners</b> struggle to <b>track credit (udhaar) given to customers</b>, because <b>they use paper notebooks that get lost</b>.</div>
      <h3 style="margin-top:4mm">Ask about the past, not the future</h3>
      <div class="two"><div class="bx"><b>Weak</b><br>“Would you use an app for this?” (Everyone says yes to be polite.)</div><div class="bx"><b>Strong</b><br>“Tell me about the last time a customer didn’t pay you back. What did you do?”</div></div>
      <h3 style="margin-top:4mm">Find patterns</h3>
      <p>Log every interview. After 30, count: how many have the problem? How painful? What do they do now? If fewer than 1 in 3 care, change the idea.</p>`,
      words: [["hypothesis", "a belief you will test with evidence"], ["problem interview", "a conversation to learn about someone’s real problems"]],
      know: "The book “The Mom Test” by Rob Fitzpatrick teaches how to ask questions that even your mother can’t lie to you about." },
  ]},
  /* 9 · Smoke Tester */
  { photo: "photos/u9.jpg", read: [
    { title: "Testing demand before building", photo: "photos/u9.jpg", caption: "Testing ideas on a phone. A smoke test measures real behaviour, not opinions.",
      body: `<h3>Business Model Canvas</h3>
      <p>A one-page map of how a business works: customer segments, value proposition, channels, customer relationships, revenue, key activities, resources, partners and costs. Tag every box: <b>evidence</b> (from interviews) or <b>assumption</b> (a guess to test).</p>
      <h3>The smoke test</h3>
      <p>Build a simple <b>landing page</b> describing the product as if it exists, with a “Join the waitlist” button. Share it with your target users. Count who signs up — that’s real behaviour.</p>
      <h3>Read the funnel</h3>
      <div class="bx" style="text-align:center;font-weight:800">200 visited → 60 scrolled → 18 clicked → 12 signed up = 6% conversion</div>
      <p style="margin-top:3mm">Be honest: say clearly it’s an early test, don’t take money, and only collect an email with consent.</p>`,
      words: [["smoke test", "testing demand before building the product"], ["conversion", "the percentage who take the action you want"], ["funnel", "the steps users go through, with drop-off at each"]] },
  ]},
  /* 10 · Demo Day */
  { photo: "photos/u10.jpg", read: [
    { title: "Pitching with evidence", photo: "photos/u10.jpg", caption: "Young founders pitching at a social-good hackathon in Goa.",
      body: `<p>A pitch deck is not a list of features. It’s an argument backed by <b>evidence</b>:</p>
      <ol><li><b>Problem</b> — with a real interview quote.</li><li><b>Who</b> has it, and how many.</li><li><b>Solution</b> and a demo.</li><li><b>Evidence</b> — 30 interviews, smoke-test numbers.</li><li><b>Competition</b> — on a strategy canvas.</li><li><b>Team</b> and <b>next steps</b>.</li></ol>
      <h3>Blue Ocean thinking</h3>
      <p>The <b>ERRC grid</b> asks what to <b>E</b>liminate, <b>R</b>educe, <b>R</b>aise and <b>C</b>reate compared to competitors — so you stand apart instead of copying.</p>
      <h3>Pitch video</h3>
      <p>Two minutes, captioned (many watch on mute), with a clear ask at the end.</p>`,
      words: [["pitch deck", "slides that make the case for your idea"], ["strategy canvas", "a chart comparing you and competitors on key factors"]],
      know: "Many winning pitches at events like the SBI Youth Ideathon lead with a single powerful user story." },
  ]},
  /* 11 · Portfolio & Team */
  { photo: "photos/u11.jpg", read: [
    { title: "A portfolio strangers trust", photo: "photos/u11.jpg", caption: "A team meeting. Next year you choose who builds beside you.",
      body: `<p>A recruiter, client or college may spend <b>two minutes</b> on your portfolio. Make those minutes count:</p>
      <ul><li>One line at the top: who you are and what you do.</li><li>3 best projects, each with role, problem, process and result.</li><li>Evidence: live links, numbers, client quotes (with permission).</li></ul>
      <h3>Check permissions and redact</h3>
      <p>Client work may be confidential. Get written permission, and <b>redact</b> (hide) names, phone numbers and private data in screenshots.</p>
      <h3>Choosing a Class 12 team</h3>
      <p>Pick people who <b>complete work</b>, communicate when stuck, and have <b>different skills</b> from you — not just your best friends.</p>`,
      words: [["redact", "hide private information before sharing"], ["co-founder", "someone who starts a venture with you"]],
      know: "Many successful Indian startups were founded by teams who first worked together on college or school projects." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
