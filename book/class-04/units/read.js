/* Class 4 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js. Photo credits are in photos/credits.js and on the copyright page. */

const READ = [
  /* 1 · From Stories to Games */
  { photo: "photos/u1.jpg", read: [
    { title: "What makes a game a game?", photo: "photos/u1.jpg", caption: "Children playing blind man’s buff in India. Even a street game has a goal and rules.",
      body: `<p>A story is something you <b>watch</b>. A game is something you <b>play</b> — you make choices, and what you choose changes what happens.</p>
      <p>Every game, from kho-kho to a video game, has four parts:</p>
      <div class="two"><div class="bx"><b>Goal</b><br>What are you trying to do? Catch the thief, reach 100, score the most.</div>
      <div class="bx"><b>Rules</b><br>What can and can’t you do? You may only run one way in kho-kho.</div>
      <div class="bx"><b>Challenge</b><br>What makes it hard? A timer, an enemy, a tricky jump.</div>
      <div class="bx"><b>Feedback</b><br>How do you know how you’re doing? A score, a sound, “Game over!”</div></div>
      <h3 style="margin-top:4mm">Fun = not too easy, not too hard</h3>
      <p>If a game is too easy, we get bored. If it is too hard, we give up. Game designers <b>balance</b> a game so it feels just right — and gets a little harder as you get better.</p>`,
      words: [["goal", "what the player is trying to do"], ["feedback", "how the game tells you how you are doing"], ["balance", "making a game not too easy and not too hard"]],
      know: "Snakes and ladders was invented in India hundreds of years ago, as Moksha Patam — a game to teach good and bad deeds." },
  ]},
  /* 2 · Game Design Camp */
  { photo: "photos/u2.jpg", read: [
    { title: "Designing a game on paper", photo: "photos/u2.jpg", caption: "Children playing a traditional ground game. Old games are great teachers of game design.",
      body: `<p>Real game makers do not start on the computer. They start on <b>paper</b>, with a pencil and a few friends.</p>
      <ol><li><b>Write the rules</b> so clearly that a stranger could play.</li><li><b>Decide how to win and lose.</b> What ends the game?</li><li><b>Playtest</b> — play it with friends and watch where they get confused.</li><li><b>Improve</b> — change one rule, then test again.</li></ol>
      <h3>Chance: the dice</h3>
      <p>A dice gives a number we cannot guess: 1, 2, 3, 4, 5 or 6. This is called <b>random</b>. Random things make games surprising. In Scratch, the block <span class="blk">pick random 1 to 6</span> works just like a dice.</p>
      <p>Indian games like <b>pachisi</b>, <b>chaupar</b> and <b>gilli-danda</b> are hundreds of years old and still fun — because their rules are clear and their challenge is fair.</p>`,
      words: [["playtest", "try a game with real players to find problems"], ["random", "a result that cannot be guessed in advance"]],
      know: "Emperor Akbar is said to have played pachisi on a giant board in his palace courtyard at Fatehpur Sikri, using people as the pieces!" },
  ]},
  /* 3 · Coordinates & Control */
  { photo: "photos/u3.jpg", read: [
    { title: "Where is it? Coordinates", photo: "photos/u3.jpg", caption: "A snakes and ladders board. Every square has its own number, so you always know where you are.",
      body: `<p>To find a seat in a cinema you need a <b>row</b> and a <b>seat number</b>. To find a spot on the Scratch stage you need two numbers too: <b>x</b> and <b>y</b>.</p>
      <div class="two"><div class="bx"><b>x — left and right</b><br>x goes from <b>−240</b> (far left) to <b>240</b> (far right).</div>
      <div class="bx"><b>y — up and down</b><br>y goes from <b>−180</b> (bottom) to <b>180</b> (top).</div></div>
      <p style="margin-top:3mm">The centre of the stage is <b>(0, 0)</b>. We always write x first, then y: <b>(100, 50)</b> means 100 to the right and 50 up.</p>
      <h3>Moving a sprite</h3>
      <ul><li><span class="blk">go to x: 0 y: 0</span> jumps straight to a place.</li><li><span class="blk">glide 1 secs to x: 100 y: 50</span> slides there smoothly.</li><li><span class="blk">change x by 10</span> moves a little to the right. Use <b>−10</b> to go left.</li></ul>
      <p>Put <span class="blk">if key right arrow pressed</span> inside a <span class="blk">forever</span> loop and the player can steer the sprite!</p>`,
      words: [["coordinates", "a pair of numbers (x, y) that tells a position"], ["x", "left–right position"], ["y", "up–down position"]],
      know: "GPS in a phone or a car uses coordinates too — latitude and longitude — to find any place on Earth." },
  ]},
  /* 4 · If This, Then That */
  { photo: "photos/u4.jpg", read: [
    { title: "If–then: how games decide", tight: true, photo: "photos/u4.jpg", caption: "Mangoes and bananas. In our game, IF the basket touches a mango, THEN you score a point.",
      body: `<p>We make decisions all day: <i>If it is raining, then take an umbrella.</i> A computer decides the same way, with an <b>if–then</b> rule called a <b>condition</b>.</p>
      <div class="bx" style="display:flex;gap:8mm;align-items:center">${STACK([["c:if touching Basket? then", ["change score by 1", "go to x: (pick random -200 to 200) y: 180"]]])}<span>The blocks inside only run when the condition is <b>true</b>.</span></div>
      <h3>If–else: two paths</h3>
      <p><span class="blk">if … then … else</span> chooses one of two things: <i>if you touch the mango, score a point, <b>else</b> keep falling.</i></p>
      <h3>Keeping score: variables</h3>
      <p>A <b>variable</b> is a labelled box that holds a number that can change. We make a variable called <b>score</b>, set it to 0 at the start, and <span class="blk">change score by 1</span> each time the player catches a mango.</p>`,
      words: [["condition", "a question that is true or false"], ["if–else", "do one thing if true, another if false"], ["variable", "a named box that stores a value"]],
      know: "A traffic signal runs on if–then rules: if the timer ends, then change from green to yellow to red." },
  ]},
  /* 5 · Bug Hunter */
  { photo: "photos/u5.jpg", read: [
    { title: "Hunting bugs like a programmer", photo: "photos/u5.jpg", caption: "The 1947 logbook with the real moth taped in: “First actual case of bug being found.”",
      body: `<p>Every program has bugs at first. Good programmers do not guess — they follow steps. At Revonix we use <b>B-U-G</b>:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>B — Behaviour</b><br>What <i>should</i> happen? What <i>does</i> happen?</div>
      <div class="bx"><b>U — Unpick</b><br>Read the blocks one by one. Which part is wrong?</div>
      <div class="bx"><b>G — Go fix & test</b><br>Change <b>one</b> thing, then test again.</div></div>
      <h3 style="margin-top:4mm">Tracing</h3>
      <p><b>Tracing</b> means pretending to be the computer: read each block in order and write down what changes. You will often find the bug just by tracing slowly.</p>
      <h3>Common bugs</h3>
      <ul><li>Blocks in the wrong <b>order</b>.</li><li>A missing <b>hat block</b>, so the script never starts.</li><li>A <b>forever</b> loop where <b>repeat</b> was needed.</li><li>Forgetting to <b>reset</b> the score to 0.</li></ul>`,
      words: [["trace", "follow a program step by step by hand"], ["test", "run the program to check it works"]],
      know: "The logbook with the moth is kept at the Smithsonian museum in Washington, DC." },
  ]},
  /* 6 · Pen Art & Kolams */
  { photo: "photos/u6.jpg", read: [
    { title: "Turns, angles and kolams", photo: "photos/u6.jpg", caption: "A Pongal kolam in Chennai. Kolams use dots, lines, loops and symmetry.",
      body: `<p>Every morning in Tamil Nadu, many homes draw a <b>kolam</b> at the door with rice flour. Kolams are made of repeating shapes — exactly what a computer is good at.</p>
      <p>The Scratch <b>pen</b> draws a line wherever the sprite moves. To draw a shape, the sprite moves and <b>turns</b>. Turns are measured in <b>degrees</b>: a full turn is <b>360°</b>.</p>
      <h3>The magic rule: 360 ÷ sides</h3>
      <table class="tbl" style="font-size:11pt"><tr><th>Shape</th><th>Sides</th><th>Turn each time</th></tr><tr><td>Square</td><td>4</td><td>360 ÷ 4 = 90°</td></tr><tr><td>Triangle</td><td>3</td><td>360 ÷ 3 = 120°</td></tr><tr><td>Hexagon</td><td>6</td><td>360 ÷ 6 = 60°</td></tr></table>
      <p style="margin-top:3mm">Draw one shape, turn a little, and <b>repeat</b> — you get a flower pattern! A pattern that looks the same when folded or turned has <b>symmetry</b>.</p>`,
      words: [["degree (°)", "the unit for measuring a turn"], ["symmetry", "both halves match"]],
      know: "Mathematicians study kolams because the patterns follow exact rules — some are even used to teach computer science." },
  ]},
  /* 7 · Mazes & Maps */
  { photo: "photos/u7.jpg", read: [
    { title: "Mazes, levels and timers", tight: true, photo: "photos/u7.jpg", caption: "A hedge maze seen from above. A maze game is a map with walls.",
      body: `<p>A <b>maze</b> is a puzzle of paths and walls. In a maze game, the player moves with the arrow keys and the walls must <b>push back</b>.</p>
      <div class="bx">${STACK([["c:if touching color ■ ? then", ["change x by -10"]]])}<p style="margin:2mm 0 0">If the player touches the wall colour, move them back the way they came.</p></div>
      <h3>Levels</h3>
      <p>When the player reaches the goal, <span class="blk">switch backdrop to Level 2</span> and send them back to the start. Each level can be a little harder.</p>
      <h3>Timers</h3>
      <p>A countdown makes a maze exciting. Make a variable <b>time</b>, set it to 30, and in a loop: wait 1 second, change time by −1. If time = 0, the game is over.</p>
      <p>You can even draw your maze on a <b>map of your own city</b> — the roads become paths and buildings become walls.</p>`,
      words: [["level", "one stage of a game; the next is usually harder"], ["timer", "a countdown that adds challenge"]],
      know: "Google Maps finds the fastest route through a city in a way similar to how a computer solves a maze." },
  ]},
  /* 8 · Quiz Master */
  { photo: "photos/u8.jpg", read: [
    { title: "Games that ask and answer", tight: true, photo: "photos/u8.jpg", caption: "Students presenting their work at a showcase in India.",
      body: `<p>A quiz is a game that <b>talks</b> to the player. In Scratch, the <span class="blk">ask … and wait</span> block shows a question and a box to type in. Whatever the player types is kept in a special block called <span class="blk">answer</span>.</p>
      <div class="bx">${STACK(["ask What is 7 × 8? and wait", ["c:if answer = 56 then", ["say Correct! for 2 seconds", "change score by 1"]]])}</div>
      <p style="margin-top:3mm">Add <b>else</b> to say “Try again!” when the answer is wrong.</p>
      <h3>Make it talk</h3>
      <p>The <b>Text to Speech</b> extension reads words out loud. The <b>Translate</b> extension can turn “Well done!” into Hindi, Tamil, Bengali and more — so your quiz can speak your home language.</p>
      <h3>Good quiz questions</h3>
      <ul><li>Have only one right answer.</li><li>Tell the player how to type it (numbers? one word?).</li></ul>`,
      words: [["input", "what the player types or clicks"], ["extension", "an extra set of blocks you add to Scratch"]],
      know: "Voice assistants listen to a question, turn it into text, find an answer and speak it back — a giant quiz machine." },
  ]},
  /* 9 · Machines that Learn */
  { photo: "photos/u9.jpg", read: [
    { title: "Teaching a computer to sort", photo: "photos/u9.jpg", caption: "Waste sorted into different bins. Could a machine learn to sort it for us?",
      body: `<p>In Class 3 you learned that machines can learn from <b>examples</b>. This year we teach one ourselves, using <b>Teachable Machine</b>.</p>
      <p>Our job: teach the computer to sort rubbish into <b>paper</b>, <b>plastic</b> and <b>food waste</b>. We follow a loop of three steps:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>1. Train</b><br>Show many photos of each kind, each with its label.</div><div class="bx"><b>2. Test</b><br>Show new items it has never seen. Is it right?</div><div class="bx"><b>3. Improve</b><br>Add more or better examples where it went wrong.</div></div>`,
      words: [["training data", "the labelled examples a machine learns from"], ["accuracy", "how often the machine is right"]] },
    { title: "Fair data and safe AI",
      body: `<p>A machine is only as good as its examples. If every plastic bottle we show it is blue, it may think <b>“blue = plastic”</b> and get a blue paper bag wrong. This is called <b>bias</b>.</p>
      <h3>Good training data is…</h3>
      <ul><li><b>Big</b> — lots of examples of every group.</li><li><b>Balanced</b> — about the same number in each group.</li><li><b>Varied</b> — different colours, sizes, lights and backgrounds.</li><li><b>Correct</b> — every label is right.</li></ul>
      <h3>Who checks the AI?</h3>
      <p>People do. An AI can sound sure and still be wrong. When an AI makes a decision about people — like who gets a prize — it must be fair to everyone.</p>
      <h3>Staying safe</h3>
      <p>Only use photos of objects, not of people, when training. Never upload your face, name or address to an AI tool without a grown-up.</p>`,
      words: [["bias", "when data is unfair, so the machine learns something wrong"], ["balanced", "the same amount of each kind"]],
      know: "In Indian cities, some recycling plants already use cameras and AI to pick plastic from moving belts." },
  ]},
  /* 10 · Game Jam Capstone */
  { photo: "photos/u10.jpg", read: [
    { title: "Making your own game", photo: "photos/u10.jpg", caption: "Students receiving awards at a coding showcase in India.",
      body: `<p>A <b>game jam</b> is an event where people make a whole game in a short time. Your capstone is your own game jam.</p>
      <h3>Your game plan</h3>
      <ol><li><b>Idea</b> — one sentence: “You are a ___ who must ___ before ___.”</li><li><b>Four parts</b> — write the goal, rules, challenge and feedback.</li><li><b>Code</b> — use a <b>forever</b> loop, at least one <b>if</b>, and a <b>variable</b> for score or time.</li><li><b>Playtest</b> — watch 3 people play without helping them.</li><li><b>Balance</b> — too hard? Slow it down. Too easy? Add a timer or enemy.</li></ol>
      <h3>Presenting at the Expo</h3>
      <p>Tell visitors: what your game is, how to play it, the trickiest bug you fixed, and what you would add next.</p>`,
      words: [["game jam", "making a game in a short, fixed time"], ["playtester", "someone who tries your game and gives feedback"]],
      know: "Some of the world’s most popular games began as small game-jam projects made in a weekend." },
  ]},
  /* 11 · Reflect & Level Up */
  { photo: "photos/u11.jpg", read: [
    { title: "A year of game building", photo: "photos/u11.jpg", caption: "Every player can become a game maker.",
      body: `<p>This year you went from <b>playing</b> games to <b>making</b> them. Look at all you can now do:</p>
      <div class="two"><div class="bx"><b>Coordinates</b> — place anything with (x, y)</div><div class="bx"><b>Conditions</b> — if–then and if–else</div>
      <div class="bx"><b>Variables</b> — score, time and lives</div><div class="bx"><b>Debugging</b> — the B-U-G routine</div>
      <div class="bx"><b>Pen & angles</b> — 360 ÷ sides</div><div class="bx"><b>Machine learning</b> — train, test, improve</div></div>
      <h3 style="margin-top:4mm">Next year: Class 5 Young Inventors</h3>
      <p>You will move from the screen into the real world — building inventions with sensors, lights and motors that react to light, sound and touch.</p>`,
      words: [["reflect", "think back on what you learned"], ["inventor", "someone who makes a new thing to solve a problem"]],
      know: "The first video game for a home TV came out in 1972. Today more than 3 billion people play games." },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
