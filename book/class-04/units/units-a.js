/* Class 4 workbook (Game Builders), Units 1–6 (April to October). Follows curriculum/class-04-game-builders. */

/* Maze with walls: rows of text, "#" wall, "S" start, "E" end, "." path. */
function WMAZE(rows, size = 13, s = "robot", e = "star") {
  const cols = rows[0].length;
  let h = "";
  rows.join("").split("").forEach((c) => {
    h += `<div style="width:${size}mm;height:${size}mm;${c === "#" ? "background:#111" : ""}">${c === "S" ? ic(s, size - 3) : c === "E" ? ic(e, size - 3) : ""}</div>`;
  });
  return `<div class="mz" style="grid-template-columns:repeat(${cols},${size}mm)">${h}</div>`;
}

/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "From Stories to Games", question: "What makes a game fun to play?",
  art: ["joystick", "dice", "trophy"], badge: "Game Spark",
  badgeHow: "Build a working click-the-sprite game with a goal, a rule and feedback, and name the 4 parts of a fun game.",
  learn: ["tell a story from a game", "find the goal, rules, challenge and feedback", "refresh my Scratch skills", "build a click-the-sprite game", "make a game harder or easier"] });

page({ sub: "Stories and games", title: "Story or game?",
  body: `${EX("In a <b>story</b> you watch or read what happens. In a <b>game</b> you <b>play</b>, and what you do changes what happens.")}
  ${Q(1, "Write S for story or G for game.")}
  ${CELLS([["book","A Panchatantra tale"],["dice","Ludo"],["tv","A cartoon on TV"],["ball","Cricket"],["film","A film"],["joystick","A video game"]], 3, 24, `<span class="box" style="width:12mm;height:12mm"></span>`)}
  ${Q(2, `What is the biggest difference between a story and a game? ${ANS(70)}`)}`,
  tip: "Ask: “In this one, do you get to choose what happens?”",
  ans: "S: tale, cartoon, film. G: Ludo, cricket, video game. Q2: in a game the player makes choices that change what happens." });

page({ sub: "Parts of a game", title: "Four parts of a fun game",
  body: `${EX("Every good game has a <b>goal</b>, <b>rules</b>, a <b>challenge</b> and <b>feedback</b>.")}
  ${Q(1, "Join each part to an example from cricket.")}
  ${MATCH(["Goal", "Rule", "Challenge", "Feedback"], ["The umpire signals a FOUR", "Score more runs than the other team", "A very fast bowler", "You are out if the ball hits the stumps"])}
  ${Q(2, "Draw your favourite game and label its goal.")}${DRAW(54)}`,
  tip: "Talk about a game your family plays. What is its goal?",
  ans: "Goal → score more runs; rule → out if the ball hits the stumps; challenge → a fast bowler; feedback → the umpire signals a four." });

page({ sub: "Parts of a game", title: "Take apart a game",
  body: `${EX("Pick two games you know. Fill in the four parts for each.")}
  ${TABLE(["", "Game 1: Ludo", "Game 2: ____________"], 4, 20, ["Goal", "Rules", "Challenge", "Feedback"])}
  ${ROW(`${ic("dice", 24)}${ic("ball", 24)}${ic("joystick", 26)}`, "justify-content:center;gap:12mm")}`,
  tip: "Any sensible answers. Ludo: get all your tokens home first.",
  ans: "Ludo: goal get all tokens home; rules move by the dice, a 6 to start; challenge others can cut your token; feedback tokens go home, dice numbers. Game 2: any." });

page({ sub: "Scratch refresh", title: "Remember Scratch?",
  body: `${[["Where does the game happen?", ["Stage", "Code area", "Block palette"]], ["A character in Scratch is a…", ["sprite", "backdrop", "hat"]], ["Which block goes on top?", [HAT("when green flag clicked"), B("move 10 steps")]], ["To repeat blocks we use…", ["repeat", "say", "hide"]], ["A different look for a sprite is a…", ["costume", "sound", "variable"]], ["Blocks run…", ["top to bottom", "bottom to top", "all at once"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, o.length)}`).join("")}`,
  tip: "If your child finds this hard, look back at the Class 3 workbook together.",
  ans: "1 Stage. 2 sprite. 3 when green flag clicked. 4 repeat. 5 costume. 6 top to bottom." });

page({ sub: "Click game", title: "Read the click game",
  body: `${ROW(`${STACK(["h:when this sprite clicked", "change Score by 1", "start sound Pop", "go to random position"])}${ic("cat", 28)}`, "gap:12mm")}
  ${Q(1, "What happens when you click the cat? Tick all that are true.")}${OPTS(["The score goes up by 1", "A pop sound plays", "The cat jumps to a new place", "The game ends"], 2)}
  ${Q(2, `Which block is the <b>feedback</b>? ${ANS(50)}`)}
  ${Q(3, `Why does the cat move to a random position? ${ANS(80)}`)}`,
  tip: "Ask your child to act it out: you are the cat, they click you.",
  ans: "1 first three are true. 2 start sound Pop (and the score changing). 3 So the player cannot just keep clicking the same spot; it adds a challenge." });

page({ sub: "Click game", title: "Harder or easier?",
  body: `${Q(1, "Write H if the change makes the game harder, or E if it makes it easier.")}
  ${ORDER([[null, "The cat gets smaller"], [null, "The cat moves faster"], [null, "You get 2 points for each click"], [null, "You only have 10 seconds"], [null, "The cat waits longer before it moves"], [null, "There are 3 cats to click"]], 2)}
  ${Q(2, `A game that is too easy is… ${OPTS(["boring", "fun", "scary"], 3)}`)}
  ${Q(3, `What one change would make your click game more fun? ${ANS(70)}`)}`,
  tip: "Good games are not too easy and not too hard.",
  ans: "1: H, H, E, H, E, E (more targets makes clicking easier). 2 boring. 3 any." });

page({ sub: "Feedback", title: "Tell the player",
  body: `${EX("<b>Feedback</b> tells the player what just happened.")}
  ${Q(1, "Join each moment to good feedback.")}
  ${MATCH(["You catch the target", "You miss", "You win the game", "You lose a life"], ["A “boing” sound", "Fireworks and “You win!”", "A cheerful pop and +1", "A heart disappears"])}
  ${ROW(`${ic("sound", 20)}${ic("heart", 20)}${ic("trophy", 20)}`, "justify-content:center;gap:14mm")}`,
  tip: "Notice the sounds and lights in games you play together.",
  ans: "catch → pop and +1; miss → boing; win → fireworks; lose a life → a heart disappears." });

page({ sub: "Project", title: "Plan my click game",
  body: `${TABLE(["Part", "My game"], 4, 18, ["Goal", "Rule", "Challenge", "Feedback"])}
  ${Q(1, "Draw your sprite and stage.")}${DRAW(60)}
  ${Q(2, `My game’s name: ${ANS(70)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with all four parts." });

page({ sub: "Review", title: "Game words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["goal", "rules", "challenge", "feedback", "score"], ["What you are trying to do is the ___.", "What you can and cannot do are the ___.", "What makes it hard is the ___.", "A sound or a +1 is ___.", "The number of points is the ___."])}
  ${Q(2, "Draw a game you would like to build this year.")}${DRAW(58)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a goal, b rules, c challenge, d feedback, e score." });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "Game Design Camp", question: "How do I design the rules of a game on paper first?",
  art: ["dice", "snake", "ladder"], badge: "Rule Maker",
  badgeHow: "Write a paper game with a goal, 3 or more rules and a win/lose condition, playtest it, and build a Scratch prototype.",
  learn: ["study traditional Indian games", "write clear rules", "decide how to win and lose", "playtest and improve a game", "use random numbers like a dice"] });

page({ sub: "Traditional games", title: "How do you win?",
  body: `${Q(1, "Join each game to how you win it.")}
  ${MATCH(["Lagori (seven stones)", "Snakes and Ladders", "Kho-kho", "Pallanguzhi"], ["Collect the most seeds", "Knock down the stones and rebuild them", "Reach the last square first", "Tag all the players on the other team"])}
  ${Q(2, `Which traditional game do you like best? Why? ${ANS(60)}`)}${ROW(`${ic("stone", 22)}${ic("ball", 22)}${ic("dice", 22)}`, "justify-content:center;gap:14mm")}`,
  tip: "Play one of these games together this week.",
  ans: "Lagori → knock down and rebuild the stones; Snakes and Ladders → reach the last square; Kho-kho → tag all the players; Pallanguzhi → collect the most seeds." });

const SNL = () => `<div class="grid" style="grid-template-columns:repeat(5,1fr);gap:1.5mm">${Array.from({ length: 20 }, (_, k) => { const n = k + 1; return `<div class="cell" style="padding:1.5mm;min-height:17mm"><b>${n}</b>${n === 3 ? ic("ladder", 9) : n === 17 ? ic("snake", 9) : n === 20 ? ic("star", 9) : ""}</div>`; }).join("")}</div>`;
page({ sub: "Board games", title: "Snakes and Ladders lite",
  body: `${EX("<b>Ladder:</b> land on 3 and climb to 11. &nbsp; <b>Snake:</b> land on 17 and slide down to 6. &nbsp; Reach 20 to win.")}
  ${SNL()}
  ${[["You are on 1. You roll 2.", 1], ["You are on 14. You roll 3.", 2], ["You are on 8. You roll 4.", 3], ["You are on 16. You roll 4.", 4]].map(([t, k]) => Q(k, `${t} Where do you end up? ${ANS(18)}`)).join("")}`,
  tip: "Use a coin on the board to check each answer.",
  ans: "1: 11 (ladder). 2: 6 (snake). 3: 12. 4: 20, you win!" });

page({ sub: "Rules", title: "Clear rules",
  body: `${EX("Good rules are <b>short</b>, <b>clear</b> and everyone understands them the same way.")}
  ${Q(1, "Tick the clear rules. Cross the unclear ones.")}
  ${ORDER([[null, "Each player rolls the dice once per turn."], [null, "Move kind of far."], [null, "If you land on a snake, slide to its tail."], [null, "Whoever is best wins."], [null, "The first player to reach 20 wins."], [null, "Do something fun sometimes."]], 1)}
  ${Q(2, "Fix one unclear rule.")}${LINES(2)}`,
  tip: "A rule is clear if two people would do exactly the same thing.",
  ans: "Clear: 1, 3, 5. Unclear: 2, 4, 6." });

page({ sub: "Rules", title: "Write my game rules",
  body: `${Q(1, `My game’s name: ${ANS(70)}`)}
  ${Q(2, `Goal (how to win): ${ANS(100)}`)}
  ${Q(3, "Rules")}${[1, 2, 3, 4].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}
  ${Q(4, `How do you lose? ${ANS(100)}`)}
  ${Q(5, "Draw the board or playing area.")}${DRAW(56)}`,
  tip: "Any game is fine. It must have a goal, at least 3 rules and a way to win or lose.",
  ans: "Any game with a goal, 3+ rules and a win/lose condition." });

page({ sub: "Win or lose", title: "Who won?",
  body: `${EX("<b>Rule:</b> the player with the most points after 3 rounds wins.")}
  <table class="tbl"><tr><th>Player</th><th>Round 1</th><th>Round 2</th><th>Round 3</th><th>Total</th></tr>
  <tr><td>Asha</td><td>4</td><td>2</td><td>5</td><td></td></tr><tr><td>Vikram</td><td>6</td><td>1</td><td>3</td><td></td></tr><tr><td>Neha</td><td>3</td><td>5</td><td>4</td><td></td></tr></table>
  ${Q(1, "Fill in the totals.")}${Q(2, `Who won? ${ANS(40)}`)}${Q(3, `Is it a draw for anyone? Who? ${ANS(50)}`)}
  ${Q(4, `Write a rule for what happens in a draw. ${ANS(90)}`)}`,
  tip: "Adding scores is good maths practice too.",
  ans: "Asha 11, Vikram 10, Neha 12. Neha wins. No draw. Q4: any fair rule, for example play one more round." });

page({ sub: "Playtest", title: "Playtest my game",
  body: `${EX("A <b>playtest</b> is when other people play your game so you can find what to improve.")}
  ${TABLE(["Player", "Was it fun? ☆☆☆", "What was confusing?"], 4, 16)}
  ${Q(1, "One change I will make because of the playtest:")}${LINES(2)}
  ${Q(2, `Did the change make the game better? ${OPTS(["Yes", "Not yet"], 2)}`)}`,
  tip: "Play your child’s game and give one kind, honest idea.",
  ans: "Any playtest notes and one change." });

page({ sub: "Random", title: "Roll the dice",
  body: `${EX(`In Scratch, ${B("pick random 1 to 6")} works like a dice. It gives a number from 1 to 6.`)}
  ${ROW(ic("dice", 30), "justify-content:center")}
  ${Q(1, `Which numbers can ${B("pick random 1 to 6")} give? ${ANS(60)}`)}
  ${Q(2, `Can it give 7? ${OPTS(["Yes", "No"], 2)}`)}
  ${Q(3, `Can it give the same number two times in a row? ${OPTS(["Yes", "No"], 2)}`)}
  ${Q(4, `Which block would make a coin toss (1 or 2)? ${OPTS([B("pick random 1 to 2"), B("pick random 1 to 6"), B("pick random 0 to 10")], 3)}`)}`,
  tip: "Roll a real dice 10 times and write down what you get.",
  ans: "1: 1, 2, 3, 4, 5, 6. 2 No. 3 Yes. 4 pick random 1 to 2." });

page({ sub: "Prototype", title: "From paper to Scratch",
  body: `${EX("A <b>prototype</b> is a first, simple version of your game.")}
  ${Q(1, "Which block in Scratch matches each part of a board game?")}
  ${MATCH(["Rolling the dice", "Moving your token", "Your score", "Starting the game"], [HAT("when green flag clicked"), B("change x by 10"), B("pick random 1 to 6"), "a variable called Score"])}
  ${Q(2, "Draw what your prototype will look like on screen.")}${DRAW(52)}`,
  tip: "The paper game comes first. Scratch is only the second step.",
  ans: "dice → pick random 1 to 6; moving → change x by 10; score → a variable; starting → when green flag clicked." });

page({ sub: "Review", title: "Game design words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["playtest", "rule", "random", "prototype", "draw"], ["When nobody wins, it is a ___.", "A first, simple version of a game is a ___.", "Letting others try your game is a ___.", "“Roll once per turn” is a ___.", "A dice gives a ___ number."])}
  ${Q(2, "Draw the board of your camp game.")}${DRAW(56)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a draw, b prototype, c playtest, d rule, e random." });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Coordinates & Control", question: "How does the computer know where everything is on the stage?",
  art: ["map", "keyboard", "cat"], badge: "Grid Navigator",
  badgeHow: "Place sprites using (x, y), control a character with arrow keys inside a forever loop, and read a position off the stage.",
  learn: ["read and write (x, y) positions", "plot points on a grid", "use go to and glide", "use change x and change y", "move a character with keys in a forever loop"] });

page({ sub: "Coordinates", title: "Where is it?",
  body: `${EX("Every spot on the stage has an address: <b>(x, y)</b>. <b>x</b> goes left and right. <b>y</b> goes up and down. The centre is <b>(0, 0)</b>.")}
  ${ROW(`${COORD([[100, 100, "mango"], [-200, 0, "star"], [0, -100, "cat"], [200, -200, "house"]], 100)}<div class="fill" style="flex:1">${["mango", "star", "cat", "house"].map((i) => `<div class="row">${ic(i, 12)} is at ( ${ANS(16)} , ${ANS(16)} )</div>`).join("")}</div>`, "gap:6mm;align-items:center;flex-wrap:nowrap")}`,
  tip: "Always say x first, then y. Like reading: across, then up.",
  ans: "mango (100, 100); star (−200, 0); cat (0, −100); house (200, −200)." });

page({ sub: "Coordinates", title: "Plot the points",
  body: `${Q(1, "Draw a dot and write the letter at each point.")}
  ${ROW(`${COORD([], 110)}<div class="fill" style="flex:1;font-weight:800">${[["A", "(100, 200)"], ["B", "(-100, -100)"], ["C", "(0, 0)"], ["D", "(200, 0)"], ["E", "(-200, 100)"]].map(([l, p]) => `<div>${l} &nbsp; ${p}</div>`).join("")}</div>`, "gap:6mm;align-items:center;flex-wrap:nowrap")}
  ${Q(2, `Which point is the centre? ${ANS(14)}`)}`,
  tip: "Count across first, then up or down.",
  ans: "A top, right of centre; B bottom left; C centre; D right on the x line; E left, a little above. Q2: C." });

page({ sub: "Coordinates", title: "Bigger or smaller?",
  body: `${Q(1, "True or false?")}
  ${TF(["x gets bigger as you go right.", "y gets bigger as you go down.", "The centre of the stage is (0, 0).", "(-100, 0) is to the left of the centre.", "(0, 200) is near the top of the stage.", "(150, -150) is in the top right corner."])}
  ${ROW(COORD([[0, 0, null, "(0,0)"]], 70), "justify-content:center")}`,
  tip: "Point to places on the grid and ask “left or right? up or down?”",
  ans: "a True, b False, c True, d True, e True, f False (it is bottom right)." });

page({ sub: "Motion", title: "Go to x, y",
  body: `${ROW(COORD([[-100, 100, "apple"], [100, -100, "star"], [200, 200, "mango"], [-200, -200, "bus"]], 96), "justify-content:center")}
  ${[[-100, 100], [200, 200], [100, -100], [-200, -200]].map(([x, y], k) => ROW(`${Q(k + 1, "")}${B(`go to x: ${x} y: ${y}`)}<span>The cat lands on the ${ANS(30)}</span>`, "gap:4mm")).join("")}`,
  tip: "Use a coin as the cat and move it to each address.",
  ans: "1 apple. 2 mango. 3 star. 4 bus." });

page({ sub: "Motion", title: "Change x, change y",
  body: `${EX(`${B("change x by 100")} moves right 100. ${B("change y by -100")} moves down 100.`)}
  ${[["(0, 0)", ["change x by 100", "change y by -100"]], ["(-100, 100)", ["change y by -200", "change x by 300"]], ["(200, 0)", ["change x by -200", "change y by 200"]]].map(([s, b], k) => ROW(`${Q(k + 1, `Start at ${s}`)}${STACK(b)}<span>Ends at ( ${ANS(14)} , ${ANS(14)} )</span>`, "gap:5mm")).join("")}
  ${ROW(COORD([], 70), "justify-content:center")}`,
  tip: "Use the small grid to check each answer with a coin.",
  ans: "1 (100, −100). 2 (200, −100). 3 (0, 200)." });

page({ sub: "Key control", title: "Arrow keys",
  body: `${Q(1, "Join each key to the block that moves the cat the right way.")}
  ${MATCH(["→ right arrow", "← left arrow", "↑ up arrow", "↓ down arrow"], [B("change y by 10"), B("change x by -10"), B("change y by -10"), B("change x by 10")])}
  ${Q(2, "The cat is at (0, 0). You press → 5 times. Each press is change x by 10. Where is it now?")}${ROW(`( ${ANS(14)} , ${ANS(14)} )`, "padding-left:11mm")}`,
  tip: "Act it out with small steps across the room.",
  ans: "→ change x by 10; ← change x by −10; ↑ change y by 10; ↓ change y by −10. Q2: (50, 0)." });

page({ sub: "Forever loop", title: "Keep checking",
  body: `${EX(`${B("forever")} repeats the blocks inside it again and again until the game stops. Games use it to keep checking the keys.`)}
  ${ROW(STACK(["h:when green flag clicked", ["c:forever", ["if key right arrow pressed then", "change x by 10"]]]), "justify-content:center")}
  ${Q(1, "True or false?")}
  ${TF(["Without forever, the cat checks the key only once.", "forever stops by itself after 10 times.", "A game usually needs a forever loop.", "repeat 10 and forever are the same."])}`,
  tip: "A forever loop is like a guard who keeps watching the door.",
  ans: "a True, b False, c True, d False." });

page({ sub: "Project", title: "Plan my move game",
  body: `${EX("Plan a game where the player moves a character with the arrow keys to reach a goal.")}
  ${ROW(`${COORD([], 100)}<div class="fill" style="flex:1"><div>Start at ( ${ANS(12)} , ${ANS(12)} )</div><div>Goal at ( ${ANS(12)} , ${ANS(12)} )</div><div>My character: ${ANS(30)}</div><div>Something to avoid: ${ANS(30)}</div></div>`, "gap:6mm;align-items:center;flex-wrap:nowrap")}
  ${Q(1, "Draw your start, goal and anything to avoid on the grid.")}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Review", title: "Grid words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["x", "y", "centre", "forever", "coordinates"], ["Left and right is the ___ direction.", "Up and down is the ___ direction.", "(0, 0) is the ___ of the stage.", "(x, y) are called ___.", "To keep checking the keys, we use ___."])}
  ${Q(2, `Write the coordinates of the star. ${ANS(30)}`)}${ROW(COORD([[-100, -200, "star"]], 70), "justify-content:center")}`,
  tip: "Go back to any page your child found hard.",
  ans: "a x, b y, c centre, d coordinates, e forever. Q2: (−100, −200)." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "If This, Then That", question: "How does a game decide what happens next?",
  art: ["mango", "basket", "stone"], badge: "If-Then Thinker",
  badgeHow: "Use at least two if blocks with sensing and a working score in “Catch the Falling Mangoes”.",
  learn: ["write if-then rules", "use touching and colour sensing", "keep score with a variable", "use if-else", "build Catch the Falling Mangoes"] });

page({ sub: "Conditions", title: "If… then…",
  body: `${EX("<b>IF</b> it is raining, <b>THEN</b> take an umbrella. The question (“Is it raining?”) is the <b>condition</b>. Its answer is only YES or NO.")}
  ${Q(1, "Join each IF to its THEN.")}
  ${MATCH(["IF the traffic light is red", "IF the milk boils", "IF the bell rings", "IF the mango touches the basket"], ["THEN turn off the gas", "THEN add 1 to the score", "THEN stop", "THEN line up"])}
  ${Q(2, "Write your own if-then rule.")}${LINES(2)}`,
  tip: "Make up silly if-then rules at home: “If Papa claps, everyone jumps!”",
  ans: "red light → stop; milk → turn off the gas; bell → line up; mango → add 1 to the score." });

page({ sub: "Conditions", title: "Find the condition",
  body: `${Q(1, "Underline the condition. Circle the action.")}
  <div class="fill">${["If it is cold, wear a sweater.", "If you are thirsty, drink water.", "If the cat touches the edge, say “Ouch!”", "If the score is 10, show “You win!”", "If the space key is pressed, jump."].map((s, k) => `<div><b>${String.fromCharCode(97 + k)})</b> ${s}</div>`).join("")}</div>
  ${Q(2, `In Scratch, the condition goes in the pointed hole: ${STACK([["c:if < ? > then", ["say Ouch!"]]])}`)}`,
  tip: "The condition is the yes/no question part.",
  ans: "Conditions: a it is cold; b you are thirsty; c cat touches the edge; d score is 10; e space key pressed. Actions: wear a sweater, drink water, say Ouch, show You win, jump." });

page({ sub: "Sensing", title: "The falling mango",
  body: `${ROW(`${STACK(["h:when green flag clicked", "go to x: 0 y: 180", ["c:forever", ["change y by -5", ["c:if < y position < -170 > then", ["go to x: 0 y: 180"]], ["c:if < touching Basket? > then", ["change Score by 1", "go to x: 0 y: 180"]]]]])}${ROW(`${ic("mango", 20)}${ic("basket", 26)}`, "flex-direction:column;gap:6mm")}`, "gap:10mm;align-items:flex-start")}
  ${Q(1, `What does the mango do again and again? ${OPTS(["falls down", "goes up", "spins"], 3)}`)}
  ${Q(2, `What happens when it falls off the bottom? ${ANS(70)}`)}
  ${Q(3, `What happens when it touches the basket? ${ANS(70)}`)}`,
  tip: "Drop a paper ball into a basket to act it out.",
  ans: "1 falls down. 2 it goes back to the top. 3 the score goes up by 1 and it goes back to the top." });

page({ sub: "Variables", title: "The score box",
  body: `${EX(`A <b>variable</b> is a labelled box that holds a number. ${B("set Score to 0")} puts in exactly 0. ${B("change Score by 1")} adds 1.`)}
  ${["Score is 4. change Score by 1 runs two times. Score is now", "Score is 7. set Score to 0 runs. Score is now", "Score is 3. A stone is caught: change Score by -1. Score is now", "Score is 5. set Score to 1 runs three times. Score is now", "Score is 0. change Score by 2 runs four times. Score is now"].map((q, k) => `<div class="row" style="justify-content:space-between"><span>${k + 1}. ${q}</span>${BOX(13)}</div>`).join("")}
  ${Q(6, `Why do we need ${B("set Score to 0")} at the start? ${ANS(60)}`)}`,
  tip: "Use a real box and counters to act out set and change.",
  ans: "1: 6. 2: 0. 3: 2. 4: 1. 5: 8. 6: so every new game starts from zero." });

page({ sub: "Project", title: "Rule table: Catch the Falling Mangoes",
  body: `${EX("Good mangoes add points. Stones take points away. Fill in the rule table before you build.")}
  <table class="tbl"><tr><th>Sprite</th><th>IF …</th><th>THEN …</th><th>Works ✔</th></tr>
  ${[["Stage", "the green flag is clicked", "Score = 0"], ["Basket", "right arrow is pressed", "change x by 8"], ["Basket", "left arrow is pressed", ""], ["Mango", "touching Basket", ""], ["Mango", "y position < -170", ""], ["Stone", "touching Basket", ""], ["My idea", "", ""]].map((r) => `<tr style="height:12mm">${r.map((c) => `<td>${c}</td>`).join("")}<td></td></tr>`).join("")}</table>
  ${ROW(`${ic("mango", 18)}${ic("stone", 18)}${ic("basket", 22)}`, "justify-content:center;gap:12mm")}`,
  tip: "Bring this page to the lab and tick each rule when it works.",
  ans: "Left arrow → change x by −8; mango touching basket → score +1, sound, back to top; mango below −170 → back to top; stone touching basket → score −1, back to top." });

page({ sub: "If-else", title: "Chai or juice?",
  body: `${EX(`With ${B("if … else")} you <b>always</b> do one of two things.`)}
  ${ROW(STACK([["c:if < Score > 5 > then", ["change y by -8"]], ["c:else", ["change y by -4"]]]), "justify-content:center")}
  ${[3, 6, 5, 10].map((s, k) => Q(k + 1, `Score is ${s}. The mango falls ${OPTS(["fast (-8)", "slow (-4)"], 2)}`)).join("")}
  ${Q(5, `What makes the game harder as you play? ${ANS(70)}`)}`,
  tip: "“Greater than 5” means 6 or more, not 5 itself.",
  ans: "1 slow. 2 fast. 3 slow (5 is not greater than 5). 4 fast. 5 the mango falls faster once the score is above 5." });

page({ sub: "Sensing", title: "Colour sensing",
  body: `${EX(`${B("touching color ?")} checks the colour under the sprite.`)}
  ${ROW(STACK(["h:when green flag clicked", ["c:forever", [["c:if < touching color blue? > then", ["say Splash!"]], ["c:if < touching color red? > then", ["go to x: -200 y: 0"]]]]]), "justify-content:center")}
  ${[["walks onto the blue river", 1], ["walks onto the red hot sand", 2], ["walks on green grass", 3]].map(([t, k]) => Q(k, `The cat ${t}. What happens? ${ANS(60)}`)).join("")}
  ${Q(4, `The grass has two shades of green, but the rule picks only one. What goes wrong? ${ANS(70)}`)}`,
  tip: "Computers need the exact colour, unlike our eyes.",
  ans: "1 says Splash! 2 goes back to (−200, 0). 3 nothing. 4 the rule only works on one of the greens." });

page({ sub: "Debugging", title: "Mango bug hunt",
  body: `${Q(1, "The pop sound plays all the time.")}${ROW(STACK([["c:forever", ["start sound Pop", ["c:if < touching Basket? > then", ["change Score by 1"]]]]]), "padding-left:11mm")}${LINES(1)}
  ${Q(2, "The score is stuck at 1.")}${ROW(STACK([["c:if < touching Basket? > then", ["set Score to 1"]]]), "padding-left:11mm")}${LINES(1)}
  ${Q(3, "The mango never comes back to the top.")}${ROW(STACK([["c:if < y position > -170 > then", ["go to x: 0 y: 180"]]]), "padding-left:11mm")}${LINES(1)}`,
  tip: "Ask your child to explain each bug before writing the fix.",
  ans: "1: move the sound inside the if. 2: use change Score by 1, not set. 3: use y position < −170." });

page({ sub: "Review", title: "If-then words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["condition", "if", "else", "variable", "sensing"], ["A yes/no question is a ___.", "A box that holds a number, like Score, is a ___.", "Blocks like “touching Basket?” are ___ blocks.", "The ___ block only runs its blocks when the answer is yes.", "With ___, the other blocks run when the answer is no."])}
  ${Q(2, "Write one more rule for your mango game.")}${LINES(2)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a condition, b variable, c sensing, d if, e else." });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Bug Hunter", question: "How do real programmers find and fix bugs without guessing?",
  art: ["question", "pen", "robot"], badge: "Bug Hunter",
  badgeHow: "Fix 3 of the 5 Bug Hunt Pack bugs using the B-U-G routine and submit a credited, debugged remix.",
  learn: ["use the B-U-G routine", "read clues to find a bug", "trace a program step by step", "help a friend debug kindly", "remix and give credit"] });

page({ sub: "B-U-G routine", title: "The B-U-G routine",
  body: `${EX("Real programmers do not guess. They follow a routine.")}
  ${ROW(["B", "U", "G"].map((l) => `<div class="sq" style="width:30mm;height:30mm">${l}</div>`).join(""), "justify-content:center;gap:8mm")}
  ${Q(1, "Join each letter to its step.")}
  ${MATCH(["B", "U", "G"], ["Understand why it happens", "Get it fixed, then test again", "Break it: find exactly where it goes wrong"])}
  ${Q(2, `Why do we test again after fixing? ${ANS(80)}`)}`,
  tip: "Use B-U-G for everyday problems too, like a lamp that will not switch on.",
  ans: "B → break it (find where it goes wrong); U → understand why; G → get it fixed and test again. Q2: to check the fix worked and did not break something else." });

page({ sub: "Clues", title: "What is the clue?",
  body: `${Q(1, "Join each problem to the most likely bug.")}
  ${MATCH(["The sprite never moves", "The score keeps going up by itself", "The game starts in the wrong place", "Clicking does nothing"], ["The change Score block is not inside an if", "There is no hat block on top", "The move block has the number 0", "There is no reset at the start"])}
  ${ROW(ic("question", 26), "justify-content:center")}`,
  tip: "Clues help us know where to look first.",
  ans: "never moves → move has 0; score goes up by itself → change Score not inside an if; wrong place → no reset; clicking does nothing → no hat block." });

page({ sub: "Bug Hunt Pack", title: "Bug hunt 1",
  body: `${[["The score does not start at 0 in a new game.", ["h:when green flag clicked", ["c:forever", ["if touching Basket then change Score by 1"]]]], ["The cat should say “Hi” then “Bye”, but only “Bye” shows.", ["h:when green flag clicked", "say Hi", "say Bye for 2 seconds"]], ["The cat should glide right, but it glides left.", ["h:when green flag clicked", "glide 1 secs to x: -200 y: 0"]]].map(([t, s], k) => `${Q(k + 1, t)}${ROW(STACK(s), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`).join("")}`,
  tip: "Use B-U-G: find where, understand why, then fix.",
  ans: "1: add set Score to 0 at the start. 2: use say Hi for 2 seconds. 3: glide to x: 200." });

page({ sub: "Bug Hunt Pack", title: "Bug hunt 2",
  body: `${[["The drum should play 4 times, then stop.", ["h:when green flag clicked", ["c:forever", ["play sound Drum"]]]], ["The cat should turn all the way round.", ["h:when green flag clicked", ["c:repeat 2", ["turn ↻ 90°"]]]], ["Pressing space should make the cat jump.", ["h:when space key pressed", "change y by 50", "change y by -50"]]].map(([t, s], k) => `${Q(k + 1, t)}${ROW(STACK(s), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`).join("")}`,
  tip: "Bug 3 is tricky: the jump happens, but too fast to see.",
  ans: "1: use repeat 4 instead of forever. 2: repeat 4 (or turn 180 twice). 3: add wait 0.3 seconds between the two change y blocks." });

page({ sub: "Tracing", title: "Trace the program",
  body: `${EX("<b>Tracing</b> means following a program one block at a time and writing what changes.")}
  ${ROW(`${STACK(["set Score to 0", ["c:repeat 3", ["change Score by 2"]], "change Score by -1"])}<table class="tbl" style="width:80mm"><tr><th>After…</th><th>Score</th></tr>${["set Score to 0", "1st time round", "2nd time round", "3rd time round", "change by -1"].map((s) => `<tr style="height:10mm"><td>${s}</td><td></td></tr>`).join("")}</table>`, "gap:8mm;align-items:flex-start;flex-wrap:nowrap")}
  ${Q(1, `Final score: ${ANS(16)}`)}`,
  tip: "Tracing is how programmers find bugs without a computer.",
  ans: "0, 2, 4, 6, 5. Final score 5." });

page({ sub: "Teamwork", title: "Helping a friend debug",
  body: `${Q(1, "Tick the helpful things to do. Cross the unhelpful ones.")}
  ${ORDER([[null, "Grab the mouse and fix it yourself"], [null, "Ask, “What did you expect to happen?”"], [null, "Say, “Your game is broken”"], [null, "Ask, “Which block runs first?”"], [null, "Help them test it again after the fix"], [null, "Laugh at the bug"]], 2)}
  ${Q(2, "Write one good question you could ask a friend with a bug.")}${LINES(2)}`,
  tip: "The best helpers ask questions and let their friend find the fix.",
  ans: "Helpful: 2, 4, 5. Unhelpful: 1, 3, 6." });

page({ sub: "Remix", title: "Remix and credit",
  body: `${Q(1, "True or false?")}
  ${TF(["A remix starts from someone else’s project.", "We should write who made the original.", "If we change one colour, we can say it is all ours.", "A good remix fixes bugs or adds new ideas.", "Credit means saying thank you and naming the maker."])}
  ${Q(2, "Write a credit line for a remix of Riya’s maze game.")}<div class="credit">This is a remix of ${ANS(50)}. I changed ${ANS(60)}.</div>`,
  tip: "Credit is good manners for programmers.",
  ans: "a True, b True, c False, d True, e True. Q2: This is a remix of Riya’s maze game. I changed …" });

page({ sub: "Project", title: "Plan my debugged remix",
  body: `${TABLE(["", "What I found", "What I changed"], 3, 22, ["Bug 1", "Bug 2", "New idea"])}
  ${Q(1, "My credit line")}<div class="credit">This is a remix of ${ANS(50)}. I fixed ${ANS(60)}.</div>`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with fixed bugs and a credit line." });

page({ sub: "Review", title: "Bug hunter words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["bug", "debug", "trace", "test", "credit"], ["A mistake in a program is a ___.", "To find and fix a mistake is to ___.", "To follow a program block by block is to ___ it.", "After a fix, we ___ it again.", "Naming the maker of a project is giving ___."])}
  ${Q(2, "Draw the funniest bug you found this month.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a bug, b debug, c trace, d test, e credit." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "Pen Art & Kolams", question: "How can a computer draw patterns with turns and loops?",
  art: ["pen", "rangoli", "protractor"], badge: "Kolam Coder",
  badgeHow: "Make a Pen pattern with nested repeat and turn, explain the turn angle (360 ÷ sides), and show symmetry.",
  learn: ["measure turns in degrees", "draw shapes with repeat and turn", "use 360 ÷ sides", "spot symmetry", "build a kolam or rangoli generator"] });

page({ sub: "Turns", title: "How big is the turn?",
  body: `${EX("Turns are measured in <b>degrees</b> (°). A full turn is <b>360°</b>.")}
  ${ROW(ic("protractor", 34), "justify-content:center")}
  ${FILL(["90", "180", "360", "270", "45"], ["A quarter turn is ___°.", "A half turn is ___°.", "A full turn is ___°.", "Three quarter turns is ___°.", "Half of a quarter turn is ___°."])}`,
  tip: "Stand up and turn a quarter, a half and a full turn together.",
  ans: "a 90, b 180, c 360, d 270, e 45." });

page({ sub: "Shapes", title: "Which shape?",
  body: `${EX(`The pen draws a line as the sprite moves. ${B("pen down")} starts drawing.`)}
  ${Q(1, "Join each program to the shape it draws.")}
  ${MATCH([STACK([["c:repeat 4", ["move 100 steps", "turn ↻ 90°"]]]), STACK([["c:repeat 3", ["move 100 steps", "turn ↻ 120°"]]]), STACK([["c:repeat 6", ["move 60 steps", "turn ↻ 60°"]]])], ["Hexagon (6 sides)", "Square", "Triangle"])}`,
  tip: "Walk each shape on the floor: steps, then turn.",
  ans: "repeat 4 / 90° → square; repeat 3 / 120° → triangle; repeat 6 / 60° → hexagon." });

page({ sub: "Angles", title: "360 ÷ sides",
  body: `${EX("To draw a shape with equal sides, the turn is <b>360 ÷ number of sides</b>.")}
  <table class="tbl"><tr><th>Shape</th><th>Sides</th><th>Turn (360 ÷ sides)</th></tr>${[["Triangle", 3], ["Square", 4], ["Pentagon", 5], ["Hexagon", 6], ["Octagon", 8], ["Decagon", 10]].map(([s, n]) => `<tr style="height:11mm"><td>${s}</td><td>${n}</td><td></td></tr>`).join("")}</table>
  ${Q(1, `Write the program for a pentagon. ${STACK([["c:repeat __", ["move 80 steps", "turn ↻ __°"]]])}`)}`,
  tip: "Use a calculator if the division is hard.",
  ans: "120, 90, 72, 60, 45, 36. Pentagon: repeat 5, turn 72°." });

page({ sub: "Pen", title: "Predict the drawing",
  body: `${[[["pen down", ["c:repeat 4", ["move 50 steps", "turn ↻ 90°"]]], "Draw what the pen draws."], [["pen down", ["c:repeat 2", ["move 100 steps", "turn ↻ 90°", "move 50 steps", "turn ↻ 90°"]]], "Draw it. What shape is it?"]].map(([s, t], k) => `${Q(k + 1, t)}${ROW(`${STACK(s)}${DRAW(50)}`, "gap:6mm;flex-wrap:nowrap;padding-left:11mm")}`).join("")}
  ${Q(3, `In program 2, how many lines does the pen draw? ${ANS(16)}`)}`,
  tip: "Use a pencil and a ruler. Each 50 steps can be 1 cm.",
  ans: "1 a square. 2 a rectangle (long 100, short 50). 3 4 lines." });

page({ sub: "Symmetry", title: "Mirror patterns",
  body: `${EX("A pattern has <b>symmetry</b> when one half is a mirror of the other half.")}
  ${Q(1, "Finish the kolam so both sides match.")}
  <div class="row" style="justify-content:center"><div style="display:grid;grid-template-columns:repeat(8,11mm);border:2px solid #111">${Array.from({ length: 48 }, (_, k) => { const c = k % 8; const r = Math.floor(k / 8); const on = c < 4 && [[0, 3], [1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 3], [4, 2], [4, 3], [5, 3]].some(([a, b]) => a === r && b === c); return `<div style="height:11mm;border:1px solid #ccc;${c === 3 ? "border-right:2.5px dashed #111;" : ""}${on ? "background:#111" : ""}"></div>`; }).join("")}</div></div>
  ${Q(2, `How many lines of symmetry does a square have? ${ANS(16)}`)}
  ${Q(3, `Does the letter A have symmetry? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Use a small mirror on the dashed line to check.",
  ans: "1: the right half mirrors the left half. 2: 4. 3: Yes." });

page({ sub: "Nested loops", title: "Loops inside loops",
  body: `${EX("A loop can go inside another loop. This is a <b>nested loop</b>.")}
  ${ROW(STACK(["pen down", ["c:repeat 6", [["c:repeat 4", ["move 50 steps", "turn ↻ 90°"]], "turn ↻ 60°"]]]), "justify-content:center")}
  ${Q(1, `How many squares are drawn? ${ANS(16)}`)}${Q(2, `How many lines are drawn in all? ${ANS(16)}`)}${Q(3, `6 × 60° = ${ANS(16)}°. Why is that useful? ${ANS(50)}`)}
  ${Q(4, "Sketch what you think it looks like.")}${DRAW(44)}`,
  tip: "This is how a rangoli generator works.",
  ans: "1: 6. 2: 24. 3: 360°, so the squares go all the way round and the pattern closes. 4: a flower of 6 squares." });

page({ sub: "Festival Hack", title: "Plan my rangoli generator",
  body: `${Q(1, `Shape I will repeat: ${ANS(50)}`)}${Q(2, `How many times? ${ANS(20)} Turn between shapes: ${ANS(20)}° (360 ÷ times)`)}
  ${Q(3, "Write the program.")}${DRAW(48)}
  ${Q(4, "Draw what it will look like.")}${DRAW(56)}`,
  tip: "Any festival your family celebrates is welcome.",
  ans: "Any plan where the turn is 360 ÷ the number of repeats." });

page({ sub: "Debugging", title: "Pattern bug hunt",
  body: `${Q(1, "We want a pentagon.")}${ROW(STACK([["c:repeat 5", ["move 80 steps", "turn ↻ 90°"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(2, "We want a square, but nothing is drawn.")}${ROW(STACK([["c:repeat 4", ["move 100 steps", "turn ↻ 90°"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>
  ${Q(3, "We want 8 petals all the way round.")}${ROW(STACK([["c:repeat 8", ["draw petal", "turn ↻ 30°"]]]), "padding-left:11mm")}<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`,
  tip: "Check the turn with 360 ÷ sides.",
  ans: "1: turn 72°. 2: add pen down before the loop. 3: turn 45° (360 ÷ 8)." });

page({ sub: "Review", title: "Pattern words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["degrees", "360", "symmetry", "nested", "pen down"], ["Turns are measured in ___.", "A full turn is ___ degrees.", "A loop inside a loop is a ___ loop.", "To start drawing, use ___.", "When both halves match like a mirror, it has ___."])}
  ${Q(2, "Draw a kolam pattern with symmetry.")}${DRAW(58)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a degrees, b 360, c nested, d pen down, e symmetry." });
