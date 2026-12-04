/* Class 7 workbook (Coder, Builder level), Units 1–6 (April to October). Follows curriculum/class-07-coder. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`;
const FIX = `<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`;
const OUT = (n = 2) => `<div class="code-box"><div class="code-file">console output</div><div class="code-lines">${Array.from({ length: n }, (_, k) => `<div class="cl"><span class="ln">&gt;</span><span class="ct"><span class="cline"></span></span></div>`).join("")}</div></div>`;



/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Hello, JavaScript", question: "How do I write real code that a browser runs, and use AI help honestly?",
  art: ["web", "chatbot", "keyboard"], badge: "Console Cadet",
  badgeHow: "Build a working console fortune teller and write your first complete AI log row.",
  learn: ["refresh HTML and CSS", "follow the “write it, then ask AI” rules", "write a structured prompt", "use the browser console", "build a random fortune teller"] });

page({ sub: "Refresh", title: "HTML and CSS warm-up",
  body: `${SEC("CHECK")}${[["Which tag makes a link?", [T("<a>"), T("<p>"), T("<img>")]], ["Which CSS property changes text colour?", [T("color"), T("font"), T("margin")]], ["A class selector in CSS starts with…", ["a dot", "a hash", "a dollar"]], ["Alt text belongs on…", [T("<img>"), T("<h1>"), T("<ul>")]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}
  ${Q(5, "Find and fix the bug.")}${CODE(['<h1 class=".big">My Kites</h1>'])}${FIX}`,
  tip: "This page checks Class 6 skills. Look back at the Class 6 notebook if needed.",
  ans: "1 <a>. 2 color. 3 a dot. 4 <img>. 5 class=\"big\" (no dot inside the HTML)." });

page({ sub: "AI rules", title: "Write it, then ask AI",
  body: `${SEC("BRIEF")}${EX("In Class 7 you may use an AI helper. You must follow the rules, and keep an AI log.")}
  ${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "Ask the AI with a clear, structured prompt"], [null, "Try to write the code yourself first"], [null, "Write what you asked and learned in your AI log"], [null, "Write down exactly where you are stuck"], [null, "Test and check the AI’s answer; reject it if it is wrong"]], 1)}
  ${Q(2, `Why do we write the code ourselves first? ${ANS(90)}`)}`,
  tip: "Using AI is fine; copying without understanding is not.",
  ans: "Write it yourself (1), note where you are stuck (2), ask with a structured prompt (3), test and check the answer (4), write in your AI log (5). Q2: so we learn, and can spot when the AI is wrong." });

page({ sub: "Prompts", title: "A structured prompt",
  body: `${SEC("BRIEF")}${EX("A good prompt has 4 parts: <b>role</b>, <b>task</b>, <b>constraints</b> and an <b>example</b>.")}
  <div class="credit" style="line-height:1.7">① You are a patient coding teacher for a Class 7 student. ② Explain what my JavaScript line <b>score = score + 1;</b> does. ③ Use simple words, under 50 words, and do not write new code for me. ④ For example: “This line…”</div>
  ${SEC("CHECK")}${Q(1, "Join each part to its number.")}${MATCH(["Role", "Task", "Constraints", "Example"], ["④", "①", "③", "②"])}
  ${Q(2, `Why add “do not write new code for me”? ${ANS(80)}`)}`,
  tip: "Clear prompts get clearer answers.",
  ans: "Role ①, task ②, constraints ③, example ④. Q2: so the AI explains and we still write the code ourselves." });

page({ sub: "The console", title: "Talk to the console",
  body: `${SEC("BRIEF")}${EX(`${T("console.log()")} prints a message in the browser’s console (press F12 to open it).`)}
  ${CODE(['console.log("Namaste!");', "console.log(2 + 3);", 'console.log("2" + "3");', 'console.log("Score: " + 10);'], { file: "hello.js" })}
  ${SEC("CHECK")}${Q(1, "Predict the 4 lines of output.")}${OUT(4)}
  ${Q(2, `Why does line 3 not give 5? ${ANS(90)}`)}`,
  tip: "Text in quotes is a string, even if it looks like a number.",
  ans: "Namaste! / 5 / 23 / Score: 10. Q2: \"2\" and \"3\" are strings, so + joins them." });

page({ sub: "Values", title: "Strings and numbers",
  body: `${SEC("CHECK")}${Q(1, "Write S for string or N for number.")}
  ${TABLE(["Value", "S or N?"], 6, 10, [T('"Asha"'), T("42"), T('"42"'), T("3.5"), T('"Hello, world"'), T("-7")])}
  ${Q(2, "Predict the output.")}${CODE(["let name = \"Robo\";", "let age = 2;", "console.log(name + \" is \" + age);"])}${OUT(1)}`,
  tip: "Quotes are the clue: inside quotes means string.",
  ans: "S, N, S, N, S, N. Q2: Robo is 2" });

page({ sub: "Random", title: "The fortune teller",
  body: `${SEC("BRIEF")}${CODE(["let fortunes = [", "  \"You will find a kite.\",", "  \"A friend will call.\",", "  \"Mangoes are coming!\"", "];", "let pick = Math.floor(Math.random() * 3);", "console.log(fortunes[pick]);"], { file: "fortune.js" })}
  ${SEC("CHECK")}${Q(1, `Which numbers can ${T("pick")} be? ${ANS(40)}`)}
  ${Q(2, `What is ${T("fortunes[0]")}? ${ANS(70)}`)}
  ${Q(3, `What is ${T("fortunes[2]")}? ${ANS(70)}`)}
  ${Q(4, `You add a 4th fortune. What must change in line 2? ${ANS(70)}`)}`,
  tip: "Counting in JavaScript arrays starts at 0, not 1.",
  ans: "1: 0, 1 or 2. 2: You will find a kite. 3: Mangoes are coming! 4: * 3 becomes * 4 (or use fortunes.length)." });

page({ sub: "Project", title: "Plan my fortune teller",
  body: `${SEC("BUILD")}${Q(1, "Write 5 fortunes.")}${CODE(["let fortunes = [", "?", "?", "?", "?", "?", "];"])}
  ${Q(2, `Line to pick one at random: ${ANS(110)}`)}`,
  tip: "Kind, funny fortunes only.",
  ans: "Any 5 fortunes. Q2: let pick = Math.floor(Math.random() * 5); (or * fortunes.length)." });

page({ sub: "AI log", title: "My first AI log row",
  body: `${SEC("BRIEF")}${EX("Every time you use an AI helper, write a row in your AI log.")}
  ${TABLE(["Date", "What I tried first", "My prompt", "What I learned", "Did I check it? How?"], 3, 30)}`,
  tip: "An honest log is worth more than perfect code.",
  ans: "Any honest log." });

page({ sub: "Review", title: "JavaScript words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["console", "string", "array", "variable", "prompt"], ["Text in quotes is a ___.", "A named box that stores a value is a ___.", "A list like [\"a\", \"b\"] is an ___.", "Where console.log messages appear is the ___.", "What we type to an AI helper is a ___."])}
  ${Q(2, "Write one line that prints your first name.")}${CODE(["?"])}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a string, b variable, c array, d console, e prompt. Q2: console.log(\"Asha\");" });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "JS Bridge Camp", question: "How do Scratch blocks turn into real JavaScript?",
  art: ["mango", "cart", "calculator"], badge: "Bridge Builder",
  badgeHow: "Build a mango price calculator with a rate, a bulk discount (if/else) and a delivery charge.",
  learn: ["turn Scratch blocks into JavaScript", "plan with a flowchart", "calculate with variables", "use if / else for a discount", "test with a table of cases"] });

page({ sub: "Scratch to JS", title: "Blocks become code",
  body: `${SEC("CHECK")}${Q(1, "Join each Scratch block to its JavaScript.")}
  ${MATCH([B("set score to 0"), B("change score by 1"), B("say Hello!"), B("if score > 10 then"), B("repeat 3")], [T("for (let i = 0; i < 3; i++) { }"), T("score = score + 1;"), T("let score = 0;"), T('console.log("Hello!");'), T("if (score > 10) { }")])}`,
  tip: "The ideas are the same; only the way we write them changes.",
  ans: "set → let score = 0; change → score = score + 1; say → console.log; if → if (score > 10) {}; repeat 3 → for loop." });

page({ sub: "Flowchart", title: "Plan the mango calculator",
  body: `${SEC("BRIEF")}${EX("Mangoes cost ₹80 per kg. 5 kg or more gets ₹50 off. Delivery adds ₹30.")}
  ${ROW(FC([["start", "Ask: how many kg?"], ["act", "total = kg × 80"], ["dec", "", ""], ["act", ""], ["dec", "Delivery?", "Show total"], ["act", ""], ["end", "Show total"]]), "justify-content:center")}
  ${SEC("CHECK")}${Q(1, "Fill in: <b>kg ≥ 5?</b> · <b>total = total − 50</b> · <b>total = total + 30</b>")}`,
  tip: "Follow both Yes and No arrows.",
  ans: "First diamond: kg ≥ 5? Yes → total = total − 50 (No → go to the next question). Delivery? Yes → total = total + 30." });

page({ sub: "Variables", title: "Work out the price",
  body: `${SEC("BRIEF")}${CODE(["let kg = 3;", "let rate = 80;", "let total = kg * rate;", "console.log(total);"])}
  ${SEC("CHECK")}${Q(1, `What is printed? ${ANS(20)}`)}
  ${TABLE(["kg", "rate (₹)", "total = kg × rate"], 4, 10, ["2", "4", "10", "1.5"]).replace(/<td><\/td><td><\/td><\/tr>/g, "<td>80</td><td></td></tr>")}
  ${Q(2, `What does ${T("*")} mean in JavaScript? ${ANS(30)}`)}`,
  tip: "* means multiply in most programming languages.",
  ans: "1: 240. Table: 160, 320, 800, 120. Q2: multiply." });

page({ sub: "if / else", title: "The bulk discount",
  body: `${SEC("BRIEF")}${CODE(["let total = kg * 80;", "if (kg >= 5) {", "  total = total - 50;", "}", "console.log(total);"])}
  ${SEC("CHECK")}${TABLE(["kg", "Discount?", "total printed"], 4, 10, ["3", "5", "6", "4"])}
  ${Q(1, `Why does 5 kg get the discount? ${ANS(80)}`)}`,
  tip: ">= means “greater than or equal to”.",
  ans: "3: no, 240. 5: yes, 350. 6: yes, 430. 4: no, 320. Q1: >= includes 5." });

page({ sub: "if / else", title: "Add delivery",
  body: `${SEC("BRIEF")}${CODE(["if (delivery) {", "  total = total + 30;", "} else {", "  console.log(\"Collect from the shop\");", "}"])}
  ${SEC("CHECK")}${TABLE(["kg", "delivery", "Final total"], 4, 10, ["2", "2", "5", "5"]).replace(/<tr style="height:10mm"><td>2<\/td><td><\/td>/, '<tr style="height:10mm"><td>2</td><td>true</td>').replace(/<tr style="height:10mm"><td>2<\/td><td><\/td>/, '<tr style="height:10mm"><td>2</td><td>false</td>').replace(/<tr style="height:10mm"><td>5<\/td><td><\/td>/, '<tr style="height:10mm"><td>5</td><td>true</td>').replace(/<tr style="height:10mm"><td>5<\/td><td><\/td>/, '<tr style="height:10mm"><td>5</td><td>false</td>')}
  ${Q(1, `What does the shop print when delivery is false? ${ANS(70)}`)}`,
  tip: "Work out the discount first, then delivery.",
  ans: "2 kg true: 190. 2 kg false: 160. 5 kg true: 380. 5 kg false: 350. Q1: Collect from the shop." });

page({ sub: "Puzzles", title: "Think like a coder",
  body: `${SEC("CHECK")}${Q(1, `What comes next? 2, 4, 8, 16, ${ANS(14)}`)}${Q(2, `What comes next? 1, 4, 9, 16, ${ANS(14)}`)}
  ${Q(3, "Three baskets: one has only mangoes, one only bananas, one both. All three labels are wrong. You may take one fruit from one basket. Which basket do you pick from?")}${OPTS(["the one labelled Mangoes", "the one labelled Bananas", "the one labelled Both"], 1)}
  ${Q(4, `Why? ${ANS(100)}`)}`,
  tip: "Puzzle 3 is hard. Draw the baskets to help.",
  ans: "1: 32. 2: 25. 3: the one labelled Both. 4: it must hold only one fruit type (its label is wrong), so the fruit tells you its real contents, and then the other two labels can be fixed." });

page({ sub: "Code", title: "Write the calculator",
  body: `${SEC("BUILD")}${Q(1, "Fill in the gaps.")}
  ${CODE(["let kg = 6;", "let delivery = true;", "let total = kg * ___;", "if (kg ___ 5) {", "  total = total - ___;", "}", "if (___) {", "  total = total + 30;", "}", "console.log(\"Total: ₹\" + ___);"], { file: "mango-calculator.js" })}
  ${Q(2, `What does it print? ${ANS(40)}`)}`,
  tip: "Check each gap against the shop’s rules.",
  ans: "80, >=, 50, delivery, total. Q2: Total: ₹460." });

page({ sub: "Testing", title: "Test every case",
  body: `${SEC("BRIEF")}${EX("Good coders test the <b>edge cases</b>: numbers right at the border of a rule, like 4 and 5 kg.")}
  ${TABLE(["Test", "kg", "delivery", "Expected", "Got", "Pass?"], 5, 11)}
  ${Q(1, `Which kg values are the edge cases for the discount? ${ANS(40)}`)}`,
  tip: "Fill this in during the lab session.",
  ans: "Any test rows. Edge cases: 4 and 5 kg (and 0 kg)." });

page({ sub: "Review", title: "Bridge words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["let", "if", "else", ">=", "edge case"], ["We make a new variable with ___.", "To check a condition we use ___.", "The ___ part runs when the condition is false.", "“Greater than or equal to” is written ___.", "A test right at the border of a rule is an ___."])}
  ${Q(2, "Turn this into JavaScript: “If score is more than 10, print Winner.”")}${CODE(["?", "?", "?"])}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a let, b if, c else, d >=, e edge case. Q2: if (score > 10) { console.log(\"Winner\"); }" });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "JavaScript Basics", question: "How do I make a web page react when someone clicks or types?",
  art: ["web", "click", "question"], badge: "DOM Dynamo",
  badgeHow: "Build an interactive quiz page that reacts to clicks and typed answers.",
  learn: ["use let and const", "predict code with PRIMM", "change a page with the DOM", "react to clicks with events", "build an interactive quiz"] });

page({ sub: "Variables", title: "let and const",
  body: `${SEC("BRIEF")}${EX(`${T("let")} makes a variable that can change. ${T("const")} makes one that cannot change.`)}
  ${CODE(["let lives = 3;", "const maxLives = 3;", "lives = lives - 1;", "lives = lives - 1;", "console.log(lives, maxLives);"])}
  ${SEC("CHECK")}${Q(1, `Predict the output: ${ANS(30)}`)}
  ${Q(2, `What happens if we write ${T("maxLives = 5;")}? ${ANS(80)}`)}
  ${Q(3, `Should a player’s name be let or const? ${ANS(30)}`)}`,
  tip: "Use const for things that never change, like the number of days in a week.",
  ans: "1: 1 3. 2: an error, because a const cannot be changed. 3: const if it never changes during the game (let is also fine if it can change)." });

page({ sub: "PRIMM", title: "Predict, then run",
  body: `${SEC("BRIEF")}${EX("<b>PRIMM</b>: Predict → Run → Investigate → Modify → Make. Always predict first!")}
  ${CODE(["let a = 5;", "let b = a;", "a = 10;", "console.log(a);", "console.log(b);", "let msg = \"Hi\";", "msg = msg + \" there\";", "console.log(msg);"])}
  ${SEC("CHECK")}${Q(1, "Predict the 3 lines of output.")}${OUT(3)}
  ${Q(2, `Did b change when a changed? Why? ${ANS(90)}`)}`,
  tip: "Write your prediction before checking on a computer.",
  ans: "10 / 5 / Hi there. Q2: No. b got a copy of 5; changing a later does not change b." });

page({ sub: "DOM", title: "Change the page",
  body: `${SEC("BRIEF")}${CODE(['<h1 id="title">Welcome</h1>', '<p id="msg">Loading…</p>'], { file: "quiz.html" })}${CODE(['document.getElementById("title").textContent = "Kite Quiz";', 'document.getElementById("msg").style.color = "green";'], { file: "quiz.js" })}
  ${SEC("CHECK")}${Q(1, `After the script runs, the heading says ${ANS(40)}`)}
  ${Q(2, `What happens to the paragraph? ${ANS(60)}`)}
  ${Q(3, `What does ${T("getElementById")} do? ${ANS(90)}`)}`,
  tip: "The DOM is the browser’s live model of the page that JavaScript can change.",
  ans: "1 Kite Quiz. 2 its text turns green (still says Loading…). 3 finds the element with that id so we can change it." });

page({ sub: "Events", title: "When the button is clicked",
  body: `${SEC("BRIEF")}${CODE(['<button id="btn">Click me</button>', '<p id="out">0 clicks</p>'])}${CODE(["let count = 0;", 'const btn = document.getElementById("btn");', 'btn.addEventListener("click", function () {', "  count = count + 1;", '  document.getElementById("out").textContent = count + " clicks";', "});"])}
  ${SEC("CHECK")}${[["Before any click the page shows"], ["After 1 click"], ["After 4 clicks"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}
  ${Q(4, `What is the <b>event</b>? ${ANS(30)}`)}`,
  tip: "addEventListener is like a Scratch hat block: it waits for something to happen.",
  ans: "1 0 clicks. 2 1 clicks. 3 4 clicks. 4 click." });

page({ sub: "Input", title: "Read what they type",
  body: `${SEC("BRIEF")}${CODE(['<input id="name" placeholder="Your first name">', '<button id="go">Greet me</button>', '<p id="hi"></p>'])}${CODE(['document.getElementById("go").addEventListener("click", function () {', '  const name = document.getElementById("name").value;', '  document.getElementById("hi").textContent = "Hello, " + name + "!";', "});"])}
  ${SEC("CHECK")}${Q(1, `Riya types Riya and clicks. The page shows ${ANS(50)}`)}
  ${Q(2, `Which property reads what was typed? ${ANS(20)}`)}
  ${Q(3, `What does it show if the box is empty? ${ANS(40)}`)}`,
  tip: "Ask only for a first name, never private details.",
  ans: "1 Hello, Riya! 2 .value 3 Hello, !" });

page({ sub: "Quiz", title: "Check the answer",
  body: `${SEC("BRIEF")}${CODE(['const answer = document.getElementById("ans").value;', 'if (answer === "Jaipur") {', '  result.textContent = "Correct!";', "} else {", '  result.textContent = "Try again";', "}"])}
  ${SEC("CHECK")}${TABLE(["The player types", "The page shows"], 4, 10, ["Jaipur", "jaipur", "Delhi", "Jaipur  (with a space)"])}
  ${Q(1, `How could we accept jaipur too? ${ANS(90)}`)}`,
  tip: "=== checks that two values are exactly the same.",
  ans: "Correct!, Try again, Try again, Try again. Q1: compare answer.toLowerCase() (and .trim()) with \"jaipur\"." });

page({ sub: "Modify", title: "Add a score",
  body: `${SEC("BUILD")}${Q(1, "Modify the quiz so the score goes up by 1 when the answer is right. Fill the gaps.")}
  ${CODE(["let score = ___;", 'if (answer === "Jaipur") {', "  score = ___;", '  result.textContent = "Correct! Score: " + ___;', "}"])}
  ${Q(2, `Where should ${T("let score = 0;")} go so it does not reset every question? ${ANS(90)}`)}`,
  tip: "Modify is the M in PRIMM.",
  ans: "0, score + 1, score. Q2: outside (above) the click function, at the top of the script." });

page({ sub: "Debugging", title: "JavaScript bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "Nothing changes. The HTML has id=\"title\".")}${CODE(['document.getElementById("Title").textContent = "Hi";'])}${FIX}
  ${Q(2, "Every answer is marked correct.")}${CODE(['if (answer = "Jaipur") {'])}${FIX}
  ${Q(3, "The console says: Uncaught SyntaxError.")}${CODE(['console.log("Score: + score);'])}${FIX}`,
  tip: "JavaScript is case-sensitive: Title and title are different.",
  ans: "1: use \"title\" (lower case). 2: use === to compare, not = (which assigns). 3: close the string: console.log(\"Score: \" + score);" });

page({ sub: "Project", title: "Plan my quiz page",
  body: `${SEC("BUILD")}${BROWSER("", "quiz.html", 70)}
  ${TABLE(["Question", "Correct answer", "Feedback"], 3, 13)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Logic & Data", question: "How do programs make decisions and handle lists of data?",
  art: ["water", "book", "chart"], badge: "Logic Weaver",
  badgeHow: "Build a recipe scaler or monsoon safety checklist using if/else, an array, a loop and a function.",
  learn: ["use if / else if / else", "combine conditions with && and ||", "store lists in arrays", "repeat with for loops", "write functions that return values"] });

page({ sub: "Decisions", title: "Monsoon alert",
  body: `${SEC("BRIEF")}${CODE(["if (rain > 100) {", '  alert = "Stay indoors";', "} else if (rain > 50) {", '  alert = "Carry an umbrella";', "} else {", '  alert = "Enjoy your day";', "}"])}
  ${SEC("CHECK")}${TABLE(["rain (mm)", "alert"], 5, 10, ["120", "75", "50", "100", "10"])}`,
  tip: "Only the first true branch runs.",
  ans: "120 Stay indoors; 75 Carry an umbrella; 50 Enjoy your day; 100 Carry an umbrella; 10 Enjoy your day." });

page({ sub: "Logic", title: "AND, OR, NOT",
  body: `${SEC("BRIEF")}${EX(`${T("&&")} means AND (both true). ${T("||")} means OR (at least one true). ${T("!")} means NOT (flips true and false).`)}
  ${SEC("CHECK")}${Q(1, "Let raining = true and cold = false. Write true or false.")}
  ${TABLE(["Expression", "Result"], 6, 10, [T("raining && cold"), T("raining || cold"), T("!raining"), T("!cold"), T("raining && !cold"), T("cold || !raining")])}`,
  tip: "Say it in words: “raining AND cold?”",
  ans: "false, true, false, true, true, false." });

page({ sub: "Arrays", title: "Monsoon kit list",
  body: `${SEC("BRIEF")}${CODE(['let kit = ["torch", "raincoat", "umbrella"];', 'kit.push("first-aid box");', "console.log(kit[0]);", "console.log(kit[2]);", "console.log(kit.length);"])}
  ${SEC("CHECK")}${Q(1, "Predict the 3 lines of output.")}${OUT(3)}
  ${Q(2, `What is ${T("kit[3]")} after the push? ${ANS(40)}`)}
  ${Q(3, `Write a line that adds "water bottle".`)}${CODE(["?"])}`,
  tip: "Arrays count from 0. push adds to the end.",
  ans: "torch / umbrella / 4. Q2: first-aid box. Q3: kit.push(\"water bottle\");" });

page({ sub: "Loops", title: "Repeat with for",
  body: `${SEC("BRIEF")}${CODE(["for (let i = 0; i < 3; i++) {", "  console.log(i);", "}"])}
  ${SEC("CHECK")}${Q(1, "Predict the output.")}${OUT(3)}
  ${CODE(["let total = 0;", "for (let i = 1; i <= 4; i++) {", "  total = total + i;", "}", "console.log(total);"])}
  ${Q(2, `Predict the output: ${ANS(20)}`)}
  ${Q(3, `How many times does the first loop run if we change 3 to 10? ${ANS(20)}`)}`,
  tip: "i++ means add 1 to i.",
  ans: "1: 0 / 1 / 2. 2: 10. 3: 10 times." });

page({ sub: "Loops", title: "Loop through a list",
  body: `${SEC("BRIEF")}${CODE(['let kit = ["torch", "raincoat", "umbrella"];', "for (let item of kit) {", '  console.log("Packed: " + item);', "}"])}
  ${SEC("CHECK")}${Q(1, "Predict the output.")}${OUT(3)}
  ${Q(2, `If the list had 10 items, how many lines would print? ${ANS(20)}`)}
  ${Q(3, `Why is a loop better than 10 separate console.log lines? ${ANS(90)}`)}`,
  tip: "for…of visits each item in turn.",
  ans: "Packed: torch / Packed: raincoat / Packed: umbrella. Q2: 10. Q3: less code, and it works for any length of list." });

page({ sub: "Functions", title: "The recipe scaler",
  body: `${SEC("BRIEF")}${EX("This recipe is for 4 people. The function works out the amount for any number of people.")}
  ${CODE(["function scale(amount, people) {", "  return amount * people / 4;", "}", "console.log(scale(200, 8));", "console.log(scale(100, 2));", "console.log(scale(3, 12));"])}
  ${SEC("CHECK")}${Q(1, "Predict the 3 lines.")}${OUT(3)}
  ${Q(2, `What are ${T("amount")} and ${T("people")} called? ${OPTS(["parameters", "loops", "arrays"], 3)}`)}
  ${Q(3, `What does ${T("return")} do? ${ANS(80)}`)}`,
  tip: "Try it with a real recipe: rice for 4, then for 8.",
  ans: "400 / 50 / 9. Q2 parameters. Q3 sends the answer back to where the function was called." });

page({ sub: "Tracing", title: "Trace the loop",
  body: `${SEC("BRIEF")}${CODE(["let total = 0;", "let prices = [40, 25, 60];", "for (let p of prices) {", "  total = total + p;", "}"])}
  ${SEC("CHECK")}<table class="tbl"><tr><th>After…</th><th>p</th><th>total</th></tr>${["start", "1st time round", "2nd time round", "3rd time round"].map((r) => `<tr style="height:10mm"><td>${r}</td><td></td><td></td></tr>`).join("")}</table>
  ${Q(1, `Final total: ${ANS(20)}`)}${Q(2, `Write a line to print the average price.`)}${CODE(["?"])}`,
  tip: "Trace tables help you see what the computer sees.",
  ans: "start –, 0 · 40, 40 · 25, 65 · 60, 125. Final 125. Q2: console.log(total / prices.length);" });

page({ sub: "Project", title: "Plan my logic site",
  body: `${SEC("BUILD")}${Q(1, `I will build: ${OPTS(["recipe scaler", "monsoon safety checklist"], 2)}`)}
  ${TABLE(["Must use", "Where in my project?"], 4, 15, ["if / else", "an array", "a loop", "a function"])}
  ${BROWSER("", "my-logic-site.html", 50)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan using all four." });

page({ sub: "Review", title: "Logic words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["array", "loop", "function", "return", "&&"], ["A list of values is an ___.", "Code that repeats is a ___.", "A named, reusable piece of code is a ___.", "A function sends back its answer with ___.", "AND is written ___."])}
  ${Q(2, "Write a function double(n) that returns n times 2.")}${CODE(["?", "?", "?"])}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a array, b loop, c function, d return, e &&. Q2: function double(n) { return n * 2; }" });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Review, Debug & Remix", question: "How do real programmers find bugs without guessing?",
  art: ["question", "chatbot", "shield"], badge: "Bug Hunter",
  badgeHow: "Make a bug-hunt pack (3 planted bugs + answer key) and fix 5 bugs with a debug journal.",
  learn: ["read error messages", "trace code and use console.log", "keep a debug journal", "spot bias in AI", "know about scams and credit"] });

page({ sub: "Errors", title: "Read the error",
  body: `${SEC("CHECK")}${Q(1, "Join each error to what it usually means.")}
  ${MATCH([T("SyntaxError"), T("ReferenceError: score is not defined"), T("TypeError: … is not a function"), "No error, wrong answer"], ["A logic bug: the code runs but does the wrong thing", "You used a variable that was never made (or misspelled it)", "The code is not written correctly, like a missing bracket", "You tried to call something that is not a function"])}
  ${Q(2, `Which line number should you look at first? ${ANS(80)}`)}`,
  tip: "Error messages are clues, not punishments.",
  ans: "SyntaxError → not written correctly; ReferenceError → variable not made or misspelled; TypeError → not a function; no error but wrong → logic bug. Q2: the line number in the error message." });

page({ sub: "Tracing", title: "Find the logic bug",
  body: `${SEC("BRIEF")}${EX("This should add up 1 to 5 and print 15. It prints 10.")}
  ${CODE(["let sum = 0;", "for (let i = 1; i < 5; i++) {", "  sum = sum + i;", "}", "console.log(sum);"])}
  ${SEC("CHECK")}<table class="tbl"><tr><th>i</th>${[1, 2, 3, 4].map((n) => `<th>${n}</th>`).join("")}</tr><tr><td>sum after</td>${"<td></td>".repeat(4)}</tr></table>
  ${Q(1, `Which number never gets added? ${ANS(16)}`)}${Q(2, "Fix line 2.")}${CODE(["?"])}`,
  tip: "Off-by-one bugs are the most common bugs in the world.",
  ans: "sum: 1, 3, 6, 10. Q1: 5. Q2: for (let i = 1; i <= 5; i++) {" });

page({ sub: "console.log", title: "Spy on the code",
  body: `${SEC("BRIEF")}${EX("Adding <b>console.log</b> lines lets you see values while the code runs.")}
  ${CODE(["let price = 80;", "let kg = document.getElementById(\"kg\").value;", "let total = price * kg;", "result.textContent = total;"])}
  ${SEC("CHECK")}${Q(1, `The total shows NaN (not a number). Where would you add ${T("console.log(kg);")}? ${ANS(50)}`)}
  ${Q(2, `It prints "" (empty). What does that tell you? ${ANS(90)}`)}
  ${Q(3, `How can you turn typed text into a number? ${OPTS([T("Number(kg)"), T("kg.length"), T("String(kg)")], 3)}`)}`,
  tip: "Put spy lines just after a value is set.",
  ans: "1: after line 2. 2: nothing was typed (or the id is wrong), so price × \"\" is not a number. 3: Number(kg)." });

page({ sub: "Debug journal", title: "My debug journal",
  body: `${SEC("BRIEF")}${EX("Each bug gets one row: what you <b>expected</b>, what <b>happened</b>, your <b>guess</b> (hypothesis), your <b>test</b>, and the <b>fix</b>.")}
  ${TABLE(["Expected", "Happened", "My guess", "Test I ran", "Fix"], 5, 22)}`,
  tip: "Fill in a row for every bug in the lab.",
  ans: "Any honest journal." });

page({ sub: "Bug-hunt pack", title: "Plant three bugs",
  body: `${SEC("BUILD")}${EX("Make a bug-hunt pack for a friend: take working code, plant 3 bugs, and write the answer key.")}
  ${TABLE(["Bug", "Line", "What I changed", "Clue for my friend", "The fix"], 3, 24, ["1", "2", "3"])}
  ${Q(1, `Kinds of bug I used: ${OPTS(["syntax", "spelling / name", "logic", "off-by-one"], 4)}`)}`,
  tip: "Planting bugs is a great way to learn how they happen.",
  ans: "Any pack with 3 bugs and fixes." });

page({ sub: "AI and bias", title: "Is the AI fair?",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["AI can repeat unfair ideas that were in its training data.", "If an AI answer sounds confident, it must be correct.", "An AI image tool trained mostly on one kind of face may work worse on others.", "We should test AI on many kinds of examples.", "AI can make up facts that sound real."])}
  ${Q(2, `Give one example of AI being unfair. ${ANS(100)}`)}`,
  tip: "Talk about why fairness matters for everyone.",
  ans: "a True, b False, c True, d True, e True. Q2: any sensible example." });

page({ sub: "Staying safe", title: "Scams and credit",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["“You won a free phone, enter your password!” is likely a scam.", "It is fine to copy code from a website without saying where it came from.", "I credit code, pictures and music I use from others.", "A free game asking for my parent’s card number is safe.", "Check with a grown-up before downloading code or apps."])}
  ${Q(2, "Write a credit comment for code you borrowed.")}${CODE(["?"])}`,
  tip: "Talk about a scam message your family has received.",
  ans: "a True, b False, c True, d False, e True. Q2: e.g. // Loop idea adapted from the Revonix Class 7 starter by Ms Rao" });

page({ sub: "Review", title: "Review quiz",
  body: `${[["Arrays start counting at…", ["0", "1"]], [`${T("===")} means…`, ["exactly equal", "assign"]], [`${T("i++")} means…`, ["add 1 to i", "multiply i"]], ["A function sends back a value with…", ["return", "push", "log"]], [`${T('"5" + "5"')} is…`, [T('"55"'), T("10")]], ["Before asking AI, I…", ["try it myself", "copy a friend"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 2)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 0. 2 exactly equal. 3 add 1 to i. 4 return. 5 \"55\". 6 try it myself." });

page({ sub: "Review", title: "Debug words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["SyntaxError", "off-by-one", "hypothesis", "console.log", "bias"], ["A missing bracket causes a ___.", "A loop that runs one time too few has an ___ bug.", "My guess about why a bug happens is a ___.", "To spy on a value while code runs, use ___.", "When AI is unfair because of its data, that is ___."])}
  ${Q(2, "Draw the hardest bug you fixed this month.")}${DRAW(50)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a SyntaxError, b off-by-one, c hypothesis, d console.log, e bias." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "Apps that Remember", question: "How can an app keep my data after I close it?",
  art: ["phone", "folder", "coin"], badge: "Memory Keeper",
  badgeHow: "Build a festival budget app that saves data with TinyDB.",
  learn: ["see why apps forget", "use lists in App Inventor", "save and load with TinyDB", "work out a budget", "decide what data is safe to store"] });

page({ sub: "Memory", title: "Why do apps forget?",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Variables are cleared when an app closes.", "TinyDB saves data on the phone so it is there next time.", "Saving data means it can never be lost.", "A shopping list app needs to remember its items.", "A calculator app needs to save every sum forever."])}
  ${ROW(`${ic("phone", 24)}${ic("folder", 24)}`, "justify-content:center;gap:14mm")}`,
  tip: "Think of variables as a whiteboard and TinyDB as a notebook.",
  ans: "a True, b True, c False (the app could be deleted), d True, e False." });

page({ sub: "Lists", title: "Lists in App Inventor",
  body: `${SEC("BRIEF")}${EX("In App Inventor, list items are numbered from <b>1</b> (not 0 like JavaScript).")}
  ${STACK(["initialize global spends to make a list (“diyas”, “sweets”, “gifts”)", "add items to list spends item “rangoli colours”"])}
  ${SEC("CHECK")}${Q(1, `select list item spends index 1 = ${ANS(40)}`)}${Q(2, `index 3 = ${ANS(40)}`)}${Q(3, `length of list spends = ${ANS(16)}`)}
  ${Q(4, `In JavaScript, the first item is at index ${ANS(14)}; in App Inventor it is at index ${ANS(14)}.`)}`,
  tip: "Mixing up 0 and 1 is a classic bug.",
  ans: "1 diyas. 2 gifts. 3 4. 4 0, 1." });

page({ sub: "TinyDB", title: "Save and load",
  body: `${SEC("BRIEF")}${STACK(["h:when SaveButton.Click do", "call TinyDB1.StoreValue tag “budget” value TextBox1.Text"])}${STACK(["h:when Screen1.Initialize do", "set BudgetLabel.Text to call TinyDB1.GetValue tag “budget” valueIfTagNotThere “0”"])}
  ${SEC("CHECK")}${Q(1, `The very first time the app opens, BudgetLabel shows ${ANS(20)}`)}
  ${Q(2, `Riya types 2000, taps Save, and closes the app. Next time it opens it shows ${ANS(20)}`)}
  ${Q(3, `What is the <b>tag</b>? ${ANS(60)}`)}`,
  tip: "A tag is like a label on a jar.",
  ans: "1 0. 2 2000. 3 the name (\"budget\") used to save and find the value." });

page({ sub: "Budget", title: "Festival budget maths",
  body: `${SEC("BRIEF")}${EX("Asha’s Diwali budget is ₹2000.")}
  <table class="tbl"><tr><th>Item</th><th>Cost (₹)</th><th>Left (₹)</th></tr><tr><td>Start</td><td>–</td><td>2000</td></tr>${[["Diyas", 450], ["Sweets", 300], ["Rangoli colours", 150], ["Gifts", 650]].map(([i, c]) => `<tr style="height:10mm"><td>${i}</td><td>${c}</td><td></td></tr>`).join("")}</table>
  ${Q(1, `Total spent: ${ANS(20)}`)}${Q(2, `Can she buy a ₹500 lantern? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "This is the maths the app will do for you.",
  ans: "Left: 1550, 1250, 1100, 450. Spent 1550. Q2: No, only ₹450 left." });

page({ sub: "Design", title: "Design my budget app",
  body: `${SEC("BUILD")}${ROW(`${PHONE("", "Screen1")}<div style="flex:1">${TABLE(["Component", "Name", "Job"], 5, 13)}</div>`, "gap:6mm;align-items:flex-start;flex-wrap:nowrap")}`,
  tip: "Name components clearly, like SaveButton, not Button3.",
  ans: "Any design." });

page({ sub: "TinyDB", title: "Tags must match",
  body: `${SEC("BRIEF")}${STACK(["call TinyDB1.StoreValue tag “Spends” value global spends"])}${STACK(["set global spends to call TinyDB1.GetValue tag “spends” valueIfTagNotThere create empty list"])}
  ${SEC("CHECK")}${Q(1, `After reopening, the list is always empty. Why? ${ANS(100)}`)}
  ${Q(2, `Fix: ${ANS(100)}`)}`,
  tip: "Tags are case-sensitive, like JavaScript.",
  ans: "1: the tags do not match: Spends vs spends. 2: use exactly the same tag in both blocks." });

page({ sub: "Privacy", title: "Safe to store?",
  body: `${SEC("CHECK")}${Q(1, "Tick what is OK to store in your budget app. Cross what is not.")}
  ${ORDER([[null, "Item names and costs"], [null, "Your parent’s bank card number"], [null, "The total budget"], [null, "Passwords"], [null, "A list of festival plans"], [null, "Your home address"]], 2)}
  ${Q(2, `Who can see data saved in TinyDB on a shared phone? ${ANS(90)}`)}`,
  tip: "Never store card numbers or passwords in apps you build.",
  ans: "OK: items and costs, total budget, festival plans. Not OK: card number, passwords, address. Q2: anyone who uses that phone and opens the app." });

page({ sub: "Debugging", title: "App bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The first item never shows.")}${ROW(STACK(["select list item list spends index 0"]), "padding-left:11mm")}${FIX}
  ${Q(2, "The total adds as text: 450300.")}${FIX}
  ${Q(3, "Saved data disappears when the app is reinstalled.")}${FIX}`,
  tip: "Bug 3 is not really a bug. Discuss why.",
  ans: "1: App Inventor lists start at index 1. 2: the values were joined as text; use the + maths block with numbers. 3: reinstalling clears TinyDB; that is expected (use a cloud database in Class 8 to keep it)." });

page({ sub: "Review", title: "Memory words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["TinyDB", "tag", "list", "index", "budget"], ["Saving data on the phone uses ___.", "The name used to save and find a value is the ___.", "Several items kept together are a ___.", "The position number of an item is its ___.", "The money you plan to spend is your ___."])}
  ${Q(2, "Draw your finished budget app.")}${ROW(PHONE("", "BudgetApp"), "justify-content:center")}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a TinyDB, b tag, c list, d index, e budget." });
