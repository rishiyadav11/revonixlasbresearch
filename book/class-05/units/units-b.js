/* Class 5 workbook (Young Inventors), Units 7–11 (November to March). Follows curriculum/class-05-young-inventors. */

/* ======================= UNIT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "AI-Powered Games", question: "How can I control a game with my hands or my voice?",
  art: ["camera", "hand", "mic"], badge: "AI Game Engineer",
  badgeHow: "Build a game controlled by a trained model or by sensing (gesture or sound).",
  learn: ["match game inputs to sensors", "use video motion and loudness", "train a gesture model", "use confidence to make decisions", "design games everyone can play"] });

page({ sub: "Inputs", title: "Ways to control a game",
  body: `${Q(1, "Join each way of playing to the sensor it needs.")}
  ${MATCH(["Pressing arrow keys", "Clicking a sprite", "Waving your hand", "Clapping", "Holding up a card"], ["Microphone", "Camera (gesture model)", "Mouse", "Keyboard", "Camera (video motion)"])}
  ${ROW(`${ic("keyboard", 22)}${ic("click", 18)}${ic("camera", 20)}${ic("mic", 20)}`, "justify-content:center;gap:10mm")}`,
  tip: "Gestures and clapping need a webcam and microphone, used only in class with permission.",
  ans: "arrow keys → keyboard; clicking → mouse; waving → camera (video motion); clapping → microphone; holding up a card → camera (gesture model)." });

page({ sub: "Video sensing", title: "Wave to jump",
  body: `${ROW(STACK(["h:when green flag clicked", ["c:forever", [["c:if < video motion > 30 > then", ["jump (60)"]]]]]), "justify-content:center")}
  <table class="tbl"><tr><th>Video motion</th><th>Does the sprite jump?</th></tr>${[10, 45, 30, 80, 0].map((v) => `<tr style="height:10mm"><td>${v}</td><td>Yes / No</td></tr>`).join("")}</table>
  ${Q(1, `To make jumping harder to trigger, change 30 to… ${OPTS(["10", "60"], 2)}`)}`,
  tip: "“Greater than 30” means 31 or more, not 30 itself.",
  ans: "10 No, 45 Yes, 30 No, 80 Yes, 0 No. Q1: 60." });

page({ sub: "Sound", title: "Clap to fly",
  body: `${ROW(STACK(["h:when green flag clicked", ["c:forever", [["c:if < loudness > 50 > then", ["change y by 20"]], ["c:else", ["change y by -3"]]]]]), "justify-content:center")}
  ${[["The room is quiet (loudness 10).", "What does the bird do?"], ["You clap (loudness 70).", "What does the bird do?"], ["Someone shouts in the next room (loudness 55).", "What happens? Is that a problem?"]].map(([a, b], k) => Q(k + 1, `${a} ${b} ${ANS(70)}`)).join("")}`,
  tip: "Sound games work best in a quiet room.",
  ans: "1 it slowly falls. 2 it flies up 20. 3 it flies up, even though the player did not clap; yes, noise can trick it." });

page({ sub: "Training", title: "Train a gesture model",
  body: `${EX("We train a model with three classes: <b>Up</b> (hand up), <b>Down</b> (hand down) and <b>Nothing</b> (no hand).")}
  ${Q(1, "True or false?")}
  ${TF(["Each class needs many example pictures.", "We only need one picture for each class.", "A “Nothing” class stops the game reacting by mistake.", "Examples from different places and light help.", "We train with objects or hands only, never faces."])}
  ${ROW(`${ic("hand", 24)}${ic("brain", 24)}`, "justify-content:center;gap:14mm")}`,
  tip: "More and different examples make a better model.",
  ans: "a True, b False, c True, d True, e True." });

page({ sub: "Confidence", title: "How sure is the model?",
  body: `${EX("<b>Rule:</b> jump only if the model says <b>Up</b> with confidence over 80%.")}
  <table class="tbl"><tr><th>Model says</th><th>Confidence</th><th>Jump?</th></tr>${[["Up", 95], ["Up", 60], ["Down", 90], ["Nothing", 85], ["Up", 81]].map(([c, v]) => `<tr style="height:10mm"><td>${c}</td><td>${v}%</td><td>Yes / No</td></tr>`).join("")}</table>
  ${Q(1, `Why not jump when it is only 60% sure? ${ANS(80)}`)}`,
  tip: "Confidence is how sure the model is, out of 100.",
  ans: "Yes, No, No, No, Yes. Q1: it might be wrong, so the player would jump by mistake." });

page({ sub: "Project", title: "Plan my AI game",
  body: `${Q(1, `Control: ${OPTS(["gesture model", "video motion", "clapping / loudness"], 3)}`)}
  ${TABLE(["Player does…", "Game does…"], 3, 14)}
  ${Q(2, "Draw your game.")}${DRAW(60)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Everyone can play", title: "Games for everyone",
  body: `${EX("Good inventors make games that <b>everyone</b> can play.")}
  ${Q(1, "Who might find each game hard? Write one idea to help.")}
  ${TABLE(["Game control", "Who might find it hard?", "Idea to help"], 3, 18, ["Clapping", "Waving both arms", "Very fast key presses"])}
  ${Q(2, `Should every game have a keyboard option too? Why? ${ANS(90)}`)}`,
  tip: "Talk about friends or family who might play differently.",
  ans: "Any thoughtful answers, e.g. clapping is hard for someone who cannot hear well or in a noisy room; add a key option." });

page({ sub: "Debugging", title: "AI game bug hunt",
  body: `${Q(1, "The sprite jumps all the time, even when nobody moves.")}${ROW(STACK([["c:if < video motion > 2 > then", ["jump (60)"]]]), "padding-left:11mm")}${FIXLINE}
  ${Q(2, "The gesture game jumps when nobody is in front of the camera.")}${FIXLINE}
  ${Q(3, "The model works in the classroom but not in the hall.")}${FIXLINE}`,
  tip: "AI bugs are often about the examples, not the code.",
  ans: "1: raise the number, e.g. to 30 or more. 2: add a “Nothing” class with lots of examples. 3: add training examples taken in the hall and other places." });

page({ sub: "Review", title: "AI game words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["sensor", "loudness", "class", "confidence", "gesture"], ["A camera or microphone is a ___.", "How loud a sound is, is its ___.", "A hand movement, like waving, is a ___.", "Each group in a model, like Up or Down, is a ___.", "How sure a model is, is its ___."])}
  ${Q(2, "Draw a player controlling your game.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a sensor, b loudness, c gesture, d class, e confidence." });

/* ======================= UNIT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December · Term 1 Showcase", title: "Bias Detective", question: "How can an AI be unfair, and how do we fix it?",
  art: ["shield", "brain", "chart"], badge: "Fair-AI Detective",
  badgeHow: "Show a before-and-after bias fix with evidence.",
  learn: ["explain what bias is", "spot unfair training data", "measure a model before and after a fix", "think carefully about fake videos", "know that my data belongs to me"] });

page({ sub: "Bias", title: "What is bias?",
  body: `${EX("<b>Bias</b> is when something is unfair to some people or things, often because it learned from examples that left them out.")}
  ${Q(1, "True or false?")}
  ${TF(["AI can be biased if its examples are not fair.", "AI is always fair because it is a machine.", "If a model only saw one kind of shoe, it may not know others.", "Testing with many kinds of examples helps find bias.", "Fixing bias often means adding better examples."])}`,
  tip: "Talk about a time something was unfair because someone was left out.",
  ans: "a True, b False, c True, d True, e True." });

page({ sub: "Bias", title: "Which data is fair?",
  body: `${EX("Three teams want a model that recognises <b>any fruit</b>.")}
  ${[["Team A", "50 photos of red apples"], ["Team B", "50 photos: mangoes, bananas, apples, oranges, guavas, from different markets and light"], ["Team C", "50 photos of fruit, all taken on one white table"]].map(([t, d]) => ROW(`<div class="choice"><b style="width:20mm">${t}</b><span style="flex:1">${d}</span>${BOX(10)}</div>`)).join("")}
  ${Q(1, "Tick the fairest data.")}${Q(2, `What might Team C’s model get wrong? ${ANS(80)}`)}
  ${ROW(`${ic("apple", 20)}${ic("banana", 20)}${ic("mango", 20)}${ic("orange", 20)}`, "justify-content:center;gap:8mm")}`,
  tip: "Fair data has many different kinds of examples.",
  ans: "1 Team B. 2 fruit on a different background, like a basket or a hand." });

page({ sub: "Evidence", title: "Before and after",
  body: `${EX("We tested a model on 10 new pictures, before and after adding better examples.")}
  <table class="tbl"><tr><th></th><th>Correct</th><th>Out of</th><th>Percent correct</th></tr><tr style="height:11mm"><td>Before the fix</td><td>6</td><td>10</td><td></td></tr><tr style="height:11mm"><td>After the fix</td><td>9</td><td>10</td><td></td></tr></table>
  ${Q(1, `How many more did it get right after the fix? ${ANS(16)}`)}
  ${Q(2, "Draw a bar chart of before and after.")}${BARS([["Before", 6], ["After", 9]], 10, true, 60)}`,
  tip: "Out of 10, each right answer is 10 percent.",
  ans: "Before 60%, after 90%. Q1: 3 more. Q2: bars at 6 and 9." });

page({ sub: "Fake videos", title: "Is it real?",
  body: `${EX("Computers can now make <b>fake</b> pictures, voices and videos (deepfakes) that look real.")}
  ${Q(1, "Tick the good questions to ask before believing a video.")}
  ${ORDER([[null, "Who made this, and where did it come from?"], [null, "Does a trusted news source say the same?"], [null, "It looks real, so it must be true"], [null, "Is something strange: lips, hands, shadows, voice?"], [null, "Should I share it before checking?"], [null, "Can I ask a grown-up to help check?"]], 1)}`,
  tip: "In class we only watch teacher-made examples. Never make fake videos of real people.",
  ans: "Good: 1, 2, 4, 6. Not good: 3, 5." });

page({ sub: "My data", title: "My data belongs to me",
  body: `${EX("Apps often ask for your data. <b>It is yours.</b> You (and your parents) decide who gets it.")}
  ${Q(1, "Does each app really need this? Write Yes or No.")}
  <table class="tbl"><tr><th>App</th><th>Asks for</th><th>Needs it?</th></tr>${[["A torch app", "Your contacts"], ["A map app", "Your location"], ["A drawing game", "Your microphone"], ["A camera app", "The camera"], ["A colouring app", "Your full name and school"]].map(([a, b]) => `<tr style="height:11mm"><td>${a}</td><td>${b}</td><td></td></tr>`).join("")}</table>
  ${Q(2, `If an app asks for something it does not need, you… ${ANS(70)}`)}`,
  tip: "Look at app permissions on a phone together.",
  ans: "No, Yes, No, Yes, No. Q2: say no, and ask a grown-up." });

page({ sub: "Project", title: "My bias-fix report",
  body: `${TABLE(["", "What we did"], 5, 16, ["The model", "The unfair result we found", "Why it happened", "How we fixed it", "Before and after score"])}
  ${Q(1, "Draw your evidence chart.")}${DRAW(50)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any report." });

page({ sub: "Showcase", title: "Plan my showcase station",
  body: `${Q(1, `My station shows: ${ANS(100)}`)}
  ${Q(2, "Three things I will say to visitors")}${[1, 2, 3].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}
  ${Q(3, `One thing visitors can try: ${ANS(90)}`)}
  ${Q(4, "Draw your station table.")}${DRAW(46)}`,
  tip: "Practise saying it out loud.",
  ans: "Any plan." });

page({ sub: "Fair feedback", title: "Fair and kind",
  body: `${Q(1, "True or false?")}
  ${TF(["Good feedback is about the project, not the person.", "Laughing at a mistake helps people learn.", "“I liked… One idea is…” is a good way to give feedback.", "Everyone should get a turn to present.", "Only the best coders should speak at the showcase."])}
  ${Q(2, "Write one kind, helpful comment for a friend’s station.")}${LINES(2)}`,
  tip: "Fairness is for people as well as for AI.",
  ans: "a True, b False, c True, d True, e False." });

page({ sub: "Review", title: "Fairness words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["bias", "evidence", "deepfake", "permission", "fair"], ["When AI is unfair because of its examples, that is ___.", "Before-and-after scores are our ___.", "A fake video made by a computer is a ___.", "Saying yes to an app using your data is giving ___.", "Data with many different examples is more ___."])}
  ${Q(2, "Draw a poster: “My data belongs to me”.")}${DRAW(54)}`,
  tip: "Go back to any page your child found hard.",
  ans: "a bias, b evidence, c deepfake, d permission, e fair." });

/* ======================= UNIT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Community Capstone", question: "What problem in my school or community can my team solve?",
  art: ["team", "school", "bulb"], badge: "Community Inventor",
  badgeHow: "Build a team capstone with a pitch poster and an ethics card.",
  learn: ["find a real problem", "interview the people it affects", "write a problem statement", "plan, build and test as a team", "think about ethics: who could be harmed?"] });

page({ sub: "Find a problem", title: "Problems around us",
  body: `${Q(1, "List 5 problems in your school or community.")}${[1, 2, 3, 4, 5].map((n) => ROW(`<b>${n}.</b><div class="line" style="flex:1"></div>`)).join("")}
  ${Q(2, "Pick one. Tick if it is true.")}${OPTS(["It affects real people", "Our team cares about it", "A Scratch project could help", "We can test it at school"], 2)}
  ${Q(3, `Our problem: ${ANS(100)}`)}`,
  tip: "Small, real problems make the best projects: lost water bottles, long lunch queues, litter.",
  ans: "Any answers." });

page({ sub: "Interview", title: "Talk to users",
  body: `${EX("Ask the people who have the problem. Listen more than you talk.")}
  ${TABLE(["Question", "Person 1", "Person 2"], 4, 18, ["When does the problem happen?", "How does it make you feel?", "What have you tried?", "What would help most?"])}`,
  tip: "Use first names only, and ask before writing down answers.",
  ans: "Any interview notes." });

page({ sub: "Define", title: "Problem statement",
  body: `${EX("A problem statement says <b>who</b> has the problem, <b>what</b> it is, and <b>why</b> it matters.")}
  <div class="credit" style="line-height:2.6"><b>${ANS(40)}</b> have a problem with <b>${ANS(50)}</b> because <b>${ANS(80)}</b>.</div>
  ${Q(1, "Example: Class 2 children have a problem with finding their water bottles because all the bottles look the same. Underline the who, what and why.")}`,
  tip: "A clear problem makes a better solution.",
  ans: "Example: who = Class 2 children; what = finding their water bottles; why = all the bottles look the same." });

page({ sub: "Ideas", title: "Brainstorm",
  body: `${EX("Write as many ideas as you can. No idea is silly at this stage!")}
  <div class="grid" style="grid-template-columns:repeat(3,1fr)">${Array.from({ length: 6 }, (_, k) => `<div class="panel" style="height:36mm"><b>Idea ${k + 1}</b></div>`).join("")}</div>
  ${Q(1, "Score your top 2 ideas.")}${TABLE(["Idea", "Helps a lot? ☆☆☆", "Can we build it? ☆☆☆", "Total"], 2, 13)}`,
  tip: "Count stars to choose fairly as a team.",
  ans: "Any ideas." });

page({ sub: "Plan", title: "Solution flowchart",
  body: `${EX("Draw the flowchart for your solution. Use at least one decision.")}
  ${ROW(FC([["start", "Start"], ["act", ""], ["dec", "", ""], ["act", ""], ["end", "End"]]), "justify-content:center")}`,
  tip: "Fill in the empty shapes together as a team.",
  ans: "Any flowchart with a decision." });

page({ sub: "Teamwork", title: "Team task board",
  body: `<table class="tbl"><tr><th>To do</th><th>Doing</th><th>Done</th></tr>${Array.from({ length: 6 }, () => `<tr style="height:15mm"><td></td><td></td><td></td></tr>`).join("")}</table>
  ${TABLE(["Name (first name)", "Role this week"], 3, 12)}`,
  tip: "Move tasks across the board as the team works.",
  ans: "Any plan." });

page({ sub: "Ethics", title: "Ethics card",
  body: `${EX("<b>Ethics</b> means thinking about what is right and fair. Every invention needs an ethics card.")}
  ${TABLE(["Question", "Our answer"], 5, 17, ["Who does it help?", "Could it harm or leave out anyone?", "What data does it use? Is any of it private?", "Is it fair to everyone?", "How will we keep people safe?"])}`,
  tip: "Thinking about harm is part of being a good inventor.",
  ans: "Any thoughtful answers." });

page({ sub: "Pitch poster", title: "Plan the pitch poster",
  body: `<div class="poster"><b>${ANS(90)}</b><div class="pgrid"><div><span>The problem</span></div><div><span>Our solution</span></div><div><span>How it works (picture)</span></div><div><span>What users said</span></div></div></div>
  ${Q(1, `Our team name: ${ANS(70)}`)}`,
  tip: "First names only on the poster.",
  ans: "Any poster." });

page({ sub: "Testing", title: "Test with real users",
  body: `${TABLE(["User (first name)", "What they tried", "Did it help?", "What we changed"], 4, 18)}
  ${Q(1, `Our biggest change after testing: ${ANS(90)}`)}`,
  tip: "Testing with real users is what makes it a real invention.",
  ans: "Any test notes." });

/* ======================= UNIT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February · Revonix Expo", title: "Pitch at the Expo", question: "How do I explain my invention so people believe in it?",
  art: ["trophy", "speech", "team"], badge: "Capstone Complete",
  badgeHow: "Pitch your team capstone at the Revonix Expo with a poster, ethics card and live demo.",
  learn: ["structure a pitch", "write and time a 3-minute pitch", "prepare for questions", "run a live demo", "reflect on teamwork"] });

page({ sub: "Pitch", title: "Parts of a pitch",
  body: `${Q(1, "Number the parts of a pitch from 1 to 5.")}
  ${ORDER([[null, "Demo: show it working"], [null, "Hook: a question or surprising fact"], [null, "Ask: what you need or want people to do"], [null, "Problem: who has it and why it matters"], [null, "Solution: what you built"]], 1)}
  ${Q(2, `Write a hook for your pitch. ${ANS(100)}`)}`,
  tip: "A good hook makes people want to listen.",
  ans: "Hook (1), problem (2), solution (3), demo (4), ask (5)." });

page({ sub: "Script", title: "My pitch script",
  body: `${["Hook", "Problem", "Solution", "Demo (what I will show)", "Ask"].map((s, k) => `${Q(k + 1, s)}${LINES(2)}`).join("")}`,
  tip: "Short sentences are easier to say and remember.",
  ans: "Any script." });

page({ sub: "Timing", title: "Fit it in 3 minutes",
  body: `${EX("The pitch must take <b>3 minutes = 180 seconds</b>.")}
  <table class="tbl"><tr><th>Part</th><th>Seconds</th></tr>${[["Hook", 15], ["Problem", 30], ["Solution", 30], ["Demo", ""], ["Ask", 15]].map(([p, s]) => `<tr style="height:11mm"><td>${p}</td><td>${s}</td></tr>`).join("")}<tr><td><b>Total</b></td><td><b>180</b></td></tr></table>
  ${Q(1, `How many seconds are left for the demo? ${ANS(16)}`)}
  ${Q(2, `Is that more or less than 1 minute? ${OPTS(["More", "Less", "Exactly 1 minute"], 3)}`)}`,
  tip: "Time the pitch with a phone stopwatch.",
  ans: "1: 90 seconds. 2: More (1½ minutes)." });

page({ sub: "Questions", title: "Practise the questions",
  body: `${EX("Judges will ask questions. Plan your answers.")}
  ${TABLE(["Question", "Our answer"], 4, 20, ["Who will use it?", "What was the hardest bug?", "Is it fair to everyone?", "What would you add next?"])}`,
  tip: "Ask your child these questions at home.",
  ans: "Any answers." });

page({ sub: "Demo", title: "Live demo checklist",
  body: `${Q(1, "Tick each one on Expo day.")}
  ${OPTS(["Project saved and opened", "Green flag tested twice", "Sound on, at the right volume", "Camera or mic allowed (if needed)", "Backup video ready", "Poster and ethics card on the table", "Team knows who speaks when"], 1)}
  ${Q(2, `If the demo breaks, we will… ${ANS(90)}`)}`,
  tip: "Even professionals have a backup plan.",
  ans: "Any ticks. Q2: e.g. show the backup video and explain calmly." });

page({ sub: "Feedback", title: "What the judges said",
  body: `${TABLE(["Judge or visitor", "What they liked", "What they suggested"], 4, 20)}
  ${Q(1, `The most useful idea we heard: ${ANS(90)}`)}`,
  tip: "Feedback is a gift, even when it is hard to hear.",
  ans: "Any notes." });

page({ sub: "Teamwork", title: "How did our team work?",
  body: `${Q(1, "True or false?")}
  ${TF(["Everyone in our team had a role.", "We listened to each other’s ideas.", "One person did all the work.", "We solved disagreements kindly.", "We would work together again."])}
  ${Q(2, "One thing our team did really well:")}${LINES(2)}
  ${Q(3, "One thing we will do better next time:")}${LINES(2)}`,
  tip: "There are no wrong answers. Honest reflection helps.",
  ans: "Any honest answers." });

page({ sub: "Feedback", title: "Glow and Grow",
  body: `${EX("Visit two other teams. Give one Glow and one Grow.")}
  ${[1, 2].map((n) => `<div class="gg"><b>Team ${n}: ${ANS(50)}</b><div><div class="g1"><b>Glow</b>${LINES(2)}</div><div class="g2"><b>Grow</b>${LINES(2)}</div></div></div>`).join("")}`,
  tip: "A good Grow is kind and gives one clear idea.",
  ans: "Any kind, specific feedback." });

page({ sub: "Reflect", title: "After the Expo",
  body: `${Q(1, "Draw your team at the Expo.")}${DRAW(70)}
  ${Q(2, `How did you feel when you pitched? ${ANS(90)}`)}
  ${Q(3, `What are you most proud of? ${ANS(90)}`)}`,
  tip: "Celebrate! Pitching takes courage.",
  ans: "Any answers." });

/* ======================= UNIT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March", title: "Graduation & Next Level", question: "How have I grown as an Explorer, and what will I build as a Builder?",
  art: ["gradcap", "folder", "rocket"], badge: "Explorer Level Certificate",
  badgeHow: "Collect 6 of 8 badges, complete the capstone and finish your graduation portfolio.",
  learn: ["look back at three years of Explorer", "review all my coding words", "pick my best work for my portfolio", "preview websites, apps and gadgets", "plan my next invention"] });

page({ sub: "My journey", title: "Three Explorer years",
  body: `${Q(1, "Join each class to its year name and a project.")}
  ${MATCH(["Class 3", "Class 4", "Class 5"], ["Game Builders: Catch the Falling Mangoes", "Young Inventors: Community Capstone", "Story Explorers: Panchatantra film"])}
  ${Q(2, `My favourite project from all three years: ${ANS(80)}`)}${ROW(`${ic("book", 22)}${ic("joystick", 24)}${ic("bulb", 22)}`, "justify-content:center;gap:12mm")}`,
  tip: "Look at old projects together. How much has your child grown?",
  ans: "Class 3 → Story Explorers; Class 4 → Game Builders; Class 5 → Young Inventors." });

page({ sub: "Words", title: "Inventor words",
  body: `${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Flowchart", "Variable", "Broadcast", "Custom block", "Bar chart", "Bias", "Confidence", "Ethics"], ["A message sent to every sprite", "Thinking about what is right and fair", "A plan with shapes and arrows", "How sure a model is", "A box that holds a number", "When AI is unfair because of its examples", "A block you make yourself", "A chart with tall rectangles"])}`,
  tip: "Ask your child to explain each word in their own words.",
  ans: "flowchart → shapes and arrows; variable → box with a number; broadcast → message to all sprites; custom block → block you make; bar chart → tall rectangles; bias → unfair AI; confidence → how sure; ethics → right and fair." });

page({ sub: "Big review", title: "Review quiz 1",
  body: `${[["Which shape asks a yes/no question?", ["diamond", "oval", "rectangle"]], ["Lives 0 or Time 0 means…", ["game over", "level 2", "you win"]], ["To tell all sprites at once, use…", ["broadcast", "say", "wait"]], ["A chart that starts at 7, not 0, is…", ["misleading", "honest", "a pictograph"]], ["A rule bot answers a new word it was never told about…", ["badly", "perfectly"]], ["Bias is usually fixed by…", ["better examples", "louder sounds", "more colours"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, o.length)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 diamond. 2 game over. 3 broadcast. 4 misleading. 5 badly. 6 better examples." });

page({ sub: "Big review", title: "Review quiz 2",
  body: `${Q(1, `Score 0, Lives 3. Catch, catch, smoke, catch. Score ${ANS(12)} Lives ${ANS(12)}`)}
  ${Q(2, `${B("jump (40)")}: how high? ${ANS(16)}`)}
  ${Q(3, "Read the chart. Which is most popular? How many more than the least?")}${BARS([["Walk", 6], ["Bus", 9], ["Car", 4], ["Cycle", 5]], 10, false, 54)}${ROW(`Most: ${ANS(24)} &nbsp; More than the least by: ${ANS(16)}`, "padding-left:11mm")}`,
  tip: "Take one question at a time.",
  ans: "1 Score 3, Lives 2. 2 40. 3 Bus; 5 more than car." });

page({ sub: "Portfolio", title: "My best work",
  body: `${EX("Choose your three best projects for your graduation portfolio.")}
  ${TABLE(["Project", "Why I chose it", "What I learned"], 3, 26)}
  ${Q(1, "Draw the cover of your portfolio.")}${DRAW(54)}`,
  tip: "Help your child choose work that shows growth, not just the prettiest.",
  ans: "Any answers." });

page({ sub: "Reflect", title: "How did I do?",
  body: `${EX("Colour the stars to show how sure you feel.")}
  <table class="tbl stars">${["I can plan with storyboards and flowcharts.", "I can use 3 or more variables in a game.", "I can use broadcasts and custom blocks.", "I can make and read honest charts.", "I can compare rules and learning.", "I can build a game controlled by AI or sensing.", "I can find and fix bias.", "I can pitch an invention to an audience."].map((s) => `<tr><td>${s}</td><td>☆ ☆ ☆</td></tr>`).join("")}</table>
  ${Q(1, `Badges I earned this year: ${ANS(30)} of 8`)}`,
  tip: "Celebrate the stars, and pick one skill to keep practising.",
  ans: "Any answers." });

page({ sub: "Level up", title: "Next: the Builder level",
  body: `${EX("In Class 6 you become a <b>Builder</b>: you will make websites, phone apps and real gadgets.")}
  ${Q(1, "Join each Builder tool to what it makes.")}
  ${MATCH([`${ic("web", 16)} HTML and CSS`, `${ic("phone", 16)} App Inventor`, `${ic("microbit", 16)} micro:bit`], ["A gadget that senses the real world", "A website", "An app for a phone"])}
  ${Q(2, `Which are you most excited to build? ${ANS(80)}`)}`,
  tip: "Look at a simple website or app together and wonder how it was made.",
  ans: "HTML and CSS → a website; App Inventor → a phone app; micro:bit → a gadget that senses the real world." });

page({ sub: "Next invention", title: "My next invention",
  body: `${Q(1, `A problem I want to solve next: ${ANS(100)}`)}
  ${Q(2, `Who would it help? ${ANS(100)}`)}
  ${Q(3, `Will it be a website, an app, a gadget or a game? ${ANS(70)}`)}
  ${Q(4, "Draw it.")}${DRAW(70)}`,
  tip: "Keep this page. Bring it to your first Class 6 lesson.",
  ans: "Any answers." });

page({ sub: "Summer challenge", title: "Summer inventor challenge",
  body: `${Q(1, "Make a flowchart for a morning routine with one decision.")}${DRAW(70)}
  ${Q(2, "Do a family survey: favourite summer fruit. Draw the chart.")}${BARS([["", 0], ["", 0], ["", 0], ["", 0]], 10, true, 54)}
  ${Q(3, "Teach a grown-up what bias means. What did they say?")}${LINES(1)}`,
  tip: "Keep inventing over the holidays. Unplugged work counts too!",
  ans: "Any answers." });
