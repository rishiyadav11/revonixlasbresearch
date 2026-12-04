/* Class 6 workbook (Maker, Builder level), Units 1–6 (April to October). Follows curriculum/class-06-maker. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`; // inline code
const FIX = `<div class="row" style="padding-left:11mm">Fix: <div class="line" style="flex:1"></div></div>`;
const MC = (list) => STACK(list.map((b) => (typeof b === "string" && b.startsWith("on ") ? "h:" + b : b)));

/* ======================= UNIT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Welcome to Making", question: "What happens when code leaves the screen and runs a real gadget?",
  art: ["microbit", "gear", "shield"], badge: "Maker Spark",
  badgeHow: "Make a micro:bit name badge in the simulator that scrolls your name and reacts to a button.",
  learn: ["work safely in the maker lab", "tell hardware from software", "know the parts of a micro:bit", "draw pictures on the LED grid", "read MakeCode programs"] });

page({ sub: "Safety", title: "Maker lab safety",
  body: `${SEC("BRIEF")}${EX("Makers build real things, so we follow real safety rules.")}
  ${SEC("CHECK")}${Q(1, "Tick the safe actions. Cross the unsafe ones.")}
  ${ORDER([[null, "Use only 3 V or 5 V batteries and USB power"], [null, "Plug wires into the wall socket"], [null, "Keep water and food away from kits"], [null, "Use a loose phone battery to power a project"], [null, "Ask an adult before using scissors or a craft knife"], [null, "Put parts back in the kit box after class"]], 2)}
  ${Q(2, `Why do we never connect projects to the wall socket? ${ANS(80)}`)}`,
  tip: "Mains electricity can kill. Our kits only use small, safe batteries.",
  ans: "Safe: 3 V/5 V power, no food or water, ask an adult, put parts back. Unsafe: wall socket, loose phone battery. Q2: mains electricity is dangerous and can kill." });

page({ sub: "Hardware and software", title: "Can you touch it?",
  body: `${SEC("BRIEF")}${EX("<b>Hardware</b> is the part you can touch. <b>Software</b> is the instructions (code) that run on it.")}
  ${SEC("CHECK")}${Q(1, "Write H for hardware or S for software.")}
  ${CELLS([["microbit", "micro:bit board"], ["web", "A website"], ["keyboard", "Keyboard"], ["phone", "A game app"], ["laptop", "Laptop"], ["chatbot", "A chatbot program"]], 3, 22, `<span class="box" style="width:12mm;height:12mm"></span>`)}
  ${Q(2, `Can hardware do anything without software? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Ask: “Can I hold it in my hand?”",
  ans: "H: micro:bit, keyboard, laptop. S: website, game app, chatbot. Q2: No." });

page({ sub: "micro:bit", title: "Meet the micro:bit",
  body: `${SEC("BRIEF")}${ROW(MB("0101011111111110111000100", 60), "justify-content:center")}
  ${SEC("CHECK")}${Q(1, "Join each part to its job.")}
  ${MATCH(["The 25 LEDs", "Button A and button B", "USB socket", "Battery socket", "Pins (gold edge)"], ["Connect wires to lights, buzzers and motors", "Show pictures, letters and numbers", "Power from 2 AAA batteries", "Inputs you press", "Send code from the computer and give power"])}`,
  tip: "If you have a micro:bit, find each part together.",
  ans: "LEDs → show pictures; buttons → inputs you press; USB → send code and power; battery socket → 2 AAA batteries; pins → connect lights, buzzers, motors." });

page({ sub: "LED pictures", title: "Draw with lights",
  body: `${SEC("BRIEF")}${EX("Each picture on the micro:bit is made by switching some of its 25 LEDs on.")}
  ${ROW(`<div class="lbl">${MB("0101011111111110111000100", 40)}heart</div><div class="lbl">${MB("", 40)}Draw a smiley face</div><div class="lbl">${MB("", 40)}Draw an arrow pointing up</div>`, "justify-content:center;gap:6mm")}
  ${SEC("CHECK")}${Q(1, `How many LEDs are on in the heart? ${ANS(16)}`)}
  ${Q(2, "Design your own icon.")}${ROW(MB("", 46), "justify-content:center")}`,
  tip: "Colour squares with a pencil so they can be changed.",
  ans: "Q1: 16. Smiley and arrow: any sensible pattern." });

page({ sub: "MakeCode", title: "Read the program",
  body: `${SEC("BRIEF")}${ROW(`${MC(["on start", "show string Hi Asha", "show icon smiley"])}${MC(["on button A pressed", "show icon heart"])}${MC(["on button B pressed", "clear screen"])}`, "gap:6mm;justify-content:center;align-items:flex-start")}
  ${SEC("CHECK")}${Q(1, `What does the micro:bit show first? ${ANS(60)}`)}
  ${Q(2, `Then what does it show? ${ANS(50)}`)}
  ${Q(3, `What happens when you press A? ${ANS(50)}`)}
  ${Q(4, `What happens when you press B? ${ANS(50)}`)}`,
  tip: "MakeCode blocks work like Scratch blocks.",
  ans: "1: it scrolls “Hi Asha”. 2: a smiley. 3: a heart. 4: the screen goes blank." });

page({ sub: "MakeCode", title: "Numbers on the grid",
  body: `${SEC("BRIEF")}${ROW(MC(["on start", "set count to 0"]), "justify-content:center")}${ROW(`${MC(["on button A pressed", "change count by 1", "show number count"])}${MC(["on button B pressed", "set count to 0", "show number count"])}`, "gap:6mm;justify-content:center")}
  ${SEC("CHECK")}${[["Press A three times. It shows"], ["Then press B. It shows"], ["Then press A five times. It shows"]].map(([q], k) => Q(k + 1, `${q} ${ANS(16)}`)).join("")}
  ${Q(4, `What gadget could this be? ${ANS(60)}`)}`,
  tip: "This is a tally counter, like the ones used to count people at a gate.",
  ans: "1: 3. 2: 0. 3: 5. 4: a counter (people, laps, steps…)." });

page({ sub: "Inputs and outputs", title: "In or out?",
  body: `${SEC("CHECK")}${Q(1, "Write IN for input or OUT for output.")}
  ${TABLE(["micro:bit part", "IN or OUT?"], 6, 11, ["Button A", "LED screen", "Light sensor", "Speaker", "Tilt sensor (accelerometer)", "Temperature sensor"])}
  ${Q(2, `A gadget beeps when you shake it. Input: ${ANS(40)} Output: ${ANS(40)}`)}`,
  tip: "Inputs sense the world. Outputs do something in the world.",
  ans: "IN: button A, light sensor, tilt sensor, temperature sensor. OUT: LED screen, speaker. Q2: input tilt sensor (shake), output speaker." });

page({ sub: "Project", title: "Plan my name badge",
  body: `${SEC("BUILD")}${Q(1, `My badge scrolls: ${ANS(50)} (first name or nickname only)`)}
  ${Q(2, "On button A it shows:")}${ROW(MB("", 42), "justify-content:center")}
  ${Q(3, `On button B it ${ANS(80)}`)}
  ${Q(4, "Write the blocks.")}${DRAW(42)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Review", title: "Maker words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["hardware", "software", "LED", "input", "simulator"], ["The parts you can touch are ___.", "The code that runs on a gadget is ___.", "A tiny light on the micro:bit is an ___.", "A button is an ___.", "A pretend micro:bit on screen is a ___."])}
  ${Q(2, "Draw a gadget you would like to invent this year.")}${DRAW(54)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a hardware, b software, c LED, d input, e simulator." });

/* ======================= UNIT 2 · MAY ======================= */
unit({ tab: "May", month: "May · Summer camp", title: "Digital Basics Camp", question: "How does a web page get from a computer far away onto my screen?",
  art: ["web", "folder", "keyboard"], badge: "Net Navigator",
  badgeHow: "Make a MakeCode Arcade summer game with a player, a mango, a heat wave, a score and lives.",
  learn: ["explain how the internet sends pages", "use web words correctly", "organise files and folders", "use keyboard shortcuts", "build a MakeCode Arcade game"] });

page({ sub: "The internet", title: "How a page reaches you",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "The server sends the page back"], [null, "You type a web address in the browser"], [null, "The browser shows the page on screen"], [null, "Your request travels through cables and Wi-Fi to a server"], [null, "The server finds the page"]], 1)}
  ${Q(2, `Where are websites stored? ${ANS(60)}`)}`,
  tip: "Act it out: one person is the browser, one is the server, passing a paper “page”.",
  ans: "Type the address (1), request travels (2), server finds the page (3), server sends it back (4), browser shows it (5). Q2: on servers." });

page({ sub: "Web words", title: "Web words",
  body: `${SEC("CHECK")}${Q(1, "Join each word to its meaning.")}
  ${MATCH(["Browser", "Server", "URL", "Link", "Website"], ["A computer that stores websites and sends them out", "A group of web pages that belong together", "The address of a web page", "The app you use to look at web pages", "Text or a picture you click to go to another page"])}
  ${Q(2, `Write the URL of a website you know. ${ANS(80)}`)}`,
  tip: "Point to each part on a real browser together.",
  ans: "Browser → app to look at pages; server → stores and sends websites; URL → address; link → click to go to another page; website → group of pages." });

page({ sub: "Files", title: "Files and folders",
  body: `${SEC("BRIEF")}${EX(`Websites keep files tidy in folders. A <b>path</b> says where a file is: ${T("my-site/images/cat.png")}`)}
  <div class="code-box" style="padding:3mm 5mm;font-size:11pt;line-height:1.7"><b>my-site/</b><br>├─ index.html<br>├─ style.css<br>└─ <b>images/</b><br>&nbsp;&nbsp;&nbsp;&nbsp;├─ cat.png<br>&nbsp;&nbsp;&nbsp;&nbsp;└─ mango.jpg</div>
  ${SEC("CHECK")}${[["Write the path to mango.jpg."], ["Which file is in the my-site folder, not in images?"], ["How many files are in images?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(60)}`)).join("")}`,
  tip: "Tidy folders save time, just like a tidy school bag.",
  ans: "1: my-site/images/mango.jpg. 2: index.html or style.css. 3: 2." });

page({ sub: "Files", title: "What kind of file?",
  body: `${SEC("CHECK")}${Q(1, "Join each file ending to what it holds.")}
  ${MATCH([T(".html"), T(".css"), T(".png"), T(".mp3"), T(".aia")], ["A picture", "An App Inventor project", "A web page", "The style of a web page", "A sound"])}
  ${Q(2, `What ending will your About Me page have? ${ANS(30)}`)}`,
  tip: "Look at file names on your computer together.",
  ans: ".html → web page; .css → style; .png → picture; .mp3 → sound; .aia → App Inventor project. Q2: .html." });

page({ sub: "Keyboard", title: "Shortcut keys",
  body: `${SEC("CHECK")}${Q(1, "Join each shortcut to what it does.")}
  ${MATCH([T("Ctrl + C"), T("Ctrl + V"), T("Ctrl + Z"), T("Ctrl + S"), T("Ctrl + F")], ["Undo the last change", "Save", "Copy", "Find a word", "Paste"])}
  ${Q(2, "Type these words without looking at the keys. Tick each one you get right.")}${OPTS(["ask", "dad", "fall", "glass", "salad"], 5)}
  ${ROW(ic("keyboard", 34), "justify-content:center")}`,
  tip: "On a Mac, Cmd works like Ctrl.",
  ans: "Ctrl+C copy; Ctrl+V paste; Ctrl+Z undo; Ctrl+S save; Ctrl+F find." });

page({ sub: "Arcade", title: "Plan my summer game",
  body: `${SEC("BUILD")}${TABLE(["Part", "My game"], 6, 14, ["Player sprite", "Collectable (mango)", "Hazard (heat wave)", "Score: when does it go up?", "Lives: when do I lose one?", "How do I restart?"])}
  ${Q(1, "Draw your game screen.")}${DRAW(54)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

page({ sub: "Arcade", title: "Keep track",
  body: `${SEC("BRIEF")}${EX("Rules: touch a mango → score + 1. Touch a heat wave → lives − 1. Start: score 0, lives 3.")}
  <table class="tbl"><tr><th>What happens</th><th>Score</th><th>Lives</th></tr><tr><td><b>Start</b></td><td>0</td><td>3</td></tr>${["Mango", "Mango", "Heat wave", "Mango", "Heat wave", "Heat wave"].map((e) => `<tr style="height:9.5mm"><td>${e}</td><td></td><td></td></tr>`).join("")}</table>
  ${Q(1, `Is the game over at the end? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Only change the number the event affects.",
  ans: "1,3 · 2,3 · 2,2 · 3,2 · 3,1 · 3,0. Yes, lives reached 0." });

page({ sub: "Staying safe", title: "Safe surfing",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["A website with a padlock in the address bar is always safe for everything.", "Pop-ups saying “You won a prize!” are usually tricks.", "I should ask before downloading anything.", "It is fine to use the same password everywhere.", "If something online upsets me, I tell a grown-up.", "Not everything on a website is true."])}`,
  tip: "Talk about pop-ups and fake prizes you have seen.",
  ans: "a False (it only means the connection is private), b True, c True, d False, e True, f True." });

page({ sub: "Review", title: "Internet words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["browser", "server", "URL", "folder", "path"], ["The address of a web page is its ___.", "A computer that stores websites is a ___.", "Chrome and Firefox are each a ___.", "A place to keep files together is a ___.", "my-site/images/cat.png is a file ___."])}
  ${Q(2, "Draw how a web page travels to your screen.")}${DRAW(54)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a URL, b server, c browser, d folder, e path." });

/* ======================= UNIT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "My First Web Page", question: "How do I write a real web page, by hand, that any browser can show?",
  art: ["web", "book", "click"], badge: "Tag Tamer",
  badgeHow: "Hand-write an About Me page with headings, a list, an image with alt text and a link (no private information).",
  learn: ["read and write HTML tags", "build the page skeleton", "use headings, paragraphs and lists", "add images with alt text", "add links between pages"] });

page({ sub: "HTML tags", title: "Anatomy of a tag",
  body: `${SEC("BRIEF")}${EX(`HTML uses <b>tags</b>. Most come in pairs: an <b>opening</b> tag, the <b>content</b>, and a <b>closing</b> tag with a slash.`)}
  ${CODE(["<p>I love mangoes.</p>"], { file: "example.html" })}
  ${SEC("CHECK")}${Q(1, `The opening tag is ${ANS(30)}`)}${Q(2, `The closing tag is ${ANS(30)}`)}${Q(3, `The content is ${ANS(60)}`)}
  ${Q(4, `What makes a closing tag different? ${ANS(60)}`)}
  ${Q(5, `Write a paragraph tag that says “My name is Robo.” ${ANS(100)}`)}`,
  tip: "Tags are like brackets around words: they tell the browser what the words are.",
  ans: "1 <p>. 2 </p>. 3 I love mangoes. 4 It has a slash /. 5 <p>My name is Robo.</p>" });

page({ sub: "Skeleton", title: "The page skeleton",
  body: `${SEC("BRIEF")}${EX("Every web page has the same skeleton. Fill in the missing tags.")}
  ${CODE(["<!DOCTYPE html>", "<___>", "  <head>", "    <___>About Me</title>", "  </___>", "  <___>", "    <h1>Hello!</h1>", "  </body>", "</html>"], { file: "index.html" })}
  ${SEC("CHECK")}${Q(1, `Where does the page title show? ${OPTS(["on the browser tab", "in big letters on the page"], 2)}`)}
  ${Q(2, `Which part holds what you see on the page? ${OPTS(["head", "body"], 2)}`)}`,
  tip: "Head is like a book’s cover information; body is the story inside.",
  ans: "Line 2 <html>, line 4 <title>, line 5 </head>, line 6 <body>. Q1 on the browser tab. Q2 body." });

page({ sub: "Headings", title: "Big and small headings",
  body: `${SEC("BRIEF")}${EX(`There are six headings: ${T("<h1>")} is the biggest and ${T("<h6>")} is the smallest. ${T("<p>")} is for normal text.`)}
  ${SEC("CHECK")}${Q(1, "Number these from biggest (1) to smallest (4).")}${ORDER([[null, T("<h3>")], [null, T("<h1>")], [null, T("<h6>")], [null, T("<h2>")]], 4)}
  ${Q(2, `Which tag for the main title of your page? ${ANS(20)}`)}
  ${Q(3, "Write a heading and a paragraph about your favourite food.")}${CODE(["?", "?"])}`,
  tip: "Most pages use only one h1, for the main title.",
  ans: "Q1: h1 (1), h2 (2), h3 (3), h6 (4). Q2: <h1>. Q3: e.g. <h2>My favourite food</h2> <p>I love dosa.</p>" });

page({ sub: "Predict", title: "What will the browser show?",
  body: `${SEC("BRIEF")}${CODE(["<h1>Robo’s Page</h1>", "<p>I am a cardboard robot.</p>", "<h2>I like</h2>", "<p>Mangoes and coding.</p>"], { file: "robo.html" })}
  ${SEC("CHECK")}${Q(1, "Draw what the page will look like. Make headings bigger than paragraphs.")}${BROWSER("", "robo.html", 66)}
  ${Q(2, `How many headings are there? ${ANS(14)} How many paragraphs? ${ANS(14)}`)}`,
  tip: "Predict first, then check on a computer if you can.",
  ans: "Big title “Robo’s Page”, a line of text, a smaller heading “I like”, a line of text. Q2: 2 headings, 2 paragraphs." });

page({ sub: "Lists", title: "Make a list",
  body: `${SEC("BRIEF")}${EX(`${T("<ul>")} makes a list with dots. ${T("<ol>")} makes a numbered list. Each item goes in ${T("<li>")}.`)}
  ${ROW(`${CODE(["<ul>", "  <li>Cricket</li>", "  <li>Drawing</li>", "</ul>"])}${BROWSER("<ul style='margin:0'><li>Cricket</li><li>Drawing</li></ul>", "list.html")}`, "gap:5mm;flex-wrap:nowrap;align-items:flex-start")}
  ${SEC("BUILD")}${Q(1, "Write a numbered list of 3 steps to make lemonade.")}${CODE(["?", "?", "?", "?", "?"])}`,
  tip: "Lists keep information neat and easy to read.",
  ans: "<ol> <li>Cut the lemon</li> <li>Squeeze it into water</li> <li>Add sugar and stir</li> </ol>" });

page({ sub: "Images", title: "Add a picture",
  body: `${SEC("BRIEF")}${CODE(['<img src="images/robo.png" alt="A cardboard robot waving">'])}
  ${EX(`${T("src")} is where the picture file is. ${T("alt")} describes the picture for people who cannot see it, and shows if the picture is missing. ${T("<img>")} has no closing tag.`)}
  ${SEC("CHECK")}${Q(1, `Which part tells the browser where the file is? ${ANS(20)}`)}
  ${Q(2, `Who is helped by alt text? ${ANS(80)}`)}
  ${Q(3, "Fill in the gaps for a picture of a mango.")}${CODE(['<img ___="images/mango.png" ___="___">'])}
  ${Q(4, `Should you put a photo of your face on your About Me page? ${OPTS(["Yes", "No, use an avatar"], 2)}`)}`,
  tip: "We use drawn avatars, never real photos, on public pages.",
  ans: "1 src. 2 people who use screen readers, and anyone when the picture does not load. 3 src, alt, e.g. A ripe yellow mango. 4 No, use an avatar." });

page({ sub: "Links", title: "Link it up",
  body: `${SEC("BRIEF")}${CODE(['<a href="hobbies.html">My hobbies</a>', '<a href="https://scratch.mit.edu">Scratch</a>'])}
  ${SEC("CHECK")}${Q(1, `What words do you click in line 1? ${ANS(50)}`)}
  ${Q(2, `Which page opens from line 1? ${ANS(40)}`)}
  ${Q(3, `Which link goes to another website? ${OPTS(["line 1", "line 2"], 2)}`)}
  ${Q(4, "Write a link that says “Back home” and opens index.html.")}${CODE(["?"])}`,
  tip: "href means “hypertext reference”, the address the link goes to.",
  ans: "1 My hobbies. 2 hobbies.html. 3 line 2. 4 <a href=\"index.html\">Back home</a>" });

page({ sub: "Debugging", title: "HTML bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The whole page turns into a heading.")}${CODE(["<h1>About Me", "<p>I like kites.</p>"])}${FIX}
  ${Q(2, "The heading does not look right.")}${CODE(["<h1>My World</h2>"])}${FIX}
  ${Q(3, "The picture is missing and nothing explains it.")}${CODE(['<img src="images/kite.png">'])}${FIX}`,
  tip: "Check that every opening tag has a matching closing tag.",
  ans: "1: close the heading: <h1>About Me</h1>. 2: the closing tag should be </h1>. 3: add alt text, e.g. alt=\"A red kite\" (and check the file path)." });

page({ sub: "Project", title: "Plan my About Me page",
  body: `${SEC("BUILD")}${EX("No surname, school, address or photo. Use an avatar and first name only.")}
  ${BROWSER("", "about-me.html", 100)}
  ${Q(1, "Tick what your page will have.")}${OPTS(["h1 title", "paragraph", "list", "avatar image with alt", "link"], 3)}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with no private information." });

/* ======================= UNIT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Style It with CSS", question: "How do I change colours, fonts and layout, and link pages together?",
  art: ["palette", "web", "brush"], badge: "Style Smith",
  badgeHow: "Build a 3-page “My World” site with a shared CSS file and a navigation bar.",
  learn: ["tell HTML from CSS", "write CSS rules", "use colours and fonts", "understand the box model", "link pages with a nav bar"] });

page({ sub: "HTML and CSS", title: "Structure or style?",
  body: `${SEC("BRIEF")}${EX("<b>HTML</b> says <b>what</b> things are (a heading, a list). <b>CSS</b> says how they <b>look</b> (colour, size, spacing).")}
  ${SEC("CHECK")}${Q(1, "Write HTML or CSS.")}
  ${TABLE(["Job", "HTML or CSS?"], 6, 10.5, ["Make this text a heading", "Make the heading blue", "Add a picture", "Make the font bigger", "Add a link", "Put space around a box"])}`,
  tip: "HTML is the bones; CSS is the clothes.",
  ans: "HTML, CSS, HTML, CSS, HTML, CSS." });

page({ sub: "CSS rules", title: "Anatomy of a CSS rule",
  body: `${SEC("BRIEF")}${CODE(["h1 {", "  color: blue;", "  font-size: 32px;", "}"], { file: "style.css" })}
  ${SEC("CHECK")}${Q(1, `The <b>selector</b> (what we are styling) is ${ANS(20)}`)}
  ${Q(2, `The two <b>properties</b> are ${ANS(30)} and ${ANS(30)}`)}
  ${Q(3, `The two <b>values</b> are ${ANS(24)} and ${ANS(24)}`)}
  ${Q(4, `What goes at the end of each line inside the braces? ${ANS(20)}`)}
  ${Q(5, "Write a rule that makes every paragraph green.")}${CODE(["?", "?", "?"])}`,
  tip: "CSS uses the American spelling: color, not colour.",
  ans: "1 h1. 2 color, font-size. 3 blue, 32px. 4 a semicolon ;. 5 p { color: green; }" });

page({ sub: "Colours", title: "Colour codes",
  body: `${SEC("BRIEF")}${EX(`Colours can be names (${T("red")}) or codes like ${T("#ff0000")}. The code is made of red, green and blue parts. ${T("00")} means none, ${T("ff")} means full.`)}
  ${SEC("CHECK")}${Q(1, "Join each code to its colour.")}
  ${MATCH([T("#000000"), T("#ffffff"), T("#ff0000"), T("#00ff00"), T("#0000ff")], ["blue", "red", "white", "green", "black"])}
  ${Q(2, `What colour will this page background be? ${T("body { background-color: #ffffff; }")} ${ANS(30)}`)}`,
  tip: "No light (all 00) is black; full light (all ff) is white.",
  ans: "#000000 black; #ffffff white; #ff0000 red; #00ff00 green; #0000ff blue. Q2: white." });

page({ sub: "Fonts", title: "Fonts and sizes",
  body: `${SEC("BRIEF")}${CODE(["h1 { font-size: 32px; font-family: Georgia; }", "p  { font-size: 16px; font-family: Arial; }", ".small { font-size: 12px; }"])}
  ${SEC("CHECK")}${[["Which is bigger, h1 or p?"], ["How many times bigger is the h1 than p?"], ["Which font do paragraphs use?"], ["Which is smallest?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}
  ${Q(5, "Write a rule to make h2 headings 24px.")}${CODE(["?"])}`,
  tip: "px means pixels, the tiny dots on a screen.",
  ans: "1 h1. 2 2 times. 3 Arial. 4 .small (12px). 5 h2 { font-size: 24px; }" });

page({ sub: "Box model", title: "Every box has layers",
  body: `${SEC("BRIEF")}${EX("Every element is a box: <b>content</b> in the middle, then <b>padding</b>, then a <b>border</b>, then <b>margin</b> outside.")}
  <div style="display:flex;justify-content:center"><div style="border:2px dashed #888;padding:7mm;position:relative"><span class="small" style="position:absolute;top:1mm;left:2mm">A</span><div style="border:3px solid #111;padding:7mm;position:relative"><span class="small" style="position:absolute;top:1mm;left:2mm">B</span><div style="background:#eee;padding:7mm;position:relative"><span class="small" style="position:absolute;top:1mm;left:2mm">C</span><div style="border:1.5px solid #111;padding:4mm 10mm;background:#fff;position:relative"><span class="small">D</span></div></div></div></div></div>
  ${SEC("CHECK")}${Q(1, `Label: A ${ANS(24)} B ${ANS(24)} C ${ANS(24)} D ${ANS(24)}`)}
  ${Q(2, `Which property adds space <b>inside</b> the border? ${ANS(30)}`)}${Q(3, `Which adds space <b>outside</b> the border? ${ANS(30)}`)}`,
  tip: "Think of a framed photo: the photo, the mount, the frame, and the wall around it.",
  ans: "A margin, B border, C padding, D content. Q2 padding. Q3 margin." });

page({ sub: "Classes", title: "Style with a class",
  body: `${SEC("BRIEF")}${CODE([".star { color: orange; }", "", '<p class="star">Mangoes</p>', "<p>Apples</p>", '<h2 class="star">Summer</h2>'])}
  ${SEC("CHECK")}${Q(1, `Which items turn orange? ${ANS(60)}`)}
  ${Q(2, `What symbol starts a class name in CSS? ${ANS(14)}`)}
  ${Q(3, `How do you make Apples orange too? ${ANS(80)}`)}`,
  tip: "A class is like a team shirt: everyone wearing it gets the same style.",
  ans: "1 Mangoes and Summer. 2 a dot (.). 3 add class=\"star\" to its <p> tag." });

page({ sub: "Navigation", title: "Build a nav bar",
  body: `${SEC("BRIEF")}${EX("My World has 3 pages: <b>index.html</b> (Home), <b>hobbies.html</b> and <b>city.html</b>. Every page has the same nav bar.")}
  ${CODE(["<nav>", '  <a href="___">Home</a>', '  <a href="___">Hobbies</a>', '  <a href="___">My City</a>', "</nav>"], { file: "nav (on every page)" })}
  ${SEC("CHECK")}${Q(1, "Fill in the three page names.")}
  ${Q(2, `Why do all 3 pages share one style.css file? ${ANS(90)}`)}`,
  tip: "A shared CSS file means one change updates every page.",
  ans: "index.html, hobbies.html, city.html. Q2: so every page looks the same and one change updates them all." });

page({ sub: "Debugging", title: "CSS bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "The heading is not blue.")}${CODE(["h1 { colour: blue; }"])}${FIX}
  ${Q(2, "Only the first rule works.")}${CODE(["h1 { color: blue", "p { color: green; }"])}${FIX}
  ${Q(3, "The class style does nothing.")}${CODE(["star { color: orange; }", '<p class="star">Hi</p>'])}${FIX}`,
  tip: "CSS is very picky about spelling and punctuation.",
  ans: "1: spell it color. 2: add ; and the closing } after blue. 3: the selector needs a dot: .star" });

page({ sub: "Project", title: "Plan My World",
  body: `${SEC("BUILD")}${Q(1, "Draw your site map: 3 pages joined by the nav bar.")}${DRAW(48)}
  ${Q(2, "Plan your styles.")}${TABLE(["Element", "Colour", "Font / size"], 4, 12, ["body", "h1", "p", "nav links"])}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan." });

/* ======================= UNIT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September", title: "Review & Remix", question: "How do I read code like a detective, and use AI helpers honestly?",
  art: ["book", "chatbot", "question"], badge: "Remix Ranger",
  badgeHow: "Remix a classmate’s page with credit, and explain your changes.",
  learn: ["follow unplugged algorithms", "read code and answer questions", "know which CSS rule wins", "use an AI helper the honest way", "remix with credit"] });

page({ sub: "Algorithms", title: "Find the tallest",
  body: `${SEC("BRIEF")}${EX("An <b>algorithm</b> to find the tallest student in a line:")}
  ${ORDER([[null, "Move to the next student"], [null, "Point to the first student and call them “tallest so far”"], [null, "When there are no students left, the “tallest so far” is the tallest"], [null, "If this student is taller, they become “tallest so far”"]], 1)}
  ${SEC("CHECK")}${Q(1, "Number the steps from 1 to 4. (Steps 3 and 4 repeat.)")}
  ${Q(2, `Heights: 132, 128, 140, 137 cm. Who is “tallest so far” after each check? ${ANS(80)}`)}`,
  tip: "Try it with your family, from shortest to tallest.",
  ans: "Point to first (1), move to next (2), if taller they become tallest (3), when none left that is the tallest (4). Q2: 132, 132, 140, 140." });

page({ sub: "Code reading", title: "Read like a detective",
  body: `${CODE(["<h1>Kite Festival</h1>", "<p>Every January we fly kites.</p>", "<ul>", "  <li>Red kite</li>", "  <li>Blue kite</li>", "  <li>Star kite</li>", "</ul>", '<a href="photos.html">See drawings</a>', '<a href="index.html">Home</a>'], { file: "kites.html" })}
  ${SEC("CHECK")}${[["What is the main heading?"], ["How many list items are there?"], ["How many links are there?"], ["Which file opens when you click “See drawings”?"], ["Is the list numbered or dotted?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}`,
  tip: "Reading code carefully is how programmers find bugs.",
  ans: "1 Kite Festival. 2 3. 3 2. 4 photos.html. 5 dotted (ul)." });

page({ sub: "CSS", title: "Which rule wins?",
  body: `${SEC("BRIEF")}${EX("When two rules set the same thing on the same element, the one that comes <b>later</b> usually wins.")}
  ${CODE(["p { color: red; }", "p { color: green; }", "h1 { color: purple; }", "h1 { font-size: 40px; }"])}
  ${SEC("CHECK")}${[["What colour are paragraphs?"], ["What colour is the h1?"], ["How big is the h1?"]].map(([q], k) => Q(k + 1, `${q} ${ANS(40)}`)).join("")}
  ${Q(4, `If we swapped lines 1 and 2, paragraphs would be ${ANS(30)}`)}`,
  tip: "The two h1 rules set different things, so both work.",
  ans: "1 green. 2 purple. 3 40px. 4 red." });

page({ sub: "AI helper", title: "Write it, then ask AI",
  body: `${SEC("BRIEF")}${EX("In class, an AI helper can <b>explain</b> code. Our rule: <b>write it yourself first, then ask</b>. Keep an AI log of every time you ask.")}
  ${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["I should try to write the code myself before asking AI.", "AI is always right about code.", "I write down what I asked and what I learned in my AI log.", "I can copy AI code without understanding it.", "I should check AI answers by testing them."])}`,
  tip: "In Class 6, AI is used only with the teacher, never with a personal account.",
  ans: "a True, b False, c True, d False, e True." });

page({ sub: "AI helper", title: "Catch the AI mistake",
  body: `${CODE(['<img src="images/kite.png" alt="A red kite">'])}
  ${SEC("BRIEF")}${EX("The AI helper explained this line:<br>1. “<b>img</b> adds a picture to the page.”<br>2. “<b>src</b> says where the picture file is.”<br>3. “<b>alt</b> sets the colour of the picture to red.”<br>4. “<b>img</b> does not need a closing tag.”")}
  ${SEC("CHECK")}${Q(1, `Which sentence is wrong? ${ANS(14)}`)}
  ${Q(2, `What does alt really do? ${ANS(90)}`)}
  ${Q(3, `What should you write in your AI log? ${ANS(90)}`)}`,
  tip: "Catching AI mistakes is a real skill. Praise it!",
  ans: "1 sentence 3. 2 alt describes the picture for people who cannot see it and shows if it does not load. 3 what I asked, the mistake I found, and the correct answer." });

page({ sub: "Remix", title: "Remix with credit",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["A remix starts from someone else’s work.", "I should ask before remixing a classmate’s page.", "Changing one colour makes it all my own work.", "I write a credit line on my page.", "A good remix adds new ideas or fixes bugs."])}
  ${Q(2, "Write the credit line as an HTML paragraph.")}${CODE(["?"])}`,
  tip: "Credit is good manners for makers.",
  ans: "a True, b True, c False, d True, e True. Q2: e.g. <p>Remixed from Asha’s kite page.</p>" });

page({ sub: "Project", title: "Plan my remix",
  body: `${SEC("BUILD")}${Q(1, `I am remixing ${ANS(50)}’s page.`)}
  ${TABLE(["Change", "HTML or CSS?", "Why"], 3, 18)}
  ${Q(2, "My credit line")}${CODE(["?"])}`,
  tip: "Any plan is fine. Bring this page to the lab.",
  ans: "Any plan with a credit line." });

page({ sub: "Review", title: "Review quiz",
  body: `${[["Which tag makes a link?", [T("<a>"), T("<li>"), T("<h1>")]], ["Which property changes text colour?", [T("color"), T("margin"), T("src")]], ["Space inside a border is…", ["padding", "margin", "content"]], ["A class selector starts with…", ["a dot .", "a hash #", "a slash /"]], ["The micro:bit button is an…", ["input", "output"]], ["Before asking AI, I…", ["try it myself", "copy a friend"]]].map(([q, o], k) => `${Q(k + 1, q)}${OPTS(o, 3)}`).join("")}`,
  tip: "Go back to the unit for any question your child found hard.",
  ans: "1 <a>. 2 color. 3 padding. 4 a dot. 5 input. 6 try it myself." });

page({ sub: "Review", title: "Detective words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["algorithm", "remix", "credit", "AI log", "later"], ["Step-by-step instructions to solve a problem are an ___.", "Changing someone’s work into something new is a ___.", "Naming the person whose work you used is giving ___.", "Where I write every time I ask an AI helper is my ___.", "When two CSS rules clash, the ___ one usually wins."])}
  ${Q(2, "Draw yourself as a code detective.")}${DRAW(54)}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a algorithm, b remix, c credit, d AI log, e later." });

/* ======================= UNIT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October · Festival Hack", title: "First Apps", question: "How do I build an app that runs on a real phone?",
  art: ["phone", "diya", "click"], badge: "App Igniter",
  badgeHow: "Build a 2-screen App Inventor app (greeting card or flashcards) and test it on a real phone.",
  learn: ["use the App Inventor Designer and Blocks", "choose components", "make buttons do things with events", "move between screens", "test on a real phone"] });

page({ sub: "App Inventor", title: "Designer or Blocks?",
  body: `${SEC("BRIEF")}${EX("App Inventor has two views. <b>Designer</b>: what the app looks like. <b>Blocks</b>: what the app does.")}
  ${SEC("CHECK")}${Q(1, "Write D for Designer or B for Blocks.")}
  ${TABLE(["Job", "D or B?"], 6, 10.5, ["Drag a button onto the screen", "Make the button play a sound when clicked", "Change the screen’s background colour", "Change a label’s text when a button is clicked", "Add a picture", "Open Screen2 when a button is clicked"])}`,
  tip: "Designer is the look; Blocks are the brain.",
  ans: "D, B, D, B, D, B." });

page({ sub: "Components", title: "App building blocks",
  body: `${SEC("CHECK")}${Q(1, "Join each component to its job.")}
  ${MATCH(["Button", "Label", "Image", "TextBox", "Sound"], ["Shows a picture", "Lets the user type", "Something to tap", "Plays an audio file", "Shows text the user cannot change"])}
  ${ROW(PHONE(`${PLBL("Happy Diwali!")}${ic("diya", 22)}${PBTN("Light the diya")}${PBTN("Next")}`), "justify-content:center")}
  ${Q(2, `How many buttons are on this screen? ${ANS(14)}`)}`,
  tip: "Look at apps on a phone and name the components you see.",
  ans: "Button → something to tap; label → text; image → picture; textbox → type; sound → plays audio. Q2: 2." });

page({ sub: "Events", title: "When the button is clicked",
  body: `${SEC("BRIEF")}${ROW(`${STACK(["h:when Button1.Click do", "set Label1.Text to Shubh Deepavali!", "call Sound1.Play"])}${PHONE(`${PLBL("Label1: Hello")}${PBTN("Button1")}`)}`, "gap:8mm;justify-content:center;align-items:flex-start")}
  ${SEC("CHECK")}${Q(1, `What does the label say before clicking? ${ANS(40)}`)}
  ${Q(2, `What does it say after clicking? ${ANS(50)}`)}
  ${Q(3, `What else happens? ${ANS(50)}`)}
  ${Q(4, `What is the <b>event</b> in this program? ${ANS(40)}`)}`,
  tip: "Events in App Inventor are like hat blocks in Scratch.",
  ans: "1 Hello. 2 Shubh Deepavali! 3 a sound plays. 4 Button1 being clicked." });

page({ sub: "Screens", title: "Two screens",
  body: `${SEC("BRIEF")}${ROW(`${PHONE(`${PLBL("Festival Cards")}${PBTN("Diwali")}${PBTN("Eid")}`, "Screen1")}<b class="big">→</b>${PHONE(`${PLBL("Diwali card")}${ic("diya", 20)}${PBTN("Back")}`, "DiwaliScreen")}`, "gap:4mm;justify-content:center;align-items:center")}
  ${SEC("CHECK")}${Q(1, "Which block opens the Diwali screen?")}${OPTS([B("open another screen screenName DiwaliScreen"), B("set Label1.Text"), B("call Sound1.Play")], 1)}
  ${Q(2, `Which block should the Back button use? ${ANS(70)}`)}`,
  tip: "Two screens make an app feel bigger.",
  ans: "1 open another screen DiwaliScreen. 2 close screen (or open Screen1)." });

page({ sub: "Design", title: "Design my greeting app",
  body: `${SEC("BUILD")}${ROW(`${PHONE("", "Screen1")}${PHONE("", "Screen2")}`, "gap:10mm;justify-content:center")}
  ${Q(1, "Draw both screens. Label every component.")}
  ${Q(2, `My festival: ${ANS(60)}`)}`,
  tip: "Any festival your family celebrates is welcome.",
  ans: "Any design." });

page({ sub: "Flashcards", title: "Flashcard logic",
  body: `${SEC("BRIEF")}${EX("A flashcard app keeps a number called <b>card</b>. Cards: 1 = Diya, 2 = Rangoli, 3 = Lantern. Next adds 1. After 3, it goes back to 1.")}
  ${STACK(["h:when NextButton.Click do", "set card to card + 1", ["c:if card > 3 then", ["set card to 1"]], "show the card"])}
  ${SEC("CHECK")}${[["Card is 1. Press Next. Card shows"], ["Card is 2. Press Next. Card shows"], ["Card is 3. Press Next. Card shows"], ["Card is 1. Press Next 4 times. Card shows"]].map(([q], k) => Q(k + 1, `${q} ${ANS(30)}`)).join("")}`,
  tip: "Count round on fingers: 1, 2, 3, back to 1.",
  ans: "1 Rangoli (2). 2 Lantern (3). 3 Diya (1). 4 Rangoli (2)." });

page({ sub: "Testing", title: "Test on a real phone",
  body: `${SEC("CHECK")}${Q(1, "Number the steps from 1 to 5.")}
  ${ORDER([[null, "Scan the QR code with the Companion app"], [null, "Open the AI2 Companion app on the phone"], [null, "Click Connect → AI Companion on the computer"], [null, "Tap every button to test it"], [null, "Write down any bug you find"]], 1)}
  ${Q(2, `Why test on a real phone, not just the computer? ${ANS(90)}`)}`,
  tip: "In class we use school phones or tablets.",
  ans: "Open Companion (1), click Connect (2), scan the QR code (3), tap every button (4), write down bugs (5). Q2: real screens, sizes and sounds can behave differently." });

page({ sub: "Debugging", title: "App bug hunt",
  body: `${SEC("DEBUG")}${Q(1, "Tapping the button does nothing. The button on screen is called Button1.")}${ROW(STACK(["h:when Button2.Click do", "set Label1.Text to Hi!"]), "padding-left:11mm")}${FIX}
  ${Q(2, "The card number goes 4, 5, 6… and shows nothing.")}${ROW(STACK(["h:when NextButton.Click do", "set card to card + 1", "show the card"]), "padding-left:11mm")}${FIX}
  ${Q(3, "The sound never plays. The Sound component has no file chosen.")}${FIX}`,
  tip: "Check names first: most app bugs are naming bugs.",
  ans: "1: use Button1.Click. 2: add: if card > 3 then set card to 1. 3: choose an .mp3 file in the Sound’s Source property." });

page({ sub: "Review", title: "App words",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["Designer", "Blocks", "component", "event", "Companion"], ["The view for how the app looks is the ___.", "The view for what the app does is ___.", "A button or label is a ___.", "A click is an ___.", "The app that tests your project on a phone is the ___."])}
  ${Q(2, "Draw the home screen of an app you would like to make.")}${ROW(PHONE("", "MyApp"), "justify-content:center")}`,
  tip: "Go back to any mission your child found hard.",
  ans: "a Designer, b Blocks, c component, d event, e Companion." });
