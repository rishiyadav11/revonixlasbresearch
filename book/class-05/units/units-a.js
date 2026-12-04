/* Class 5 workbook (Young Inventors), Units 1–6 (April to October). Follows curriculum/class-05-young-inventors. */

const FIXLINE = `<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`;

/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "The Inventor’s Mindset", question: "How do inventors plan before they build?",
  art: ["bulb", "gear", "team"], badge: "Blueprint Maker",
  badgeHow: "Make a storyboard, a flowchart and a team role plan that match a working mini-project.",
  learn: ["follow the steps inventors use", "read and draw flowcharts", "use yes/no decisions in a flowchart", "work in a team with clear roles", "plan a mini-project"] });

page({ sub: "Inventing", title: "How inventors work",
  body: `${EX("Inventors do not start by building. They start by noticing a <b>problem</b>.")}
  ${Q(1, "Number the inventor’s steps from 1 to 5.")}
  ${ORDER([[null, "Build a first version"], [null, "Notice a problem"], [null, "Improve it and test again"], [null, "Plan the idea on paper"], [null, "Test it with real people"]], 1)}
  ${Q(2, `Name one problem at home that you would like to solve. ${ANS(80)}`)}${ROW(`${ic("bulb", 24)}${ic("gear", 24)}`, "justify-content:center;gap:14mm")}`,
  tip: "Talk about an invention you use every day. What problem does it solve?",
  ans: "Notice a problem (1), plan on paper (2), build a first version (3), test with real people (4), improve and test again (5)." });

page({ sub: "Planning tools", title: "Storyboard, flowchart, code",
  body: `${Q(1, "Join each planning tool to what it shows.")}
  ${MATCH(["Storyboard", "Flowchart", "Task list", "Code"], ["The exact blocks the computer runs", "Who does which job, and by when", "Pictures of what the player will see", "The steps and decisions, with arrows"])}
  ${Q(2, `Which one do we make <b>last</b>? ${OPTS(["Storyboard", "Flowchart", "Code"], 3)}`)}`,
  tip: "Planning first saves time later, for inventors and for homework.",
  ans: "Storyboard → pictures; flowchart → steps and decisions; task list → who does which job; code → exact blocks. Q2: code." });

page({ sub: "Flowcharts", title: "Flowchart shapes",
  body: `${EX("Flowcharts use special shapes. Each shape has one job.")}
  ${ROW(`<div class="fc-oval">Start / End</div><div class="fc-act">Do something</div><div class="fc-dec" style="width:44mm"><svg viewBox="0 0 100 50" preserveAspectRatio="none"><polygon points="50,1 99,25 50,49 1,25" fill="#fff" stroke="#111" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg><span>Yes or no?</span></div>`, "justify-content:center;gap:5mm")}
  ${Q(1, "Join each shape to its job.")}
  ${MATCH(["Oval", "Rectangle", "Diamond", "Arrow"], ["Asks a yes/no question", "Shows what comes next", "Starts or ends the flowchart", "An action, like “Boil water”"])}`,
  tip: "Find shapes like these on road signs or posters.",
  ans: "Oval → start/end; rectangle → an action; diamond → yes/no question; arrow → what comes next." });

page({ sub: "Flowcharts", title: "Read a flowchart",
  body: `${ROW(FC([["start", "Start"], ["act", "Look outside"], ["dec", "Is it raining?", "Wear a cap"], ["act", "Take an umbrella"], ["end", "Go to school"]]), "justify-content:center")}
  ${Q(1, `It is raining. What do you take? ${ANS(50)}`)}
  ${Q(2, `It is sunny. What do you wear? ${ANS(50)}`)}
  ${Q(3, `Which shape asks the question? ${ANS(40)}`)}`,
  tip: "Follow the arrows with a finger.",
  ans: "1 an umbrella. 2 a cap. 3 the diamond." });

page({ sub: "Flowcharts", title: "Finish the flowchart",
  body: `${EX("Crossing the road safely. Fill in the empty shapes.")}
  ${ROW(FC([["start", "Start"], ["act", "Stop at the kerb"], ["dec", "", "Wait"], ["act", ""], ["end", "End"]]), "justify-content:center")}
  ${Q(1, "Use these words: <b>Is the signal green?</b> · <b>Cross the road</b>")}
  ${Q(2, `What happens after “Wait”? Draw an arrow on the flowchart to show it.`)}`,
  tip: "Practise this flowchart for real the next time you cross a road together.",
  ans: "Diamond: Is the signal green? Yes → Cross the road. No → Wait, then an arrow back up to the diamond to check again." });

page({ sub: "Teamwork", title: "Team roles",
  body: `${EX("Inventors work in teams. Each person has a <b>role</b>. Roles swap so everyone learns every job.")}
  ${Q(1, "Join each role to its job.")}
  ${MATCH(["Driver", "Navigator", "Tester", "Designer"], ["Draws the sprites and backdrops", "Uses the mouse and keyboard", "Plays the project to find bugs", "Reads the plan and guides the driver"])}
  ${Q(2, `Which role would you like first? Why? ${ANS(70)}`)}${ROW(ic("team", 30), "justify-content:center")}`,
  tip: "Good teams swap roles so nobody gets left out.",
  ans: "Driver → mouse and keyboard; navigator → reads the plan and guides; tester → plays to find bugs; designer → draws sprites and backdrops." });

page({ sub: "Project", title: "Plan my mini-project",
  body: `${BOARD(3, 44, ["Start", "Middle", "End"])}
  ${TABLE(["Task", "Who", "Done ✔"], 4, 12)}
  ${Q(1, `Our project is called: ${ANS(70)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with a storyboard and task list." });

page({ sub: "Debugging", title: "Fix the flowchart",
  body: `${Q(1, "This flowchart for brushing teeth has one step in the wrong place. Circle it.")}
  ${ROW(FC([["start", "Start"], ["act", "Take your brush"], ["act", "Brush your teeth"], ["act", "Put paste on the brush"], ["act", "Rinse"], ["end", "End"]]), "justify-content:center")}
  ${Q(2, `Where should it go? ${ANS(80)}`)}
  ${Q(3, `A flowchart’s diamond has a “Yes” arrow but no “No” arrow. What is the problem? ${ANS(70)}`)}`,
  tip: "Flowcharts can have bugs too!",
  ans: "1 Put paste on the brush. 2 Before Brush your teeth. 3 We do not know what to do when the answer is No." });

page({ sub: "Review", title: "Inventor words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["flowchart", "decision", "storyboard", "prototype", "role"], ["A plan with shapes and arrows is a ___.", "A diamond shows a ___.", "Pictures that plan what the player sees are a ___.", "A first, simple version of an invention is a ___.", "Driver and navigator are each a team ___."])}
  ${Q(2, "Draw a flowchart for getting ready for bed.")}${DRAW(60)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a flowchart, b decision, c storyboard, d prototype, e role." });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "Inventor Camp: Beat the Heat", question: "How can a game help people save water in summer?",
  art: ["sun", "water", "tap"], badge: "Heat Beater",
  badgeHow: "Plan with paper prototypes and flowcharts, then build the Beat the Heat water-saving game.",
  learn: ["find summer problems to solve", "make a paper prototype", "meet variables", "plan a game with a flowchart", "playtest and improve"] });

page({ sub: "Problems", title: "Summer problems",
  body: `${Q(1, "Join each summer problem to an invention idea.")}
  ${MATCH(["Water tanks run dry", "Children forget to drink water", "Plants die in the heat", "Taps are left running"], ["A reminder that beeps every hour", "A game that teaches saving water", "A sensor that waters plants in the evening", "A sign that says “Close me!”"])}
  ${Q(2, `Write one more summer problem. ${ANS(90)}`)}${ROW(`${ic("sun", 24)}${ic("tap", 24)}${ic("water", 24)}`, "justify-content:center;gap:12mm")}`,
  tip: "Any match that makes sense is fine. Ask your child to explain.",
  ans: "Tanks dry → a game that teaches saving water; forget to drink → reminder; plants die → evening watering sensor; taps running → “Close me!” sign (other sensible matches are fine)." });

page({ sub: "Prototype", title: "Paper prototype",
  body: `${EX("A <b>paper prototype</b> is a quick drawing of your game. You can test it before you code it.")}
  ${Q(1, "Draw the Beat the Heat game screen. Show the player, water drops and the hot sun.")}${DRAW(90)}
  ${Q(2, `What does the player do? ${ANS(100)}`)}`,
  tip: "Play the paper game: move a coin and pretend drops fall.",
  ans: "Any prototype." });

page({ sub: "Variables", title: "The water tank",
  body: `${EX(`A <b>variable</b> is a box that holds a number. Our game has a variable called <b>Water</b>.`)}
  ${ROW(ic("water", 26), "justify-content:center")}
  ${["Water starts at 10. The sun hits the tank 3 times. Each hit is change Water by -2. Water is now", "Then the player catches 2 drops. Each is change Water by 1. Water is now", "A new game: Water starts at 5. The player catches 4 drops, then the sun hits 2 times. Water is now", "Water is 0. Is the game over?"].map((q, k) => `<div class="row" style="justify-content:space-between"><span>${k + 1}. ${q}</span>${k === 3 ? OPTS(["Yes", "No"], 2) : BOX(13)}</div>`).join("")}`,
  tip: "Use a cup of water and a spoon to act it out.",
  ans: "1: 4. 2: 6. 3: 5 + 4 − 4 = 5. 4: Yes." });

page({ sub: "Saving water", title: "Water heroes",
  body: `${Q(1, "Tick the ways to save water. Cross the ways that waste it.")}
  ${ORDER([[null, "Close the tap while brushing"], [null, "Use a bucket, not a hose, to wash the car"], [null, "Leave the tap dripping"], [null, "Water plants in the evening"], [null, "Take a very long shower"], [null, "Reuse RO waste water to mop the floor"]], 2)}
  ${Q(2, `Which idea could go in your game? ${ANS(80)}`)}`,
  tip: "Try one water-saving habit as a family this week.",
  ans: "Save: close tap, bucket, evening watering, reuse RO water. Waste: dripping tap, long shower." });

page({ sub: "Flowchart", title: "Game flowchart",
  body: `${EX("Fill in the empty shapes for one drop in the game.")}
  ${ROW(FC([["start", "A drop falls"], ["dec", "Did the player catch it?", ""], ["act", ""], ["end", "Next drop"]]), "justify-content:center")}
  ${Q(1, "Use these: <b>Water + 1</b> · <b>Water − 1</b>")}`,
  tip: "Follow both arrows, Yes and No.",
  ans: "Yes → Water + 1. No → Water − 1." });

page({ sub: "Timing", title: "How many drops?",
  body: `${[["A drop falls every 2 seconds. How many drops in 10 seconds?"], ["A drop falls every 3 seconds. How many in 12 seconds?"], ["A drop falls every 1 second. How many in 1 minute?"], ["The sun hits every 5 seconds. How many hits in 20 seconds?"]].map(([q], k) => `<div class="row" style="justify-content:space-between"><span>${k + 1}. ${q}</span>${BOX(13)}</div>`).join("")}
  ${ROW(STACK(["h:when green flag clicked", ["c:repeat 5", ["make a drop", "wait 2 seconds"]]]), "justify-content:center")}
  ${Q(5, `How many drops does this program make? ${ANS(16)} How long does it take? ${ANS(16)} seconds`)}`,
  tip: "Use a clock or count out loud to check.",
  ans: "1: 5. 2: 4. 3: 60. 4: 4. 5: 5 drops, 10 seconds." });

page({ sub: "Playtest", title: "Playtest Beat the Heat",
  body: `${TABLE(["Tester", "Fun? ☆☆☆", "Too easy or too hard?", "One idea"], 4, 16)}
  ${Q(1, "One change I made because of the playtest:")}${LINES(2)}`,
  tip: "Be a tester. Give one kind, honest idea.",
  ans: "Any playtest notes." });

page({ sub: "Project", title: "Beat the Heat rules",
  body: `${TABLE(["Part", "My game"], 5, 16, ["Goal", "How to win", "How to lose", "Variable(s)", "Water-saving message"])}
  ${Q(1, "Draw your end screen.")}${DRAW(54)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Review", title: "Camp words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["variable", "prototype", "flowchart", "playtest", "invention"], ["A box that holds a number is a ___.", "A quick paper version of a game is a ___.", "A plan with shapes and arrows is a ___.", "Letting others try your game is a ___.", "Something new that solves a problem is an ___."])}
  ${Q(2, "Draw a poster about saving water.")}${DRAW(56)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a variable, b prototype, c flowchart, d playtest, e invention." });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Game State", question: "How does a game remember the score, lives and time all at once?",
  art: ["heart", "timer", "broom"], badge: "State Keeper",
  badgeHow: "Build a game that correctly uses 3 or more variables (score, lives, timer) with start and end screens.",
  learn: ["use more than one variable", "track score, lives and time", "decide when the game is over", "make start and end screens", "build the Clean India game"] });

page({ sub: "Variables", title: "What does it remember?",
  body: `${Q(1, "Join each variable to what it stores.")}
  ${MATCH(["Score", "Lives", "Time", "Level", "Speed"], ["How fast things fall", "How many chances are left", "How many points you have", "Which stage of the game you are on", "How many seconds are left"])}
  ${ROW(`${ic("coin", 20)}${ic("heart", 20)}${ic("timer", 20)}`, "justify-content:center;gap:12mm")}`,
  tip: "Look at a game together and find its variables.",
  ans: "Score → points; lives → chances left; time → seconds left; level → stage; speed → how fast things fall." });

page({ sub: "Variables", title: "Track three variables",
  body: `${EX("In the Clean India game: catching litter gives +1 Score. Touching smoke takes −1 Lives. Time counts down.")}
  <table class="tbl"><tr><th>What happens</th><th>Score</th><th>Lives</th><th>Time</th></tr><tr><td><b>Start</b></td><td>0</td><td>3</td><td>30</td></tr>
  ${["Catch litter", "Catch litter", "Touch smoke", "10 seconds pass", "Catch litter", "Touch smoke"].map((e) => `<tr style="height:10mm"><td>${e}</td><td></td><td></td><td></td></tr>`).join("")}</table>
  ${ROW(`${ic("broom", 22)}${ic("smoke", 24)}`, "justify-content:center;gap:12mm")}`,
  tip: "Change only the variable that the event affects. The others stay the same.",
  ans: "1,3,30 · 2,3,30 · 2,2,30 · 2,2,20 · 3,2,20 · 3,1,20." });

page({ sub: "Game over", title: "Is the game over?",
  body: `${EX("<b>Rule:</b> the game is over if Lives = 0 <b>or</b> Time = 0.")}
  <table class="tbl"><tr><th></th><th>Score</th><th>Lives</th><th>Time</th><th>Game over?</th></tr>${[[5, 0, 12], [8, 2, 0], [3, 1, 4], [0, 3, 30], [10, 0, 0]].map((r, k) => `<tr style="height:10mm"><td>${String.fromCharCode(97 + k)})</td>${r.map((v) => `<td>${v}</td>`).join("")}<td>Yes / No</td></tr>`).join("")}</table>
  ${Q(1, `Write the rule as a Scratch condition: ${ANS(90)}`)}`,
  tip: "“Or” means only one of the two has to be true.",
  ans: "a Yes, b Yes, c No, d No, e Yes. Condition: Lives = 0 or Time = 0." });

page({ sub: "Screens", title: "Start, play, end",
  body: `${Q(1, "Number the screens in order.")}
  ${ORDER([[null, "Game Over screen: “Try again!”"], [null, "Start screen: “Press space to play”"], [null, "The game is played"], [null, "Player presses space"]], 2)}
  ${Q(2, `Which block changes to the end screen? ${OPTS([B("switch backdrop to Game Over"), B("change Score by 1"), B("move 10 steps")], 3)}`)}
  ${Q(3, "Draw your start screen.")}${DRAW(48)}`,
  tip: "Most games have a start screen, the game, and an end screen.",
  ans: "1: start screen (1), player presses space (2), game is played (3), game over (4). 2: switch backdrop to Game Over." });

page({ sub: "Game state", title: "Which screen?",
  body: `${EX(`A variable called <b>State</b> remembers which part of the game we are in: <b>start</b>, <b>playing</b> or <b>over</b>.`)}
  ${ROW(STACK(["h:when space key pressed", ["c:if < State = start > then", ["set State to playing", "switch backdrop to Park"]]]), "justify-content:center")}
  ${[["State is start. Space is pressed. State becomes", 1], ["State is over. Space is pressed. Does anything happen?", 2], ["Lives reach 0. What should State become?", 3]].map(([t, k]) => Q(k, `${t} ${ANS(30)}`)).join("")}`,
  tip: "State is like a sign on a door: “Open” or “Closed”.",
  ans: "1 playing. 2 No, the if only works when State = start. 3 over." });

page({ sub: "Clean India", title: "Clean India rule table",
  body: `${Q(1, "Fill in the THEN for each rule.")}
  <table class="tbl"><tr><th>IF …</th><th>THEN …</th></tr>${[["the broom touches litter", ""], ["the broom touches smoke", ""], ["Lives = 0", ""], ["Time = 0", ""], ["Score = 20", ""]].map(([a]) => `<tr style="height:13mm"><td>${a}</td><td></td></tr>`).join("")}</table>
  ${Q(2, `Which is litter? Circle. ${ROW(`${ic("bottle", 18)}${ic("paper", 18)}${ic("tree", 18)}${ic("can", 18)}${ic("smile", 18)}`, "display:inline-flex;gap:6mm")}`)}`,
  tip: "Talk about Swachh Bharat and keeping your street clean.",
  ans: "litter → Score + 1, litter disappears; smoke → Lives − 1; Lives = 0 → Game over; Time = 0 → Game over (or show score); Score = 20 → You win. Litter: bottle, paper, can." });

page({ sub: "Reset", title: "Reset everything",
  body: `${EX("When the green flag is clicked, every variable must go back to its start value.")}
  ${Q(1, "Tick the blocks that belong under the green flag.")}
  ${ORDER([[null, B("set Score to 0")], [null, B("set Lives to 3")], [null, B("change Score by 1")], [null, B("set Time to 30")], [null, B("set State to start")], [null, B("change Lives by -1")]], 2)}
  ${Q(2, `What goes wrong if we forget ${B("set Lives to 3")}? ${ANS(70)}`)}`,
  tip: "Reset is like setting up a board game before you play again.",
  ans: "Tick: set Score to 0, set Lives to 3, set Time to 30, set State to start. Q2: the new game starts with the lives left over from the last game (maybe 0)." });

page({ sub: "Debugging", title: "Game state bug hunt",
  body: `${Q(1, "Lives go below zero: −1, −2, −3…")}${ROW(STACK([["c:if < touching Smoke? > then", ["change Lives by -1"]]]), "padding-left:11mm")}${FIXLINE}
  ${Q(2, "The timer keeps going after the game is over.")}${ROW(STACK([["c:forever", ["wait 1 second", "change Time by -1"]]]), "padding-left:11mm")}${FIXLINE}
  ${Q(3, "A new game starts with last game’s score.")}${ROW(STACK(["h:when green flag clicked", "set Lives to 3", "set Time to 30"]), "padding-left:11mm")}${FIXLINE}`,
  tip: "Ask: “What did you expect? What happened instead?”",
  ans: "1: add a check: if Lives = 0 then game over (stop). 2: use repeat until Time = 0 (or stop when State = over). 3: add set Score to 0." });

page({ sub: "Review", title: "Game state words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["lives", "state", "reset", "or", "timer"], ["How many chances are left is stored in ___.", "Which part of the game we are in is the game ___.", "Putting every variable back at the start is a ___.", "Game over if Lives = 0 ___ Time = 0.", "A variable that counts down seconds is a ___."])}
  ${Q(2, "Draw your Clean India end screen.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a lives, b state, c reset, d or, e timer." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Messages & Levels", question: "How do sprites send messages to each other, and how do I build levels?",
  art: ["envelope", "platform", "flag"], badge: "Level Architect",
  badgeHow: "Build a game with 2 or more levels using broadcasts and at least one custom block.",
  learn: ["send and receive broadcast messages", "build a multi-level platformer", "make my own custom blocks", "give custom blocks inputs", "debug messages and levels"] });

page({ sub: "Broadcasts", title: "Like a school bell",
  body: `${EX("A <b>broadcast</b> is a message sent to <b>everyone</b>, like the school bell. Each sprite decides what to do when it hears it.")}
  ${ROW(`${ic("bell", 28)}${ic("envelope", 28)}`, "justify-content:center;gap:14mm")}
  ${Q(1, "True or false?")}
  ${TF(["A broadcast goes to all sprites at once.", "Only one sprite can receive a broadcast.", "“when I receive …” is the hat that listens for a message.", "Message names must match exactly.", "The stage can send broadcasts too."])}`,
  tip: "At school, the bell means different things to different people. A message works the same way.",
  ans: "a True, b False, c True, d True, e True." });

page({ sub: "Broadcasts", title: "Who hears the message?",
  body: `${ROW(`<div class="lbl">Stage${STACK(["h:when green flag clicked", "broadcast start"])}</div><div class="lbl">${ic("cat", 14)} Cat${STACK(["h:when I receive start", "say Let’s go!"])}${STACK([["c:if < touching Flag? > then", ["broadcast level 2"]]])}</div><div class="lbl">${ic("crow", 14)} Crow${STACK(["h:when I receive level 2", "show", "say Welcome to level 2!"])}</div>`, "gap:5mm;justify-content:center;align-items:flex-start")}
  ${Q(1, `The green flag is clicked. Who speaks? ${ANS(40)}`)}
  ${Q(2, `The cat touches the flag. Which message is sent? ${ANS(40)}`)}
  ${Q(3, `Who answers that message, and what does it do? ${ANS(80)}`)}`,
  tip: "Follow each message from the sender to the receiver.",
  ans: "1 the cat says “Let’s go!”. 2 level 2. 3 the crow shows itself and says “Welcome to level 2!”." });

page({ sub: "Levels", title: "Plan the levels",
  body: `${EX("Each level should be a little harder than the last.")}
  ${TABLE(["Level", "Goal", "New challenge"], 3, 22, ["1", "2", "3"])}
  ${Q(1, `Which message will start level 2? ${ANS(50)}`)}${ROW(ic("platform", 30), "justify-content:center")}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan where levels get harder." });

page({ sub: "Custom blocks", title: "Make my own block",
  body: `${EX(`A <b>custom block</b> is a block you make yourself. You build the code once, give it a name, and use it again and again.`)}
  ${ROW(`<div class="lbl">Without a custom block${STACK(["change y by 10", "change y by 10", "change y by 10", "change y by -10", "change y by -10", "change y by -10"])}<span class="small">…written 3 times in the game</span></div><div class="lbl">Define ${HAT("define jump")}${STACK([["c:repeat 3", ["change y by 10"]], ["c:repeat 3", ["change y by -10"]]])}</div>`, "gap:10mm;justify-content:center;align-items:flex-start")}
  ${Q(1, `How many blocks do we write without the custom block (3 jumps)? ${ANS(16)}`)}
  ${Q(2, `With the custom block, how many “jump” blocks do we use for 3 jumps? ${ANS(16)}`)}
  ${Q(3, `Why are custom blocks useful? ${ANS(80)}`)}`,
  tip: "A custom block is like a recipe name: “make chai” instead of every step.",
  ans: "1: 18 (6 × 3). 2: 3. 3: less code, fewer mistakes, easy to change in one place." });

page({ sub: "Custom blocks", title: "Blocks with inputs",
  body: `${EX(`A custom block can have an <b>input</b>. ${HAT("define jump (height)")} uses the number you give it.`)}
  ${ROW(STACK(["h:define jump (height)", "change y by (height)", "wait 0.3 seconds", "change y by (0 - height)"]), "justify-content:center")}
  ${[["jump (50)", "How high does the sprite jump?"], ["jump (100)", "How high?"], ["jump (20), then jump (30)", "How high is the highest jump?"]].map(([b, q], k) => Q(k + 1, `${B(b)} ${q} ${ANS(20)}`)).join("")}
  ${Q(4, `After any jump, where is the sprite? ${OPTS(["back where it started", "higher", "lower"], 3)}`)}`,
  tip: "Inputs make one block do many slightly different jobs.",
  ans: "1: 50. 2: 100. 3: 30. 4: back where it started." });

page({ sub: "Platformer", title: "Jump and land",
  body: `${EX("Our player stands on a platform at y = 0.")}
  ${[[["c:repeat 5", ["change y by 10"]], ["c:repeat 5", ["change y by -10"]]], [["c:repeat 4", ["change y by 10"]], ["c:repeat 2", ["change y by -10"]]], [["c:repeat 3", ["change y by 20"]], ["c:repeat 6", ["change y by -10"]]]].map((s, k) => ROW(`${Q(k + 1, "")}${STACK(s)}<span>Ends at y = ${ANS(16)}</span>`, "gap:6mm")).join("")}
  ${Q(4, `In program 2, the player is now… ${OPTS(["standing on the platform", "in the air", "below the platform"], 3)}`)}`,
  tip: "Count up and down on a number line.",
  ans: "1: 0. 2: 20. 3: 0. 4: in the air (it needs to fall more)." });

page({ sub: "Project", title: "Design level 1",
  body: `${EX("Draw platforms, the start, the goal and one danger. Use the grid.")}
  ${ROW(`<div class="mz" style="grid-template-columns:repeat(12,12mm)">${Array.from({ length: 84 }, () => `<div style="width:12mm;height:12mm"></div>`).join("")}</div>`, "justify-content:center")}
  ${Q(1, `My custom block will be called: ${ANS(60)}`)}`,
  tip: "Any design is fine. Bring this page to the lab.",
  ans: "Any level design." });

page({ sub: "Debugging", title: "Message bug hunt",
  body: `${Q(1, "The crow never appears in level 2.")}${ROW(`${STACK(["broadcast level2"])} ${STACK(["h:when I receive level 2", "show"])}`, "padding-left:11mm;gap:8mm")}${FIXLINE}
  ${Q(2, "Level 2 starts, but the player stays at the end of level 1.")}${ROW(STACK(["h:when I receive level 2", "switch backdrop to Level 2"]), "padding-left:11mm")}${FIXLINE}
  ${Q(3, "We made a custom block “jump” but the player never jumps.")}${ROW(STACK(["h:when space key pressed", "change y by 0"]), "padding-left:11mm")}${FIXLINE}`,
  tip: "Message names must match exactly, even the spaces.",
  ans: "1: names do not match: level2 vs level 2. 2: add go to x y for the level 2 start. 3: use the jump block under the space key hat." });

page({ sub: "Review", title: "Message words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["broadcast", "receive", "custom block", "input", "level"], ["A message sent to every sprite is a ___.", "“when I ___ …” listens for a message.", "A block you make yourself is a ___.", "The number you give a custom block is its ___.", "Each new stage of a game is a ___."])}
  ${Q(2, "Draw level 2 of your platformer.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a broadcast, b receive, c custom block, d input, e level." });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Data Stories", question: "How can numbers from my class tell a true story?",
  art: ["chart", "team", "book"], badge: "Data Storyteller",
  badgeHow: "Make an honest animated chart from real class data, and say what you found.",
  learn: ["ask good survey questions", "count with tally marks", "draw and read bar charts", "spot charts that trick us", "tell a data story honestly"] });

page({ sub: "Surveys", title: "Good survey questions",
  body: `${EX("A <b>survey</b> asks many people the same question. Good questions are clear and give simple answers.")}
  ${Q(1, "Tick the good survey questions. Cross the bad ones.")}
  ${ORDER([[null, "What is your favourite fruit: mango, banana, apple or guava?"], [null, "Don’t you think mango is the best fruit?"], [null, "How do you come to school: walk, bus, car or cycle?"], [null, "What is your home address?"], [null, "Which sport do you like most?"], [null, "Tell me everything you ate this week."]], 1)}
  ${Q(2, `Why is question 2 a bad question? ${ANS(80)}`)}`,
  tip: "Never collect private information like addresses in a survey.",
  ans: "Good: 1, 3, 5. Bad: 2 (it pushes one answer), 4 (private), 6 (too long). Q2: it tells people which answer to give." });

page({ sub: "Tally", title: "Count the votes",
  body: `${EX("<b>Votes for favourite fruit:</b> mango, guava, mango, banana, apple, mango, guava, banana, mango, guava, apple, mango, banana, guava, mango, apple, guava, mango, banana, guava")}
  <table class="tbl"><tr><th>Fruit</th><th>Tally marks</th><th>Total</th></tr>${[["mango", "Mango"], ["banana", "Banana"], ["apple", "Apple"], [null, "Guava"]].map(([i, t]) => `<tr style="height:12mm"><td>${i ? ic(i, 9) : ""} ${t}</td><td></td><td></td></tr>`).join("")}</table>
  ${Q(1, `How many people voted in all? ${ANS(16)}`)}
  ${Q(2, `Which fruit won? ${ANS(30)}`)}`,
  tip: "Tally marks go in groups of five: four lines and one across.",
  ans: "Mango 7, banana 4, apple 3, guava 6. Total 20. Mango won." });

page({ sub: "Charts", title: "Draw a bar chart",
  body: `${Q(1, "Draw bars for the fruit votes from the last page.")}
  ${BARS([["Mango", 7], ["Banana", 4], ["Apple", 3], ["Guava", 6]], 10, true, 80)}
  ${Q(2, `Give your chart a title: ${ANS(90)}`)}`,
  tip: "Use a ruler. Each line is 2 votes, so 7 is between 6 and 8.",
  ans: "Bars: mango 7, banana 4, apple 3, guava 6." });

page({ sub: "Charts", title: "Read a bar chart",
  body: `<p style="margin:0;font-weight:900">Favourite sport in Class 5B</p>
  ${BARS([["Cricket", 8], ["Football", 5], ["Kabaddi", 3], ["Chess", 6]], 10, false, 70)}
  ${[["Which sport is the most popular?"], ["Which is the least popular?"], ["How many more chose cricket than kabaddi?"], ["How many children voted in all?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(30)}`)).join("")}`,
  tip: "Read the top of each bar across to the numbers.",
  ans: "1 cricket. 2 kabaddi. 3 5. 4 22." });

page({ sub: "Honest charts", title: "Can a chart trick us?",
  body: `${EX("Two charts show the <b>same</b> votes: Team A 9, Team B 8.")}
  ${ROW(`<div class="lbl" style="flex:1">Chart 1 (starts at 0)${BARS([["A", 9], ["B", 8]], 10, false, 54)}</div><div class="lbl" style="flex:1">Chart 2 (starts at 7)<div class="bars" style="height:54mm"><div class="bars-y"><span>10</span><span>9</span><span>8</span><span>7</span></div><div class="bars-plot" style="background-size:100% 33.3%"><div class="bar-col"><div class="bar" style="height:66%"></div><span>A</span></div><div class="bar-col"><div class="bar" style="height:33%"></div><span>B</span></div></div></div></div>`, "gap:8mm;align-items:flex-start;flex-wrap:nowrap")}
  ${Q(1, `In Chart 2, Team A looks how many times bigger than Team B? ${ANS(16)}`)}
  ${Q(2, `Which chart is honest? ${OPTS(["Chart 1", "Chart 2"], 2)}`)}
  ${Q(3, `What is the trick in Chart 2? ${ANS(90)}`)}`,
  tip: "When you see a chart in the news, check where the numbers start.",
  ans: "1: about 2 times. 2: Chart 1. 3: its numbers start at 7, not 0, so a small difference looks big." });

page({ sub: "Pictographs", title: "Picture charts",
  body: `${EX(`In a <b>pictograph</b>, one picture stands for more than one vote. Here ${ic("smile", 9)} = <b>2 votes</b>.`)}
  <table class="tbl"><tr><th>Favourite colour</th><th>Votes</th><th>Draw the pictures</th></tr>${[["Red", 6], ["Blue", 10], ["Green", 4], ["Yellow", 3]].map(([c, v]) => `<tr style="height:14mm"><td>${c}</td><td>${v}</td><td></td></tr>`).join("")}</table>
  ${Q(1, `How do you show 3 votes? ${ANS(70)}`)}`,
  tip: "Half a picture can show 1 vote.",
  ans: "Red 3 pictures, blue 5, green 2, yellow 1½. Q1: one and a half pictures." });

page({ sub: "Project", title: "Plan my class survey",
  body: `${Q(1, `My survey question: ${ANS(110)}`)}
  ${Q(2, "Answer choices")}${TABLE(["Choice", "Tally", "Total"], 4, 13)}
  ${Q(3, `How will I show it? ${OPTS(["bar chart", "pictograph", "animated chart in Scratch"], 3)}`)}`,
  tip: "Ask only questions that are not private.",
  ans: "Any plan." });

page({ sub: "Data story", title: "What we found",
  body: `${EX("A <b>data story</b> tells what the numbers show, honestly, in a few sentences.")}
  ${Q(1, "Write 3 true sentences about the sports chart (page before last).")}${LINES(3)}
  ${Q(2, "Write 3 true sentences about your own survey.")}${LINES(3)}
  ${Q(3, `One thing the data does <u>not</u> tell us: ${ANS(90)}`)}`,
  tip: "Good data stories never say more than the data shows.",
  ans: "Q1 for example: cricket is the most popular; kabaddi got 3 votes; 22 children voted. Q2, Q3: any honest answers." });

page({ sub: "Review", title: "Data words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["survey", "tally", "bar chart", "pictograph", "honest"], ["Asking many people the same question is a ___.", "Marks in groups of five are a ___.", "A chart with tall rectangles is a ___.", "A chart where pictures stand for votes is a ___.", "A chart that starts at 0 is more ___."])}
  ${Q(2, "Draw a chart of how your class comes to school.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a survey, b tally, c bar chart, d pictograph, e honest." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "Rules vs Learning", question: "Should my festival helper bot follow rules, or learn from examples?",
  art: ["chatbot", "diya", "brain"], badge: "Bot Builder",
  badgeHow: "Build a working rule-based helper bot and compare it with a learning model on a scorecard.",
  learn: ["build a bot that follows rules", "see where rules break", "sort examples to teach a learning model", "compare rules and learning", "keep chatbots safe"] });

page({ sub: "Rule bot", title: "My festival helper bot",
  body: `${EX("<b>Bot rules (checked from top to bottom; the first rule that matches wins):</b><br>1. If the message has “Diwali” → “Happy Diwali! Light a diya.”<br>2. If it has “sweet” → “Try a laddoo!”<br>3. If it has “hello” → “Namaste!”<br>4. Otherwise → “Sorry, I don’t understand.”")}
  ${[["Hello bot"], ["Which sweet should I make?"], ["Best sweet for Diwali?"], ["When is Deepavali?"], ["hi"]].map(([m], k) => Q(k + 1, `“${m}” → ${ANS(80)}`)).join("")}
  ${ROW(ic("chatbot", 26), "justify-content:center")}`,
  tip: "Play bot: your child reads the rules and answers your messages exactly.",
  ans: "1 Namaste! 2 Try a laddoo! 3 Happy Diwali! Light a diya. (Diwali is checked first) 4 Sorry, I don’t understand. 5 Sorry, I don’t understand." });

page({ sub: "Rule bot", title: "When rules break",
  body: `${Q(1, "Why did the bot not understand “When is Deepavali?”?")}${LINES(2)}
  ${Q(2, "Why did it not answer “hi”?")}${LINES(2)}
  ${Q(3, "Write two new rules to fix these.")}${TABLE(["If the message has…", "The bot says…"], 2, 14)}
  ${Q(4, `Can we ever write rules for <b>every</b> way people talk? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "People say the same thing in many different ways.",
  ans: "1: there is no rule for the word Deepavali. 2: hi is not the same word as hello. 3: e.g. Deepavali → Happy Deepavali; hi → Namaste. 4: No." });

page({ sub: "Learning bot", title: "Sort the examples",
  body: `${EX("A <b>learning</b> bot is taught with examples. Label each message: <b>G</b> (greeting), <b>Q</b> (question) or <b>T</b> (thanks).")}
  ${ORDER([[null, "Namaste!"], [null, "What time is the puja?"], [null, "Thank you so much"], [null, "Good morning"], [null, "Where can I buy diyas?"], [null, "Thanks, bot"], [null, "Hi there"], [null, "How do I make rangoli?"]], 2)}
  ${Q(1, `The bot sees a new message: “Shukriya!” If it learned well, which label? ${ANS(20)}`)}`,
  tip: "Shukriya means thank you.",
  ans: "G, Q, T, G, Q, T, G, Q. Q1: T (thanks), if it saw enough examples like it." });

page({ sub: "Compare", title: "Rules or learning?",
  body: `${Q(1, "Write R if it is true for rule bots, L for learning bots, or B for both.")}
  ${ORDER([[null, "We write every rule by hand"], [null, "It learns from many labelled examples"], [null, "It can be wrong"], [null, "It is easy to see exactly why it gave an answer"], [null, "It can handle words it was never told about, if they are like its examples"], [null, "It needs testing"]], 1)}`,
  tip: "There is no single best answer: inventors pick the right tool for the job.",
  ans: "R, L, B, R, L, B." });

page({ sub: "Project", title: "Plan my helper bot",
  body: `${Q(1, `My bot helps people with: ${ANS(90)}`)}
  ${TABLE(["Keyword", "The bot says"], 6, 13)}
  ${Q(2, `What does it say when it does not understand? ${ANS(80)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with a fallback answer." });

page({ sub: "Scorecard", title: "Rules vs learning scorecard",
  body: `${EX("Test both bots with the same 6 messages. Tick when the answer makes sense.")}
  ${TABLE(["Message", "Rule bot ✔", "Learning bot ✔"], 6, 13)}
  ${Q(1, `Score: rule bot ${ANS(12)} / 6 · learning bot ${ANS(12)} / 6`)}
  ${Q(2, `Which bot did better? Why do you think so? ${ANS(90)}`)}`,
  tip: "Fill this in during the lab session.",
  ans: "Any honest results." });

page({ sub: "Staying safe", title: "Bots are not friends",
  body: `${EX("A chatbot is a computer program. It does not keep secrets. <b>Never</b> tell it private things.")}
  ${Q(1, "Tick what is safe to type into a chatbot. Cross what is not.")}
  ${ORDER([[null, "“How do I make a paper lantern?”"], [null, "My home address"], [null, "My password"], [null, "“Tell me a Diwali story.”"], [null, "My phone number"], [null, "“What is 12 × 12?”"]], 2)}
  ${Q(2, `A bot says, “Send me a photo of yourself.” You… ${OPTS(["send it", "stop and tell a grown-up"], 2)}`)}`,
  tip: "Make a family rule about which bots and apps are allowed.",
  ans: "Safe: lantern question, Diwali story, 12 × 12. Not safe: address, password, phone number. Q2: stop and tell a grown-up." });

page({ sub: "Debugging", title: "Bot bug hunt",
  body: `${Q(1, "The bot answers “Namaste!” to “Hello, which sweet is best?” but we wanted the sweet answer. The rules are: hello first, then sweet.")}${FIXLINE}
  ${Q(2, "The bot never says “Sorry, I don’t understand.” It just says nothing.")}${FIXLINE}
  ${Q(3, "The learning bot calls every message a greeting. We gave it 20 greeting examples, 2 questions and 1 thanks.")}${FIXLINE}`,
  tip: "The order of rules, and the balance of examples, both matter.",
  ans: "1: put the sweet rule above the hello rule. 2: add an “otherwise” rule at the end. 3: add many more question and thanks examples so the groups are balanced." });

page({ sub: "Review", title: "Bot words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["rule", "example", "label", "chatbot", "otherwise"], ["A program you can chat with is a ___.", "“If the message has Diwali, say…” is a ___.", "A learning bot learns from each ___.", "The name we give an example (greeting, question) is a ___.", "The last rule, for everything else, is the ___ rule."])}
  ${Q(2, "Draw your festival helper bot.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a chatbot, b rule, c example, d label, e otherwise." });
