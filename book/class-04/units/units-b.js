/* Class 4 workbook (Game Builders), Units 7–11 (November to March). Follows curriculum/class-04-game-builders. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Mazes & Maps", question: "How can I turn a map of my city into a game where the walls push back?",
  art: ["map", "timer", "flag"], badge: "Maze Maker",
  badgeHow: "Build a maze with wall collision and a timer.",
  learn: ["solve and design mazes", "make walls push the player back", "add a second level", "add a countdown timer", "use a map of an Indian city"] });

const MAZE1 = ["S..#....", "##.#.##.", "...#..#.", ".####.#.", "......#E"];
page({ sub: "Mazes", title: "Find the way",
  body: `${EX("Black squares are <b>walls</b>. Robo can only move on white squares, up, down, left or right.")}
  ${Q(1, "Draw Robo’s path to the star.")}${ROW(WMAZE(MAZE1, 16), "justify-content:center")}
  ${Q(2, `How many squares long is your path? ${ANS(18)}`)}
  ${Q(3, `Is there more than one way? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Use a pencil so your child can rub out and try again.",
  ans: "1: right 2, down 2, left 2, down 2, right 5 along the bottom, up 2, left 1, up 2, right 3 along the top, down 4 to the star. 2: 25 moves. 3: No, there is only one way." });

page({ sub: "Walls", title: "Walls push back",
  body: `${EX("The walls in our maze are black. When the player touches black, we move it back.")}
  ${ROW(STACK(["h:when right arrow key pressed", "change x by 10", ["c:if < touching color black? > then", ["change x by -10"]]]), "justify-content:center")}
  ${Q(1, `The player presses → and moves into a wall. What happens? ${ANS(70)}`)}
  ${Q(2, "Write the blocks for the ← key.")}${DRAW(36)}
  ${Q(3, `Why does the player not get stuck inside the wall? ${ANS(70)}`)}`,
  tip: "Act it out: step forward, touch the wall, step back.",
  ans: "1: it moves 10 into the wall, then straight back 10, so it stays outside. 2: when left arrow pressed → change x by −10 → if touching black then change x by 10. 3: it is moved back before the screen shows it." });

page({ sub: "Levels", title: "Level 2!",
  body: `${ROW(STACK(["h:when green flag clicked", "switch backdrop to Level 1", "go to x: -200 y: 150", ["c:forever", [["c:if < touching Flag? > then", ["switch backdrop to Level 2", "go to x: -200 y: 150"]]]]]), "justify-content:center")}
  ${[["What happens when the player touches the flag?", ["The game ends", "Level 2 starts and the player goes back to the start", "Nothing"]], ["Where does the player start on every level?", ["(-200, 150)", "(0, 0)", "(200, -150)"]], ["Which block makes the new maze appear?", ["switch backdrop to Level 2", "go to x y", "forever"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 1)}`).join("")}`,
  tip: "Each level is a new backdrop with a new maze drawn on it.",
  ans: "1: Level 2 starts and the player goes back to the start. 2: (−200, 150). 3: switch backdrop to Level 2." });

page({ sub: "Timers", title: "Beat the clock",
  body: `${ROW(`${STACK(["h:when green flag clicked", "set Time to 30", ["c:repeat until < Time = 0 >", ["wait 1 second", "change Time by -1"]], "say Time’s up!", "stop all"])}${ic("timer", 32)}`, "gap:10mm;justify-content:center")}
  ${[["After 10 seconds, Time is", 1], ["After 25 seconds, Time is", 2], ["How many seconds until “Time’s up!”?", 3]].map(([t, k]) => Q(k, `${t} ${ANS(16)}`)).join("")}
  ${Q(4, `To make the game easier, set Time to… ${OPTS(["15", "60"], 2)}`)}`,
  tip: "Count down from 30 together using a clock.",
  ans: "1: 20. 2: 5. 3: 30 seconds. 4: 60." });

page({ sub: "Maps", title: "My city map",
  body: `${ROW(`${COORD([[-100, 100, "school"], [100, -100, "house"], [-200, -200, "tree"], [200, 200, "bus"]], 100)}<div class="fill" style="flex:1">${[["school", "School"], ["house", "Home"], ["tree", "Park"], ["bus", "Bus stop"]].map(([i, t]) => `<div class="row">${ic(i, 11)} ${t}: ( ${ANS(12)} , ${ANS(12)} )</div>`).join("")}</div>`, "gap:6mm;align-items:center;flex-wrap:nowrap")}
  ${Q(1, `From Home to School: change x by ${ANS(16)} and change y by ${ANS(16)}`)}
  ${Q(2, `Which is closer to the centre (0, 0), the school or home? ${OPTS(["School", "Home", "Both the same"], 3)}`)}`,
  tip: "Draw a simple map of your own street together.",
  ans: "School (−100, 100); Home (100, −100); Park (−200, −200); Bus stop (200, 200). Q1: change x by −200, change y by 200. Q2: both the same." });

page({ sub: "Maps", title: "How many key presses?",
  body: `${EX("Each key press moves the player <b>one square</b> (100 steps).")}
  ${ROW(COORD([[-200, -200, "child"], [100, 100, "school"], [200, -100, "bus"]], 100), "justify-content:center")}
  ${Q(1, `From the child to the school: → ${ANS(10)} times and ↑ ${ANS(10)} times.`)}
  ${Q(2, `From the school to the bus: → ${ANS(10)} times and ↓ ${ANS(10)} times.`)}
  ${Q(3, `Total key presses for the whole trip: ${ANS(16)}`)}`,
  tip: "Count squares on the grid with a finger.",
  ans: "1: → 3, ↑ 3. 2: → 1, ↓ 2. 3: 9." });

page({ sub: "Project", title: "Design my maze level",
  body: `${EX("Colour the walls black. Mark S for start and E for end. Make sure there is a way through!")}
  ${ROW(`<div class="mz" style="grid-template-columns:repeat(10,13mm)">${Array.from({ length: 80 }, () => `<div style="width:13mm;height:13mm"></div>`).join("")}</div>`, "justify-content:center")}
  ${Q(1, `My city: ${ANS(40)} &nbsp; Timer: ${ANS(16)} seconds`)}`,
  tip: "Test the maze with a finger before building it.",
  ans: "Any maze with a path from S to E." });

page({ sub: "Debugging", title: "Maze bug hunt",
  body: `${Q(1, "The player walks straight through the walls.")}${ROW(STACK(["h:when right arrow key pressed", "change x by 10", ["c:if < touching color green? > then", ["change x by -10"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(2, "The timer goes below 0: -1, -2, -3…")}${ROW(STACK([["c:forever", ["wait 1 second", "change Time by -1"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(3, "On Level 2, the player starts inside a wall.")}${ROW(STACK(["switch backdrop to Level 2"]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`,
  tip: "Ask: “What did you expect? What happened instead?”",
  ans: "1: the walls are black, so check touching color black. 2: use repeat until Time = 0, then stop. 3: add go to x y for the Level 2 start square." });

page({ sub: "Review", title: "Maze words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["wall", "level", "timer", "map", "collision"], ["Something the player cannot walk through is a ___.", "When the player bumps into a wall, it is a ___.", "A new, harder maze is the next ___.", "A countdown is a ___.", "A drawing of streets and places is a ___."])}
  ${Q(2, "Draw a place in your city that could be in your maze.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a wall, b collision, c level, d timer, e map." });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Arcade Showcase", title: "Quiz Master", question: "How can my game ask a question, check the answer and talk back?",
  art: ["question", "planet", "speech"], badge: "Quiz Master",
  badgeHow: "Build a quiz using ask and answer, if-else and a score.",
  learn: ["ask a question and use the answer", "check answers with if-else", "keep a quiz score", "make the quiz talk and translate", "show my games at the arcade"] });

page({ sub: "Ask and answer", title: "Ask a question",
  body: `${EX(`${B("ask What is your favourite planet? and wait")} shows a box for the player to type in. Whatever they type is kept in ${B("answer")}.`)}
  ${[["The player types Mars.", "What is in answer?"], ["The player types 8.", "What is in answer?"], ["The player types Jaipur.", "What will the sprite say?"]].map(([a, q], k) => Q(k + 1, `${a} ${q} ${k === 2 ? B("say join Hello from answer") : ""} ${ANS(40)}`)).join("")}
  ${ROW(ic("question", 30), "justify-content:center")}`,
  tip: "Play a question game at dinner: one asks, one answers.",
  ans: "1 Mars. 2 8. 3 Hello from Jaipur." });

page({ sub: "Checking", title: "Right or wrong?",
  body: `${ROW(STACK(["h:when green flag clicked", "ask What is 5 + 3? and wait", ["c:if < answer = 8 > then", ["say Correct!", "change Score by 1"]], ["c:else", ["say Try again!"]]]), "justify-content:center")}
  ${[8, 9, 53].map((a, k) => Q(k + 1, `The player types <b>${a}</b>. The sprite says ${ANS(40)}. Score goes up? ${OPTS(["Yes", "No"], 2)}`)).join("")}`,
  tip: "Make up your own maths question and check it the same way.",
  ans: "1 Correct!, yes. 2 Try again!, no. 3 Try again!, no." });

page({ sub: "Solar System", title: "Planet quiz",
  body: `${ROW(ic("planet", 34), "justify-content:center")}
  ${FILL(["Mercury", "Jupiter", "Earth", "Saturn", "Mars", "8"], ["The planet closest to the Sun is ___.", "The biggest planet is ___.", "We live on ___.", "The planet with famous rings is ___.", "The red planet is ___.", "There are ___ planets in our Solar System."])}`,
  tip: "Look at a picture of the Solar System together.",
  ans: "a Mercury, b Jupiter, c Earth, d Saturn, e Mars, f 8." });

page({ sub: "States of India", title: "Capital quiz",
  body: `${Q(1, "Join each state to its capital.")}
  ${MATCH(["Rajasthan", "Kerala", "West Bengal", "Maharashtra", "Tamil Nadu"], ["Mumbai", "Chennai", "Jaipur", "Kolkata", "Thiruvananthapuram"])}
  ${Q(2, `Write a quiz question about your own state. ${ANS(90)}`)}`,
  tip: "Find these states on a map of India.",
  ans: "Rajasthan → Jaipur; Kerala → Thiruvananthapuram; West Bengal → Kolkata; Maharashtra → Mumbai; Tamil Nadu → Chennai." });

page({ sub: "Score", title: "Keep the quiz score",
  body: `${EX("The score starts at 0. Each correct answer adds 1. A wrong answer adds nothing.")}
  <table class="tbl"><tr><th>Question</th><th>Right or wrong</th><th>Score after</th></tr>${["Right", "Wrong", "Right", "Right", "Wrong"].map((r, k) => `<tr style="height:11mm"><td>${k + 1}</td><td>${r}</td><td></td></tr>`).join("")}</table>
  ${Q(1, `Final score: ${ANS(14)} out of 5`)}
  ${Q(2, `If wrong answers took away 1 point, the final score would be ${ANS(14)}`)}`,
  tip: "Keep score in a family quiz the same way.",
  ans: "1, 1, 2, 3, 3. Final 3 out of 5. Q2: 1 (3 right minus 2 wrong)." });

page({ sub: "Talking quiz", title: "Speak and translate",
  body: `${EX("Scratch has <b>extensions</b> that can speak out loud and translate words.")}
  ${Q(1, "Join each block to what it does.")}
  ${MATCH([B("speak Hello!"), B("translate Hello to Hindi"), B("set voice to tenor"), B("ask … and wait")], ["Shows a box for the player to type", "Says the words out loud", "Changes how the voice sounds", "Turns the word into नमस्ते"])}
  ${Q(2, `Which language would you add to your quiz? ${ANS(50)}`)}${ROW(ic("speech", 26), "justify-content:center")}`,
  tip: "Teach your child a word in your home language for the quiz.",
  ans: "speak → says it out loud; translate → turns it into नमस्ते; set voice → changes the voice; ask → shows a box to type." });

page({ sub: "Project", title: "Plan my talking quiz",
  body: `${TABLE(["#", "Question", "Correct answer", "Feedback if wrong"], 5, 16, ["1", "2", "3", "4", "5"])}
  ${Q(1, `Topic: ${OPTS(["Solar System", "States of India", "My own"], 3)}`)}
  ${Q(2, `Language for translation: ${ANS(50)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any 5 questions with answers." });

page({ sub: "Debugging", title: "Quiz bug hunt",
  body: `${Q(1, "The score does not start at 0 for a new player.")}${ROW(STACK(["h:when green flag clicked", "ask Question 1 and wait"]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(2, "Nothing happens when the answer is wrong.")}${ROW(STACK([["c:if < answer = Jaipur > then", ["say Correct!"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(3, "It says “Correct!” before the player answers.")}${ROW(STACK(["say Correct!", "ask Capital of Rajasthan? and wait"]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`,
  tip: "Read each program aloud, one block at a time.",
  ans: "1: add set Score to 0 after the flag. 2: use if-else and say Try again in the else. 3: ask first, then check the answer with an if." });

page({ sub: "Review", title: "Quiz words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["ask", "answer", "if-else", "score", "translate"], ["The ___ block shows a question and waits.", "What the player types is kept in ___.", "To do one thing if right and another if wrong, use ___.", "The number of right answers is the ___.", "To change a word into another language, ___ it."])}
  ${Q(2, "Draw your quiz game screen.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a ask, b answer, c if-else, d score, e translate." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Machines that Learn", question: "Can we teach a computer to sort rubbish into the right bin?",
  art: ["fish", "bin", "brain"], badge: "AI Trainer",
  badgeHow: "Train, test and improve an object classifier, and explain one way data can make it unfair.",
  learn: ["sort examples for an AI", "follow train, test, improve", "pick good training examples", "build a recycle sorter", "spot unfair data and stay safe"] });

page({ sub: "AI for Oceans", title: "Fish or trash?",
  body: `${EX("In AI for Oceans, you teach a computer which things belong in the sea. Your labels are its <b>examples</b>.")}
  ${Q(1, "Write F (fish, keep in the sea) or T (trash, take out).")}
  ${CELLS([["fish","Fish"],["bottle","Plastic bottle"],["can","Tin can"],["fish","Small fish"],["paper","Wet paper"],["crocodile","Crocodile"]], 3, 24, `<span class="box" style="width:12mm;height:12mm"></span>`)}
  ${Q(2, `Is a crocodile a fish? Should it stay in the water? ${ANS(60)}`)}`,
  tip: "Talk about why plastic in the sea is a problem.",
  ans: "F: fish, small fish. T: bottle, can, wet paper. Crocodile: not a fish, but it is an animal, so it stays (it is not trash)." });

page({ sub: "Training", title: "Train, test, improve",
  body: `${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "Test it with new objects it has never seen"], [null, "Collect lots of example pictures"], [null, "Add more examples where it made mistakes"], [null, "Label each example (Paper, Plastic…)"], [null, "Train the model"]], 1)}
  ${Q(2, `What is the computer learning from? ${ANS(60)}`)}${ROW(ic("brain", 28), "justify-content:center")}`,
  tip: "This is how all AI is made: examples, training, testing.",
  ans: "Collect (1), label (2), train (3), test (4), add more examples (5). Q2: the labelled examples." });

page({ sub: "Training", title: "Good examples",
  body: `${EX("Two teams trained a model to spot a <b>bottle</b>.")}
  ${ROW(`<div class="choice" style="flex-direction:column;align-items:flex-start;gap:2mm"><b>Team A</b><span>10 photos of the same bottle, same place, same light</span>${BOX(10)}</div><div class="choice" style="flex-direction:column;align-items:flex-start;gap:2mm"><b>Team B</b><span>30 photos of different bottles, from different sides, in different places</span>${BOX(10)}</div>`, "gap:6mm;flex-wrap:nowrap")}
  ${Q(1, "Tick the team whose model will work better.")}
  ${Q(2, `Why? ${ANS(90)}`)}
  ${Q(3, `What else could Team A add? ${ANS(90)}`)}`,
  tip: "More different examples make better learning, for people and machines.",
  ans: "1 Team B. 2: more and different examples. 3: other bottles, other angles, other backgrounds and lights." });

page({ sub: "Recycle sorter", title: "Which bin?",
  body: `${Q(1, "Write the label the sorter should give: Paper, Plastic, Metal or Nothing.")}
  ${CELLS([["paper","Newspaper"],["bottle","Water bottle"],["can","Juice can"],["book","Old notebook"],["coin","Steel coin"],[null,"Empty table"]], 3, 24, `<span class="box" style="width:26mm;height:11mm"></span>`)}
  ${Q(2, `Why does the sorter need a “Nothing” label? ${ANS(80)}`)}${ROW(ic("bin", 26), "justify-content:center")}`,
  tip: "Sort your home rubbish into paper, plastic and metal together.",
  ans: "Paper: newspaper, notebook. Plastic: bottle. Metal: can, coin. Nothing: empty table. Q2: so it does not guess a bin when nothing is there." });

page({ sub: "Confidence", title: "How sure is it?",
  body: `${EX("The model shows how sure it is. <b>Paper 90%</b> means it is very sure it sees paper.")}
  ${[["Paper 90%, Plastic 10%", ["Very sure it is paper", "Not sure at all"]], ["Plastic 50%, Metal 50%", ["Very sure", "It cannot decide"]], ["Metal 70%, Plastic 30%", ["Probably metal", "Definitely plastic"]]].map(([t, o], k) => `${Q(k + 1, `<b>${t}</b>`)}${OPTS(o, 2)}`).join("")}
  ${Q(4, `What should we do when it says 50% and 50%? ${ANS(80)}`)}`,
  tip: "Percent means “out of 100”.",
  ans: "1 very sure it is paper. 2 it cannot decide. 3 probably metal. 4 add more examples of both to help it learn the difference." });

page({ sub: "Fairness", title: "Unfair data",
  body: `${EX("A model learned “shoe” only from photos of <b>black school shoes</b>. Then it saw red sandals and chappals and said “not a shoe”.")}
  ${Q(1, "True or false?")}
  ${TF(["The model is unfair because its examples were all the same kind.", "The model is always right.", "Adding many kinds of shoes would help.", "Bad data can make AI unfair to some people or things.", "We should check AI, not just trust it."])}`,
  tip: "Ask: “Whose shoes were missing from the examples?”",
  ans: "a True, b False, c True, d True, e True." });

page({ sub: "Staying safe", title: "Objects only, never faces",
  body: `${EX("In class, we train models on <b>objects only</b>. We never use photos of people’s faces.")}
  ${Q(1, "Tick what is OK to train with. Cross what is not.")}
  ${ORDER([[null, "Photos of bottles and cans"], [null, "Photos of my classmates’ faces"], [null, "Pictures of fruits"], [null, "A video of my friend without asking"], [null, "Drawings of shapes"], [null, "My family photos"]], 2)}
  ${Q(2, `Why do we not use faces? ${ANS(90)}`)}`,
  tip: "Photos of people are private. Always ask before taking or sharing them.",
  ans: "OK: bottles and cans, fruits, shapes. Not OK: faces, video without asking, family photos. Q2: faces are private information." });

page({ sub: "Improving", title: "Fix the model",
  body: `${EX("Our sorter keeps calling <b>metal cans</b> “plastic”.")}
  ${Q(1, "Tick the best ways to improve it.")}
  ${ORDER([[null, "Add more photos of cans"], [null, "Delete all the plastic photos"], [null, "Take can photos from different sides"], [null, "Shout at the computer"], [null, "Test it again after training"], [null, "Add photos of cans in different light"]], 2)}
  ${Q(2, `After improving, how do we know it is better? ${ANS(80)}`)}`,
  tip: "Improve, then test again. Just like the B-U-G routine.",
  ans: "Good ways: 1, 3, 5, 6. Q2: test it with new cans and count how many it gets right." });

page({ sub: "Review", title: "AI words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["examples", "train", "test", "label", "bias"], ["AI learns from ___.", "Giving each example a name is to ___ it.", "To teach the model, we ___ it.", "To check it with new objects, we ___ it.", "When bad data makes AI unfair, it is called ___."])}
  ${Q(2, "Draw your recycle sorter sorting something.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a examples, b label, c train, d test, e bias." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Revonix Expo", title: "Game Jam Capstone", question: "Can I design, build and explain my very own game that someone else wants to play?",
  art: ["joystick", "trophy", "coin"], badge: "Capstone Complete",
  badgeHow: "Finish your game with a game plan, a playtest change, and a walk-through with a live change.",
  learn: ["come up with a game idea", "plan the goal, rules, challenge and feedback", "use forever, if and a variable", "playtest and balance my game", "present at the Revonix Expo"] });

page({ sub: "Idea", title: "My game idea",
  body: `${EX("Mix and match to get an idea. Circle one from each list, or write your own.")}
  <table class="tbl"><tr><th>Theme</th><th>Hero</th><th>Goal</th></tr>${[["Monsoon", "Robo", "Catch things"], ["Space", "A cat", "Dodge things"], ["Festival", "A kite", "Reach the end"], ["Cricket", "A monkey", "Answer questions"], ["My own:", "My own:", "My own:"]].map((r) => `<tr style="height:11mm">${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>
  ${Q(1, `My game in one sentence: ${ANS(110)}`)}${ROW(`${ic("rocket", 22)}${ic("kite", 22)}${ic("ball", 22)}`, "justify-content:center;gap:12mm")}`,
  tip: "Help your child pick an idea they are excited about.",
  ans: "Any idea." });

page({ sub: "Plan", title: "Game plan",
  body: `${TABLE(["Part", "My game"], 5, 18, ["Goal", "Rules", "Challenge", "Feedback", "How you win / lose"])}
  ${Q(1, "Draw the start screen.")}${DRAW(54)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with all parts." });

page({ sub: "Blocks", title: "Must-have blocks",
  body: `${EX("Your game must use these. Tick when each one works.")}
  <table class="tbl"><tr><th>Must have</th><th>Example</th><th>✔</th></tr>
  ${[["An event", HAT("when green flag clicked")], ["A forever loop", B("forever")], ["An if with sensing", B("if touching … then")], ["A variable", "Score, Lives or Time"], ["Feedback", B("start sound") + " " + B("say")], ["A reset", B("set Score to 0") + " " + B("go to x y")]].map(([a, b]) => `<tr style="height:12mm"><td><b>${a}</b></td><td>${b}</td><td>${BOX(9)}</td></tr>`).join("")}</table>
  ${Q(1, `My extra idea (levels, timer, quiz, AI…): ${ANS(80)}`)}`,
  tip: "Ask your child where each block is used in the game.",
  ans: "Any ticks." });

page({ sub: "Design", title: "Level design",
  body: `${EX("Draw where everything goes on the stage. Write the start position.")}
  ${ROW(COORD([], 120), "justify-content:center")}
  ${Q(1, `Player starts at ( ${ANS(12)} , ${ANS(12)} )`)}`,
  tip: "Use the grid to plan exact positions.",
  ans: "Any design." });

page({ sub: "Playtest", title: "Playtest log",
  body: `${TABLE(["Tester", "Fun? ☆☆☆", "Too easy / too hard?", "One idea"], 4, 16)}
  ${Q(1, "The change I made because of the playtest:")}${LINES(2)}`,
  tip: "Be a tester! Give one kind, honest idea.",
  ans: "Any playtest notes." });

page({ sub: "Balance", title: "Too easy or too hard?",
  body: `${Q(1, "Join each problem to a fix.")}
  ${MATCH(["Players win in 5 seconds", "Nobody can ever win", "Players get bored after a minute", "Players don’t know what to do"], ["Make enemies slower or give more lives", "Show the goal on the start screen", "Make it faster or add more enemies", "Add a level 2 or a timer challenge"])}
  ${Q(2, `Is your game too easy, too hard, or just right? ${ANS(50)}`)}`,
  tip: "A balanced game is hard enough to be exciting, but fair.",
  ans: "win in 5 seconds → make it faster/more enemies; nobody wins → slower enemies/more lives; bored → level 2 or a timer; don’t know what to do → show the goal." });

page({ sub: "Walk me through it", title: "Explain my game",
  body: `${["My game is called… and the goal is…", "The player controls it by…", "The if-block I am proudest of is…", "My variable is… and it changes when…", "A playtest change I made was…", "If I had more time, I would add…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "Practise explaining at home. Ask your child to change one number live.",
  ans: "Any answers." });

page({ sub: "Expo", title: "My Expo poster",
  body: `<div class="poster"><b>${ANS(90)}</b><div class="pgrid"><div><span>Screenshot or drawing</span></div><div><span>How to play</span></div><div><span>Controls</span></div><div><span>Made by (first name only)</span></div></div></div>`,
  tip: "First names only on the poster.",
  ans: "Any poster." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${EX("Play two friends’ games at the Expo. Give one Glow and one Grow.")}
  ${[1, 2].map((n) => `<div class="gg"><b>Game ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any kind, specific feedback." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Reflect & Level Up", question: "How have I grown, and what will I build next?",
  art: ["book", "speech", "rocket"], badge: "Voice Storyteller",
  badgeHow: "Make a talking storybook that speaks and translates (bonus portfolio badge).",
  learn: ["look back at my year of games", "review all my coding words", "plan a talking storybook", "translate words into my home language", "get ready for Class 5: Young Inventors"] });

page({ sub: "My year", title: "My year of games",
  body: `${Q(1, "Join each month to its project.")}
  ${MATCH(["April", "July", "August", "October", "November", "December", "January"], ["Recycle sorter AI", "Kolam pattern generator", "Click-the-sprite game", "Talking quiz", "Catch the Falling Mangoes", "Move-the-character game", "City maze game"])}
  ${Q(2, `My favourite project: ${ANS(60)}`)}`,
  tip: "Look at your child’s portfolio together.",
  ans: "April → click game; July → move-the-character; August → mangoes; October → kolam; November → maze; December → quiz; January → recycle sorter." });

page({ sub: "Words", title: "Coding words",
  body: `${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Coordinates", "Condition", "Variable", "Forever", "Degrees", "Collision", "Training data", "Debug"], ["Find and fix a mistake", "A yes/no question", "Examples an AI learns from", "(x, y) position", "A box that holds a number", "Repeats until the game stops", "Bumping into something", "How big a turn is"])}`,
  tip: "Ask your child to explain each word in their own words.",
  ans: "Coordinates → (x, y); condition → yes/no question; variable → box with a number; forever → repeats until stop; degrees → size of a turn; collision → bumping; training data → AI examples; debug → find and fix." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[["The centre of the stage is…", ["(0, 0)", "(100, 100)", "(240, 180)"]], ["To keep checking keys, use…", ["forever", "wait", "hide"]], ["A square needs a turn of…", ["90°", "60°", "120°"]], ["To stop at walls, check…", ["touching color", "pick random", "say"]], ["What the player types is kept in…", ["answer", "score", "costume"]], ["AI learns from…", ["examples", "luck", "nothing"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 (0, 0). 2 forever. 3 90°. 4 touching color. 5 answer. 6 examples." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, `Where is the star? ( ${ANS(12)} , ${ANS(12)} )`)}${ROW(COORD([[200, -100, "star"]], 70), "padding-left:11mm")}
  ${Q(2, `Score is 2. ${B("change Score by 3")} runs twice. Score is ${ANS(14)}`)}
  ${Q(3, `What does this draw? ${STACK([["c:repeat 3", ["move 100 steps", "turn ↻ 120°"]]])} ${ANS(30)}`)}
  ${Q(4, `If answer = 10 then say “Yes” else say “No”. The player types 9. It says ${ANS(20)}`)}`,
  tip: "Use the grid to check question 1.",
  ans: "1 (200, −100). 2 8. 3 a triangle. 4 No." });

page({ sub: "Talking storybook", title: "Plan my talking storybook",
  body: `${EX("Make a short story that <b>speaks</b> and <b>translates</b> into Hindi or your home language.")}
  ${BOARD(3, 46, ["Page 1", "Page 2", "Page 3"])}
  ${Q(1, `Language: ${ANS(50)}`)}${Q(2, `Who is in the story? ${ANS(80)}`)}`,
  tip: "Ask a grandparent to help with words in your home language.",
  ans: "Any plan." });

page({ sub: "Translate", title: "Word swap",
  body: `${Q(1, "Write each word in Hindi or your home language.")}
  <table class="tbl"><tr><th>English</th><th>Hindi</th><th>My home language</th></tr>${[["Water", "पानी"], ["Friend", "दोस्त"], ["Tree", "पेड़"], ["Sun", "सूरज"], ["Thank you", "धन्यवाद"], ["Game", "खेल"]].map(([e, h], k) => `<tr style="height:11mm"><td>${e}</td><td>${k < 2 ? h : ""}</td><td></td></tr>`).join("")}</table>
  ${Q(2, `Which block translates words in Scratch? ${ANS(50)}`)}`,
  tip: "Two words are done as examples. Your child fills in the rest.",
  ans: "Tree पेड़, Sun सूरज, Thank you धन्यवाद, Game खेल. Q2: translate … to …." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can use (x, y) coordinates.", "I can use if and if-else.", "I can keep score with a variable.", "I can debug with the B-U-G routine.", "I can draw shapes with repeat and turn.", "I can add walls and a timer.", "I can build a quiz with ask and answer.", "I can explain how AI is trained."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Class 5: Young Inventors",
  body: `${EX("Next year you will be an <b>inventor</b>: plan with flowcharts, build multi-level games, and use AI to control a game with your hands or voice.")}
  ${Q(1, `A problem at my school I would like to solve: ${ANS(80)}`)}
  ${Q(2, "Draw your invention.")}${DRAW(60)}
  ${Q(3, `Who would it help? ${ANS(80)}`)}`,
  tip: "Talk about small problems at home or school that a game or app could help with.",
  ans: "Any answers." });

page({ sub: "Summer challenge", title: "Summer coding challenge",
  body: `${Q(1, "Find the way through the maze.")}${ROW(WMAZE(["S.#...#..", ".##.#.#.#", "....#...#", "#.###.#..", "..#...#E."], 14), "justify-content:center")}
  ${Q(2, "Write the program for a hexagon.")}${DRAW(34)}
  ${Q(3, "Teach a grown-up how (x, y) works. What did they say?")}${LINES(1)}`,
  tip: "Keep coding fun over the holidays. Unplugged puzzles count too!",
  ans: "1: any path from S to the star along white squares. 2: repeat 6 [move, turn 60°]. 3: any answer." });
