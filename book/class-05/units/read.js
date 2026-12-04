/* Class 5 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js. Photo credits are in photos/credits.js and on the copyright page. */

const READ = [
  /* 1 · The Inventor's Mindset */
  { photo: "photos/u1.jpg", read: [
    { title: "How inventors think", photo: "photos/u1.jpg", caption: "Students testing a robot cat they built themselves.",
      body: `<p>An <b>inventor</b> is someone who sees a problem and makes something new to solve it. Inventors do not start by building. They follow a cycle:</p>
      <div class="two" style="grid-template-columns:repeat(5,1fr);font-size:10.5pt"><div class="bx"><b>Ask</b><br>What is the problem? Who has it?</div><div class="bx"><b>Imagine</b><br>Think of many ideas.</div><div class="bx"><b>Plan</b><br>Draw it. Pick the best idea.</div><div class="bx"><b>Create</b><br>Build a first version.</div><div class="bx"><b>Improve</b><br>Test it and make it better.</div></div>
      <h3 style="margin-top:4mm">Flowcharts</h3>
      <p>A <b>flowchart</b> is a drawing of a plan. Each shape means something:</p>
      <ul><li><b>Oval</b> — start or end.</li><li><b>Rectangle</b> — an action: “fill the bottle”.</li><li><b>Diamond</b> — a yes/no question: “Is the bottle full?” Two arrows come out: <b>yes</b> and <b>no</b>.</li></ul>
      <p>Arrows show the order. If a <b>no</b> arrow goes back up, you have drawn a loop!</p>`,
      words: [["flowchart", "a drawing of steps using shapes and arrows"], ["decision", "a yes/no question in a flowchart"]],
      know: "India has over 10,000 Atal Tinkering Labs in schools, where students build inventions with sensors, motors and 3D printers." },
  ]},
  /* 2 · Inventor Camp: Beat the Heat */
  { photo: "photos/u2.jpg", read: [
    { title: "Prototypes and variables", photo: "photos/u2.jpg", caption: "A myna drinking from a clay pot of water. Small ideas can solve summer problems.",
      body: `<p>Summer in India is hot, and water is precious. Inventors ask: <i>How can we help people save water, or help birds and animals stay cool?</i></p>
      <h3>Paper prototypes</h3>
      <p>A <b>prototype</b> is a quick, rough version of an idea — made from paper, cardboard or clay — so you can test it before you spend time building the real thing. If it fails, that’s fine: you learned something cheaply.</p>
      <h3>Meet variables</h3>
      <p>A <b>variable</b> is a box with a name that holds a value that can change. In a water-saving game you might have:</p>
      <div class="two"><div class="bx"><b>water</b> = 100<br>goes down each time a tap drips.</div><div class="bx"><b>saved</b> = 0<br>goes up each time the player fixes a tap.</div></div>
      <p style="margin-top:3mm"><span class="blk">set water to 100</span> gives a starting value. <span class="blk">change water by -1</span> makes it go down.</p>`,
      words: [["prototype", "a quick test version of an invention"], ["variable", "a named box that stores a changing value"]],
      know: "A dripping tap can waste more than 20 litres of water a day — enough for a family’s drinking water." },
  ]},
  /* 3 · Game State */
  { photo: "photos/u3.jpg", read: [
    { title: "Game state: what the game remembers", photo: "photos/u3.jpg", caption: "School students in Bengaluru learning to code.",
      body: `<p>At any moment, a game must remember many things: your <b>score</b>, how many <b>lives</b> you have, how much <b>time</b> is left, and which <b>screen</b> you are on. All of this together is called the <b>game state</b>.</p>
      <table class="tbl" style="font-size:11pt"><tr><th>Variable</th><th>Starts at</th><th>Changes when…</th></tr><tr><td>score</td><td>0</td><td>you pick up litter (+1)</td></tr><tr><td>lives</td><td>3</td><td>you touch a hazard (−1)</td></tr><tr><td>time</td><td>60</td><td>every second (−1)</td></tr></table>
      <p style="margin-top:3mm"><b>Game over?</b> Check the state with <b>or</b>:</p>
      <div class="bx">${STACK([["c:if lives = 0 or time = 0 then", ["broadcast game over", "stop all"]]])}</div>
      <p style="margin-top:3mm">Add a <b>start screen</b> and an <b>end screen</b>, and <b>reset</b> every variable when a new game starts.</p>`,
      words: [["game state", "everything the game remembers right now"], ["reset", "set back to the starting value"]],
      tight: true,
      know: "Old arcade games could only store a few hundred numbers — modern games track millions of values each second." },
  ]},
  /* 4 · Messages & Levels */
  { photo: "photos/u4.jpg", read: [
    { title: "Messages and custom blocks", photo: "photos/u4.jpg", caption: "An Atal Tinkering Lab at a school in Hyderabad.",
      body: `<p>In a school, the principal can make an announcement and every class hears it. In Scratch, any sprite can make an announcement too. This is a <b>broadcast</b>.</p>
      <div class="two"><div class="bx"><span class="blk">broadcast level 2</span><br>sends the message to everyone.</div><div class="bx"><span class="blk hat">when I receive level 2</span><br>scripts that start when the message arrives.</div></div>
      <p style="margin-top:3mm">When the player reaches the flag, broadcast <b>level 2</b>. The backdrop changes, enemies move faster, and the player goes back to the start — each sprite handles its own job.</p>
      <h3>Make your own block</h3>
      <p>If you use the same group of blocks again and again, wrap them in a <b>custom block</b> (My Blocks). Give it a name like <span class="blk">jump</span>. You can also give it an <b>input</b>: <span class="blk">jump (height)</span> — so <span class="blk">jump 10</span> and <span class="blk">jump 20</span> do different jumps.</p>`,
      words: [["broadcast", "a message sent to all sprites"], ["custom block", "your own block made from other blocks"], ["input", "a value you pass into a block"]],
      tight: true,
      know: "Professional programmers call custom blocks “functions”. Big apps are built from thousands of them." },
  ]},
  /* 5 · Data Stories */
  { photo: "photos/u5.jpg", read: [
    { title: "Telling true stories with data", photo: "photos/u5.jpg", caption: "Each bar is one year of Indian Ocean temperature, from 1851 (left) to 2020 (right). Blue is cooler, red is warmer.",
      body: `<p><b>Data</b> means facts and numbers we collect. A chart turns data into a picture so we can see a story at a glance — like the chart above, which shows the ocean getting warmer.</p>
      <h3>Collecting data</h3>
      <ul><li>Ask a clear <b>survey question</b> with set choices: “How do you come to school? Walk / Bus / Cycle / Car.”</li><li>Count answers with <b>tally marks</b>: |||| is 4, and a line across makes 5.</li><li>Draw a <b>bar chart</b>: one bar for each choice; taller bar = more people.</li></ul>
      <h3>Charts that trick us</h3>
      <p>A chart can be true but misleading. Watch out for:</p>
      <ul><li>A scale that does not start at 0, making small differences look huge.</li><li>Missing labels, so you can’t tell what is being counted.</li><li>Asking only a few people, then saying “everyone”.</li></ul>`,
      words: [["data", "facts and numbers we collect"], ["survey", "asking many people the same question"], ["misleading", "true-looking but giving the wrong idea"]],
      know: "India’s census counts every person in the country — more than 1.4 billion people — and is one of the biggest data projects on Earth." },
  ]},
  /* 6 · Rules vs Learning */
  { photo: "photos/u6.jpg", read: [
    { title: "Rule bots and learning bots", photo: "photos/u6.jpg", caption: "Diwali diyas. Our festival helper bot answers questions about festivals.",
      body: `<p>A <b>chatbot</b> is a program you can talk to by typing. There are two ways to build one:</p>
      <div class="two"><div class="bx"><b>Rule-based bot</b><br>We write every rule: <i>if the message contains “Diwali”, say “Diwali is the festival of lights!”</i><br><br>✔ Easy to understand<br>✘ Breaks when people type something we didn’t expect, like “deepavali” or a spelling mistake.</div>
      <div class="bx"><b>Learning bot</b><br>We give many example messages for each <b>label</b> (greeting, food, date) and the model learns the pattern.<br><br>✔ Handles new ways of asking<br>✘ Can be wrong, and it is harder to see why.</div></div>
      <h3 style="margin-top:4mm">Keeping chatbots safe</h3>
      <ul><li>A chatbot is not a person, even if it sounds friendly.</li><li>Never share your name, address, school or passwords with a bot.</li><li>Check important answers with a trusted adult or book.</li></ul>`,
      words: [["chatbot", "a program you can chat with"], ["label", "the group an example belongs to"]],
      know: "The first chatbot, ELIZA, was made in 1966 and used only simple rules — yet some people thought it really understood them." },
  ]},
  /* 7 · AI-Powered Games */
  { photo: "photos/u7.jpg", read: [
    { title: "Games you control with your body", photo: "photos/u7.jpg", caption: "Students in Kolkata using gestures. A camera and AI can turn movements into game controls.",
      body: `<p>Most games use a keyboard or mouse. But a game can also use <b>sensors</b>: a camera can see movement, and a microphone can hear sound.</p>
      <ul><li><b>Video motion</b> — wave your hand to hit a ball.</li><li><b>Loudness</b> — clap or shout to make a sprite jump.</li><li><b>Gesture model</b> — train an AI with photos of your hand <i>open</i>, <i>closed</i> and <i>pointing</i>, then use them as controls.</li></ul>
      <h3>Confidence</h3>
      <p>When an AI model guesses, it also says how <b>sure</b> it is — its <b>confidence</b>, from 0% to 100%. A smart game only acts when the model is sure enough:</p>
      <div class="bx">${STACK([["c:if label = open hand and confidence > 80 then", ["jump"]]])}</div>
      <h3>Games for everyone</h3>
      <p>Body controls can help players who cannot use a keyboard. Designing so <b>everyone</b> can play is called <b>accessibility</b>.</p>`,
      words: [["sensor", "a part that detects light, sound, movement or touch"], ["confidence", "how sure the AI is about its guess"], ["accessibility", "designing so everyone can use it"]],
      tight: true,
      know: "Some phones let people with limited movement control them just by moving their face or eyes." },
  ]},
  /* 8 · Bias Detective */
  { photo: "photos/u8.jpg", read: [
    { title: "When AI is unfair: bias", photo: "photos/u8.jpg", caption: "Students in Goa. Good data includes everyone, not just some people.",
      body: `<p>An AI learns only from the examples it is given. If those examples leave some people or things out, the AI will be worse at them. This is called <b>bias</b>.</p>
      <p><b>Example:</b> a team trains a “hand raised” detector using photos of only their own class, all taken in a bright room. It works for them — but fails for people with different skin tones, in a dim room, or wearing bangles.</p>
      <h3>How a bias detective works</h3>
      <ol><li><b>Test</b> the model on many different kinds of examples.</li><li><b>Measure</b>: out of 10 tries for each group, how many are right?</li><li><b>Fix</b> the data: add more varied, balanced examples.</li><li><b>Measure again</b> and compare before and after.</li></ol>`,
      words: [["bias", "unfairness caused by unbalanced data"], ["balanced", "every group has enough examples"]] },
    { title: "Fake media and my data",
      body: `<h3>Deepfakes</h3>
      <p>AI can now make photos, voices and videos of things that never happened. These are called <b>deepfakes</b>. Before you believe or share something surprising, ask:</p>
      <ul><li><b>Who</b> made this, and where did it first appear?</li><li>Does anything look strange — hands, eyes, shadows, lips not matching the voice?</li><li>Do trusted news sources say the same thing?</li><li>If unsure: <b>don’t share</b>, and ask an adult.</li></ul>
      <h3>My data belongs to me</h3>
      <p>Your photos, voice, name and location are <b>your data</b>. Apps and websites may collect it. You have the right to say no.</p>
      <div class="two"><div class="bx"><b>Safe to share</b><br>Your first name in class, your drawings with permission.</div><div class="bx"><b>Keep private</b><br>Full name, address, phone, school, passwords, face photos online.</div></div>`,
      words: [["deepfake", "a fake photo, voice or video made with AI"], ["privacy", "keeping your personal data safe"]],
      know: "India’s Digital Personal Data Protection Act (2023) says companies need permission from a parent before collecting a child’s data." },
  ]},
  /* 9 · Community Capstone */
  { photo: "photos/u9.jpg", read: [
    { title: "Solving a real problem", photo: "photos/u9.jpg", caption: "Students cleaning up their campus — a real community problem.",
      body: `<p>Your capstone is a team invention that helps people in your school or neighbourhood: waste, water, traffic, lost books, lonely grandparents… The best problems are ones you can <b>see</b> and <b>talk to</b> the people affected.</p>
      <h3>Interview first</h3>
      <p>Before building, talk to 3–5 people who have the problem. Ask open questions: <i>“What is hardest about…?”</i> Listen more than you talk.</p>
      <h3>Write a problem statement</h3>
      <div class="bx"><b>[Who]</b> needs a way to <b>[do what]</b> because <b>[why]</b>.<br><i>Example: Class 1 children need a way to find the right bin because they mix wet and dry waste.</i></div>
      <h3>Think about ethics</h3>
      <p>Ask: <b>Who could be harmed?</b> Does it collect anyone’s data? Is it fair for people who are different from us? Good inventors build things that help — and never hurt.</p>`,
      words: [["problem statement", "one sentence saying who has a problem and why"], ["ethics", "thinking about right and wrong"]],
      know: "Many of India’s best student inventions — like low-cost water filters — began with a child interviewing their own neighbours." },
  ]},
  /* 10 · Pitch at the Expo */
  { photo: "photos/u10.jpg", read: [
    { title: "Pitching your invention", photo: "photos/u10.jpg", caption: "Students explaining a model they built together.",
      body: `<p>A <b>pitch</b> is a short talk that makes people understand — and believe in — your idea. At the Revonix Expo you get <b>3 minutes</b>.</p>
      <table class="tbl" style="font-size:11pt"><tr><th>Part</th><th>Time</th><th>What to say</th></tr><tr><td>Hook</td><td>20 s</td><td>A surprising fact or question.</td></tr><tr><td>Problem</td><td>30 s</td><td>Who has it? What did your interviews show?</td></tr><tr><td>Solution</td><td>40 s</td><td>What you built, in one sentence.</td></tr><tr><td>Demo</td><td>60 s</td><td>Show it working live.</td></tr><tr><td>Ask</td><td>30 s</td><td>What you need next, and thank you.</td></tr></table>
      <h3 style="margin-top:4mm">Tips</h3>
      <ul><li>Practise with a timer. Every team member speaks.</li><li>Have a backup video in case the live demo fails.</li><li>When asked a question you can’t answer, say: “Good question — we haven’t tested that yet.”</li></ul>`,
      words: [["pitch", "a short talk to explain and sell an idea"], ["demo", "showing your invention working"]],
      know: "Shark Tank India judges often decide in the first 30 seconds whether a pitch is interesting — so the hook matters!" },
  ]},
  /* 11 · Graduation & Next Level */
  { photo: "photos/u11.jpg", read: [
    { title: "Explorer graduation", photo: "photos/u11.jpg", caption: "Every Explorer is ready to become a Builder.",
      body: `<p>Three years ago, in Class 3, you told a robot which way to move. Now you build games, train AI models and pitch inventions. Look how far you’ve come:</p>
      <div class="two"><div class="bx"><b>Class 3 · Story Explorers</b><br>sequences, events, loops, stories</div><div class="bx"><b>Class 4 · Game Builders</b><br>coordinates, if–then, variables, debugging</div>
      <div class="bx"><b>Class 5 · Young Inventors</b><br>flowcharts, game state, messages, data, AI, ethics</div><div class="bx"><b>Next · Builder (Class 6–8)</b><br>websites, apps, gadgets and real code</div></div>
      <h3 style="margin-top:4mm">Your portfolio</h3>
      <p>A <b>portfolio</b> is a collection of your best work. Pick 3 projects you are proud of and write one line for each: what it does, and what you learned making it.</p>`,
      words: [["portfolio", "a collection of your best work"], ["graduate", "finish one level and move to the next"]],
      know: "In Class 6 you will start writing real code — HTML, CSS and Python — the same languages used by professional developers." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
