/* Class 3 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js. Photo credits are in photos/credits.json and on the copyright page. */

const READ = [
  /* 1 · Hello, Computer! */
  { photo: "photos/u1.jpg", read: [
    { title: "What is a computer?", photo: "photos/u1.jpg", caption: "A child typing on a keyboard. The keyboard is an input device.",
      body: `<p>A <b>computer</b> is a machine that <b>follows instructions</b>. It can add numbers, show pictures, play songs and run games — but only because a person has told it, step by step, what to do.</p>
      <p>Every computer works in three steps:</p>
      <div class="two"><div class="bx"><b>1. Input</b><br>We give the computer something: we press a key, click the mouse, touch the screen or speak.</div>
      <div class="bx"><b>2. Process → 3. Output</b><br>The computer follows its instructions and then shows us an answer on the screen, or plays a sound.</div></div>`,
      words: [["input", "what goes into a computer (keyboard, mouse, touch)"], ["output", "what comes out (screen, speaker, printer)"]],
      know: "Your mobile phone, an ATM and even a traffic signal have a small computer inside them." },
    { title: "Instructions, steps and bugs",
      body: `<p>A list of exact steps to finish a job is called an <b>algorithm</b>. You already use algorithms every day! Brushing your teeth is one:</p>
      <ol><li>Wet the brush.</li><li>Put toothpaste on it.</li><li>Brush up and down for two minutes.</li><li>Rinse your mouth.</li></ol>
      <p>If we change the order — rinse first, then put toothpaste — the job goes wrong. <b>Order matters.</b></p>
      <p>A mistake in instructions is called a <b>bug</b>. Finding and fixing it is called <b>debugging</b>. Every coder, even an expert, makes bugs. Good coders are good at finding them.</p>
      <h3>Talking to a robot</h3>
      <p>A robot does not guess. If you say “go to the door”, it does not know how. You must say: <b>forward, forward, turn right, forward</b>. In this book we write these steps with arrow cards: ↑ → ↓ ←.</p>`,
      words: [["algorithm", "a list of steps in the right order"], ["bug", "a mistake in the steps"], ["debug", "find and fix the mistake"]],
      know: "The word “bug” became famous in 1947, when a real moth got stuck inside a big computer and stopped it working." },
  ]},
  /* 2 · Picture Stories Camp */
  { photo: "photos/u2.jpg", read: [
    { title: "Pictures that tell a story", photo: "photos/u2.jpg", caption: "Children’s watercolour paintings. Colours can show feelings and time of day.",
      body: `<p>Long before writing, people told stories with <b>pictures</b> on cave walls. A good picture can tell us <b>who</b> is there, <b>where</b> they are and <b>how they feel</b> — without any words.</p>
      <div class="two"><div class="bx"><b>Colours show feelings</b><br>Yellow and orange feel warm and happy. Blue and grey feel calm or sad. Dark colours can feel like night.</div>
      <div class="bx"><b>Sounds set the scene</b><br>Birds chirping means morning. Rain and thunder means a storm. Music can make a scene feel exciting.</div></div>
      <p>On a computer, we draw with a <b>paint tool</b>: a brush, a fill bucket, shapes and an eraser. We can also add sounds to a picture to make it come alive.</p>`,
      words: [["background", "the place behind the characters"], ["character", "a person or animal in the story"]],
      know: "The Bhimbetka cave paintings in Madhya Pradesh are more than 10,000 years old — some of the oldest picture stories in India." },
  ]},
  /* 3 · Sequences & Sprites */
  { photo: "photos/u3b.jpg", read: [
    { title: "Meet Scratch and its sprites", photo: "photos/u3b.jpg", caption: "A school robotics team with their robot. Robots, like sprites, follow steps in order.",
      body: `<p><b>Scratch</b> is a free coding tool made for children. Instead of typing, we snap <b>blocks</b> together like puzzle pieces.</p>
      <p>A character in Scratch is called a <b>sprite</b>. The cat is the first sprite you meet. The place where sprites move is called the <b>stage</b>.</p>
      <div class="two"><div class="bx"><b>A sequence</b><br>Blocks run from <b>top to bottom</b>, one after another. This order is called a sequence.</div>
      <div class="bx"><b>Start with a hat</b><br>A script begins with a hat block, like <span class="blk hat">when green flag clicked</span>. Then the blocks under it run.</div></div>
      <h3>Moving on the stage</h3>
      <p>The stage is like graph paper. <b>x</b> tells how far left or right a sprite is. <b>y</b> tells how far up or down. The centre of the stage is x: 0, y: 0.</p>`,
      words: [["sprite", "a character or object in Scratch"], ["script", "blocks joined together"], ["sequence", "steps that run in order"]],
      know: "Scratch was made at MIT in the USA. Children in more than 150 countries use it, and it works in Hindi, Tamil, Bengali and many other languages." },
  ]},
  /* 4 · Events & Dialogue */
  { photo: "photos/u4.jpg", read: [
    { title: "Events: when something happens", photo: "photos/u4.jpg", caption: "Kathputli puppets from Rajasthan. Each puppet speaks only when it is its turn.",
      body: `<p>An <b>event</b> is something that happens, like a bell ringing. When the school bell rings, everyone goes to class. The bell is the event, and going to class is what we <b>do</b> because of it.</p>
      <p>In Scratch, event blocks are hat blocks that start a script:</p>
      <ul><li><span class="blk hat">when green flag clicked</span> — when the game starts</li><li><span class="blk hat">when this sprite clicked</span> — when you click the sprite</li><li><span class="blk hat">when space key pressed</span> — when you press a key</li></ul>
      <h3>Taking turns to talk</h3>
      <p>In a puppet show, one puppet speaks, then the other answers. Sprites do the same with <b>say</b> blocks and <b>wait</b> blocks. Sprite 1 says “Hello!” for 2 seconds; Sprite 2 waits 2 seconds, then answers. That is a <b>dialogue</b>.</p>`,
      words: [["event", "something that happens and starts a script"], ["dialogue", "characters talking in turns"]],
      know: "Kathputli means “wooden doll”. Puppeteers in Rajasthan have told stories this way for hundreds of years." },
  ]},
  /* 5 · Review & Remix */
  { photo: "photos/u5.jpg", read: [
    { title: "Remix and give credit", photo: "photos/u5.jpg", caption: "A class working on laptops together. Coders share ideas and build on each other’s work.",
      body: `<p>To <b>remix</b> means to take someone’s project and change it to make something new. Maybe you add a new sprite, change the colours or give it a new ending.</p>
      <p>Remixing is allowed in Scratch — but there is one golden rule: <b>always give credit</b>. Giving credit means writing whose idea you started from, like: <i>“Remixed from Asha’s Dancing Cat. Thank you!”</i></p>
      <div class="two"><div class="bx"><b>Kind feedback</b><br>Say one thing you like, then one idea: “I like the music. Maybe the cat could jump too?”</div>
      <div class="bx"><b>Not kind</b><br>“This is bad.” This does not help anyone make it better.</div></div>`,
      words: [["remix", "change a project to make a new one"], ["credit", "saying whose work you used"], ["feedback", "kind ideas to make work better"]],
      know: "Millions of Scratch projects are remixes. The site shows a “remix tree” so you can see every project that grew from one idea." },
  ]},
  /* 6 · Loops & Dance */
  { photo: "photos/u6.jpg", read: [
    { title: "Loops: doing it again and again", photo: "photos/u6.jpg", caption: "A rangoli. The same shape repeats around the centre, just like a loop.",
      body: `<p>Look at a rangoli. The same petal is drawn again and again in a circle. A computer can do this with a <b>loop</b>.</p>
      <p>Without a loop, to walk in a square you would write: <i>move, turn, move, turn, move, turn, move, turn</i> — 8 blocks. With a loop you write it in 3:</p>
      <div class="bx" style="display:flex;gap:8mm;align-items:center">${STACK([["c:repeat 4", ["move 100 steps", "turn ↻ 90 degrees"]]])}<span>The two blocks inside run <b>4 times</b>. Short, neat and easy to change!</span></div>
      <h3>Two kinds of loop</h3>
      <ul><li><span class="blk">repeat 10</span> runs a set number of times, then stops.</li><li><span class="blk">forever</span> runs again and again until you press stop.</li></ul>
      <p>Patterns are everywhere: in dance steps, in songs with a chorus, in bead necklaces and in festival lights.</p>`,
      words: [["loop", "blocks that repeat"], ["pattern", "something that repeats in a regular way"]],
      know: "A dance like the Garba repeats the same steps in a circle — it is a human loop!" },
  ]},
  /* 7 · Stories in Scenes */
  { photo: "photos/u7.jpg", read: [
    { title: "Cutting a story into scenes", photo: "photos/u7.jpg", caption: "Students at a science centre exhibit. Every exhibit tells its story one part at a time.",
      body: `<p>Every story has three parts:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>Beginning</b><br>Who is in the story and where are they?</div><div class="bx"><b>Middle</b><br>What problem happens?</div><div class="bx"><b>End</b><br>How is the problem solved?</div></div>
      <p style="margin-top:3mm">A big story is easier to make when we cut it into small parts called <b>scenes</b>. Breaking a big job into small pieces is called <b>decomposition</b>. Coders do this all the time.</p>
      <h3>Storyboards</h3>
      <p>Film makers draw a <b>storyboard</b> before they film: a row of boxes, one drawing for each scene, with a line of words under it. It is a plan. In Scratch, each scene can be a different <b>backdrop</b>, and we switch with <span class="blk">switch backdrop to</span>.</p>
      <p>Example — <i>The Thirsty Crow</i>: 1) Crow is thirsty in the hot sun. 2) Finds a pot with little water. 3) Drops pebbles in one by one. 4) Water rises, crow drinks!</p>`,
      words: [["scene", "one part of a story in one place"], ["storyboard", "drawings that plan each scene"], ["decompose", "break a big job into small parts"]],
      know: "Animated films have thousands of storyboard drawings made before any animation begins." },
  ]},
  /* 8 · Panchatantra Premiere */
  { photo: "photos/u8.jpg", read: [
    { title: "The Panchatantra", photo: "photos/u8.jpg", caption: "An 18th-century Panchatantra manuscript showing the talkative turtle.",
      body: `<p>The <b>Panchatantra</b> is a collection of animal stories from India, written more than 1,500 years ago. A wise teacher, Vishnu Sharma, is said to have told them to teach three princes how to live wisely.</p>
      <p>Each story has a <b>moral</b> — a lesson. In <i>The Talkative Turtle</i>, two geese carry a turtle through the sky on a stick. The turtle must keep its mouth shut, but it cannot stop talking… and falls! The moral: <b>think before you speak</b>.</p>
      <p>The stories travelled to Persia, Arabia and Europe and were retold in more than 50 languages.</p>
      <h3>Making our film clear</h3>
      <ul><li>Introduce the characters at the start.</li><li>Use big, clear speech bubbles and enough wait time to read them.</li><li>End with the moral on the screen.</li><li>Test it on a friend who has never heard the story.</li></ul>`,
      words: [["moral", "the lesson of a story"], ["audience", "the people who watch your work"]],
      know: "“Pancha” means five and “tantra” means books or parts — the Panchatantra has five parts." },
  ]},
  /* 9 · How Machines Learn */
  { photo: "photos/u9.jpg", read: [
    { title: "How do machines learn?", photo: "photos/u9.jpg", caption: "A fruit stall. How would you teach a machine to tell a mango from a banana?",
      body: `<p>How did <i>you</i> learn what a mango looks like? You saw many mangoes — big, small, green, yellow. Your brain found what they have in common.</p>
      <p>Some computers learn the same way. This is called <b>machine learning</b>. We do not write every rule. Instead, we show the computer many <b>examples</b> with <b>labels</b>:</p>
      <div class="two"><div class="bx"><b>Training</b><br>Show 50 photos labelled “mango” and 50 labelled “banana”. The computer finds patterns: shape, colour.</div>
      <div class="bx"><b>Testing</b><br>Show a new photo it has never seen. It guesses: “banana!” We check if it is right.</div></div>`,
      words: [["example", "one piece of data we show the machine"], ["label", "the name we give each example"], ["AI", "artificial intelligence: machines that seem smart"]] },
    { title: "Why machines make mistakes",
      body: `<p>A machine only knows what it was shown. If we show it <b>only yellow mangoes</b>, it may say a green mango is “not a mango”. If all our banana photos are on a blue plate, it may think “blue plate = banana”!</p>
      <p>So good examples must be:</p>
      <ul><li><b>Many</b> — more examples, better learning.</li><li><b>Different</b> — big and small, ripe and raw, in many places.</li><li><b>Correctly labelled</b> — one wrong label confuses the machine.</li></ul>
      <h3>AI around us</h3>
      <p>A phone that unlocks with your face, a map that finds the fastest road, and a speaker that understands “play a song” all use machine learning.</p>
      <h3>Staying safe</h3>
      <p>AI tools can be wrong. Always check with a grown-up. Never type your full name, address, school or phone number into an app or website.</p>`,
      words: [["data", "the examples a machine learns from"], ["bias", "when examples are not fair or varied, so the machine learns wrong"]],
      know: "Indian farmers can point a phone at a sick leaf and an AI app suggests what disease the plant may have." },
  ]},
  /* 10 · My Capstone Show */
  { photo: "photos/u10.jpg", read: [
    { title: "Planning a project like a pro", photo: "photos/u10.jpg", caption: "Students showing their work. Sharing is the last step of making.",
      body: `<p>A <b>capstone</b> is a big final project that uses everything you learned this year: sequences, events, loops, scenes and good examples.</p>
      <p>Real makers follow the same five steps:</p>
      <ol><li><b>Imagine</b> — what do I want to make, and who is it for?</li><li><b>Plan</b> — draw a storyboard and list the sprites and sounds.</li><li><b>Build</b> — make it in Scratch, one scene at a time.</li><li><b>Test & fix</b> — play it, find bugs, ask a friend to try it.</li><li><b>Share</b> — show it and explain how you made it.</li></ol>
      <h3>Presenting your work</h3>
      <p>Stand straight, look at your audience and speak slowly. Say <i>what</i> it is, <i>how</i> you made it, and <i>one thing</i> you would change next time.</p>`,
      words: [["capstone", "the big final project of the year"], ["present", "show and explain your work to others"]],
      know: "Even big companies test their apps with real users many times before they launch them." },
  ]},
  /* 11 · Reflect & Level Up */
  { photo: "photos/u11.jpg", read: [
    { title: "Looking back, looking ahead", photo: "photos/u11.jpg", caption: "Every coder started where you are now.",
      body: `<p>This year you learned to think like a computer scientist:</p>
      <div class="two"><div class="bx"><b>Algorithms</b> — exact steps in order</div><div class="bx"><b>Debugging</b> — finding and fixing bugs</div>
      <div class="bx"><b>Events</b> — scripts that start when something happens</div><div class="bx"><b>Loops</b> — repeating without rewriting</div>
      <div class="bx"><b>Decomposition</b> — cutting big jobs into scenes</div><div class="bx"><b>Machine learning</b> — learning from examples</div></div>
      <p style="margin-top:3mm"><b>Reflecting</b> means thinking about what you learned, what was hard, and what you are proud of. It helps your brain remember.</p>
      <h3>Next year: Class 4 Game Builders</h3>
      <p>You will use everything here to make real games — with scores, levels, timers and clever enemies.</p>`,
      words: [["reflect", "think back on what you learned"], ["level up", "move on to harder, bigger challenges"]],
      know: "Many famous game makers and app builders started with Scratch when they were your age." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
