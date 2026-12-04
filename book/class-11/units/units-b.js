/* Class 11 workbook, Projects 7–11 (November to March). */

Object.assign(LA, {
  interview: `<path d="M10 20 H56 V50 H28 L18 60 V50 H10 Z"/><path d="M44 58 H90 V86 H82 V96 L72 86 H44 Z"/><path d="M20 32 H46 M20 40 H38 M54 70 H80"/>`,
  canvas: `<rect x="6" y="14" width="88" height="72" rx="2"/><path d="M24 14 V64 M42 14 V64 M58 14 V64 M76 14 V64 M6 64 H94 M50 64 V86 M24 40 H42 M58 40 H76"/>`,
  funnel: `<path d="M8 14 H92 L60 50 V84 L40 92 V50 Z"/>`,
  deck: `<rect x="10" y="16" width="80" height="54" rx="3"/><path d="M50 70 V86 M34 88 H66"/><path d="M22 58 L38 40 L50 50 L66 30 L78 38"/>`,
  ocean: `<path d="M6 40 Q20 28 34 40 T62 40 T94 40 M6 60 Q20 48 34 60 T62 60 T94 60 M6 80 Q20 68 34 80 T62 80 T94 80"/><path d="M60 26 L72 10 L76 26"/>`,
  portfolio: `<rect x="10" y="26" width="80" height="60" rx="4"/><path d="M36 26 V16 H64 V26 M10 50 H90"/><rect x="44" y="44" width="12" height="12" rx="2"/>`,
  team: `<circle cx="30" cy="34" r="11"/><circle cx="70" cy="34" r="11"/><circle cx="50" cy="26" r="11"/><path d="M8 82 Q8 56 30 56 Q40 56 46 62 M92 82 Q92 56 70 56 Q60 56 54 62 M28 90 Q28 50 50 50 Q72 50 72 90"/>`,
});

/* ======================= PROJECT 7 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Shipped & Handed Over", question: "How do we launch safely, hand over cleanly, and tell the story of what we built?",
  art: ["rocket", "contract", "portfolio"], badge: "Shipped & Handed Over",
  badgeHow: "A launched project, a handover pack the client can use, a testimonial request and case study #1. Client sign-off earns Revonix Studio Verified.",
  learn: ["run a launch checklist", "run UAT with the client", "write a handover pack", "ask for a testimonial ethically", "write a case study"] });

page({ sub: "Launch", title: "Launch checklist", role: "QA",
  body: `${SEC("CHECK")}${Q(1, "Tick when done. Write who owns each item.")}
  ${TABLE(["Item", "Owner", "✓"], 9, 9, ["All Critical/Major bugs closed", "Final content approved by client", "Domain connected (Studio Lead)", "HTTPS working", "Contact form goes to the client’s inbox", "Privacy notice + consent on forms", "404 page", "Analytics (privacy-friendly) or none", "Backup / repo tagged v1.0"])}`,
  tip: "Domains, DNS and hosting are always done by the Studio Lead.",
  ans: "Open. Domain/HTTPS: Studio Lead." });

page({ sub: "UAT", title: "User acceptance test", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["Task the client does", "Passed?", "Client comment"], 6, 13, ["Find opening hours on a phone", "Send a test enquiry", "Update a menu price", "Add a new photo", "Open the site on their own phone", "Read the privacy notice"])}`,
  tip: "In UAT the client drives. You watch and take notes.",
  ans: "Open answers." });

page({ sub: "Handover", title: "Handover pack", role: "PM",
  body: `${SEC("BUILD")}${CODE(["# Handover: ___", "Live site: ?", "How to edit content (with screenshots): ?", "Who to contact for help: Revonix Studio (alias)", "What’s included / warranty period: ?", "Accounts and owners (no passwords here): ?", "Known issues: ?"], { file: "HANDOVER.md" })}`,
  tip: "Never put passwords in a handover doc. The Lead transfers access separately.", time: 30,
  ans: "Open answers." });

page({ sub: "Training", title: "Train the client", role: "Client Liaison",
  body: `${SEC("BUILD")}${Q(1, "Plan a 15-minute training call (Lead present).")}
  ${TABLE(["Minute", "I show", "Client tries"], 4, 13, ["0–3", "3–8", "8–13", "13–15"])}
  ${Q(2, `The one task the client must be able to do alone: ${ANS(60)}`)}`,
  tip: "Teach, then let them do it. Don’t take the mouse.",
  ans: "Open answers." });

page({ sub: "Testimonial", title: "Ask honestly", role: "PM",
  body: `${SEC("CHECK")}${Q(1, "OK or not OK?")}
  ${TF(["Asking the client, through the Lead, for a short quote about working with us.", "Writing the testimonial ourselves and asking them to approve it.", "Using their quote only after written consent.", "Editing their words to sound better.", "Showing the client’s first name and business, with consent."])}
  ${Q(2, "Draft the request message (for the Lead to send).")}${LINES(3)}`,
  tip: "Fake or edited testimonials break trust and consumer rules.",
  ans: "OK, Not OK, OK, Not OK (only trim with approval), OK." });

page({ sub: "Case study", title: "Case study #1", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["Section", "Draft (2–3 lines)"], 6, 15, ["Client and their problem", "My role", "What we built (with permission)", "A decision I made and why", "Result (honest, no earnings)", "What I’d do differently"])}`,
  tip: "Say ‘I’ for your part and ‘we’ for the team. Never claim a teammate’s work.",
  ans: "Open answers." });

page({ sub: "Feedback", title: "Client feedback", role: "PM",
  body: `${SEC("BRIEF")}${TABLE(["Question", "Score (1–5)"], 4, 10, ["Communication", "Quality of the site", "Kept to the timeline", "How likely to recommend us (0–10)"]).replace("<td>Communication</td><td></td>", "<td>Communication</td><td>5</td>").replace("<td>Quality of the site</td><td></td>", "<td>Quality of the site</td><td>4</td>").replace("<td>Kept to the timeline</td><td></td>", "<td>Kept to the timeline</td><td>3</td>").replace("<td>How likely to recommend us (0–10)</td><td></td>", "<td>How likely to recommend us (0–10)</td><td>9</td>")}
  ${SEC("CHECK")}${Q(1, `Weakest area: ${ANS(40)}  One reason it may be low: ${ANS(50)}`)}
  ${Q(2, `A 9 or 10 makes them a ‘promoter’. Are they? ${ANS(20)}`)}`,
  tip: "Feedback is data. Low scores are the most useful.",
  ans: "1 Timeline; e.g. content arrived late, or exam weeks were not explained early. 2 Yes (9)." });

page({ sub: "Payout", title: "Reading a payout statement", role: "Everyone",
  body: `${SEC("BRIEF")}${EX("Illustrative only. Project price ₹24,000 (GST handled by Revonix). Revonix fee 50%. Team share 50%. Split by the charter: Asha 30%, Kabir 25%, Meera 25%, Dev 20%.")}
  ${SEC("CHECK")}${TABLE(["Item", "Amount (₹)"], 5, 10, ["Team share", "Asha", "Kabir", "Meera", "Dev"])}
  ${Q(1, `Where is it paid? ${ANS(70)}`)}`,
  tip: "Amounts are never graded or ranked. Revonix publishes its real split each year.",
  ans: "Team ₹12,000; Asha ₹3,600; Kabir ₹3,000; Meera ₹3,000; Dev ₹2,400. Q1 By bank transfer into each student’s own minor savings account, after the client pays in full." });

page({ sub: "Retro", title: "Project 7 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Client signed off? ${OPTS(["Yes: Studio Verified", "Follow-up logged"], 2)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try on project #2"], 3, 14)}`,
  tip: "A real business is using what you built. Remember this feeling.",
  ans: "Open answers." });

/* ======================= PROJECT 8 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December", title: "User Whisperer", question: "Is there a problem worth building a company around? Talk to 30 humans and find out.",
  art: ["interview", "team", "board"], badge: "User Whisperer",
  badgeHow: "At least 30 logged problem interviews, and a scope for project #2 that you lead as student PM.",
  learn: ["write problem hypotheses", "ask about the past, not the future", "log 30+ interviews", "find patterns", "lead project #2 as PM"] });

page({ sub: "Hypothesis", title: "Problem hypothesis", role: "Founder",
  body: `${SEC("BRIEF")}${EX("<b>I believe</b> [who] <b>struggles with</b> [problem] <b>when</b> [situation], <b>because</b> [reason]. <b>I’ll know I’m right if</b> [signal].")}
  ${SEC("BUILD")}${Q(1, "Write two hypotheses.")}${LINES(4)}
  ${Q(2, `What result would prove you wrong? ${ANS(60)}`)}`,
  tip: "A good hypothesis can be proven wrong.",
  ans: "Open answers." });

page({ sub: "The Mom Test", title: "Good questions, bad questions", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Good (G) or bad (B)? Bad questions ask for opinions or the future.")}
  ${TABLE(["Question", "G / B"], 7, 10, ["Would you use an app that does this?", "Tell me about the last time this happened.", "How much would you pay for it?", "What did you do about it?", "Do you think it’s a good idea?", "What have you already tried?", "How often does this happen?"])}`,
  tip: "People are kind about ideas. They are honest about their past.",
  ans: "B, G, B, G, B, G, G." });

page({ sub: "Recruiting", title: "Find 30 people", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Where", "Who (role)", "How many", "Safe? (Lead approved)"], 5, 12)}
  ${Q(1, "My outreach message (no personal phone numbers):")}${LINES(3)}`,
  tip: "Interview in safe places: school, Studio channels, with adults present where needed.",
  ans: "Open answers." });

page({ sub: "Interview log", title: "Log every interview", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["#", "Role", "Problem? (Y/N)", "How they solve it now", "Best quote"], 10, 9, ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"])}`,
  tip: "Log within an hour of the interview. Memory fades fast.", time: 30,
  ans: "Open answers." });

page({ sub: "Patterns", title: "Count the signals", role: "Founder",
  body: `${SEC("BRIEF")}${EX("30 interviews. 21 had the problem. 14 already pay for a workaround. 6 got angry describing it. 9 said ‘nice idea’ but had never tried to solve it.")}
  ${SEC("CHECK")}${Q(1, `Percent with the problem: ${ANS(20)}  Paying for a workaround: ${ANS(20)}`)}
  ${Q(2, `Which group is the strongest signal, and why? ${ANS(60)}`)}${LINES(1)}
  ${Q(3, `Why is ‘nice idea’ a weak signal? ${ANS(70)}`)}`,
  tip: "Money and effort already spent are the best evidence.",
  ans: "1 70%; ≈47%. 2 The 14 who already pay: they’ve proven it matters. 3 It’s politeness, not behaviour; they’ve done nothing about it." });

page({ sub: "Pivot", title: "Persevere or pivot?", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Persevere, Pivot, or Talk to more people?")}
  ${TABLE(["Finding", "Decision"], 4, 13, ["3 of 30 have the problem", "25 of 30 have it; nobody pays to solve it", "18 of 30 have it; 12 pay for a bad workaround", "Teachers have the problem, students don’t"])}`,
  tip: "A pivot is not failure. It’s learning that saves a year.",
  ans: "Pivot; Talk to more / explore willingness (maybe pivot); Persevere; Pivot the customer to teachers." });

page({ sub: "Project #2", title: "I’m the PM now", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Item", "Project #2"], 7, 12, ["Client", "Goal", "In scope", "Out of scope", "Team and roles", "Key dates (exam blackout)", "Risks"])}`,
  tip: "As PM you own the board, updates and hours log. The Lead still owns sign-off.",
  ans: "Open answers." });

page({ sub: "Ethics", title: "Interview ethics", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["I tell people why I’m asking and how I’ll use notes.", "I can record a call without saying so.", "I store names only if needed, and with consent.", "I can interview younger children alone.", "Quotes in my pitch should not identify people without consent."])}`,
  tip: "Treat interviewees’ words like client data: with care.",
  ans: "T, F, T, F, T." });

page({ sub: "Retro", title: "Project 8 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Interviews logged: ${ANS(20)}`)}
  ${Q(2, "The quote that changed how I see the problem:")}${LINES(2)}
  ${TABLE(["Keep doing", "Stop doing", "Try next"], 3, 14)}`,
  tip: "Showcase Star is awarded at the December showcase.",
  ans: "Open answers." });

/* ======================= PROJECT 9 · JANUARY ======================= */
unit({ tab: "Jan", month: "January", title: "Smoke Tester", question: "Will people actually sign up before we build anything?",
  art: ["canvas", "funnel", "deck"], badge: "Smoke Tester",
  badgeHow: "A Business Model Canvas and a landing-page smoke test with a waitlist, plus project #2 in build.",
  learn: ["fill a Business Model Canvas", "tag evidence vs assumption", "build a landing page smoke test", "read a funnel", "keep project #2 on track"] });

page({ sub: "BMC", title: "Business Model Canvas", role: "Founder",
  body: `${SEC("BUILD")}<div class="bmc">${[["Key partners", "kp"], ["Key activities", "ka"], ["Value proposition", "vp"], ["Customer relationships", "cr"], ["Customer segments", "cs"], ["Key resources", "kr"], ["Channels", "ch"], ["Costs", "co"], ["Revenue streams", "rs"]].map(([t, c]) => `<div class="${c}"><b>${t}</b></div>`).join("")}</div>`,
  tip: "Write in pencil. The canvas will change many times.", time: 30,
  ans: "Open answers." });

page({ sub: "Evidence tags", title: "E or A?", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Tag each statement E (evidence) or A (assumption).")}
  ${TABLE(["Statement", "E / A"], 6, 10, ["21 of 30 parents said they miss circulars", "Schools will pay ₹2,000 a year", "Parents prefer WhatsApp to email", "14 interviewees pay for a tuition app", "We can get 100 sign-ups in a week", "3 teachers asked to try it"])}
  ${Q(2, `Which assumption is riskiest? ${ANS(70)}`)}`,
  tip: "Test the riskiest assumption first.",
  ans: "E, A, A (unless measured), E, A, E. Q2 e.g. that schools will pay." });

page({ sub: "Smoke test", title: "Landing page plan", role: "Designer",
  body: `${SEC("BUILD")}${BROWSER(`<div style="padding:4mm;font-size:9pt"><b>Headline:</b> ________________<br><br><b>One-line promise:</b> ________________<br><br>[ 3 benefits ]<br><br>[ Join the waitlist: email ] [ Button ]</div>`, "my-idea.netlify.app", 50)}
  ${Q(1, `Headline: ${ANS(90)}`)}${Q(2, `Success threshold (e.g. 10% of visitors sign up): ${ANS(40)}`)}`,
  tip: "Set the success number before you launch, not after.",
  ans: "Open answers." });

page({ sub: "Honesty", title: "Honest smoke tests", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "OK or not OK?")}
  ${TF(["Saying ‘Coming soon. Join the waitlist’.", "Taking pre-payments for a product that doesn’t exist.", "Showing fake ‘1,000 users’ counters.", "Collecting only an email, with a clear consent line.", "Saying what you’ll do with the email, and letting people unsubscribe."])}`,
  tip: "A smoke test measures interest. It must never trick people.",
  ans: "OK, Not OK, Not OK, OK, OK." });

page({ sub: "Funnel", title: "Read the funnel", role: "Founder",
  body: `${SEC("BRIEF")}${BARS([["Saw post", 400], ["Visited", 120], ["Scrolled", 70], ["Signed up", 18]], 400, false, 50, 100)}
  ${SEC("CHECK")}${TABLE(["Step", "Conversion"], 3, 10, ["Post → visit", "Visit → sign-up", "Post → sign-up"])}
  ${Q(1, `Threshold was 10% of visitors. Pass? ${ANS(30)}  Biggest drop: ${ANS(40)}`)}`,
  tip: "Fix the biggest drop first.",
  ans: "30%; 15%; 4.5%. Pass (15% > 10%). Biggest drop: post → visit (or visit → scroll)." });

page({ sub: "Costs", title: "What does it cost to run?", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Cost", "Per month (₹)", "Notes"], 6, 11, ["Hosting", "Domain (÷12)", "AI / API usage", "Database", "Marketing", "Total"])}
  ${Q(1, `How many paying users at ₹49 a month to break even? ${ANS(30)}`)}`,
  tip: "Free tiers end. Plan for the paid version.",
  ans: "Open answers. Break-even = total ÷ 49, rounded up." });

page({ sub: "Project #2 build", title: "PM board check", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Week", "Planned", "Done", "Hours used", "Risk"], 4, 13, ["1", "2", "3", "4"])}
  ${Q(1, "This Friday’s status update (Done · Next · Need · Risk):")}${LINES(3)}`,
  tip: "Board-exam pre-boards may start. Update the capacity plan.",
  ans: "Open answers." });

page({ sub: "Learnings", title: "What did we learn?", role: "Founder",
  body: `${SEC("REFLECT")}${TABLE(["We believed", "We tested", "We found", "So now we"], 3, 15)}`,
  tip: "This learning table becomes a slide in your pitch deck.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Project 9 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Waitlist sign-ups: ${ANS(20)}  Threshold met? ${OPTS(["Yes", "No", "Inconclusive"], 3)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next"], 3, 14)}`,
  tip: "‘Inconclusive’ is an honest result. Pitch the learning.",
  ans: "Open answers." });

/* ======================= PROJECT 10 · FEBRUARY ======================= */
unit({ tab: "Feb", month: "February", title: "Demo Day", question: "Can we show, in five minutes and with evidence, why this idea and this team deserve attention?",
  art: ["deck", "ocean", "trophy"], badge: "Capstone Complete",
  badgeHow: "An evidence-tagged 10-slide deck, a 60–90 second Blue Ocean video, project #2 delivered, and a 4-minute Demo Day pitch.",
  learn: ["build an evidence-tagged deck", "draw a strategy canvas", "use the ERRC grid", "make a captioned pitch video", "deliver project #2"] });

page({ sub: "Deck", title: "Ten slides", role: "Founder",
  body: `${SEC("BUILD")}<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm">${["Problem", "Customer", "Solution", "Evidence", "Business model", "Blue Ocean", "Traction (honest)", "Roadmap", "Ask", "Team"].map((t, k) => DRAW(36, `${k + 1} · ${t}`)).join("")}</div>
  ${Q(1, `One sentence that sums up the problem: ${ANS(40)}`)}${LINES(1)}`,
  tip: "One idea per slide. Tag every claim E or A.", time: 30,
  ans: "Open answers." });

page({ sub: "Blue Ocean", title: "Strategy canvas", role: "Founder",
  body: `${SEC("BUILD")}${Q(1, "List 5 factors competitors compete on. Score each 1–5 for a competitor and for you, then join the dots.")}
  ${TABLE(["Factor", "Competitor", "Us"], 5, 10)}
  ${DRAW(42, "value curve")}`,
  tip: "A good idea looks different on the canvas, not just ‘better’.",
  ans: "Open answers." });

page({ sub: "ERRC", title: "Eliminate, Reduce, Raise, Create", role: "Founder",
  body: `${SEC("BUILD")}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${["Eliminate", "Raise", "Reduce", "Create"].map((t) => DRAW(44, t)).join("")}</div>
  ${Q(1, `The one ‘Create’ that makes us different: ${ANS(70)}`)}`,
  tip: "Eliminate and Reduce cut cost. Raise and Create add value.",
  ans: "Open answers." });

page({ sub: "Video", title: "Storyboard 60–90 seconds", role: "Designer",
  body: `${SEC("BUILD")}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">${["0–10 s Hook", "10–25 s Problem", "25–40 s Our idea", "40–55 s Evidence", "55–75 s Different how?", "75–90 s Ask"].map((t) => DRAW(44, t)).join("")}</div>
  ${Q(1, `Captions and credits checked? ${OPTS(["Yes", "Not yet"], 2)}`)}`,
  tip: "Credit all music and images. Captions make it accessible.",
  ans: "Open answers." });

page({ sub: "Honest pitching", title: "Spot the overclaim", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Fix each slide line.")}
  ${TABLE(["Slide line", "Problem", "Honest version"], 4, 13, ["‘We will make ₹1 crore in year one.’", "Logos of 5 big schools (none use it)", "‘Everyone loves it!’", "18 sign-ups shown as ‘18,000 users’"])}`,
  tip: "No invented numbers, no fake logos, no earnings claims.",
  ans: "Earnings claim → ‘Our model: ₹49/month; we’re testing willingness to pay’. Fake proof → remove or ‘schools we plan to approach’. Vague → ‘12 of 15 testers said they’d use it weekly’. False → ‘18 waitlist sign-ups from one post’." });

page({ sub: "Q&A", title: "Judge questions", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Question", "Our answer"], 5, 14, ["Why you?", "Who else does this?", "How will you reach customers?", "What’s your riskiest assumption?", "What did you learn that surprised you?"])}`,
  tip: "Share the speaking. Every team member answers at least one.",
  ans: "Open answers." });

page({ sub: "Project #2", title: "Deliver project #2", role: "PM",
  body: `${SEC("CHECK")}${Q(1, "Tick each step.")}
  ${ORDER([[null, "UAT items closed"], [null, "Handover pack updated"], [null, "Client training done (Lead present)"], [null, "Feedback form sent"], [null, "Repo tagged and archived"], [null, "Hours log closed"]], 2)}
  ${Q(2, `If UAT slips past Demo Day, what happens? ${ANS(70)}`)}`,
  tip: "Freeze scope. Let the Lead agree a handover date.",
  ans: "Q2 Freeze scope; the Lead agrees a handover date; the pitch still goes ahead." });

page({ sub: "Demo Day", title: "Notes from Demo Day", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Judge / visitor", "Glow", "Grow"], 5, 13)}
  ${Q(1, "The question we answered best:")}${LINES(2)}`,
  tip: "Recording only with parent consent.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Project 10 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Projects delivered this year: ${ANS(20)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try in Class 12"], 3, 14)}`,
  tip: "Two delivered projects and a tested idea. That’s a real year.",
  ans: "Open answers." });

/* ======================= PROJECT 11 · MARCH ======================= */
unit({ tab: "Mar", month: "March (light)", title: "Portfolio & Team", question: "What does a stranger need to see in two minutes to trust my work, and who do I want beside me next year?",
  art: ["portfolio", "team", "rocket"], badge: "Portfolio Published",
  badgeHow: "A live, permission-checked portfolio site v1 with two case studies, and a Class 12 team with a charter and idea.",
  learn: ["structure a portfolio", "check permissions and redact", "reflect with evidence", "map skills", "form a Class 12 team"] });

page({ sub: "Portfolio", title: "Two-minute trust", role: "Designer",
  body: `${SEC("BUILD")}${Q(1, "Plan the home page.")}${BROWSER("", "rlx-asha.netlify.app", 60)}
  ${TABLE(["Section", "What goes there"], 4, 11, ["Headline (who I am, what I build)", "2 case studies", "Skills snapshot", "Contact (school-safe)"])}`,
  tip: "Use a school-safe email. No home address or phone number.",
  ans: "Open answers." });

page({ sub: "Permissions", title: "May I show this?", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Show, Redact first, or Don’t show.")}
  ${TABLE(["Item", "Decision"], 6, 10, ["Public home page of the bakery site", "Screenshot with a customer’s phone number", "Admin dashboard", "Teammate’s design, credited to them", "Client’s quote (consent on file)", "Code from the private client repo"])}`,
  tip: "Never imply you built what a teammate built.",
  ans: "Show; Redact first; Don’t show; Show (credited); Show; Don’t show (link to public parts only)." });

page({ sub: "Case study #2", title: "Second case study", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["Section", "Draft"], 6, 14, ["Client and problem", "My role (PM)", "How I ran the project", "A hard moment and what I did", "Result (honest)", "What I learnt about leading"])}`,
  tip: "This one shows leadership, not just code.",
  ans: "Open answers." });

page({ sub: "Skills map", title: "Skills radar", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Skill", "Emerging", "Developing", "Proficient", "Advanced", "Evidence"], 7, 10, ["Coding", "Design", "AI", "Communication", "Entrepreneurship", "Project management", "Client craft"])}`,
  tip: "Every rating needs a piece of evidence.",
  ans: "Open answers." });

page({ sub: "Reflection", title: "The year in evidence", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "My best piece of work, and the proof:")}${LINES(2)}
  ${Q(2, "A mistake I made with a client or team, and what I changed:")}${LINES(3)}
  ${Q(3, "A Studio rule I now understand much better:")}${LINES(2)}`,
  tip: "Honest reflection is a founder skill.",
  ans: "Open answers." });

page({ sub: "Class 12", title: "What I want to build", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Question", "My answer"], 5, 13, ["Problem I care about", "Who has it", "Evidence I already have", "Skills I bring", "Skills I need in a teammate"])}`,
  tip: "Class 12 is the Founder Sprint: one team, one venture, all year.",
  ans: "Open answers." });

page({ sub: "Team formation", title: "Pick by skills, not just friends", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Which team is strongest for a Class 12 venture? Circle one.")}
  ${OPTS(["A: four strong developers who are best friends", "B: one developer, one designer, one who loves talking to users, one organised PM", "C: two people who never miss a deadline"], 1)}
  ${Q(2, "My ideal teammates (roles, not names):")}${LINES(3)}`,
  tip: "The Lead mediates with the charter if there’s a conflict.",
  ans: "Q1 B: complementary skills." });

page({ sub: "Charter", title: "Class 12 team charter", role: "Team",
  body: `${SEC("BUILD")}${TABLE(["Item", "We agree"], 6, 13, ["Our idea (one line)", "Roles", "How we decide", "How we handle conflict", "Exam plan", "Equity / credit (what’s fair)"])}
  ${Q(1, "Signatures (first names):")}${LINES(1)}`,
  tip: "Talk about credit and conflict now, while everyone is friends.",
  ans: "Open answers." });

page({ sub: "Year retro", title: "Studio Apprentice → Freelancer", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "Badges earned (tick):")}
  ${ORDER([[null, "Studio Certified"], [null, "Template Smith"], [null, "Client Ready"], [null, "Discovery Pro"], [null, "Sprint Keeper"], [null, "QA Guardian"], [null, "Shipped & Handed Over"], [null, "User Whisperer"], [null, "Smoke Tester"], [null, "Capstone Complete"]], 2)}
  ${Q(2, "Revonix Studio Verified? (client-signed project)")}${OPTS(["Yes", "Not yet"], 2)}`,
  tip: "Under-promise, over-deliver, write it down.",
  ans: "Open answers." });
