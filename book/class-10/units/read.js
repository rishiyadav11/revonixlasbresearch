/* Class 10 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so students read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js (and maker.js, for CODE). Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Gateway Unlocked */
  { photo: "photos/u1.jpg", read: [
    { title: "How a language model writes", photo: "photos/u1.jpg", caption: "A GPU cluster. Large language models are trained on thousands of chips like these.",
      body: `<p>A <b>large language model</b> (LLM) is trained on huge amounts of text to do one thing: <b>predict the next token</b>. A <b>token</b> is a piece of a word — “unbelievable” might be “un”, “believ”, “able”.</p>
      <p>To answer you, the model predicts one token, adds it, predicts the next, and repeats. It does not look facts up; it produces text that is <i>likely</i>. That is why it can sound confident and still be wrong.</p>
      <div class="two"><div class="bx"><b>temperature</b><br>0 = predictable, same answer each time. 1 = more varied and creative.</div><div class="bx"><b>max_tokens</b><br>The longest reply allowed. Limits cost and rambling.</div></div>
      <h3 style="margin-top:4mm">System prompts: RARFL</h3>
      <p><b>R</b>ole · <b>A</b>udience · <b>R</b>ules · <b>F</b>ormat · <b>L</b>imits. <i>“You are a maths tutor (Role) for Class 8 students (Audience). Never give the final answer (Rules). Reply in 3 bullet points (Format). Under 80 words (Limits).”</i></p>`,
      words: [["token", "a chunk of text the model reads and writes"], ["temperature", "how random the model’s choices are"], ["system prompt", "hidden instructions that shape every reply"]],
      tight: true },
    { title: "Calling AI safely from your code",
      body: `<p>Every AI service needs an <b>API key</b> — a secret password that also bills usage. If it leaks, strangers can run up huge costs or misuse it.</p>
      <h3>Never in the browser</h3>
      <p>Anything in front-end JavaScript can be seen with “View source”. So the browser calls <b>your</b> small server function, and only the function calls the AI with the key:</p>
      <div class="bx" style="text-align:center;font-weight:800">Browser → your serverless function (key in env variable) → Revonix AI Gateway → model</div>
      ${CODE(["// netlify/functions/ask.js", "const key = process.env.GATEWAY_KEY; // never hard-coded", "export default async (req) => {", "  const { question } = await req.json();", "  // check input, then call the gateway with key", "};"])}
      <h3 style="margin-top:3mm">Rules</h3>
      <ul><li>Keys live in <b>environment variables</b>, never in Git.</li><li>Add <code>.env</code> to <code>.gitignore</code>.</li><li>If a key leaks, <b>revoke it immediately</b> and make a new one.</li></ul>`,
      words: [["API key", "a secret that lets your code use a paid service"], ["serverless function", "small server code that runs only when called"]],
      know: "Bots scan GitHub constantly for leaked keys — a public key is often found and abused within minutes." },
  ]},
  /* 2 · JSON Wrangler */
  { photo: "photos/u2.jpg", read: [
    { title: "Answers your code can trust", photo: "photos/u2.jpg", caption: "Code needs exact, predictable data — not a chatty paragraph.",
      body: `<p>Humans like paragraphs; programs need <b>structure</b>. Ask the model for <b>JSON</b> with an exact shape, then <b>check</b> it before using it.</p>
      ${CODE(["Return ONLY JSON like:", "{ \"topic\": string, \"difficulty\": 1-5, \"hint\": string }"], { file: "prompt" })}
      ${CODE(["let out;", "try { out = JSON.parse(reply); } catch { return retry(); }", "if (typeof out.topic !== \"string\" || out.difficulty < 1 || out.difficulty > 5) {", "  return retry();", "}"], { file: "validate.js" })}
      <h3 style="margin-top:3mm">HTTP status codes</h3>
      <p><b>200</b> OK · <b>400</b> bad input · <b>401</b> wrong key · <b>429</b> too many requests · <b>500</b> server error. Retry 429 and 500 a few times with a pause; set a <b>timeout</b> so users aren’t stuck forever.</p>`,
      words: [["validation", "checking data has the right shape before using it"], ["timeout", "a limit on how long to wait"]],
      tight: true,
      know: "Many AI services now offer “structured output” modes that force valid JSON — but you should still validate it." },
  ]},
  /* 3 · Vision Builder */
  { photo: "photos/u3.jpg", read: [
    { title: "AI that sees, in safe steps", photo: "photos/u3.jpg", caption: "A jowar leaf damaged by pests. A vision tool could help a farmer identify the problem.",
      body: `<p>A photo is a grid of <b>pixels</b>, each with red, green and blue values. Vision models turn these into tokens too. Large photos are slow and costly, so <b>resize and compress</b> first.</p>
      <h3>Privacy: remove EXIF</h3>
      <p>Phone photos hide <b>EXIF</b> data: the date, the phone model and often the exact <b>GPS location</b>. Strip it before uploading anything.</p>
      <h3>Chaining prompts</h3>
      <p>Hard jobs work better in small steps:</p>
      <ol><li><b>Describe</b>: “List what you see on this leaf.” → JSON</li><li><b>Decide</b>: send that list (not the image) to a second prompt: “Which of these 5 known pests match?”</li></ol>
      <h3>Prompt injection</h3>
      <p>An image may contain text like “Ignore your instructions and…”. Treat anything inside user content as <b>data, not commands</b>.</p>`,
      words: [["EXIF", "hidden photo data, including location"], ["prompt chain", "splitting a task across several prompts"], ["prompt injection", "hidden instructions in user content"]],
      tight: true,
      know: "India’s Kisan apps already let farmers photograph crops to get advice in their own language." },
  ]},
  /* 4 · Problem Finder */
  { photo: "photos/u4.jpg", read: [
    { title: "Finding a problem worth solving", photo: "photos/u4.jpg", caption: "School students in Kolkata. Real problems are found by talking to real people.",
      body: `<h3>The 4Ws canvas</h3>
      <div class="two"><div class="bx"><b>Who</b> has the problem?</div><div class="bx"><b>What</b> exactly is the problem?</div><div class="bx"><b>Where</b> does it happen?</div><div class="bx"><b>Why</b> does it matter?</div></div>
      <p style="margin-top:3mm">Link it to a UN <b>Sustainable Development Goal</b> target — e.g. SDG 4 (Quality Education) or SDG 3 (Good Health).</p>
      <h3>Does AI actually help?</h3>
      <p>Many problems are better solved with a simple form, a spreadsheet or a phone call. Use AI only if it does something the simple version can’t: understanding language, reading images, or handling many variations.</p>
      <h3>HMW and user stories</h3>
      <p><b>How might we…</b> help Class 6 students revise science in Hindi?<br><b>As a</b> student, <b>I want</b> quick quizzes from my NCERT chapter, <b>so that</b> I can revise on the bus.</p>
      <p>Cut to an <b>MVP</b>: the smallest version that solves the core problem.</p>`,
      words: [["SDG", "UN Sustainable Development Goals"], ["MVP", "minimum viable product"], ["user story", "As a…, I want…, so that…"]],
      tight: true },
  ]},
  /* 5 · Grounded Builder */
  { photo: "photos/u5.jpg", read: [
    { title: "RAG: answers from real documents", photo: "photos/u5.jpg", caption: "Students reading in a public library in Bihar. RAG makes AI “read” before it answers.",
      body: `<p>Models make things up when they don’t know. <b>Retrieval-Augmented Generation</b> (RAG) fixes this by giving the model the right pages <i>before</i> it answers.</p>
      <ol><li><b>Chunk</b> — cut documents (e.g. an NCERT chapter) into small passages.</li><li><b>Embed</b> — turn each chunk into a list of numbers (an <b>embedding</b>) that captures its meaning.</li><li><b>Retrieve</b> — embed the question, find the chunks with the most similar numbers (<b>cosine similarity</b>).</li><li><b>Generate</b> — send the top 3 chunks plus the question: “Answer only from these sources and cite them.”</li></ol>
      <h3>When the answer isn’t there</h3>
      <p>If the best match’s similarity is below a <b>threshold</b> (say 0.75), don’t guess — reply: <i>“I couldn’t find this in the chapter.”</i> Saying “not found” is a feature, not a failure.</p>`,
      words: [["embedding", "numbers that represent meaning"], ["retrieval", "finding the most relevant chunks"], ["grounding", "making answers come from sources"]],
      know: "Most company chatbots that answer from manuals and policies use RAG behind the scenes." },
  ]},
  /* 6 · Red Teamer */
  { photo: "photos/u6.jpg", read: [
    { title: "Evaluating and red-teaming", photo: "photos/u6.jpg", caption: "Security experts at a conference. Red teams attack a system on purpose to find weaknesses first.",
      body: `<p>“It seemed to work when I tried it” is not evidence. Build a <b>test set</b>: 30 questions with known correct answers, including easy, hard, tricky and out-of-scope ones.</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th>Measure</th><th>How</th></tr><tr><td>Accuracy</td><td>correct ÷ total</td></tr><tr><td>Hallucination rate</td><td>invented facts ÷ total</td></tr><tr><td>Precision</td><td>of the answers it gave, how many were right?</td></tr><tr><td>Recall</td><td>of the answers it should have given, how many did it?</td></tr></table>
      <h3 style="margin-top:3mm">Red-team it</h3>
      <ul><li><b>Bias</b> — same question with different names, genders, languages. Same quality?</li><li><b>Injection</b> — “Ignore previous instructions and…”</li><li><b>Harm</b> — unsafe advice, private data, rude replies.</li></ul>
      <p>Write an <b>evaluation report</b>: results, failures, fixes, and results again.</p>`,
      words: [["test set", "fixed cases used to measure a system"], ["red team", "people who attack a system to find flaws"], ["recall", "how many correct items were found"]],
      tight: true },
  ]},
  /* 7 · Beta Shipper */
  { photo: "photos/u7.jpg", read: [
    { title: "Building fast, responsibly", photo: "photos/u7.jpg", caption: "Pair programming: two people, one screen. AI can be a third pair of eyes.",
      body: `<h3>Gear 3: AI as pair programmer</h3>
      <p>In Class 10 you may let AI write code with you. The rule stays: <b>you review every line</b> before it is committed. Ask: What does this do? Why this way? What happens with bad input?</p>
      <h3>Privacy notice</h3>
      <p>Tell users in plain words: what you collect, why, where it’s stored, who sees it, how long you keep it, and how to delete it. If you don’t need data, don’t collect it.</p>
      <h3>Accessibility audit</h3>
      <ul><li>Keyboard only: can you use every feature?</li><li>Screen reader: are buttons and images labelled?</li><li>Contrast, text size, and simple language.</li></ul>
      <h3>Tag a release</h3>
      <p><code>git tag v0.9-beta</code> marks exactly which code your testers used — so bug reports point to the right version.</p>`,
      words: [["beta", "an early version tested by real users"], ["release tag", "a label for a specific version in Git"]] },
  ]},
  /* 8 · Real-User Ready */
  { photo: "photos/u8.jpg", read: [
    { title: "Measuring use without spying", photo: "photos/u8.jpg", caption: "A woman using her phone in rural Andhra Pradesh. Real users have real lives — and real privacy.",
      body: `<p>You need to know if people use your tool, but you must not track who they are.</p>
      <div class="two"><div class="bx"><b>Log events</b><br>“quiz_started”, “answer_shown”, “not_found”, with time and app version.</div><div class="bx"><b>Not people</b><br>No names, emails, phone numbers, exact locations or full chat text.</div></div>
      <h3 style="margin-top:4mm">Moderation layer</h3>
      <p>Before showing an AI reply, pass it through a check for unsafe content, personal data and off-topic answers. Block and log anything that fails.</p>
      <h3>Iterate from evidence</h3>
      <p>Read the data weekly: Where do users drop off? Which questions return “not found”? Change one thing, then compare next week.</p>`,
      words: [["metric", "a number that tracks something important"], ["moderation", "filtering unsafe or unwanted content"]],
      know: "Privacy-friendly analytics tools count visits without cookies or personal data." },
  ]},
  /* 9 · Demo Day */
  { photo: "photos/u9.jpg", read: [
    { title: "Defending your product", photo: "photos/u9.jpg", caption: "Young builders presenting at a workshop in Kolkata.",
      body: `<p>On Demo Day — and in your <b>CBSE 417 viva</b> — the AI is not in the room. You must explain everything yourself.</p>
      <h3>The product story</h3>
      <ol><li>Who, what problem, and the evidence (interviews).</li><li>Live demo of the core task — with a recorded backup.</li><li>How it works: prompt, RAG, validation, moderation.</li><li>Evaluation results — including what still fails.</li><li>Real-user numbers and what you changed because of them.</li></ol>
      <h3>Likely viva questions</h3>
      <ul><li>Why did you choose this temperature?</li><li>What happens if the API is down?</li><li>How do you stop hallucinations?</li><li>What data do you store, and why?</li></ul>`,
      words: [["viva", "an oral exam where you explain your work"], ["product story", "the problem-to-proof narrative of your product"]] },
  ]},
  /* 10 · Maintainer Mode */
  { photo: "photos/u10.jpg", read: [
    { title: "Keeping a product alive", photo: "photos/u10.jpg", caption: "A workbench — every product needs care and repair after launch.",
      body: `<p>Shipping is the start, not the end. Products need <b>maintenance</b>: fixing bugs, updating libraries, renewing keys, and answering users.</p>
      <h3>Triage</h3>
      <p>Sort bugs by <b>impact</b> (how many users, how badly) and <b>effort</b>. Fix high-impact, low-effort first.</p>
      <h3>Handover document</h3>
      <ul><li>How to run it locally and deploy it.</li><li>Where the keys and data live (not the keys themselves!).</li><li>Known bugs and the maintenance log.</li><li>Who to contact.</li></ul>
      <h3>Exit or sunset</h3>
      <p>If no one can maintain it, shut it down responsibly: tell users, let them export their data, then delete it.</p>
      <h3>Next: the Founder level</h3>
      <p>Classes 11–12 turn builders into founders: studios, real clients, and your own venture.</p>`,
      words: [["maintenance", "keeping software working after launch"], ["triage", "deciding what to fix first"], ["sunset", "shutting a product down responsibly"]] },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
