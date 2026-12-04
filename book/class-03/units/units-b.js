/* Class 3 workbook, Units 7–11 (November to March). Follows curriculum/class-03-story-explorers. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Stories in Scenes", question: "How do storytellers cut a big story into small scenes?",
  art: ["monkey", "tree", "crocodile"], badge: "Storyboard Artist",
  badgeHow: "Break a Panchatantra tale into a 3-scene storyboard and build scene 1 with backdrop switching.",
  learn: ["find the beginning, middle and end of a story", "break a big job into small parts (decompose)", "plan a story with a storyboard", "switch backdrops between scenes", "reset my story and write kind comments"] });

page({ sub: "Story parts", title: "The Monkey and the Crocodile",
  body: `${ROW(`${ic("monkey", 30)}${ic("tree", 30)}${ic("crocodile", 36)}`, "justify-content:center;gap:10mm")}
  ${Q(1, "Number the story strips from 1 to 6.")}
  ${ORDER([[null, "The crocodile carried the monkey on his back into the river."], [null, "A monkey lived in a jamun tree by the river."], [null, "The clever monkey said, “My heart is in the tree!” and escaped."], [null, "The crocodile’s wife wanted to eat the monkey’s heart."], [null, "In the middle of the river, the crocodile told the truth."], [null, "The monkey gave sweet jamuns to the crocodile every day."]], 1)}`,
  tip: "Tell the story together first, then do the page.",
  ans: "Top to bottom: 4, 1, 6, 3, 5, 2." });

page({ sub: "Decompose", title: "Big job, small parts",
  body: `${EX("<b>Decompose</b> means breaking a big job into small parts. Small parts are easier to do one at a time.")}
  ${Q(1, "Break each big job into 4 small parts.")}
  ${["Get ready for school", "Make a birthday card", "Plant a seed"].map((j) => `<div class="decomp"><b>${j}</b><div>${[1, 2, 3, 4].map((n) => `<span>${n}. <i></i></span>`).join("")}</div></div>`).join("")}
  ${Q(2, `A story is a big job. Its small parts are called ${ANS(30)}.`)}`,
  tip: "Any sensible small parts are fine. Ask your child which part comes first.",
  ans: "Any 4 sensible parts for each job. Q2: scenes." });

page({ sub: "Setting", title: "Who lives where?",
  body: `${EX("The <b>setting</b> is where and when a story happens. In Scratch, the setting is the <b>backdrop</b>.")}
  ${Q(1, "Join each character to its setting.")}
  ${MATCH([`${ic("monkey", 16)} Monkey`, `${ic("crocodile", 18)} Crocodile`, `${ic("lion", 16)} Lion`, `${ic("crow", 16)} Thirsty crow`, `${ic("tortoise", 18)} Tortoise`], ["Pond", "Jamun tree", "Village with a water pot", "Forest", "River"])}
  ${Q(2, "Draw a setting for a new story.")}${DRAW(50)}`,
  tip: "Talk about where animals really live.",
  ans: "Monkey → jamun tree; crocodile → river; lion → forest; crow → village with a water pot; tortoise → pond." });

page({ sub: "Storyboard", title: "The Thirsty Crow",
  body: `${EX("A <b>storyboard</b> is boxes of drawings that plan a story before we make it. Plan the Thirsty Crow in 3 scenes.")}
  ${ROW(`${ic("crow", 26)}${ic("pot", 26)}`, "justify-content:center;gap:14mm")}
  ${BOARD(3, 56, ["Scene 1: the problem", "Scene 2: the idea", "Scene 3: the ending"])}
  ${Q(1, `What is the moral of the story? ${ANS(80)}`)}`,
  tip: "The crow drops pebbles into the pot until the water rises.",
  ans: "Scene 1: thirsty crow finds a pot with little water. Scene 2: drops pebbles in. Scene 3: water rises and the crow drinks. Moral: where there is a will, there is a way." });

page({ sub: "Backdrops", title: "Which backdrop is showing?",
  body: `${ROW(`<div class="lbl">Stage${STACK(["h:when green flag clicked", "switch backdrop to Jamun Tree"])}</div><div class="lbl">Crocodile${STACK(["h:when this sprite clicked", "switch backdrop to River"])}</div><div class="lbl">Stage${STACK(["h:when space key pressed", "switch backdrop to Jamun Tree"])}</div>`, "gap:6mm;justify-content:center;align-items:flex-start")}
  ${Q(1, `Click the green flag. Backdrop: ${ANS(40)}`)}
  ${Q(2, `Flag, then click the crocodile. Backdrop: ${ANS(40)}`)}
  ${Q(3, `Flag, click the crocodile, then press space. Backdrop: ${ANS(40)}`)}
  ${Q(4, `Which event changes the scene to the river? ${ANS(50)}`)}`,
  tip: "Follow the events one at a time, like reading a recipe.",
  ans: "1 Jamun Tree. 2 River. 3 Jamun Tree. 4 Clicking the crocodile." });

page({ sub: "Reset", title: "Start the same every time",
  body: `${EX("A <b>reset</b> puts everything back to the start, so the story plays the same every time.")}
  ${ROW(STACK(["h:when green flag clicked", "switch backdrop to Jamun Tree", "go to x: -150 y: 0", "switch costume to happy", "show"]), "justify-content:center")}
  ${Q(1, "True or false?")}
  ${TF(["These are reset blocks.", "Reset blocks go under “when green flag clicked”.", "Reset means deleting the project.", "Without a reset, the story may start in the wrong place.", "“go to x: -150 y: 0” puts the sprite back at its start."])}`,
  tip: "At the end of a play, actors go back to their starting places. That is a reset.",
  ans: "a True, b True, c False, d True, e True." });

page({ sub: "Show and hide", title: "Wait for your scene",
  body: `${EX(`Characters can wait off-stage. ${B("hide")} makes a sprite disappear. ${B("show")} brings it back.`)}
  ${ROW(`<div class="lbl">${ic("rabbit", 18)}Rabbit${STACK(["h:when green flag clicked", "show"])}</div><div class="lbl">${ic("lion", 18)}Lion${STACK(["h:when green flag clicked", "hide"])}${STACK(["h:when backdrop switches to Forest", "show"])}</div>`, "gap:12mm;justify-content:center;align-items:flex-start")}
  ${Q(1, "Scene 1 (Village) starts with the green flag. Who is on stage?")}${OPTS(["Rabbit", "Lion", "Both"], 3)}
  ${Q(2, "Then the backdrop switches to Forest. Who is on stage?")}${OPTS(["Rabbit", "Lion", "Both"], 3)}
  ${Q(3, `Which block hides the lion at the start? ${ANS(30)}`)}`,
  tip: "Act it out: one person waits outside the room until it is their scene.",
  ans: "1 Rabbit. 2 Both. 3 hide." });

page({ sub: "Kind words online", title: "Kind comments",
  body: `${EX("When we comment on someone’s project, we use <b>kind and helpful</b> words.")}
  ${Q(1, "Tick the kind comments. Cross the unkind ones.")}
  ${ORDER([[null, "Great idea! I liked the monkey’s jump."], [null, "This is boring."], [null, "Maybe add a sound in scene 2?"], [null, "Your drawing is ugly."], [null, "The river looks so real!"], [null, "I could not read the words. Could you make them bigger?"]], 1)}
  ${Q(2, "Write a kind comment for a friend’s project.")}${LINES(2)}`,
  tip: "A good comment says one thing you like and one helpful idea.",
  ans: "Kind: 1, 3, 5, 6. Unkind: 2, 4." });

page({ sub: "Review", title: "Story words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["scene", "storyboard", "decompose", "backdrop", "reset"], ["One part of a story in one place is a ___.", "Drawings that plan a story are a ___.", "To ___ means to break a big job into small parts.", "The picture behind the sprites is the ___.", "A ___ puts everything back to the start."])}
  ${Q(2, "Plan scene 1 of your own Panchatantra story.")}${DRAW(56)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a scene, b storyboard, c decompose, d backdrop, e reset." });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Term 1 Showcase", title: "Panchatantra Premiere", question: "How do we make our story clear and fun for someone who has never heard it?",
  art: ["film", "lion", "rabbit"], badge: "Folk-Tale Animator",
  badgeHow: "Premiere a 2–3 scene animated folk tale that runs from start to finish.",
  learn: ["find the problem and solution in a story", "match stories to their morals", "use costumes, effects and sounds to show feelings", "keep private things off the credits", "get feedback and premiere my film"] });

page({ sub: "The middle", title: "Problem and solution",
  body: `${EX("Every story has a <b>problem</b> in the middle and a <b>solution</b> at the end.")}
  ${[["crow", "The Thirsty Crow"], ["rabbit", "The Lion and the Clever Rabbit"]].map(([i, t], k) => `${Q(k + 1, `${t}`)}${ROW(`${ic(i, 24)}<div style="flex:1"><div class="small"><b>Problem:</b></div>${LINES(1)}<div class="small"><b>Solution:</b></div>${LINES(1)}</div>`, "gap:6mm")}`).join("")}
  ${Q(3, "How does the character feel at the problem? Draw the face.")}${ROW(`${DRAW(36, "Crow")}${DRAW(36, "Rabbit")}`, "gap:5mm;flex-wrap:nowrap")}`,
  tip: "In the Lion and the Rabbit, the rabbit tricks the lion into jumping into a well at his own reflection.",
  ans: "Crow: little water in the pot → drops pebbles to raise it. Rabbit: the lion eats an animal every day → the rabbit tricks him with his reflection in a well." });

page({ sub: "The end", title: "Story morals",
  body: `${EX("The <b>moral</b> is the lesson a story teaches.")}
  ${Q(1, "Join each story to its moral.")}
  ${MATCH(["The Thirsty Crow", "The Monkey and the Crocodile", "The Lion and the Clever Rabbit", "The Tortoise and the Geese"], ["Brains are stronger than muscles.", "Think before you speak.", "Where there is a will, there is a way.", "Stay calm and think fast in danger."])}
  ${Q(2, `Write the moral of your own story. ${ANS(100)}`)}`,
  tip: "In the Tortoise and the Geese, the tortoise opens his mouth to talk and falls.",
  ans: "Crow → where there is a will…; Monkey → stay calm and think fast; Lion → brains are stronger; Tortoise → think before you speak." });

page({ sub: "Looks", title: "Costumes and effects",
  body: `${Q(1, `Make the lion look big and scary. ${OPTS([B("change size by 30"), B("say Hello"), B("move 10 steps")], 3)}`)}
  ${Q(2, `Make the ghost fade away slowly. ${OPTS([B("change ghost effect by 10"), B("next backdrop"), B("play sound Pop")], 3)}`)}
  ${Q(3, `Show the rabbit is sad. ${OPTS([B("switch costume to sad"), B("turn 90°"), B("hide")], 3)}`)}
  ${Q(4, `Make the river glow blue. ${OPTS([B("change color effect by 25"), B("wait 1 second"), B("go to x: 0 y: 0")], 3)}`)}
  ${Q(5, "Draw the lion in two costumes: calm and angry.")}${ROW(`${DRAW(44, "Calm")}${DRAW(44, "Angry")}`, "gap:5mm;flex-wrap:nowrap")}`,
  tip: "Ask your child to show each feeling with their own face.",
  ans: "1 change size by 30. 2 change ghost effect by 10. 3 switch costume to sad. 4 change color effect by 25." });

page({ sub: "Sound studio", title: "Music for the mood",
  body: `${EX("Music tells the audience how to feel.")}
  ${Q(1, "Join each scene to the best music.")}
  ${MATCH(["The animals dance at the end", "The crocodile swims slowly at night", "The lion roars in the forest", "The crow thinks of an idea"], ["Big loud drum: BOOM", "A short happy “ting!”", "Fast happy dholak", "Slow soft flute"])}
  ${Q(2, `Which instrument would you use in your film? ${ANS(60)}`)}
  ${ROW(`${ic("drum", 22)}${ic("note", 22)}${ic("sound", 22)}`, "justify-content:center;gap:12mm")}`,
  tip: "Play two kinds of music and ask: “Happy or sad? Fast or slow?”",
  ans: "dance → fast happy dholak; night swim → slow soft flute; roar → big loud drum; idea → short happy ting." });

page({ sub: "Staying safe", title: "Treasure check before the premiere",
  body: `${EX("Before we show our film, we check the credits. <b>No private treasure!</b>")}
  ${Q(1, "Tick what is OK on the credits. Cross what is private.")}
  ${ORDER([[null, "Made by: Meera"], [null, "Made by: Meera Sharma, Class 3B, DPS Noida"], [null, "A photo of my face"], [null, "Drawings by: Meera"], [null, "My home address"], [null, "Music: Revonix sound pack"]], 1)}
  ${Q(2, "Write your own safe credits.")}${LINES(2)}`,
  tip: "First names only. No surnames, school names, addresses or photos.",
  ans: "OK: 1, 4, 6. Private: 2, 3, 5." });

page({ sub: "Audience test", title: "Can a friend follow my story?",
  body: `${EX("Show your film to a friend who does not know the story. Ask them these questions.")}
  ${TABLE(["Question", "My friend’s answer"], 4, 18, ["Who is the story about?", "What was the problem?", "How did it end?", "What part was confusing?"])}
  ${Q(1, "One thing I will fix:")}${LINES(2)}`,
  tip: "Feedback helps us improve. Every film maker tests with an audience.",
  ans: "Any answers. One fix chosen from the friend’s feedback." });

page({ sub: "Premiere", title: "Make your ticket",
  body: `${EX("Design a ticket for your family to come to the Panchatantra Premiere.")}
  <div class="ticket"><div><b>NOW SHOWING</b><div class="draw" style="height:42mm;margin-top:2mm"><span>draw your film</span></div></div><div class="tk"><div>Film: <i></i></div><div>Made by: <i></i></div><div>Date: <i></i></div><div>Time: <i></i></div><div>Seat: <i></i></div></div></div>
  ${Q(1, "Write an invitation message for your family.")}${LINES(3)}`,
  tip: "Cut out the ticket and give it to a family member.",
  ans: "Any ticket and invitation." });

page({ sub: "Credits", title: "Roll the credits",
  body: `${EX("<b>Credits</b> come at the end of a film and say who made it.")}
  <div class="creditroll">${["Story by", "Drawings by", "Code by", "Music", "Special thanks to"].map((r) => `<div><b>${r}</b><i></i></div>`).join("")}</div>
  ${Q(1, `How long will your credits stay on screen? ${ANS(20)} seconds`)}
  ${Q(2, "Which block will make the credits scroll up?")}${OPTS([B("change y by 5"), B("change x by 5"), B("next costume")], 3)}`,
  tip: "First names only on the credits.",
  ans: "Q2: change y by 5 (inside a repeat loop)." });

page({ sub: "Review", title: "Premiere words",
  body: `${Q(1, "True or false?")}
  ${TF(["The moral is the lesson a story teaches.", "Credits should include our home address.", "Slow music fits a happy dance.", "An audience test helps us find what is confusing.", "A costume is a different look for a sprite.", "The premiere is the first-ever show of a film."])}
  ${Q(2, "Draw your favourite moment from the premiere.")}${DRAW(54)}`,
  tip: "Talk about how it felt to show the film to an audience.",
  ans: "a True, b False, c False, d True, e True, f True." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "How Machines Learn", question: "How can a machine learn to tell a mango from a banana, and why does it sometimes get it wrong?",
  art: ["brain", "camera", "mango"], badge: "AI Explorer",
  badgeHow: "Explain “AI learns from examples and can be wrong” and make a Robot Helper story.",
  learn: ["compare human senses and machine senses", "spot which machines use AI", "describe things by their features", "see how a machine learns from examples", "never share secrets with apps"] });

page({ sub: "Senses", title: "Human senses, machine senses",
  body: `${EX("We sense the world with our eyes, ears and hands. Machines use <b>sensors</b>.")}
  ${Q(1, "Join each human sense to the machine sensor that does the same job.")}
  ${MATCH([`${ic("eye", 16)} Eyes`, `${ic("ear", 16)} Ears`, `${ic("hand", 16)} Touch`, `${ic("nose", 16)} Smell`], [`${ic("phone", 14)} Touch screen`, `${ic("mic", 14)} Microphone`, `${ic("camera", 14)} Camera`, "Smoke sensor"])}
  ${Q(2, `Which human sense has no machine sensor in a phone? ${ANS(40)}`)}`,
  tip: "Find sensors on a phone together: camera, microphone, touch screen.",
  ans: "eyes → camera; ears → microphone; touch → touch screen; smell → smoke sensor. Q2: taste (or smell)." });

page({ sub: "AI around us", title: "Is it AI?",
  body: `${EX("<b>AI</b> (artificial intelligence) is when a machine <b>learns from examples</b> to do something. A machine that only follows fixed rules is not AI.")}
  ${Q(1, "Write AI or NOT in each box.")}
  ${CELLS([["phone","A voice helper answers your question"],["calculator","A calculator adds 2 + 2"],["camera","A phone unlocks when it sees your face"],["fan","A fan turns on with a switch"],["tv","An app suggests a cartoon you might like"],["signal","A traffic light changes every 60 seconds"]], 3, 22, `<span class="box" style="width:22mm;height:11mm"></span>`)}`,
  tip: "Ask: “Did it learn from lots of examples, or does it just follow one rule?”",
  ans: "AI: voice helper, face unlock, cartoon suggestions. NOT: calculator, fan, traffic light." });

page({ sub: "Features", title: "Describe the fruit",
  body: `${EX("A <b>feature</b> is something we can notice, like colour, shape or size. Machines look at features too.")}
  ${TABLE(["Fruit", "Colour", "Shape", "Size"], 4, 20, [`${ic("mango", 14)} Mango`, `${ic("banana", 14)} Banana`, `${ic("apple", 14)} Apple`, `${ic("orange", 14)} Orange`])}
  ${Q(1, `Which feature is the best to tell a banana apart? ${ANS(40)}`)}`,
  tip: "Look at real fruit together and describe it.",
  ans: "Mango: yellow/green, oval, medium. Banana: yellow, long, medium. Apple: red, round, small. Orange: orange, round, medium. Best feature for banana: its long shape." });

page({ sub: "Rules", title: "Sorting with rules",
  body: `${EX("<b>Rules:</b> If it is long and yellow → banana. If it is round and orange → orange. If it is round and red → apple.")}
  ${Q(1, "Use the rules. Write the name the robot gives.")}
  ${CELLS([["banana","long and yellow"],["apple","round and red"],["orange","round and orange"],["mango","oval and yellow"]], 4, 24, `<span class="box" style="width:28mm;height:11mm"></span>`)}
  ${Q(2, `Why can’t the rules name the mango? ${ANS(80)}`)}`,
  tip: "Rules only work for things the rule-maker thought of.",
  ans: "banana, apple, orange, “I don’t know”. Q2: there is no rule for an oval yellow fruit." });

page({ sub: "Learning", title: "Learning from examples",
  body: `${EX("This time the robot does not get rules. It gets <b>examples</b> with names.")}
  ${ROW(`<div class="lbl">Apple ${ROW(Array.from({ length: 3 }, () => ic("apple", 14)).join(""))}</div><div class="lbl">Banana ${ROW(Array.from({ length: 3 }, () => ic("banana", 14)).join(""))}</div>`, "justify-content:center;gap:14mm")}
  ${Q(1, `The robot sees ${ic("apple", 12)}. What will it say? ${ANS(30)}`)}
  ${Q(2, `The robot sees ${ic("orange", 12)}. It has never seen an orange. What might it say? ${ANS(30)}`)}
  ${Q(3, `Is that right? ${OPTS(["Yes", "No"], 2)}`)}
  ${Q(4, `How can we help it learn oranges? ${ANS(80)}`)}`,
  tip: "This is the fruit-sorting game from class. Play it with real fruit at home.",
  ans: "1 apple. 2 apple (it is round). 3 No. 4 Show it many examples of oranges with the name." });

page({ sub: "Is the robot always right?", title: "When AI gets it wrong",
  body: `${EX("A robot learned “apple” from <b>only red apples</b>. Then it saw a <b>green</b> apple and said “not an apple”.")}
  ${ROW(ic("robot", 30), "justify-content:center")}
  ${Q(1, "True or false?")}
  ${TF(["AI learns from examples.", "AI is always right.", "If the examples are all red, the robot may not know green apples.", "More and different examples help AI learn better.", "We should check what AI tells us."])}`,
  tip: "Talk about a time a phone or app got something wrong.",
  ans: "a True, b False, c True, d True, e True." });

page({ sub: "Staying safe", title: "Never share secrets with apps",
  body: `${EX("Apps and chatbots are not friends who keep secrets. <b>Never tell them your private treasure.</b>")}
  ${Q(1, "Tick what is safe to tell an app. Cross what is not.")}
  ${ORDER([[null, "My favourite colour"], [null, "My home address"], [null, "My password"], [null, "“What is a mango?”"], [null, "My school name"], [null, "“Tell me a story about a tiger.”"], [null, "My full name"], [null, "A photo of my face"]], 2)}
  ${Q(2, `If an app asks for your address, you… ${OPTS(["type it", "stop and tell a grown-up"], 2)}`)}`,
  tip: "Make a family rule about which apps your child can use, and with whom.",
  ans: "Safe: favourite colour, “What is a mango?”, tiger story. Not safe: address, password, school name, full name, photo. Q2: stop and tell a grown-up." });

page({ sub: "Project", title: "Plan my Robot Helper story",
  body: `${EX("Make a Scratch story where a robot helper learns something, and gets it wrong once.")}
  ${BOARD(3, 56, ["Scene 1: the robot learns", "Scene 2: a mistake", "Scene 3: it learns better"])}
  ${Q(1, `What does your robot learn? ${ANS(80)}`)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan showing learning, a mistake and improving." });

page({ sub: "Project", title: "My AI poster",
  body: `${EX("Make a poster called <b>“How a Robot Learns”</b>.")}
  <div class="poster"><b>How a Robot Learns</b><div class="pgrid"><div><span>1. Examples</span></div><div><span>2. Practice</span></div><div><span>3. Guess</span></div><div><span>4. Check and fix</span></div></div></div>
  ${Q(1, `One thing I learned about AI: ${ANS(90)}`)}`,
  tip: "Hang the poster at home and let your child explain it to the family.",
  ans: "Any poster with the four steps." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Final Showcase", title: "My Capstone Show", question: "What story or show do I want to make, and who am I making it for?",
  art: ["trophy", "dance", "book"], badge: "Capstone Complete",
  badgeHow: "Finish your capstone project and walk someone through it, making a live change.",
  learn: ["choose my capstone track", "plan characters, setting and scenes", "pick the blocks I need", "test, fix and keep a test log", "explain my project and give feedback"] });

page({ sub: "Choose", title: "Choose my track",
  body: `${ROW(`<div class="track">${ic("dance", 34)}<b>Dance Party</b><span>Sprites dance to music with loops, costumes and sounds.</span>${BOX(12)}</div><div class="track">${ic("book", 34)}<b>My Own Story</b><span>A story with 2–3 scenes, characters who talk, and a moral.</span>${BOX(12)}</div>`, "gap:6mm;flex-wrap:nowrap")}
  ${Q(1, "Tick the track you choose. Why did you choose it?")}${LINES(3)}
  ${Q(2, `My project’s name: ${ANS(90)}`)}`,
  tip: "Help your child choose something they are excited about.",
  ans: "Any choice with a reason." });

page({ sub: "Audience", title: "Who is it for?",
  body: `${EX("Good makers think about their <b>audience</b>: the people who will watch.")}
  ${Q(1, `My project is for: ${ANS(80)}`)}
  ${Q(2, `They will like it because: ${ANS(80)}`)}
  ${Q(3, "How do I want them to feel? Circle.")}${ROW(["happy", "surprised", "calm", "excited", "thoughtful"].map((f) => `<span class="pillw">${f}</span>`).join(""), "gap:4mm;padding-left:11mm")}
  ${Q(4, "Draw your audience watching your project.")}${DRAW(60)}`,
  tip: "Ask: “Who will you show it to first?”",
  ans: "Any answers." });

page({ sub: "Plan", title: "Characters and setting",
  body: `${TABLE(["Character", "What they look like", "What they do"], 3, 22)}
  ${Q(1, `Setting (where and when): ${ANS(90)}`)}
  ${Q(2, `Problem or main moment: ${ANS(90)}`)}
  ${Q(3, `Ending: ${ANS(100)}`)}`,
  tip: "For a Dance Party, the “problem” can be a surprise moment in the dance.",
  ans: "Any plan." });

page({ sub: "Plan", title: "My storyboard",
  body: `${BOARD(3, 70, ["Beginning", "Middle", "End"])}
  ${Q(1, "What will each sprite say or do?")}${LINES(3)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any storyboard." });

page({ sub: "Blocks", title: "Blocks I will use",
  body: `${EX("Tick the blocks your project needs. Use at least <b>one</b> from each row.")}
  <table class="tbl"><tr><th>Kind</th><th>Blocks</th><th>Tick</th></tr>
  ${[["Events", [HAT("when green flag clicked"), HAT("when this sprite clicked"), HAT("when key pressed")]], ["Sequence", [B("move"), B("say"), B("switch costume")]], ["Timing", [B("wait"), B("say … for 2 seconds")]], ["Loops", [B("repeat")]], ["Scenes", [B("switch backdrop"), HAT("when backdrop switches to")]], ["Sound", [B("start sound"), B("play sound until done")]]].map(([k, bs]) => `<tr><td><b>${k}</b></td><td>${bs.join(" ")}</td><td>${BOX(9)}</td></tr>`).join("")}</table>`,
  tip: "Ask your child why each block is needed.",
  ans: "Any ticks, at least one per row." });

page({ sub: "Test", title: "My test log",
  body: `${EX("Test your project again and again. Write what you tested and what you fixed.")}
  ${TABLE(["What I tested", "Did it work?", "What I fixed"], 6, 16)}
  ${Q(1, `Number of bugs I fixed: ${ANS(20)}`)}`,
  tip: "Every real programmer keeps a test log. Bugs are clues, not mistakes.",
  ans: "Any test log." });

page({ sub: "Healthy screens", title: "Healthy screens, happy me",
  body: `${Q(1, "True or false?")}
  ${TF(["Take a break and look far away every 20 minutes.", "Sit very close to the screen.", "Switch screens off an hour before bed.", "Play outside every day.", "Keep playing even when your eyes hurt.", "Sit up straight with feet on the floor."])}
  ${Q(2, "Draw yourself doing something fun without a screen.")}${DRAW(56)}`,
  tip: "Make a family screen plan together.",
  ans: "a True, b False, c True, d True, e False, f True." });

page({ sub: "Walk me through it", title: "Explain my project",
  body: `${EX("At the showcase, you will explain your project and make a small change live. Practise here.")}
  ${["My project is called…", "It is about…", "The block I am proudest of is… because…", "A bug I fixed was…", "If I had more time, I would add…"].map((s, k) => `${Q(k + 1, s)}${LINES(1)}`).join("")}`,
  tip: "Let your child practise explaining to you. Ask one question at the end.",
  ans: "Any answers." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${EX("Look at two friends’ projects. Give one <b>Glow</b> (what you liked) and one <b>Grow</b> (one idea to make it better).")}
  ${[1, 2].map((n) => `<div class="gg"><b>Friend ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any kind, specific feedback." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Reflect & Level Up", question: "What did I learn this year, and what will I make next?",
  art: ["trophy", "star", "laptop"], badge: "Explorer-3 Certificate",
  badgeHow: "Collect your badges, finish your capstone and complete your portfolio.",
  learn: ["look back at my year of projects", "review all my coding words", "solve a big review quiz", "think about what I am proud of", "get ready to build games in Class 4"] });

page({ sub: "My year", title: "My year of projects",
  body: `${Q(1, "Join each month to the project you made.")}
  ${MATCH(["April", "July", "August", "October", "December", "January"], ["Festival greeting card", "Robot Helper story", "My Name animation", "Panchatantra premiere", "My Day scene", "Two-character chat"])}
  ${Q(2, `Which project was your favourite? ${ANS(70)}`)}`,
  tip: "Look at your child’s portfolio videos together.",
  ans: "April → My Name; July → My Day; August → chat; October → greeting card; December → premiere; January → Robot Helper." });

page({ sub: "Words", title: "Coding words",
  body: `${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Algorithm", "Bug", "Sprite", "Backdrop", "Loop", "Event", "Costume", "AI"], ["The picture behind the sprites", "A machine that learns from examples", "A different look for a sprite", "Something that happens, like a click", "A step-by-step plan", "A character in Scratch", "A mistake in a program", "Blocks that repeat"])}`,
  tip: "Say a word and ask your child to explain it in their own words.",
  ans: "Algorithm → step-by-step plan; Bug → mistake; Sprite → character; Backdrop → picture behind; Loop → blocks that repeat; Event → something that happens; Costume → different look; AI → learns from examples." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[["Which has a computer inside?", ["umbrella", "traffic signal", "pencil"]], ["The order of steps is called a…", ["sequence", "sound", "sprite"]], ["To make sprites take turns, we use…", ["wait", "eraser", "hide"]], ["A remix should always have a…", ["credit line", "password", "address"]], ["To break a story into scenes is to…", ["decompose", "delete", "dance"]], ["AI learns from…", ["examples", "magic", "nothing"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 traffic signal. 2 sequence. 3 wait. 4 credit line. 5 decompose. 6 examples." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, "Robo faces up. Write the cards to reach the star.")}${ROW(`${MAZE(4, 4, { 12: "robot", 2: "star" }, 14)}${EMPTY(6, 12)}`, "gap:10mm")}
  ${Q(2, `The cat starts at 0. ${STACK([["c:repeat 4", ["move 10 steps"]]])} Where does it stop? ${ANS(18)}`)}
  ${Q(3, "Which hat starts a program when you press space?")}${OPTS([HAT("when space key pressed"), HAT("when green flag clicked")], 2)}
  ${Q(4, `Code ${ic("beadf", 9)}${ic("bead", 9)}${ic("beadf", 9)} = ${ANS(24)}`)}`,
  tip: "Use a coin on the grid for question 1.",
  ans: "1 forward ×3, turn right, forward ×2. 2 at 40. 3 when space key pressed. 4 1 0 1." });

page({ sub: "Reflect", title: "My favourite project",
  body: `${Q(1, "Draw your favourite project from this year.")}${DRAW(80)}
  ${Q(2, `It is my favourite because ${ANS(90)}`)}
  ${Q(3, `The hardest part was ${ANS(90)}`)}`,
  tip: "Ask your child to show you the project on a computer if you can.",
  ans: "Any answers." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can give exact step-by-step instructions.", "I can find and fix bugs.", "I can make sprites move, talk and change costume.", "I can use events and wait.", "I can use a repeat loop.", "I can plan a story with a storyboard.", "I can explain how AI learns.", "I keep my private treasure safe."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Class 4: game builders!",
  body: `${EX("Next year you will build <b>games</b>. A game has a <b>goal</b>, <b>rules</b>, a <b>challenge</b> and a <b>score</b>.")}
  ${Q(1, "Join each part of a game to an example.")}
  ${MATCH(["Goal", "Rule", "Challenge", "Score"], ["Points go up when you catch a mango", "Catch the mangoes", "Mangoes fall faster and faster", "Don’t touch the stones"])}
  ${Q(2, "Design your own game idea.")}${DRAW(54, "My game")}`,
  tip: "Talk about games your child likes. What makes them fun?",
  ans: "Goal → catch the mangoes; rule → don’t touch the stones; challenge → mangoes fall faster; score → points go up." });

page({ sub: "Summer challenge", title: "Summer coding challenge",
  body: `${EX("Try these puzzles over the summer. Robo faces <b>up</b>.")}
  ${Q(1, "Help Robo collect the mango and reach the star. Draw the path and write the cards.")}
  ${ROW(`${MAZE(5, 5, { 20: "robot", 12: "mango", 4: "star", 7: "puddle", 16: "puddle" }, 15)}${EMPTY(10, 11)}`, "gap:8mm")}
  ${Q(2, "Write a program for your morning using a loop.")}${DRAW(40)}
  ${Q(3, "Teach a grown-up one thing you learned this year. What did you teach?")}${LINES(1)}`,
  tip: "Keep coding fun over the holidays. Unplugged puzzles count too!",
  ans: "1: any path that reaches the mango before the star and avoids puddles. 2 and 3: any answers." });
