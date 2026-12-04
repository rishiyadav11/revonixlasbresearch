/* Class 6 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so children read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js (and maker.js, for CODE). Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Welcome to Making */
  { photo: "photos/u1.jpg", read: [
    { title: "From screen to real world", photo: "photos/u1.jpg", caption: "A small computer board wired to LEDs on a breadboard. Code can switch real lights on.",
      body: `<p>For three years your code lived on a screen. This year it gets out into the world. You will build three kinds of things:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>Web pages</b><br>that anyone in the world can open in a browser.</div><div class="bx"><b>Phone apps</b><br>that run on a real Android phone.</div><div class="bx"><b>Gadgets</b><br>that sense heat, light and movement.</div></div>
      <h3 style="margin-top:4mm">Hardware and software</h3>
      <p><b>Hardware</b> is the part you can touch: the screen, the board, the wires, the LED. <b>Software</b> is the instructions: the code that tells the hardware what to do. A gadget needs both.</p>
      <h3>Makers stay safe</h3>
      <ul><li>Only use low-voltage batteries and USB power — <b>never</b> mains sockets.</li><li>Unplug before changing wires.</li><li>If anything gets hot or smells of burning, unplug and tell your teacher.</li></ul>`,
      words: [["hardware", "the physical parts of a computer or gadget"], ["software", "the code and programs that run on it"]],
      know: "A modern car can have more than 100 tiny computers inside it, each running its own software." },
  ]},
  /* 2 · Digital Basics Camp */
  { photo: "photos/u2.jpg", read: [
    { title: "How the internet works", photo: "photos/u2.jpg", caption: "Servers in a data centre. Websites live on computers like these.",
      body: `<p>When you open a website, your device asks for it from a computer far away called a <b>server</b>. Servers sit in big buildings called <b>data centres</b>, full of racks of computers that run day and night.</p>
      <ol><li>You type an address, like <b>www.example.com</b>. This is a <b>URL</b>.</li><li>A system called <b>DNS</b> — like a phone book — turns the name into a number called an <b>IP address</b>.</li><li>Your request travels through Wi-Fi, cables and routers to the server.</li><li>The server sends back the page in small pieces called <b>packets</b>.</li><li>Your <b>browser</b> puts the packets together and shows the page.</li></ol>
      <p>All of this usually takes less than one second!</p>`,
      words: [["server", "a computer that sends web pages to others"], ["browser", "the app that shows web pages (Chrome, Firefox)"], ["packet", "a small piece of data sent over a network"]],
      know: "Most internet traffic between continents travels through cables lying on the sea floor. Mumbai and Chennai are major landing points for these cables." },
  ]},
  /* 3 · My First Web Page */
  { photo: "photos/u3.jpg", read: [
    { title: "HTML: the language of web pages", photo: "photos/u3.jpg", caption: "A web page’s HTML in a code editor.",
      body: `<p>Every web page is written in <b>HTML</b> (HyperText Markup Language). HTML uses <b>tags</b> in angle brackets to say what each part of the page is.</p>
      ${CODE(["<h1>My City: Pune</h1>", "<p>Pune is famous for its forts.</p>", "<img src=\"fort.jpg\" alt=\"Shaniwar Wada\">", "<a href=\"food.html\">Food of Pune</a>"], { file: "index.html" })}
      <ul style="margin-top:3mm"><li>Most tags come in pairs: an <b>opening</b> tag <code>&lt;p&gt;</code> and a <b>closing</b> tag <code>&lt;/p&gt;</code>.</li><li><code>h1</code> to <code>h6</code> are headings; <code>p</code> is a paragraph; <code>ul</code> and <code>li</code> make lists.</li><li><code>img</code> shows a picture; <b>alt</b> text describes it for people who cannot see it.</li><li><code>a</code> makes a <b>link</b>; <b>href</b> says where it goes.</li></ul>`,
      words: [["tag", "a label in < > that marks part of a page"], ["attribute", "extra information inside a tag, like href or src"]],
      tight: true,
      know: "Tim Berners-Lee wrote the first web page in 1991. It was plain HTML — and it still works today." },
  ]},
  /* 4 · Style It with CSS */
  { photo: "photos/u4.jpg", read: [
    { title: "CSS: making pages look good", photo: "photos/u4.jpg", caption: "Code on a screen. HTML gives the content; CSS gives the style.",
      body: `<p>HTML says <b>what</b> is on the page. <b>CSS</b> (Cascading Style Sheets) says <b>how it looks</b>: colours, fonts, sizes and spacing.</p>
      ${CODE(["h1 {", "  color: darkgreen;", "  font-size: 32px;", "}", "p {", "  background-color: lightyellow;", "  padding: 10px;", "}"], { file: "style.css" })}
      <p style="margin-top:3mm">A CSS <b>rule</b> has a <b>selector</b> (which part: <code>h1</code>) and <b>properties</b> with <b>values</b> (<code>color: darkgreen;</code>).</p>
      <h3>The box model</h3>
      <p>Every element is a box. Inside out: <b>content</b> → <b>padding</b> (space inside) → <b>border</b> → <b>margin</b> (space outside).</p>`,
      words: [["selector", "which elements a CSS rule changes"], ["property", "what to change, like color or font-size"]],
      tight: true,
      know: "The same HTML can look completely different with different CSS — that’s how websites change their look without rewriting content." },
  ]},
  /* 5 · Review & Remix */
  { photo: "photos/u5.jpg", read: [
    { title: "Reading code like a detective", photo: "photos/u5.jpg", caption: "Programmers spend more time reading code than writing it.",
      body: `<p>Before you change someone’s code, you must understand it. Read it like a detective:</p>
      <ol><li><b>Predict</b> — before running it, guess what it will show.</li><li><b>Run</b> — open it in a browser. Were you right?</li><li><b>Investigate</b> — change one line. What changed on screen?</li><li><b>Modify</b> — add your own feature.</li></ol>
      <h3>Common HTML and CSS bugs</h3>
      <ul><li>A missing closing tag, like <code>&lt;/p&gt;</code>.</li><li>A missing <b>;</b> or <b>}</b> in CSS.</li><li>A wrong file name in <code>src</code> or <code>href</code> — even one capital letter matters.</li></ul>`,
      words: [["predict", "guess what code will do before running it"], ["modify", "change code to add or improve something"]] },
    { title: "Using AI helpers honestly",
      body: `<p>AI tools can write code, explain errors and suggest ideas. Used well, they are like a patient tutor. Used badly, they stop you learning — and can be wrong.</p>
      <div class="two"><div class="bx"><b>Good uses</b><br>“Explain what this line does.”<br>“Why is my image not showing?”<br>“Give me a hint, not the answer.”</div><div class="bx"><b>Not OK</b><br>Copying AI code you can’t explain.<br>Handing in AI work as your own.<br>Pasting private information into a chatbot.</div></div>
      <h3 style="margin-top:4mm">The Revonix rule</h3>
      <p><b>If you can’t explain every line, it isn’t yours yet.</b> When you use AI help, write a comment saying so:</p>
      ${CODE(["<!-- AI helped me fix the link on line 12 -->"])}
      <h3>AI can be wrong</h3>
      <p>AI sometimes invents tags that don’t exist or gives code with bugs. Always test it, and check with your teacher or trusted documentation.</p>`,
      words: [["citation", "saying where help or ideas came from"], ["hallucination", "when an AI makes up something false"]],
      know: "Professional developers use AI helpers every day — but they still review and test every line before it goes live." },
  ]},
  /* 6 · First Apps */
  { photo: "photos/u6.jpg", read: [
    { title: "How phone apps work", photo: "photos/u6.jpg", caption: "Students in Kolkata testing a game on a phone.",
      body: `<p>An <b>app</b> is a program made for a phone or tablet. In <b>MIT App Inventor</b> you build real Android apps with blocks, in two parts:</p>
      <div class="two"><div class="bx"><b>Designer</b><br>What the user sees: <b>components</b> like Button, Label, TextBox, Image. You drag them onto the screen.</div><div class="bx"><b>Blocks</b><br>What the app does: <b>event handlers</b> like <span class="blk hat">when Button1.Click</span> that run when something happens.</div></div>
      <h3 style="margin-top:4mm">Properties</h3>
      <p>Each component has <b>properties</b>: a Label’s Text, a Button’s colour. Blocks can change them while the app runs: <span class="blk">set Label1.Text to “Hello!”</span></p>
      <h3>More than one screen</h3>
      <p>Bigger apps have several screens — a home screen, a quiz screen, a score screen. A button can <span class="blk">open another screen</span>.</p>`,
      words: [["component", "a part of an app, like a button or label"], ["event handler", "blocks that run when something happens"]],
      know: "India has more than 700 million smartphone users — and many popular apps were first built by students." },
  ]},
  /* 7 · Circuits 101 */
  { photo: "photos/u7.jpg", read: [
    { title: "Electricity and circuits", photo: "photos/u7.jpg", caption: "LEDs glowing on a breadboard. Current flows only around a complete loop.",
      body: `<p>Electricity is a flow of tiny particles called electrons. They can only flow around a <b>closed loop</b> called a <b>circuit</b>: from the battery’s <b>+</b>, through the parts, and back to <b>−</b>.</p>
      <div class="bx" style="display:flex;gap:6mm;align-items:center">${CIRCUIT("switch", 52)}<span>Battery → resistor → LED → switch → back to battery. Open the switch and the loop breaks: the LED goes off.</span></div>
      <h3 style="margin-top:3mm">Key parts</h3>
      <ul><li><b>LED</b> — a tiny light. It works only one way round: long leg to +.</li><li><b>Resistor</b> — slows the current so the LED doesn’t burn out.</li><li><b>Breadboard</b> — a board with holes that lets you connect parts without soldering.</li></ul>
      <p><b>Short circuit:</b> if + connects straight to − with no parts in between, the battery gets hot. Never do this.</p>`,
      words: [["circuit", "a closed loop that current flows around"], ["resistor", "a part that limits current"], ["short circuit", "a dangerous shortcut from + to −"]],
      tight: true,
      know: "LED stands for Light Emitting Diode. LED bulbs use about 80% less electricity than old filament bulbs." },
  ]},
  /* 8 · Gadgets with Sensors */
  { photo: "photos/u8.jpg", read: [
    { title: "The micro:bit and its sensors", photo: "photos/u8.jpg", caption: "A BBC micro:bit: a tiny computer with an LED screen, buttons and sensors.",
      body: `<p>The <b>micro:bit</b> is a pocket-sized computer you program with MakeCode blocks or Python. It has <b>inputs</b> and <b>outputs</b> built in:</p>
      <div class="two"><div class="bx"><b>Sensors (inputs)</b><br>Buttons A and B · temperature · light level · compass · accelerometer (movement) · microphone</div><div class="bx"><b>Outputs</b><br>5 × 5 LED screen · speaker · pins to connect lights, buzzers and motors</div></div>
      <h3 style="margin-top:4mm">Sense → decide → act</h3>
      <p>Every smart gadget follows the same pattern. A heat warning gadget:</p>
      <ol><li><b>Sense</b>: read the temperature.</li><li><b>Decide</b>: if temperature &gt; 35 °C…</li><li><b>Act</b>: show a warning icon and beep.</li></ol>
      <p>A <b>threshold</b> is the number where the gadget changes what it does. Choosing the right threshold means testing in the real world.</p>`,
      words: [["sensor", "an input that measures the world"], ["threshold", "the value where behaviour changes"]],
      know: "The micro:bit has been given free to over a million children around the world, including schools in India." },
  ]},
  /* 9 · Maker Capstone */
  { photo: "photos/u9.jpg", read: [
    { title: "One problem, three solutions", photo: "photos/u9.jpg", caption: "School teams at the World Robot Olympiad national championship in Kolkata.",
      body: `<p>Your capstone solves <b>one real problem three ways</b>. For example, <i>“Our classroom gets too hot in the afternoon.”</i></p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>Gadget</b><br>A micro:bit that measures heat and warns when it’s too hot.</div><div class="bx"><b>App</b><br>Reminds students to drink water every 30 minutes.</div><div class="bx"><b>Web page</b><br>Tips to keep cool, with data from the gadget.</div></div>
      <h3 style="margin-top:4mm">Plan before you build</h3>
      <ul><li>Write the problem in one sentence: who, what, why.</li><li>Sketch each solution on paper first.</li><li>Split the work, but everyone must understand all three parts.</li><li>Test with real users and write down what you change.</li></ul>`,
      words: [["user", "the person your solution is for"], ["iteration", "one round of build, test and improve"]],
      know: "Real products often come as a set: a smartwatch (gadget), its app, and a website — just like your capstone." },
  ]},
  /* 10 · Final Showcase */
  { photo: "photos/u10.jpg", read: [
    { title: "Showing and explaining your work", photo: "photos/u10.jpg", caption: "A young Indian innovator presenting a smart-home model to visitors.",
      body: `<p>At the showcase, visitors may ask you to <b>change something live</b>: “Can you make the heading blue?” or “Can the alarm go off at 30 degrees?” This proves you understand your own work.</p>
      <h3>Explain in three layers</h3>
      <ol><li><b>What</b> it does — one sentence for anyone.</li><li><b>How</b> it works — sense, decide, act; or HTML, CSS, links.</li><li><b>Why</b> you built it this way — and what you’d improve.</li></ol>
      <h3>Be ready for</h3>
      <ul><li>“What was the hardest bug?”</li><li>“What did you use AI for?”</li><li>“Who tested it, and what did they say?”</li></ul>
      <p>Keep a printout of your code so you can point to exact lines.</p>`,
      words: [["live edit", "changing your project in front of an audience"], ["showcase", "an event to show your work"]],
      know: "Developers at big tech companies regularly hold “demo days” where they show what they built that week." },
  ]},
  /* 11 · Reflect & Level Up */
  { photo: "photos/u11.jpg", read: [
    { title: "A Maker’s year", photo: "photos/u11.jpg", caption: "Hundreds of students building at a national robotics event.",
      body: `<p>This year you crossed the line from <b>blocks</b> to <b>real code and hardware</b>:</p>
      <div class="two"><div class="bx"><b>HTML</b> — tags, lists, images, links</div><div class="bx"><b>CSS</b> — selectors, colours, box model</div><div class="bx"><b>Apps</b> — components, events, screens</div><div class="bx"><b>Circuits</b> — loops, LEDs, resistors</div><div class="bx"><b>micro:bit</b> — sense, decide, act</div><div class="bx"><b>AI help</b> — use it, cite it, check it</div></div>
      <h3 style="margin-top:4mm">Next year: Class 7 Coder</h3>
      <p>You will learn <b>Python</b>, a text programming language used by scientists, game makers and AI engineers — and start making web pages that think, with JavaScript.</p>`,
      words: [["Python", "a popular text-based programming language"], ["JavaScript", "the language that makes web pages interactive"]],
      know: "Python is named after a British comedy show, not the snake!" },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
