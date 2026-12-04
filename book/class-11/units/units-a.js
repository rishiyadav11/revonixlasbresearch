/* Class 11 workbook (Studio Apprentice → Paid Freelancer, Founder level), Projects 1–6 (April to October). Follows curriculum/class-11-studio-apprentice. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`;

Object.assign(LA, {
  studio: `<path d="M10 88 V40 L50 14 L90 40 V88 Z"/><rect x="40" y="58" width="20" height="30"/><rect x="20" y="48" width="14" height="12"/><rect x="66" y="48" width="14" height="12"/>`,
  pr: `<circle cx="26" cy="20" r="8"/><circle cx="26" cy="80" r="8"/><circle cx="74" cy="80" r="8"/><path d="M26 28 V72 M74 72 V40 Q74 24 58 24 H44 M50 18 L44 24 L50 30"/>`,
  review: `<rect x="10" y="12" width="56" height="72" rx="3"/><path d="M20 28 H56 M20 40 H50 M20 52 H44"/><circle cx="68" cy="66" r="14"/><path d="M78 76 L90 88"/>`,
  handshake: `<path d="M8 44 L28 30 L44 36 L56 30 L92 44 M8 44 L30 66 Q36 72 42 66 L56 52 M44 72 Q50 78 56 72 L70 58 M58 80 Q64 84 70 78 L80 66 L92 44"/>`,
  estimate: `<rect x="16" y="10" width="68" height="80" rx="4"/><rect x="26" y="20" width="48" height="16" rx="2"/>${[48, 62, 76].map((y) => [30, 50, 70].map((x) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")).join("")}`,
  contract: `<path d="M22 10 H64 L80 26 V90 H22 Z"/><path d="M64 10 V26 H80"/><path d="M32 40 H70 M32 52 H70 M32 64 H54"/><path d="M34 80 Q42 70 48 80 T62 78"/>`,
  sprint: `<path d="M14 50 A36 36 0 1 1 30 80"/><path d="M14 66 L14 50 L30 50"/><path d="M50 30 V52 L64 60"/>`,
  qa: `<path d="M50 8 L86 22 V48 Q86 78 50 92 Q14 78 14 48 V22 Z"/><path d="M34 50 L46 62 L68 38"/>`,
  template: `<rect x="10" y="12" width="80" height="76" rx="3"/><path d="M10 28 H90"/><rect x="18" y="36" width="30" height="24" rx="2"/><path d="M56 38 H82 M56 48 H82 M56 58 H74 M18 70 H82 M18 78 H64"/>`,
  rocket: `<path d="M50 8 Q72 28 68 66 H32 Q28 28 50 8 Z"/><circle cx="50" cy="38" r="8"/><path d="M32 54 L18 72 L32 70 M68 54 L82 72 L68 70 M42 66 L50 90 L58 66"/>`,
  trophy: `<path d="M30 12 H70 V40 Q70 60 50 60 Q30 60 30 40 Z M30 20 H14 Q14 42 32 44 M70 20 H86 Q86 42 68 44 M50 60 V76 M34 88 H66 V76 H34 Z"/>`,
  board: `<rect x="6" y="12" width="88" height="76" rx="3"/><path d="M36 12 V88 M66 12 V88"/><rect x="12" y="22" width="18" height="12"/><rect x="12" y="40" width="18" height="12"/><rect x="42" y="22" width="18" height="12"/><rect x="72" y="22" width="18" height="12"/>`,
});

/* ======================= PROJECT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Studio Onboarding", question: "How does a professional studio work, and how do I work inside it safely?",
  art: ["studio", "pr", "review"], badge: "Studio Certified",
  badgeHow: "Pass the Studio certification task (issue → branch → PR → review → merge → preview deploy) and the agreement and safeguarding quiz.",
  learn: ["name the Studio roles", "follow the 13 Studio rules", "use a PR-based Git workflow", "review code kindly and specifically", "keep an honest hours log"] });

page({ sub: "Roles", title: "Who owns what?", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Write the role that owns each job.")}
  ${TABLE(["Job", "Role"], 8, 10, ["Merges code into main", "Keeps the board and hours log current", "Draws wireframes and the style tile", "Writes the UAT script", "Holds the hosting and domain logins", "Asks questions on a discovery call (with the Lead)", "Builds features and opens PRs", "Signs the client contract"])}
  ${Q(2, `Which jobs can never be done by a student? ${ANS(80)}`)}`,
  tip: "You will hold at least three different roles this year.",
  ans: "Studio Lead; PM; Designer; QA Lead; Studio Lead; Client Liaison; Developer; Revonix (via the Studio Lead). Q2 Merging to main, credentials/hosting, signing contracts, sign-off." });

page({ sub: "Studio rules", title: "Safe, legal, educational", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["I can quote a price to a client if they ask nicely.", "A contract signed by a minor is void in India, so Revonix signs.", "My total Studio time is capped at 6–8 hours a week.", "During my exam window my capacity is zero.", "I may DM a client from my own phone if it’s faster.", "Client data must never go into any AI tool.", "I can create a Fiverr account if I say I’m 18."])}
  ${Q(2, `A client messages you directly. What exactly do you reply? ${ANS(40)}`)}${LINES(1)}`,
  tip: "Every rule protects you, the client and Revonix.",
  ans: "F, T, T, T, F, T, F. Q2 ‘Thanks! I’ve added our Studio Lead so we can help you properly.’ Then tell the Lead." });

page({ sub: "Git workflow", title: "Issue to merge", role: "Developer",
  body: `${SEC("CHECK")}${Q(1, "Put the Studio workflow in order (1–7).")}
  ${ORDER([[null, "Studio Lead merges to main"], [null, "Pick an issue from the board"], [null, "Open a PR using the template"], [null, "Create branch feat/12-contact-form"], [null, "Reviewer requests changes; you fix"], [null, "Commit small, clear changes"], [null, "Check the preview deploy"]], 2)}
  ${Q(2, `Why name the branch with the issue number? ${ANS(70)}`)}`,
  tip: "Nobody pushes straight to main. Not even the Lead, ideally.",
  ans: "Issue 1, branch 2, commit 3, PR 4, preview 5, changes 6, merge 7 (preview and review may swap). Q2 Links the work to the issue so anyone can trace why it changed." });

page({ sub: "Pull requests", title: "Write a PR description", role: "Developer",
  body: `${SEC("BUILD")}${CODE(["## What does this PR do?", "?", "## How to check it", "1. ?", "2. ?", "## Screenshots (before / after)", "?", "## Checklist", "- [ ] Lighthouse a11y ≥ 90   - [ ] No secrets   - [ ] Closes #__"], { file: "PULL_REQUEST_TEMPLATE.md" })}
  ${Q(1, "Write it for: adding a working contact form to a bakery site.")}`,
  tip: "A reviewer should be able to check your PR in 5 minutes.",
  ans: "e.g. Adds contact form with name/email/message, validation and success message. Check: open /contact on preview, submit empty → errors, submit valid → thanks. Closes #12." });

page({ sub: "Merge conflicts", title: "Resolve the conflict", role: "Developer",
  body: `${SEC("BRIEF")}${CODE(["<h1>", "<<<<<<< HEAD", "  Fresh bread every morning", "=======", "  Baked fresh daily in Lucknow", ">>>>>>> feat/7-hero-copy", "</h1>"], { file: "index.html" })}
  ${SEC("CHECK")}${Q(1, `Which text is on main? ${ANS(50)}  On the branch? ${ANS(50)}`)}
  ${Q(2, "Write the resolved lines (choose or combine).")}${CODE(["?", "?", "?"])}
  ${Q(3, `Who decides when two copy edits clash? ${ANS(60)}`)}`,
  tip: "Delete all the <<<, === and >>> markers before you commit.",
  ans: "1 main: ‘Fresh bread every morning’; branch: ‘Baked fresh daily in Lucknow’. 2 e.g. <h1>Baked fresh every morning in Lucknow</h1>. 3 The client’s approved copy decides; ask the PM/Lead." });

page({ sub: "Code review", title: "Kind and specific", role: "Reviewer",
  body: `${SEC("CHECK")}${Q(1, "Rate each review comment: Helpful (H) or Not helpful (N). Rewrite one N.")}
  ${TABLE(["Comment", "H / N"], 6, 10, ["This is bad.", "Line 14: the image has no alt text, so screen readers skip it. Add a short description?", "Why would you do it like this??", "Nice use of CSS grid here, very clean.", "Can we move this colour to a variable so the theme stays consistent?", "Just rewrite it."])}
  ${Q(2, "Rewrite:")}${LINES(2)}`,
  tip: "Comment on the code, not the coder. Say why, suggest how.",
  ans: "N, H, N, H, H, N. Rewrite e.g. ‘This function is long. Could we split the validation into its own function?’" });

page({ sub: "Definition of Done", title: "When is it really done?", role: "QA",
  body: `${SEC("CHECK")}${Q(1, "Tick what belongs in the Studio Definition of Done.")}
  ${ORDER([[null, "PR reviewed and approved"], [null, "It works on my laptop"], [null, "Lighthouse accessibility ≥ 90"], [null, "Tested on the shared Android phone"], [null, "No secrets or client data in the repo"], [null, "I’m bored of it"], [null, "Preview deploy checked"], [null, "Board card moved and hours logged"]], 2)}`,
  tip: "‘Done’ means done for the client, not for you.",
  ans: "Tick 1, 3, 4, 5, 7, 8." });

page({ sub: "Hours log", title: "Log honestly", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Date", "Task (issue #)", "Start", "End", "Hours"], 7, 10)}
  ${Q(1, `This week’s total: ${ANS(20)}  Within the cap? ${OPTS(["Yes", "No, tell my Lead"], 2)}`)}`,
  tip: "No Studio work after 9 pm, in school hours, or in exam windows.",
  ans: "Open answers." });

page({ sub: "DPDP", title: "Consent and data", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Which needs separate parental consent? Tick.")}
  ${ORDER([[null, "Your photo on the Revonix website"], [null, "Your name on a public case study"], [null, "Attending a Studio session"], [null, "Entering a competition"], [null, "Your full name on your portfolio"], [null, "Using test data in a client build"]], 2)}
  ${Q(2, `Why do students use only test data on client projects? ${ANS(70)}`)}`,
  tip: "Under DPDP every student is a ‘child’, so consent is separate and opt-in.",
  ans: "Consent needed: 1, 2, 4, 5. (Attending is covered by enrolment; test data needs no consent.) Q2 So no student ever handles real customers’ personal data; Revonix is the processor." });

/* ======================= PROJECT 2 · MAY ======================= */
unit({ tab: "May", month: "May bootcamp", title: "Template Smith", question: "What would a Studio team need on the shelf so every client site starts fast, accessible and safe?",
  art: ["template", "qa", "pr"], badge: "Template Smith",
  badgeHow: "A Studio starter template that deploys from a clean clone, with 3 content types, Lighthouse 90+ and a README a teammate can follow.",
  learn: ["set up a reusable site stack", "separate content from layout", "audit accessibility and speed", "honour open-source licences", "write a handover README"] });

page({ sub: "Why templates", title: "Time saved by reuse", role: "PM",
  body: `${SEC("BRIEF")}${EX("Without a template, setting up a client site takes about <b>6 hours</b>. With the Studio template it takes <b>45 minutes</b>.")}
  ${SEC("CHECK")}${TABLE(["Question", "Working", "Answer"], 3, 13, ["Hours saved per project", "Studio does 12 projects a year: hours saved", "At ₹400 per Studio hour, value saved (₹)"])}
  ${Q(1, `Besides time, name two benefits of a shared template. ${ANS(60)}`)}`,
  tip: "This is CBSE 066 business arithmetic: reuse as operating capital.",
  ans: "5.25 h; 63 h; ₹25,200. Q1 Consistent quality, accessibility built in, fewer bugs, easier handover." });

page({ sub: "Content model", title: "Content apart from layout", role: "Developer",
  body: `${SEC("BRIEF")}${CODE(["---", "title: Weekend Special", "price: 180", "image: /img/kulcha.jpg", "available: true", "---", "Soft kulcha with chole, every Saturday."], { file: "content/menu/kulcha.md" })}
  ${SEC("CHECK")}${Q(1, `What is the part between the --- lines called? ${ANS(50)}`)}
  ${Q(2, "Design two more content types for a small business site.")}${TABLE(["Content type", "Fields"], 2, 14)}
  ${Q(3, `Why does a client need content separate from layout? ${ANS(70)}`)}`,
  tip: "A good content model means the client never touches your code.",
  ans: "1 Front matter. 2 e.g. Testimonial (name, quote, date, consent); Event (title, date, place, image). 3 They can update text and prices safely without breaking the design." });

page({ sub: "Accessibility", title: "Accessibility defaults", role: "QA",
  body: `${SEC("CHECK")}${Q(1, "What should the template do by default? Fill in.")}
  ${TABLE(["Item", "Default in the template"], 6, 11, ["html lang", "Skip link", "Heading order", "Focus style", "Image alt", "Colour tokens"])}`,
  tip: "Defaults protect every future project, even rushed ones.",
  ans: "lang=\"en\" (or client language); ‘Skip to content’ link; one h1, then h2/h3 in order; visible :focus-visible outline; alt required in content model (empty for decorative); tokens that pass 4.5:1." });

page({ sub: "Lighthouse", title: "Median of three", role: "QA",
  body: `${SEC("BRIEF")}${TABLE(["Run", "Performance", "Accessibility", "SEO"], 3, 10, ["1", "2", "3"]).replace("<td>1</td><td></td><td></td><td></td>", "<td>1</td><td>78</td><td>94</td><td>92</td>").replace("<td>2</td><td></td><td></td><td></td>", "<td>2</td><td>91</td><td>94</td><td>92</td>").replace("<td>3</td><td></td><td></td><td></td>", "<td>3</td><td>84</td><td>94</td><td>92</td>")}
  ${SEC("CHECK")}${Q(1, `Median performance score: ${ANS(20)}  Does it pass the ≥85 bar? ${ANS(30)}`)}
  ${Q(2, `Why use the median, not the best run? ${ANS(70)}`)}
  ${Q(3, `Two fixes that usually raise performance: ${ANS(70)}`)}`,
  tip: "Incognito window, mobile profile, three runs.",
  ans: "1 84; no (just below 85). 2 Scores swing; the median is honest and repeatable. 3 Compress/resize images (WebP, width), load fewer fonts / font-display: swap, lazy-load images." });

page({ sub: "Licences", title: "Reuse without copying wrongly", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Can it go in the Studio template? Yes, No, or Yes with credit.")}
  ${TABLE(["Item", "Answer"], 6, 11, ["An MIT-licensed JS library", "A paid theme a friend shared", "A photo from Unsplash", "Icons from a free set (Apache 2.0)", "A logo found on Google Images", "Demo data copied from a real client"])}`,
  tip: "Credit sources in the README. When unsure, ask the Studio Lead.",
  ans: "Yes with credit (keep licence); No; Yes (credit is good practice); Yes with credit; No; No (never real client data)." });

page({ sub: "Env vars", title: "No secrets in the template", role: "Developer",
  body: `${SEC("BRIEF")}${CODE(["# .env.example  (committed)", "FORM_ENDPOINT=", "MAP_API_KEY=", "", "# .env  (NOT committed, listed in .gitignore)"], { file: ".env.example" })}
  ${SEC("CHECK")}${Q(1, `Why commit ${T(".env.example")} but not ${T(".env")}? ${ANS(60)}`)}${LINES(1)}
  ${Q(2, `Who sets the real values for a client site? ${ANS(60)}`)}`,
  tip: "Credentials are always the Studio Lead’s job.",
  ans: "1 The example shows which variables are needed; the real file holds secrets. 2 The Studio Lead, in the hosting dashboard." });

page({ sub: "README", title: "15-minute start", role: "Developer",
  body: `${SEC("BUILD")}${CODE(["# Revonix Studio Starter", "## Quick start", "1. ?", "2. ?", "3. ?", "## Content types", "?", "## Before handover checklist", "?", "## Credits and licences", "?"], { file: "README.md" })}`,
  tip: "Test it: a teammate follows your README from a clean clone.", time: 30,
  ans: "Open answers." });

page({ sub: "Peer test", title: "Clean-clone test", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["Step", "Worked?", "Time", "Where stuck"], 6, 11, ["Clone repo", "Install", "Run locally", "Add a content item", "Preview deploy", "Lighthouse check"])}
  ${Q(1, `Total minutes: ${ANS(20)}  Under 15? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Every ‘where stuck’ becomes a README fix.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Bootcamp retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next project"], 4, 14)}
  ${Q(1, "The default I’m proudest of adding:")}${LINES(2)}`,
  tip: "No client contact in May. All of this is internal work.",
  ans: "Open answers." });

/* ======================= PROJECT 3 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Client Craft", question: "How do I turn a client’s fuzzy wish into a clear scope, estimate and proposal?",
  art: ["handshake", "estimate", "contract"], badge: "Client Ready",
  badgeHow: "A mock proposal and padded estimate rated Proficient, plus a role-played discovery call. Shadow a live Studio project.",
  learn: ["run a discovery call", "write scope in and out", "estimate with a work breakdown", "price within Studio bands", "write a proposal and status update"] });

page({ sub: "Discovery", title: "Discovery questions", role: "Client Liaison",
  body: `${SEC("CHECK")}${Q(1, "Sort into Goal, Users, Content, Constraints or Success.")}
  ${TABLE(["Question", "Type"], 7, 10, ["What should a visitor do after visiting the site?", "Who are your main customers?", "Who will write the text and send photos?", "Is there a launch date we must hit?", "How will you know the site is working for you?", "Do you already have a domain?", "Which sites do you like, and why?"])}
  ${Q(2, "Write one more ‘success’ question.")}${LINES(1)}`,
  tip: "Ask about goals first, features last.",
  ans: "Goal, Users, Content, Constraints, Success, Constraints, Goal/Users (preference). Q2 e.g. ‘How many enquiries a week would make this worth it?’" });

page({ sub: "Listening", title: "Notes into needs", role: "Client Liaison",
  body: `${SEC("BRIEF")}${EX("Client (bakery owner): <i>“People keep calling to ask if we’re open on Sunday. I want something modern, like Instagram. My nephew posts our photos. Maybe online orders later.”</i>")}
  ${SEC("CHECK")}${TABLE(["What they said", "Real need", "In scope now?"], 4, 12, ["Calls about Sunday hours", "Modern, like Instagram", "Nephew posts photos", "Online orders later"])}`,
  tip: "‘Later’ almost always means ‘out of scope for now’.",
  ans: "Hours clearly shown + Google profile, yes; clean visual design with photos, yes; easy photo/content updates (or Instagram embed), yes; payments/orders, no (out of scope; Studio doesn’t do payments)." });

page({ sub: "Scope", title: "In and out", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["In scope (v1)", "Out of scope (and why)"], 6, 11)}
  ${Q(1, `Write one ‘assumption’ the scope depends on: ${ANS(40)}`)}${LINES(1)}`,
  tip: "A clear ‘out’ list prevents most client arguments.",
  ans: "Open answers. A good assumption: ‘Client sends final text and 10 photos by 5 Aug.’" });

page({ sub: "Estimate", title: "Work breakdown", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Task", "Best case (h)", "Likely (h)", "Worst (h)"], 7, 10, ["Discovery + wireframes", "Design style tile", "Build 4 pages", "Contact form", "Content entry", "QA + fixes", "Handover"])}
  ${Q(1, `PERT estimate per task = (best + 4 × likely + worst) ÷ 6. Total: ${ANS(20)} h`)}
  ${Q(2, `Add 20% padding. Final estimate: ${ANS(20)} h`)}`,
  tip: "Under-promise, over-deliver, write it down.", time: 30,
  ans: "Open answers. Check PERT arithmetic and padding." });

page({ sub: "Pricing", title: "Price within the band", role: "PM",
  body: `${SEC("BRIEF")}${TABLE(["Project type", "Studio band (₹)"], 3, 10, ["Brochure site (4–6 pages)", "Small web app", "FAQ bot"]).replace("<td>Brochure site (4–6 pages)</td><td></td>", "<td>Brochure site (4–6 pages)</td><td>15,000 – 30,000</td>").replace("<td>Small web app</td><td></td>", "<td>Small web app</td><td>30,000 – 60,000</td>").replace("<td>FAQ bot</td><td></td>", "<td>FAQ bot</td><td>20,000 – 40,000</td>")}
  ${SEC("CHECK")}${Q(1, `Estimate is 48 h. At ₹500 an hour, the price is: ${ANS(30)}`)}
  ${Q(2, `Is it inside the brochure band? ${ANS(30)} What would you cut or explain? ${ANS(40)}`)}
  ${Q(3, `Who sends the final price to the client? ${ANS(50)}`)}`,
  tip: "These bands are illustrative. Revonix sets the real ones each year.",
  ans: "1 ₹24,000. 2 Yes, inside 15,000–30,000. 3 Revonix, through the Studio Lead. Students never quote." });

page({ sub: "Proposal", title: "One-page proposal", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Section", "Draft"], 6, 15, ["Your goal (in their words)", "What we’ll build", "Not included", "Timeline (with exam blackout)", "What we need from you", "Investment (from Revonix)"])}`,
  tip: "Write for a busy shop owner, not a developer.",
  ans: "Open answers." });

page({ sub: "Status update", title: "Friday update", role: "PM",
  body: `${SEC("CHECK")}${Q(1, "Which update is better? Circle A or B.")}
  ${OPTS(["A: Worked on stuff. Some bugs. Will continue.", "B: Done: home and menu pages on preview (link). Next: contact form by Wed. Need from you: Sunday hours. Risk: none."], 1)}
  ${Q(2, "Write this week’s update in the B format.")}${LINES(4)}`,
  tip: "Done · Next · Need · Risk. Every Friday. The Lead approves before sending.",
  ans: "Q1 B." });

page({ sub: "Shadowing", title: "Shadow log", role: "Apprentice",
  body: `${SEC("REFLECT")}${TABLE(["Date", "What the team did", "What I learnt", "Question to ask"], 5, 14)}`,
  tip: "Shadow quietly on calls. Write questions down; ask after.",
  ans: "Open answers." });

page({ sub: "Role-play", title: "Mock discovery call", role: "Client Liaison",
  body: `${SEC("REFLECT")}${TABLE(["Skill", "1", "2", "3", "4"], 5, 10, ["Opened warmly, set the agenda", "Asked open questions", "Summarised back", "Didn’t promise features or prices", "Agreed next steps"])}
  ${Q(1, "Peer feedback: one glow, one grow.")}${LINES(2)}`,
  tip: "Practise saying: ‘Great idea. Let me note it and our Lead will confirm what’s possible.’",
  ans: "Open answers." });

/* ======================= PROJECT 4 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "Discovery Pro", question: "How does a team turn a real client’s needs into an agreed scope and wireframes?",
  art: ["handshake", "board", "template"], badge: "Discovery Pro",
  badgeHow: "Contribute to a real discovery call, a Lead-approved scope (Revonix-contracted) and client-reviewed wireframes.",
  learn: ["write a team charter", "prepare and run a real discovery call", "plan sitemap and IA", "wireframe for content", "handle client feedback"] });

page({ sub: "Charter", title: "Team charter", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Item", "We agree"], 7, 12, ["Roles this project", "Meeting times", "How we decide", "Response time to teammates", "Exam blackout dates", "How we split contribution", "If someone is overloaded"])}
  ${Q(1, "Signatures (first names):")}${LINES(1)}`,
  tip: "The charter is how the honorarium split is decided later. Write it fairly.", time: 30,
  ans: "Open answers." });

page({ sub: "Call prep", title: "Prepare the real call", role: "Client Liaison",
  body: `${SEC("BUILD")}${Q(1, "Agenda (30 minutes):")}${TABLE(["Minutes", "Item", "Who leads"], 5, 11, ["0–3", "3–15", "15–22", "22–27", "27–30"])}
  ${Q(2, "My three questions (approved by the Lead):")}${LINES(3)}`,
  tip: "The Studio Lead is on every call. You lead your part.",
  ans: "Open answers." });

page({ sub: "Call notes", title: "Notes during the call", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Topic", "Client said", "Decision / action", "Owner"], 7, 12)}`,
  tip: "Send the summary (via the Lead) within 24 hours.",
  ans: "Open answers." });

page({ sub: "IA", title: "Sitemap", role: "Designer",
  body: `${SEC("BUILD")}${Q(1, "Draw the sitemap for your client’s site.")}${DRAW(70)}
  ${Q(2, `The one action every page should lead to: ${ANS(60)}`)}`,
  tip: "Most small-business sites need 4–6 pages, not 15.",
  ans: "Open answers." });

page({ sub: "Wireframes", title: "Content-first wireframe", role: "Designer",
  body: `${SEC("BUILD")}<div style="display:flex;gap:8mm;align-items:flex-start">${PHONE("", "Home · mobile")}<div style="flex:1">${DRAW(66, "Home · desktop")}</div></div>
  ${Q(1, `Real content I still need from the client: ${ANS(50)}`)}`,
  tip: "Design with the client’s real text whenever possible, not lorem ipsum.",
  ans: "Open answers." });

page({ sub: "Feedback", title: "Sort client feedback", role: "PM",
  body: `${SEC("CHECK")}${Q(1, "Label: Fix now, Discuss, or Change request (out of scope).")}
  ${TABLE(["Feedback", "Label"], 6, 10, ["Phone number is wrong", "Can the logo be bigger?", "Add an online shop", "I don’t like the green", "Add a Hindi version of every page", "Menu prices are out of date"])}`,
  tip: "Change requests go to the Lead, who may update the SOW.",
  ans: "Fix now; Discuss (or fix); Change request; Discuss; Change request; Fix now." });

page({ sub: "Scope sign-off", title: "Read the SOW", role: "Everyone",
  body: `${SEC("BRIEF")}${EX("SOW extract: <i>“Deliverables: 5-page responsive site, contact form, Google Business link. Client provides content by 20 Aug. Two rounds of design revisions. Launch target: 15 Nov. Revonix will not provide payment processing or 24×7 support.”</i>")}
  ${SEC("CHECK")}${Q(1, `How many revision rounds? ${ANS(20)}  Client content deadline? ${ANS(40)}`)}
  ${Q(2, `Client asks for a third redesign. What do you do? ${ANS(60)}`)}${LINES(1)}
  ${Q(3, `Who signed this SOW? ${ANS(60)}`)}`,
  tip: "The SOW protects both sides. Read it before you build.",
  ans: "1 Two; 20 Aug. 2 Tell the Lead; it’s a change request that may need a new estimate. 3 Revonix and the client (not students)." });

page({ sub: "Board", title: "Set up the board", role: "PM",
  body: `${SEC("BUILD")}<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${["Backlog", "This sprint", "In review", "Done"].map((c) => DRAW(80, c)).join("")}</div>`,
  tip: "Each card: one issue, one owner, a size (S/M/L).",
  ans: "Open answers." });

page({ sub: "Retro", title: "Project 4 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next project"], 3, 14)}
  ${Q(1, "Something the client said that changed our plan:")}${LINES(2)}`,
  tip: "Discovery done well saves weeks of rework.",
  ans: "Open answers." });

/* ======================= PROJECT 5 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September (light)", title: "Sprint Keeper", question: "How do we keep promises to a client while protecting exams and hours?",
  art: ["sprint", "contract", "board"], badge: "Sprint Keeper",
  badgeHow: "Deliver your committed sprint work within the hours cap and exam plan, and pass the contracts and IP quiz.",
  learn: ["plan a sprint around exams", "work async with clear handoffs", "explain contracts and minors", "explain IP assignment", "compare estimate with actual"] });

page({ sub: "Capacity", title: "Plan around exams", role: "PM",
  body: `${SEC("BRIEF")}${TABLE(["Member", "Week 1", "Week 2", "Week 3"], 4, 10, ["Asha", "Kabir", "Meera", "Dev"]).replace("<td>Asha</td><td></td><td></td><td></td>", "<td>Asha</td><td>4 h</td><td>0 (exams)</td><td>4 h</td>").replace("<td>Kabir</td><td></td><td></td><td></td>", "<td>Kabir</td><td>4 h</td><td>4 h</td><td>0 (exams)</td>").replace("<td>Meera</td><td></td><td></td><td></td>", "<td>Meera</td><td>0 (exams)</td><td>4 h</td><td>4 h</td>").replace("<td>Dev</td><td></td><td></td><td></td>", "<td>Dev</td><td>4 h</td><td>0 (exams)</td><td>0 (exams)</td>")}
  ${SEC("CHECK")}${Q(1, `Team hours in Week 2: ${ANS(20)}  Total for 3 weeks: ${ANS(20)}`)}
  ${Q(2, `The work left is 40 h. What do you tell the Lead? ${ANS(60)}`)}${LINES(1)}`,
  tip: "Exam capacity is zero. Never ‘just a little’.",
  ans: "1 8 h; 32 h. 2 We can deliver 32 h of work; we need to cut 8 h of scope or move the date. Raise it now, not at the deadline." });

page({ sub: "Async", title: "Async handoff note", role: "Developer",
  body: `${SEC("BUILD")}${CODE(["Handoff · issue #__", "Done: ?", "Not done: ?", "How to continue: ?", "Branch / preview link: ?", "Blockers: ?"], { file: "handoff.md" })}`,
  tip: "Write it so a teammate can pick up your work with zero questions.",
  ans: "Open answers." });

page({ sub: "Contracts", title: "Why Revonix signs", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Under the Indian Contract Act s.11, a minor can’t make a binding contract.", "Mohori Bibee v. Dharmodas Ghose (1903) is the classic case on minors’ contracts.", "The MSA sets general terms; the SOW sets one project’s details.", "A WhatsApp ‘OK’ from a student counts as a contract.", "Revonix carries warranty and liability, not the student."])}
  ${Q(2, `Match: MSA, SOW, Student Participation Agreement. Which one did your parent sign? ${ANS(50)}`)}`,
  tip: "You don’t need to be a lawyer. You need to know who signs and why.",
  ans: "T, T, T, F, T. Q2 The Student Participation Agreement (three-way)." });

page({ sub: "IP", title: "Who owns the code?", role: "Everyone",
  body: `${SEC("BRIEF")}${FC(["Student writes code", "Assigns copyright to Revonix (in writing)", "Client pays in full", "Revonix assigns to client", "Student keeps portfolio rights + credit"])}
  ${SEC("CHECK")}${Q(1, `Before the client pays, who owns the code? ${ANS(40)}`)}
  ${Q(2, `Can you show the client’s admin dashboard in your portfolio? ${ANS(60)}`)}
  ${Q(3, `What must an assignment state under Copyright Act s.19? ${ANS(60)}`)}`,
  tip: "Portfolio rights cover screenshots, a link and a case study, with client consent.",
  ans: "1 Revonix. 2 No, it’s confidential material; show public pages only, with consent. 3 The rights assigned, their duration and territory (in writing)." });

page({ sub: "Estimate vs actual", title: "How good was our guess?", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Task", "Estimate (h)", "Actual (h)", "Difference", "Why"], 6, 11)}
  ${Q(1, `Accuracy = estimate ÷ actual × 100 = ${ANS(20)} %`)}
  ${Q(2, "One change to how we estimate next time:")}${LINES(1)}`,
  tip: "Teams that track this get much better at estimating within a year.",
  ans: "Open answers." });

page({ sub: "Sprint demo", title: "Sprint demo script", role: "Developer",
  body: `${SEC("BUILD")}${TABLE(["Minute", "Show", "Say"], 4, 14, ["0–1", "1–3", "3–4", "4–5"])}
  ${Q(1, `Question we want the client to answer: ${ANS(60)}`)}`,
  tip: "Demo working software on the preview link, not slides.",
  ans: "Open answers." });

page({ sub: "Blockers", title: "Raise it early", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "What should you do? Write the action.")}
  ${TABLE(["Situation", "Action"], 4, 14, ["Client hasn’t sent photos and build is waiting", "You’re 2 hours over the weekly cap", "A teammate stopped replying for 5 days", "You found the client’s password in a shared doc"])}`,
  tip: "Bad news early is a gift. Bad news late is a crisis.",
  ans: "Tell PM/Lead; Lead follows up with client; use placeholders. Stop and tell the Lead. Check kindly, then tell the PM/Lead. Don’t use it; tell the Lead at once so it can be changed." });

page({ sub: "Quiz practice", title: "Contracts and IP check", role: "Everyone", gear: "Gear 1 · No AI",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["void", "SOW", "assigns", "portfolio rights", "Studio Lead"], ["A contract signed by a minor is ___ in India.", "A single project’s deliverables and dates are in the ___.", "On full payment, Revonix ___ copyright to the client.", "Students keep ___ to show their work, with consent.", "Credentials and deploys are owned by the ___."])}`,
  tip: "This page matches the style of the badge quiz.",
  ans: "void, SOW, assigns, portfolio rights, Studio Lead." });

page({ sub: "Retro", title: "Project 5 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Hours this month: ${ANS(20)}  Ever over the cap? ${OPTS(["No", "Yes, and I told the Lead"], 2)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next project"], 3, 14)}`,
  tip: "Protecting your exams is part of being professional.",
  ans: "Open answers." });

/* ======================= PROJECT 6 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October", title: "QA Guardian", question: "Is our build good enough to show the client, and can we prove it?",
  art: ["qa", "review", "trophy"], badge: "QA Guardian",
  badgeHow: "A QA report and bug fixes that pass the client demo, plus a submitted competition entry.",
  learn: ["write test cases", "file clear bug reports", "test on real devices", "run a client demo", "enter a competition honestly"] });

page({ sub: "Test cases", title: "Write test cases", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["ID", "Steps", "Expected", "Result"], 6, 13, ["TC1", "TC2", "TC3", "TC4", "TC5", "TC6"])}`,
  tip: "Include the unhappy path: empty form, wrong email, slow network.",
  ans: "Open answers." });

page({ sub: "Bug reports", title: "A bug report anyone can use", role: "QA",
  body: `${SEC("CHECK")}${Q(1, "What’s missing from: ‘Form broken pls fix’?")}${LINES(2)}
  ${Q(2, "Rewrite it as a full bug report.")}${CODE(["Title: ?", "Steps: 1. ?  2. ?", "Expected: ?", "Actual: ?", "Device / browser: ?", "Severity: ?"], { file: "issue" })}`,
  tip: "Steps, expected, actual, device. Screenshots help.",
  ans: "Q1 Steps, expected vs actual, device/browser, severity, screenshot. Q2 e.g. ‘Contact form: submit does nothing on iPhone Safari’, steps, etc." });

page({ sub: "Severity", title: "Triage the bugs", role: "QA",
  body: `${SEC("CHECK")}${Q(1, "Severity: Critical, Major, Minor or Cosmetic.")}
  ${TABLE(["Bug", "Severity"], 6, 10, ["Site doesn’t load on mobile data", "Contact form sends but shows no message", "Footer year says 2025", "Menu overlaps logo on small phones", "Phone number link dials the wrong number", "Button colour 1 shade off the style tile"])}`,
  tip: "Critical and Major must be fixed before the client demo.",
  ans: "Critical; Major; Minor; Major; Critical; Cosmetic." });

page({ sub: "Devices", title: "Real-device matrix", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["Device", "Home", "Menu", "Contact", "Lighthouse", "Notes"], 5, 12, ["Shared Android (Chrome)", "iPhone (Safari)", "Laptop (Chrome)", "Laptop (Firefox)", "Slow 3G profile"])}`,
  tip: "Most of the client’s customers will visit on a budget Android phone.",
  ans: "Open answers." });

page({ sub: "QA report", title: "QA summary", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["Item", "Value"], 7, 11, ["Test cases run", "Passed", "Bugs found (C / M / m / c)", "Bugs fixed", "Lighthouse (P / A / SEO)", "Known issues at demo", "Ready for client demo?"])}`,
  tip: "Report honestly. The Lead decides go / no-go.",
  ans: "Open answers." });

page({ sub: "Client demo", title: "Demo run-sheet", role: "Client Liaison",
  body: `${SEC("BUILD")}${TABLE(["Minute", "Who", "What"], 6, 12, ["0–2", "2–8", "8–12", "12–20", "20–25", "25–30"])}
  ${Q(1, `Feedback form we will send (via the Lead): ${ANS(60)}`)}`,
  tip: "Show the real preview link. Have the QA report ready.",
  ans: "Open answers." });

page({ sub: "Competitions", title: "Choose an entry", role: "Team",
  body: `${SEC("BUILD")}${TABLE(["", "SBI Youth Ideathon", "ATL Marathon", "Conrad Challenge"], 4, 12, ["Fits our idea?", "Deadline", "What they ask for", "Cost / approval"])}
  ${Q(1, `Our choice and why: ${ANS(50)}`)}${LINES(1)}`,
  tip: "Check each competition’s official site every cycle. Rules change.",
  ans: "Open answers." });

page({ sub: "Honest entries", title: "No overclaims", role: "Team",
  body: `${SEC("CHECK")}${Q(1, "OK or overclaim? Rewrite each overclaim.")}
  ${TABLE(["Claim", "OK / Over", "Honest version"], 4, 13, ["Our app will help millions of students.", "12 of 15 classmates we interviewed said they miss circulars.", "Used by the biggest school in Lucknow.", "Our prototype was tested with 5 users."])}`,
  tip: "Judges trust honest small numbers more than big guesses.",
  ans: "Over → ‘could help students in schools like ours’; OK; Over unless true and permitted → ‘piloted with one school club’; OK." });

page({ sub: "Retro", title: "Project 6 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Client demo result: ${OPTS(["Go", "Go with fixes", "Not yet"], 3)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next project"], 3, 14)}`,
  tip: "Next month you ship it and hand it over.",
  ans: "Open answers." });
