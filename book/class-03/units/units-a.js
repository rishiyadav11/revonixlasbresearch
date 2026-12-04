/* Class 3 workbook, Units 1–6 (April to October). Follows curriculum/class-03-story-explorers. */

/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Hello, Computer!", question: "How do I tell a computer what to do?",
  art: ["robot", "laptop", "signal"], badge: "Robot Commander",
  badgeHow: "Write a grid path of 5 or more cards, fix a bug in it, and make a letter of your name move in Scratch.",
  learn: ["find machines that have a computer inside", "tell input from output", "give exact steps and put them in order", "write arrow paths on a grid and find bugs", "meet Scratch and keep my private things safe"] });

page({ sub: "Computers around us", title: "Is there a computer inside?",
  body: `${EX("<b>Remember:</b> a computer is a machine that <b>follows instructions</b>.")}
  ${Q(1, "Circle the things that have a computer inside. Put a ✗ on the things that do not.")}
  ${CELLS([["phone","Mobile phone"],["chair","Chair"],["calculator","Calculator"],["umbrella","Umbrella"],["atm","ATM"],["signal","Traffic signal"],["pencil","Pencil"],["tv","Smart TV"],["bicycle","Bicycle"],["laptop","Laptop"],["scale","Digital scale"],["chappal","Chappal"]], 4, 28)}`,
  tip: "Ask: “Who gave this machine its instructions?” Then find one more machine at home with a computer inside.",
  ans: "Computer inside: mobile phone, calculator, ATM, traffic signal, smart TV, laptop, digital scale. No computer: chair, umbrella, pencil, bicycle, chappal." });

page({ sub: "Computers around us", title: "Input or output?",
  body: `${EX("<b>Input</b> is what goes <b>into</b> a computer, like pressing a button. <b>Output</b> is what comes <b>out</b>, like a sound or a picture.")}
  ${Q(1, "Write IN or OUT in each box.")}
  ${CELLS([["click","Clicking the mouse"],["sound","A song plays"],["tv","A cartoon on the screen"],["phone","Talking to a phone"],["atm","Money comes out of the ATM"],["keyboard","Typing your name"]], 3, 26, `<span class="box" style="width:24mm;height:11mm"></span>`)}`,
  tip: "When you use an ATM, a phone or the TV remote together, ask: “What did we put in? What came out?”",
  ans: "IN: clicking the mouse, talking to a phone, typing your name. OUT: a song plays, a cartoon on the screen, money from the ATM." });

page({ sub: "Following instructions", title: "Be the robot!",
  body: `${EX("A robot does <b>exactly</b> what it is told. Nothing more, nothing less.")}
  ${ROW([1,2,3,4,5].map((n) => `<div style="text-align:center">${ic("balloon", 30)}<b>${n}</b></div>`).join(""), "justify-content:space-around;padding:4mm 0")}
  ${Q(1, "Colour the 3rd balloon.")}${Q(2, "Draw a line under the 1st balloon.")}${Q(3, "Put a ✗ on the last balloon.")}${Q(4, "Draw a star above the 2nd balloon.")}${Q(5, `Count the balloons you did <u>not</u> touch: ${ANS(20)}`)}`,
  tip: "Praise your child for doing only what each step says. That is exactly how a computer works.",
  ans: "Only balloon 3 coloured; line under 1; ✗ on 5; star above 2. Untouched: 1 (balloon 4)." });

page({ sub: "Steps in order", title: "Brushing my teeth",
  body: `${EX("A list of steps in the right order is called a <b>program</b>. Order matters!")}
  ${Q(1, "Write 1, 2, 3, 4 in the boxes.")}
  ${ORDER([["cup","Rinse your mouth"],["paste","Put paste on the brush"],["smile","Brush your teeth"],["toothbrush","Take your brush"]])}
  ${Q(2, "Write the steps in order.")}${[1,2,3,4].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}`,
  tip: "Ask your child to act out the steps while saying them.",
  ans: "Take your brush → put paste on the brush → brush your teeth → rinse your mouth." });

page({ sub: "Steps in order", title: "Robo makes masala chai",
  body: `${Q(1, "Number the steps from 1 to 6.")}
  ${ORDER([["cup","Pour the chai into a cup"],["kettle","Boil the water"],["grandma","Serve it to Dadi"],["kettle","Add tea leaves and milk"],["glass","Strain the chai"],["kettle","Boil it again"]], 2)}
  ${Q(2, "What would happen if Robo poured the chai into the cup <u>before</u> straining it? Draw it.")}${DRAW(62)}`,
  tip: "Make chai together and say each step out loud as you go.",
  ans: "Boil water (1), add tea leaves and milk (2), boil again (3), strain (4), pour into a cup (5), serve to Dadi (6). Q2: tea leaves end up in the cup." });

page({ sub: "Grid paths", title: "Turning on the spot",
  body: `${EX(`<b>Robot language:</b> ${CARDS("f", 9)} step forward &nbsp; ${CARDS("l", 9)} turn left &nbsp; ${CARDS("r", 9)} turn right. A turn happens <b>on the spot</b>.`)}
  ${Q(1, "Robo faces the way the first arrow shows. Read the card. Draw where Robo faces now.")}
  <div class="grid" style="grid-template-columns:repeat(2,1fr);gap:5mm">${[["u","r"],["u","l"],["rt","r"],["rt","l"],["lt","l"],["d","r"]].map(([f, c]) => `<div class="cell hz" style="justify-content:center;gap:5mm"><div class="lbl">Facing${arrow(f, 14)}</div><b class="big">+</b><div class="lbl">Card${arrow(c, 14)}</div><b class="big">=</b><div class="lbl">Now<span class="ecard" style="width:16mm;height:16mm"></span></div></div>`).join("")}</div>
  ${Q(2, `Face the door. Turn right two times. What are you facing now? ${ANS(50)}`)}`,
  tip: "Let your child stand up and actually turn. Moving their body makes left and right easier.",
  ans: "right, left, down, up, down, left. Q2: facing away from the door." });

page({ sub: "Grid paths", title: "Follow the path",
  body: `${EX("Robo starts on the robot square, facing <b>up</b>. Follow the cards. Draw the path and put an ✗ where Robo stops.")}
  ${Q(1, "")}${ROW(`${MAZE(5, 5, { 20: "robot" }, 15)}${CARDS("fff", 12)}`, "gap:10mm")}
  ${Q(2, "")}${ROW(`${MAZE(5, 5, { 20: "robot", 4: "star" }, 15)}<div>${CARDS("ffrff", 12)}<p class="small">Did Robo reach the star? &nbsp; Yes / No</p></div>`, "gap:10mm")}`,
  tip: "Give your child a coin to move on the grid, one card at a time.",
  ans: "1: three squares up. 2: up 2, then right 2. It does not reach the star." });

page({ sub: "Grid paths", title: "Chotu finds Amma",
  body: `${EX("Chotu the calf is lost at the mela. Help him reach Amma. He starts facing <b>up</b>. Do not step in the puddles!")}
  ${Q(1, "Draw Chotu’s path.")}${ROW(MAZE(5, 5, { 20: "calf", 4: "mother", 11: "puddle", 7: "puddle", 17: "puddle" }, 20), "justify-content:center")}
  ${Q(2, "Write the arrow cards for your path.")}${EMPTY(10, 12)}`,
  tip: "Any path that reaches Amma and avoids every puddle is correct.",
  ans: "For example: forward ×4, turn right, forward ×4." });

page({ sub: "Grid paths", title: "Bug hunt on the grid",
  body: `${EX("Each program should take Robo to the star, but <b>one card is wrong</b>. Circle the bug and draw the right card under it.")}
  ${[[{ 6: "robot", 2: "star" }, "fflff", 3], [{ 8: "robot", 6: "star" }, "rff", 3], [{ 12: "robot", 3: "star" }, "fffrflf", 4]].map(([c, s, n], k) => `${Q(k + 1, "")}${ROW(`${MAZE(n, n, c, 13)}${CARDS(s, 12)}`, "gap:10mm;margin-top:-5mm")}`).join("")}`,
  tip: "Let your child test each program by moving a coin. Finding the bug is the skill.",
  ans: "1: 3rd card should turn right. 2: 1st card should turn left. 3: 6th card should be forward." });

page({ sub: "Hello, Scratch", title: "Parts of Scratch",
  body: `${EX("<b>Scratch</b> is where you are the programmer and the <b>sprite</b> is your robot.")}
  ${Q(1, "Write the right word under each part: <b>blocks · code area · sprite · stage</b>")}
  <div class="scr"><div class="pal">${B("move 10 steps")}${B("turn 15°")}${B("say Hello!")}${HAT("when clicked")}</div><div class="code">${STACK(["h:when this sprite clicked", "move 10 steps"])}</div><div class="stage">${ic("cat", 30)}</div></div>
  <div class="grid" style="grid-template-columns:34mm 1fr 31mm 31mm;gap:2mm">${["A (left)", "B (middle)", "C (the cat)", "D (right box)"].map((t) => `<div class="small" style="text-align:center"><div class="line"></div>${t}</div>`).join("")}</div>
  ${Q(2, `Which part do you click to make the program run? ${ANS(45)}`)}`,
  tip: "If you have a computer, open scratch.mit.edu together and find each part.",
  ans: "A blocks, B code area, C sprite, D stage. Click the sprite." });

page({ sub: "Staying safe", title: "My private treasure",
  body: `${EX("Some things about you are <b>private</b>, like treasure. Online, never share them without a grown-up’s OK.")}
  ${Q(1, "Colour the things that are private.")}
  ${CELLS([["house","My home address"],["palette","My favourite colour"],["school","My school name"],["key","My password"],["smile","A photo of me"],["ice","My favourite ice cream"],["cat","My pet’s name"],["phone","My phone number"]], 4, 24)}
  ${Q(2, "A stranger in a game asks, “Which school do you go to?” What do you do?")}${OPTS(["Tell them", "Stop, don’t answer, and tell a grown-up", "Send a photo of your school"])}`,
  tip: "Agree on a family rule: if anyone online asks for these, stop and tell a grown-up.",
  ans: "Private: address, school, password, photo, pet’s name, phone number. Q2: stop and tell a grown-up." });

page({ sub: "My name", title: "Spin the letter",
  body: `${EX(`The block ${B("turn ↻ 90°")} makes a <b>quarter turn</b>. Four quarter turns make one full spin.`)}
  ${Q(1, "Draw the letter after each quarter turn.")}
  ${ROW([0, 1, 2, 3, 4].map((k) => `<div style="text-align:center"><div class="sq ${k ? "dash" : ""}">${k ? "" : "R"}</div><span class="small">${k ? `after ${k}` : "start"}</span></div>`).join(""), "gap:5mm;justify-content:center")}
  ${Q(2, "Which picture shows <b>R</b> after 2 quarter turns? Circle it.")}
  ${ROW([90, 180, 0].map((d) => `<div class="sq"><span style="display:inline-block;transform:rotate(${d}deg)">R</span></div>`).join(""), "gap:10mm;justify-content:center")}
  ${Q(3, "Write the first letter of your name. Draw it after 1 quarter turn.")}${ROW(`<div class="sq dash"></div><b class="big">→</b><div class="sq dash"></div>`, "gap:6mm;justify-content:center")}`,
  tip: "Cut out a paper letter and turn it a quarter turn at a time to check.",
  ans: "Q2: the middle picture (upside down). Q3: any letter turned a quarter to the right." });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "Picture Stories Camp", question: "How can I draw, colour and sound-dress a picture so it tells a story?",
  art: ["brush", "cart", "mango"], badge: "Mango Maker",
  badgeHow: "Give 5 or more clear steps, draw your own sprite, and make the Summer Mango Seller scene.",
  learn: ["give and follow drawing instructions", "use the Scratch paint tools", "give a sprite more than one costume", "pick sounds that fit a story", "plan the Summer Mango Seller scene"] });

page({ sub: "Unplugged game", title: "Draw what I say",
  body: `${EX("Follow the steps <b>exactly</b>. Each square on the grid is one step.")}
  ${Q(1, "Start at the dot. Draw a line for each step.")}
  <div style="display:flex;gap:8mm;align-items:flex-start"><div class="dots" style="--n:8"></div>
  <ol class="steps"><li>Right 4</li><li>Up 3</li><li>Left 4</li><li>Down 3</li><li>Now draw a roof on top: up-right 2, down-right 2</li></ol></div>
  ${Q(2, `What did you draw? ${ANS(50)}`)}`,
  tip: "Take turns: you give the steps and your child draws, then swap.",
  ans: "A square with a roof: a house." });

page({ sub: "Unplugged game", title: "My own instructions",
  body: `${EX("Good instructions are <b>short</b>, <b>clear</b> and <b>in order</b>.")}
  ${Q(1, "Write 5 steps for watering a plant. Then ask a grown-up to follow them exactly.")}
  ${[1, 2, 3, 4, 5].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}
  ${Q(2, "Did your grown-up do it right the first time?")}${OPTS(["Yes!", "No, I found a bug and fixed it"], 2)}
  ${ROW(`${ic("water", 26)}${ic("tree", 26)}`, "justify-content:center;gap:12mm")}`,
  tip: "Follow your child’s steps exactly, even the silly parts. Let them fix any bug.",
  ans: "Any 5 clear steps in order, for example: take a mug, fill it with water, walk to the plant, pour the water on the soil, put the mug back." });

page({ sub: "Paint editor", title: "Paint tools",
  body: `${EX("In Scratch you can <b>draw your own sprite</b> in the paint editor.")}
  ${Q(1, "Join each tool to what it does.")}
  ${MATCH(["Brush", "Eraser", "Fill (bucket)", "Circle tool", "Text tool"], ["Colour in a whole shape", "Draw free lines", "Write words", "Rub out a mistake", "Draw a round shape"])}
  ${Q(2, "Draw a mango using only a circle and a leaf shape.")}${DRAW(48)}`,
  tip: "If you have a computer, open the Scratch paint editor and try each tool.",
  ans: "Brush → draw free lines; Eraser → rub out a mistake; Fill → colour in a whole shape; Circle → draw a round shape; Text → write words." });

page({ sub: "Costumes", title: "One sprite, many costumes",
  body: `${EX("A <b>costume</b> is a different look for the same sprite. Switching costumes makes a sprite look like it moves or feels something.")}
  ${Q(1, "Draw three costumes for the Mango Seller.")}
  ${BOARD(3, 58, ["Costume 1: happy", "Costume 2: hot and tired", "Costume 3: calling out"])}
  ${Q(2, `Which block changes the costume? ${OPTS(["next costume", "move 10 steps", "play sound"], 3)}`)}`,
  tip: "Talk about faces: how does a person look when they are happy, hot or tired?",
  ans: "Q1: any three drawings. Q2: next costume." });

page({ sub: "Costumes", title: "What comes next?",
  body: `${EX("Costumes often follow a <b>pattern</b>. Find the pattern and draw what comes next.")}
  ${[["sun","moon","sun","moon","sun"],["mango","mango","banana","mango","mango"],["happy","sad","happy","sad","happy"]].map((r, k) => `${Q(k + 1, "")}${ROW(r.map((i) => i === "happy" ? `<div class="pic">${ic("smile", 20)}</div>` : i === "sad" ? `<div class="pic"><span style="font-size:24pt">☹</span></div>` : `<div class="pic">${ic(i, 20)}</div>`).join("") + `<div class="pic dash"></div>`, "gap:3mm;margin-top:-5mm")}`).join("")}
  ${Q(4, "Make your own pattern with 5 pictures.")}${ROW(Array.from({ length: 6 }, () => `<div class="pic dash"></div>`).join(""), "gap:3mm")}`,
  tip: "Clap or tap patterns together too: clap, clap, stamp, clap, clap…",
  ans: "1 moon. 2 banana. 3 sad. 4 any pattern." });

page({ sub: "Sounds", title: "Which sound fits?",
  body: `${EX("Sounds make a story come alive. In class we only use <b>sounds from the Scratch library</b>.")}
  ${Q(1, "Join each picture to its sound.")}
  ${MATCH([`${ic("crow", 16)} crow`, `${ic("bus", 16)} bus`, `${ic("drum", 16)} dhol`, `${ic("cart", 16)} mango seller`, `${ic("water", 16)} rain`], ["“Pitter patter”", "“Caw caw”", "“Aam lo, aam!”", "“Beep beep”", "“Dhum dhum”"])}
  ${Q(2, `A sad scene needs… ${OPTS(["fast happy drums", "slow soft music"], 2)}`)}`,
  tip: "Listen for sounds on a walk together. Which ones could go in a story?",
  ans: "crow → caw caw; bus → beep beep; dhol → dhum dhum; mango seller → aam lo; rain → pitter patter. Q2: slow soft music." });

page({ sub: "Project", title: "Plan the Summer Mango Seller",
  body: `${EX("Plan your scene before you build it. What happens at the <b>beginning</b>, <b>middle</b> and <b>end</b>?")}
  ${BOARD(3, 62, ["Beginning", "Middle", "End"])}
  ${Q(1, "Which sounds will you use?")}${LINES(1)}
  ${Q(2, "Which costumes will you use?")}${LINES(1)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Read the program", title: "What does the seller do?",
  body: `${EX("Blocks run from <b>top to bottom</b>, one at a time.")}
  ${ROW(`${STACK(["h:when green flag clicked", "switch costume to walking", "move 50 steps", "start sound Aam lo!", "say Fresh mangoes! for 2 seconds"])}${ic("cart", 34)}`, "gap:12mm")}
  ${Q(1, `What happens first? ${OPTS(["He walks", "He calls out", "He changes costume"], 3)}`)}
  ${Q(2, `What happens last? ${OPTS(["He says “Fresh mangoes!”", "He moves", "Nothing"], 3)}`)}
  ${Q(3, `How many blocks are under the hat? ${ANS(18)}`)}`,
  tip: "Ask your child to read the blocks aloud while acting them out.",
  ans: "1 he changes costume. 2 he says “Fresh mangoes!”. 3 four blocks." });

page({ sub: "Review", title: "Camp words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["costume", "sound", "sprite", "paint editor", "pattern"], ["A ___ is a character in Scratch.", "A different look for a sprite is a ___.", "I can draw my own sprite in the ___.", "“Aam lo!” is a ___.", "Sun, moon, sun, moon is a ___."])}
  ${Q(2, "Draw your favourite sprite from camp.")}${DRAW(60)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a sprite, b costume, c paint editor, d sound, e pattern." });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Sequences & Sprites", question: "How do I make a sprite do things in the right order?",
  art: ["sun", "bus", "bed"], badge: "Scene Maker",
  badgeHow: "Build a “My Day” scene where a sprite moves, changes costume and makes a sound in the planned order, with a backdrop change.",
  learn: ["put the events of my day in order", "use move, costume and sound blocks", "use wait to control timing", "switch backdrops", "build my “My Day” scene"] });

page({ sub: "Sequences", title: "My day in order",
  body: `${Q(1, "Number the pictures from 1 to 6 to show your day.")}
  ${ORDER([["bus","Go to school"],["sun","Wake up"],["bed","Go to sleep"],["plate","Eat breakfast"],["book","Do homework"],["toothbrush","Brush teeth"]], 2)}
  ${Q(2, "Draw one more thing you do every day. Where does it go in the order?")}${DRAW(46)}`,
  tip: "There can be small differences in order. Ask your child to explain theirs.",
  ans: "Wake up, brush teeth, eat breakfast, go to school, do homework, go to sleep (small changes are fine if explained)." });

page({ sub: "Sequences", title: "Morning or night?",
  body: `${Q(1, "Write M for morning or N for night in each box.")}
  ${CELLS([["sun","The sun comes up"],["moon","Stars come out"],["bus","The school bus comes"],["bed","Go to sleep"],["plate","Breakfast"],["plate","Dinner"]], 3, 24, `<span class="box" style="width:12mm;height:12mm"></span>`)}
  ${Q(2, "Draw a backdrop for the morning and one for the night.")}${ROW(`${DRAW(42, "Morning")}${DRAW(42, "Night")}`, "gap:5mm;flex-wrap:nowrap")}`,
  tip: "Talk about how a scene looks different at different times of day.",
  ans: "M: sun comes up, school bus, breakfast. N: stars, sleep, dinner." });

page({ sub: "Motion blocks", title: "How far did the cat go?",
  body: `${EX(`${B("move 10 steps")} moves the sprite 10 steps forward. Use the number line to help.`)}
  <div class="numline">${Array.from({ length: 11 }, (_, i) => `<span>${i * 10}</span>`).join("")}</div>
  ${[["The cat starts at 0.", ["move 10 steps", "move 10 steps"]], ["The cat starts at 50.", ["move 10 steps", "move -20 steps"]], ["The cat starts at 0.", ["move 30 steps", "move 30 steps", "move 10 steps"]]].map(([t, s], k) => ROW(`${Q(k + 1, t)}${STACK(s)}<span>The cat is now at ${ANS(18)}</span>`, "gap:6mm")).join("")}`,
  tip: "Use a ruler or count steps across the room to act it out.",
  ans: "1: 20. 2: 40. 3: 70." });

page({ sub: "Looks blocks", title: "Next costume",
  body: `${EX(`${B("next costume")} changes to the next look. After the last costume, it goes back to the first.`)}
  ${ROW(`<div class="pic">${ic("child", 20)}<b>1</b></div><div class="pic">${ic("dance", 20)}<b>2</b></div><div class="pic">${ic("smile", 20)}<b>3</b></div>`, "gap:4mm;justify-content:center")}
  ${Q(1, `The sprite has 2 costumes. It is on costume 1. It runs <b>next costume</b> 3 times. Which costume is it on? ${ANS(14)}`)}
  ${Q(2, `The sprite has 3 costumes. It is on costume 1. It runs <b>next costume</b> 2 times. Which costume? ${ANS(14)}`)}
  ${Q(3, `The sprite has 3 costumes. It is on costume 3. It runs <b>next costume</b> once. Which costume? ${ANS(14)}`)}
  ${Q(4, "Draw the two costumes you will use in your My Day scene.")}${ROW(`${DRAW(44, "Costume 1")}${DRAW(44, "Costume 2")}`, "gap:5mm;flex-wrap:nowrap")}`,
  tip: "Count on your fingers: 1, 2, 1, 2…",
  ans: "1: costume 2. 2: costume 3. 3: costume 1." });

page({ sub: "Sequences", title: "Which program tells the story?",
  body: `${EX("<b>Story:</b> Kabir walks to school. Then he waves. Then he says “Good morning!”")}
  ${Q(1, "Tick the program that tells this story in the right order.")}
  ${ROW(`<div class="choice">${STACK(["h:when green flag clicked", "say Good morning! for 2 seconds", "move 50 steps", "switch costume to waving"])}${BOX(10)}</div><div class="choice">${STACK(["h:when green flag clicked", "move 50 steps", "switch costume to waving", "say Good morning! for 2 seconds"])}${BOX(10)}</div>`, "gap:6mm;flex-wrap:nowrap")}
  ${Q(2, "Write a 3-step story about your morning.")}${[1, 2, 3].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}`,
  tip: "Read both programs aloud and act them out. Which one matches the story?",
  ans: "Q1: the second program." });

page({ sub: "Timing", title: "Wait for it",
  body: `${EX(`${B("wait 1 second")} makes the program pause. ${B("say … for 2 seconds")} takes 2 seconds.`)}
  ${[["say Hello! for 2 seconds", "wait 1 second", "say Bye! for 2 seconds"], ["wait 3 seconds", "say Hi! for 2 seconds"], ["say Good morning! for 3 seconds", "wait 2 seconds", "switch backdrop to School"]].map((s, k) => ROW(`${Q(k + 1, "")}${STACK(["h:when green flag clicked", ...s])}<span>${k === 2 ? "The backdrop changes after" : "The program ends after"} ${ANS(14)} seconds</span>`, "gap:6mm")).join("")}
  ${ROW(ic("clock", 26), "justify-content:flex-end")}`,
  tip: "Use a clock or count “one mango, two mangoes…” to time each block.",
  ans: "1: 5 seconds. 2: 5 seconds. 3: after 5 seconds." });

page({ sub: "Backdrops", title: "Change the scene",
  body: `${EX(`${B("switch backdrop to …")} changes the picture behind the sprites.`)}
  ${Q(1, "Join each part of the day to the best backdrop.")}
  ${MATCH(["Wake up", "Study in class", "Play after school", "Go to sleep"], ["Park", "Bedroom at night", "Bedroom in the morning", "Classroom"])}
  ${Q(2, "Draw the backdrops for your My Day scene.")}${ROW(`${DRAW(40, "Backdrop 1")}${DRAW(40, "Backdrop 2")}`, "gap:5mm;flex-wrap:nowrap")}`,
  tip: "Ask: “How does the place show what time of day it is?”",
  ans: "Wake up → bedroom in the morning; study → classroom; play → park; sleep → bedroom at night." });

page({ sub: "Project", title: "Plan my My Day scene",
  body: `${EX("Plan each step. Your sprite must <b>move</b>, <b>change costume</b> and <b>make a sound</b>, and the backdrop must change.")}
  ${TABLE(["Step", "What happens", "Block I will use"], 6, 14, ["1", "2", "3", "4", "5", "6"])}
  ${Q(1, "Tick when it works in the lab.")}${OPTS(["moves", "changes costume", "makes a sound", "backdrop changes"], 4)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Debugging", title: "Fix the order",
  body: `${EX("<b>Story:</b> Kabir walks to the bus. The bus honks. Kabir says “Bye, Mummy!”")}
  ${ROW(`${STACK(["h:when green flag clicked", "say Bye, Mummy! for 2 seconds", "start sound Honk", "glide to Bus"])}${ic("bus", 30)}`, "gap:12mm")}
  ${Q(1, "The blocks are in the wrong order. Write 1, 2, 3 to fix them.")}
  ${ORDER([[null, "say Bye, Mummy!"], [null, "start sound Honk"], [null, "glide to Bus"]], 3)}
  ${Q(2, `What is a mistake in a program called? ${ANS(30)}`)}`,
  tip: "Ask your child to explain why the old order did not match the story.",
  ans: "glide to Bus (1), start sound Honk (2), say Bye, Mummy! (3). Q2: a bug." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Events & Dialogue", question: "How do I make characters talk and take turns?",
  art: ["speech", "keyboard", "flag"], badge: "Chatterbox Director",
  badgeHow: "Build a conversation between 2 characters with 3 or more turns, using wait, started by an event.",
  learn: ["spot events (when this happens, do that)", "use the four event hats", "use say and think bubbles", "make characters take turns with wait", "move a sprite with arrow keys"] });

page({ sub: "Events", title: "When this happens…",
  body: `${EX("An <b>event</b> is something that happens, like a bell ringing. It tells us when to start.")}
  ${Q(1, "Join each event to what we do.")}
  ${MATCH(["When the school bell rings", "When the light turns green", "When someone says Namaste", "When it starts to rain"], ["Open your umbrella", "Line up", "Say Namaste back", "Cross the road"])}
  ${Q(2, "Write your own: When ___, I ___.")}${LINES(2)}`,
  tip: "Point out events at home: “When the cooker whistles, we switch it off.”",
  ans: "bell → line up; green light → cross the road; Namaste → say Namaste back; rain → open your umbrella." });

page({ sub: "Events", title: "Event hats",
  body: `${EX("Every Scratch program starts with a <b>hat block</b>. The hat tells Scratch <b>when</b> to start.")}
  ${Q(1, "Join each hat block to what you do to start it.")}
  ${MATCH([HAT("when green flag clicked"), HAT("when this sprite clicked"), HAT("when space key pressed"), HAT("when right arrow key pressed")], ["Press the → key", "Click the green flag", "Press the space bar", "Click the sprite"])}
  ${ROW(`${ic("flag", 22)}${ic("click", 22)}${ic("keyboard", 30)}`, "justify-content:center;gap:12mm")}`,
  tip: "If you have a computer, try each hat in Scratch.",
  ans: "green flag → click the green flag; sprite clicked → click the sprite; space → press space; right arrow → press →." });

page({ sub: "Dialogue", title: "Say or think?",
  body: `${EX(`${B("say")} shows a <b>speech bubble</b>. ${B("think")} shows a <b>thought bubble</b>.`)}
  ${ROW(`<div class="lbl">${ic("speech", 24)}say</div><div class="lbl">${ic("think", 24)}think</div>`, "justify-content:center;gap:16mm")}
  ${Q(1, "Write S (say) or T (think) in each box.")}
  ${ORDER([[null, "Anaya shouts, “Come and play!”"], [null, "Kabir wonders, “Where is my ball?”"], [null, "The monkey says, “Hello, friend!”"], [null, "The crocodile secretly plans a trick."], [null, "Dadi calls, “Dinner is ready!”"], [null, "Robo dreams about mangoes."]], 2)}`,
  tip: "Speak some lines aloud and whisper others in your head. Which is which?",
  ans: "S, T, S, T, S, T." });

page({ sub: "Dialogue", title: "Write a conversation",
  body: `${EX("The monkey and the crocodile meet at the river. Write what they say, taking turns.")}
  ${ROW(`${ic("monkey", 30)}${ic("crocodile", 34)}`, "justify-content:center;gap:16mm")}
  ${TABLE(["Turn", "Who speaks", "What they say"], 6, 13, ["1", "2", "3", "4", "5", "6"])}`,
  tip: "Act out the conversation together, taking turns.",
  ans: "Any conversation where the characters take turns." });

page({ sub: "Taking turns", title: "Timing grid",
  body: `${EX("Read both programs. Shade the seconds when each character is talking.")}
  ${ROW(`<div class="lbl">${ic("monkey", 18)}Monkey${STACK(["h:when green flag clicked", "say Hi! for 2 seconds", "wait 2 seconds", "say Want jamuns? for 2 seconds"])}</div><div class="lbl">${ic("crocodile", 22)}Crocodile${STACK(["h:when green flag clicked", "wait 2 seconds", "say Hello! for 2 seconds"])}</div>`, "gap:10mm;justify-content:center;align-items:flex-start")}
  <table class="tbl tline"><tr><th>Second</th>${[1, 2, 3, 4, 5, 6].map((s) => `<th>${s}</th>`).join("")}</tr><tr><td>Monkey</td>${"<td></td>".repeat(6)}</tr><tr><td>Crocodile</td>${"<td></td>".repeat(6)}</tr></table>
  ${Q(1, `Do they ever talk at the same time? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Count the seconds out loud while your child points to each block.",
  ans: "Monkey: 1, 2, 5, 6. Crocodile: 3, 4. They never talk at the same time." });

page({ sub: "Taking turns", title: "Why are they talking together?",
  body: `${ROW(`<div class="lbl">Anaya${STACK(["h:when green flag clicked", "say Hi! for 2 seconds"])}</div><div class="lbl">Kabir${STACK(["h:when green flag clicked", "say Hello! for 2 seconds"])}</div>`, "gap:12mm;justify-content:center;align-items:flex-start")}
  ${Q(1, `Click the green flag. Do they talk at the same time? ${OPTS(["Yes", "No"], 2)}`)}
  ${Q(2, "Which block would fix it so Kabir waits for his turn? Circle it.")}${ROW(`${B("wait 2 seconds")}${B("move 10 steps")}${B("next costume")}`, "gap:6mm;justify-content:center")}
  ${Q(3, "Write where the block goes in Kabir’s program.")}${LINES(2)}`,
  tip: "Two people talking at once is hard to hear. Computers need turns too.",
  ans: "1 Yes. 2 wait 2 seconds. 3 Between the green flag hat and Kabir’s say block." });

page({ sub: "Key events", title: "Arrow keys",
  body: `${EX(`Each key press moves the cat <b>one square</b>. ${HAT("when right arrow key pressed")} moves it right.`)}
  ${Q(1, "The cat starts on its square. Press → 3 times, then ↑ 2 times. Put an ✗ where it ends. Did it reach the mango?")}
  ${ROW(`${MAZE(5, 5, { 20: "cat", 13: "mango" }, 15)}${OPTS(["Yes", "No"], 1)}`, "gap:10mm")}
  ${Q(2, "Press → 1, ↑ 4, → 2. Did it reach the star?")}
  ${ROW(`${MAZE(5, 5, { 20: "cat", 4: "star" }, 15)}${OPTS(["Yes", "No"], 1)}`, "gap:10mm")}`,
  tip: "Here arrow keys move the cat in a direction; they do not turn it. That is different from the robot cards.",
  ans: "1: yes, it lands on the mango. 2: no, it stops one square left of the star." });

page({ sub: "Debugging", title: "Chat bug hunt",
  body: `${EX("Each program has one bug. Circle it and write the fix.")}
  ${Q(1, "Kabir never speaks.")}${ROW(STACK(["say Hello, Anaya! for 2 seconds", "think Is she home?"]), "padding-left:11mm")}${LINES(1)}
  ${Q(2, "They still talk at the same time.")}${ROW(`<div class="lbl">Anaya${STACK(["h:when green flag clicked", "wait 2 seconds", "say Hi! for 2 seconds"])}</div><div class="lbl">Kabir${STACK(["h:when green flag clicked", "wait 2 seconds", "say Hello! for 2 seconds"])}</div>`, "gap:10mm;padding-left:11mm;align-items:flex-start")}${LINES(1)}
  ${Q(3, "Pressing ← makes the cat go right.")}${ROW(STACK(["h:when left arrow key pressed", "change x by 10"]), "padding-left:11mm")}${LINES(1)}`,
  tip: "Ask your child to explain each bug before writing the fix.",
  ans: "1: no hat block; add “when green flag clicked” on top. 2: Kabir should wait 4 seconds (or Anaya should not wait). 3: change x by −10." });

page({ sub: "Review", title: "Event words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["event", "say", "think", "wait", "hat"], ["Something that happens, like a click, is an ___.", "Every program starts with a ___ block.", "A speech bubble comes from the ___ block.", "A thought bubble comes from the ___ block.", "To take turns, use the ___ block."])}
  ${Q(2, "Draw two characters talking. Add a speech bubble and a thought bubble.")}${DRAW(62)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a event, b hat, c say, d think, e wait." });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Review & Remix", question: "How can I build on someone else’s work, and give them credit?",
  art: ["beadf", "bead", "book"], badge: "Remix Ranger",
  badgeHow: "Remix a starter story with 2 or more changes, fix a planted bug, and write a credit line.",
  learn: ["see how computers use only 0 and 1", "make a bead bracelet code", "review Units 1 to 4", "remix a story and give credit", "find a planted bug"] });

const BEAD = (bits) => `<span class="beads">${bits.split("").map((b) => ic(b === "1" ? "beadf" : "bead", 11)).join("")}</span>`;
page({ sub: "Computer code", title: "Only 0 and 1",
  body: `${EX(`Deep inside, computers use only two signs: <b>1</b> (on) and <b>0</b> (off). A dark bead is <b>1</b>. A white bead is <b>0</b>. &nbsp; ${BEAD("10")} = 1 0`)}
  ${Q(1, "Write the code for each bead string.")}
  ${["10100", "11111", "00011", "01010"].map((b, k) => ROW(`<b>${String.fromCharCode(97 + k)})</b>${BEAD(b)}<span>=</span>${Array.from({ length: 5 }, () => BOX(10)).join("")}`, "gap:4mm")).join("")}
  ${Q(2, "Colour the beads to match the code.")}${["11000", "01110"].map((b, k) => ROW(`<b>${String.fromCharCode(99 + k + 2)})</b><span class="code">${b.split("").join(" ")}</span><span>=</span>${BEAD("00000")}`, "gap:4mm")).join("")}`,
  tip: "Make a real bracelet with dark and light beads or buttons.",
  ans: "a 10100, b 11111, c 00011, d 01010. e dark, dark, white, white, white. f white, dark, dark, dark, white." });

const LETTER_CODE = (i) => (i + 1).toString(2).padStart(5, "0");
page({ sub: "Computer code", title: "My initial bracelet",
  body: `${EX("Each letter has its own code. Find the first letter of your name.")}
  <div class="codes">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l, i) => `<span><b>${l}</b>${LETTER_CODE(i)}</span>`).join("")}</div>
  ${Q(1, `My first letter is ${ANS(14)}. Its code is ${ANS(36)}.`)}
  ${Q(2, "Colour the beads to make your bracelet.")}${ROW(BEAD("00000").replace('class="beads"', 'class="beads big"'), "justify-content:center")}
  ${Q(3, `Which letter is ${BEAD("00011")}? ${ANS(14)}`)}`,
  tip: "Make bracelets for the whole family, one letter each.",
  ans: "Q1 and Q2: depends on the name. Q3: C." });

page({ sub: "Remember", title: "Review quiz",
  body: `${[["A computer is a machine that…", ["thinks by itself", "follows instructions", "never stops"]], ["Clicking the mouse is an…", ["input", "output"]], ["A list of steps in order is a…", ["program", "costume", "backdrop"]], ["The block that changes the sprite’s look is…", ["next costume", "move 10 steps", "wait 1 second"]], ["Every program starts with a…", ["hat block", "sound", "sprite"]], ["To make characters take turns we use…", ["wait", "eraser", "fill"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, o.length)}`).join("")}`,
  tip: "This page reviews Units 1 to 4. Go back to any unit your child found hard.",
  ans: "1 follows instructions. 2 input. 3 program. 4 next costume. 5 hat block. 6 wait." });

page({ sub: "Remix", title: "What is a remix?",
  body: `${EX("A <b>remix</b> is when you take someone’s project and change it to make something new. We always say <b>whose work we started with</b>. That is called <b>giving credit</b>.")}
  ${Q(1, "True or false?")}
  ${TF(["A remix starts from someone else’s project.", "In a remix, you must keep everything the same.", "We should say whose project we remixed.", "Changing the sprite, the sounds or the story are all ways to remix.", "It is fine to say we made it all by ourselves."])}`,
  tip: "Give an example: changing the words of a song you know is a remix.",
  ans: "a True, b False, c True, d True, e False." });

page({ sub: "Remix", title: "Spot the changes",
  body: `${EX("Meera remixed Arjun’s project. Find what she changed.")}
  ${ROW(`<div class="lbl">Arjun’s original${STACK(["h:when green flag clicked", "say Hello! for 2 seconds", "move 10 steps", "start sound Meow"])}</div><div class="lbl">Meera’s remix${STACK(["h:when green flag clicked", "say Namaste! for 2 seconds", "move 50 steps", "start sound Drum"])}</div>`, "gap:10mm;justify-content:center;align-items:flex-start")}
  ${Q(1, "Circle the 3 changes in Meera’s remix.")}
  ${Q(2, "Write Meera’s credit line.")}<div class="credit">This is a remix of ${ANS(40)}’s project. I changed ${ANS(60)}.</div>`,
  tip: "Look at each block side by side, one row at a time.",
  ans: "Q1: Hello → Namaste; 10 steps → 50 steps; Meow → Drum. Q2: This is a remix of Arjun’s project. I changed the greeting, the steps and the sound." });

page({ sub: "Debugging", title: "The planted bug",
  body: `${EX("This story should start in the <b>park</b> every time, with the cat on the left. But the second time we press the flag, it starts in the wrong place.")}
  ${ROW(`${STACK(["h:when green flag clicked", "say Let’s go home! for 2 seconds", "glide to x: 200 y: 0", "switch backdrop to Home"])}${ic("cat", 28)}`, "gap:10mm")}
  ${Q(1, "Which blocks are missing at the start? Tick two.")}${OPTS([B("switch backdrop to Park"), B("go to x: -200 y: 0"), B("start sound Meow"), B("next costume")], 2)}
  ${Q(2, `Putting things back to the start is called a ${ANS(30)}.`)}`,
  tip: "Act it out: at the end of a play, actors go back to their starting places.",
  ans: "Q1: switch backdrop to Park, and go to x: −200 y: 0. Q2: reset." });

page({ sub: "Project", title: "Plan my remix",
  body: `${EX("Choose a starter story from class. Plan <b>two changes</b> and write your credit line.")}
  ${TABLE(["", "What I will change", "Why"], 2, 26, ["Change 1", "Change 2"])}
  ${Q(1, "My credit line")}<div class="credit">This is a remix of ${ANS(50)}. I changed ${ANS(60)}.</div>
  ${Q(2, "Draw one new scene from your remix.")}${DRAW(52)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with two changes and a credit line." });

page({ sub: "Review", title: "Remix words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["remix", "credit", "bug", "reset", "code"], ["Dark and white beads can make a secret ___.", "Changing someone’s project to make something new is a ___.", "Saying whose work we started with is giving ___.", "A mistake in a program is a ___.", "Putting everything back to the start is a ___."])}
  ${Q(2, "Draw the bead bracelet for the first letter of a friend’s name.")}${DRAW(56)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a code, b remix, c credit, d bug, e reset." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "Loops & Dance", question: "How can I make a computer repeat things without writing them again and again?",
  art: ["diya", "rangoli", "dance"], badge: "Loop Dancer",
  badgeHow: "Use a repeat loop to replace repeated blocks in a festival greeting card with music.",
  learn: ["spot repeating patterns", "use the repeat block", "predict what a loop does", "make a festival greeting card", "fix a loop with the wrong count"] });

page({ sub: "Patterns", title: "Patterns everywhere",
  body: `${EX("A <b>pattern</b> repeats again and again, like the petals of a rangoli.")}
  ${ROW(ic("rangoli", 40), "justify-content:center")}
  ${Q(1, "Continue each pattern.")}
  ${[["diya", "kite", "diya", "kite", "diya"], ["laddoo", "laddoo", "diya", "laddoo", "laddoo"], ["star", "heart", "heart", "star", "heart"]].map((r) => ROW(r.map((i) => `<div class="pic">${ic(i, 18)}</div>`).join("") + `<div class="pic dash"></div><div class="pic dash"></div>`, "gap:3mm")).join("")}
  ${Q(2, `How many petals does the rangoli have? ${ANS(14)}`)}`,
  tip: "Make a rangoli or a bead pattern together and say the pattern aloud.",
  ans: "1: kite, diya. 2: diya, laddoo. 3: heart, star. Q2: 6 petals." });

page({ sub: "Loops", title: "Again and again",
  body: `${EX(`The ${B("repeat")} block runs the blocks inside it again and again. ${STACK([["c:repeat 3", ["clap"]]])}= clap, clap, clap`)}
  ${Q(1, "How many times? Write the number.")}
  ${[["jump", 4], ["clap", 6], ["spin", 2]].map(([m, n]) => ROW(`<span class="moves">${Array.from({ length: n }, () => m).join(" · ")}</span><span>= repeat ${BOX(10)} ${B(m)}</span>`, "gap:6mm;justify-content:space-between")).join("")}
  ${Q(2, `Write as a loop: <b>jump, clap, jump, clap, jump, clap</b>`)}${ROW(`repeat ${BOX(10)} ${B("&nbsp; &nbsp; &nbsp;")} ${B("&nbsp; &nbsp; &nbsp;")}`, "gap:3mm;padding-left:11mm")}`,
  tip: "Do the moves together and count each repeat.",
  ans: "1: 4, 6, 2. 2: repeat 3 [jump, clap]." });

page({ sub: "Loops", title: "Make it shorter",
  body: `${EX("Long programs can be made short with a loop. Write the short version.")}
  ${[[["move 10 steps", "move 10 steps", "move 10 steps", "move 10 steps"]], [["play sound Drum", "play sound Drum", "play sound Drum"]], [["next costume", "wait 1 second", "next costume", "wait 1 second"]]].map(([s], k) => ROW(`${Q(k + 1, "")}${STACK(s)}<b class="big">→</b><div class="draw" style="height:30mm;flex:1"><span>repeat __ </span></div>`, "gap:5mm")).join("")}`,
  tip: "Count how many times the same block (or pair of blocks) appears.",
  ans: "1: repeat 4 [move 10 steps]. 2: repeat 3 [play sound Drum]. 3: repeat 2 [next costume, wait 1 second]." });

page({ sub: "Loops", title: "Predict the loop",
  body: `${[[STACK([["c:repeat 3", ["move 10 steps"]]]), "The cat starts at 0. Where does it stop?"], [STACK([["c:repeat 4", ["turn ↻ 90°"]]]), "How much does the cat turn in all?"], [STACK([["c:repeat 2", ["say Happy Diwali! for 1 second"]]]), "How many times does it say Happy Diwali?"], [STACK([["c:repeat 5", ["play sound Drum"]]]), "How many drum beats?"]].map(([s, q], k) => ROW(`${Q(k + 1, "")}${s}<span style="flex:1">${q}<br>${ANS(40)}</span>`, "gap:6mm")).join("")}`,
  tip: "Act out each loop and count on your fingers.",
  ans: "1: 30. 2: one full spin (back where it started). 3: 2 times. 4: 5 beats." });

page({ sub: "Dance", title: "My dance loop",
  body: `${EX("Make a dance with a loop. Choose moves, then choose how many times to repeat.")}
  ${ROW(["dance", "hand", "smile"].map((i, k) => `<div class="lbl">${ic(i, 22)}${["spin", "clap", "smile"][k]}</div>`).join(""), "justify-content:center;gap:14mm")}
  ${Q(1, "Write your dance.")}${ROW(`repeat ${BOX(12)} <div class="draw" style="height:34mm;flex:1"><span>moves inside the loop</span></div>`, "gap:4mm")}
  ${Q(2, "Do your dance for a grown-up. How many moves did you do in all?")}${ANS(30)}
  ${Q(3, "Draw yourself dancing.")}${DRAW(46)}`,
  tip: "Moves × repeats = total moves. Dance along!",
  ans: "Any dance. Q2: number of moves inside × the repeat number." });

page({ sub: "Festival Hack", title: "Plan my greeting card",
  body: `${EX("Make an animated festival card with music and a <b>loop</b>.")}
  ${Q(1, `My festival: ${ANS(50)}`)}${Q(2, `My message: ${ANS(90)}`)}
  ${Q(3, "Draw your card.")}${DRAW(70)}
  ${Q(4, `What will repeat in my card? ${ANS(70)}`)}`,
  tip: "Any festival your family celebrates is welcome.",
  ans: "Any plan with a loop." });

page({ sub: "Festival Hack", title: "Light the diyas",
  body: `${ROW(`${STACK(["h:when green flag clicked", ["c:repeat 5", ["show a new diya", "wait 1 second"]]])}${ROW(Array.from({ length: 5 }, () => ic("diya", 15)).join(""), "gap:2mm")}`, "gap:8mm")}
  ${Q(1, `How many diyas light up? ${ANS(16)}`)}${Q(2, `How many seconds does it take? ${ANS(16)}`)}
  ${ROW(STACK([["c:repeat 3", ["clap", "stomp"]]]), "padding-left:11mm")}
  ${Q(3, `How many claps? ${ANS(14)} How many stomps? ${ANS(14)} How many moves in all? ${ANS(14)}`)}`,
  tip: "Count each time through the loop with a finger.",
  ans: "1: 5. 2: 5 seconds. 3: 3 claps, 3 stomps, 6 moves." });

page({ sub: "Debugging", title: "Loop bug hunt",
  body: `${Q(1, "We want <b>4</b> diyas. Circle the bug and fix it.")}${ROW(STACK([["c:repeat 3", ["show a new diya"]]]), "padding-left:11mm")}${LINES(1)}
  ${Q(2, "We want the cat to walk in a <b>square</b>. Circle the bug and fix it.")}${ROW(STACK([["c:repeat 4", ["move 50 steps", "turn ↻ 45°"]]]), "padding-left:11mm")}${LINES(1)}
  ${Q(3, "We want “Happy Diwali!” <b>once</b>, then 10 sparkles. Circle the bug and fix it.")}${ROW(STACK([["c:repeat 10", ["say Happy Diwali!", "show sparkle"]]]), "padding-left:11mm")}${LINES(1)}`,
  tip: "Act out each loop to see what goes wrong.",
  ans: "1: repeat 3 → repeat 4. 2: turn 45° → turn 90°. 3: move “say Happy Diwali!” outside (above) the loop." });

page({ sub: "Review", title: "Loop words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["loop", "repeat", "pattern", "count", "music"], ["Things that repeat in order make a ___.", "A ___ runs the same blocks again and again.", "The ___ block has a number on it.", "The number in a repeat block is the ___.", "My card plays ___."])}
  ${Q(2, "Draw a rangoli pattern that repeats 4 times.")}${DRAW(60)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a pattern, b loop, c repeat, d count, e music." });
