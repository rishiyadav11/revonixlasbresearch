/* Class 12 workbook, Sprints 6–10 (September to January). */

Object.assign(LA, {
  map: `<path d="M8 20 L36 10 L64 20 L92 10 V80 L64 90 L36 80 L8 90 Z M36 10 V80 M64 20 V90"/>`,
  mic: `<rect x="38" y="8" width="24" height="46" rx="12"/><path d="M26 42 Q26 68 50 68 Q74 68 74 42 M50 68 V88 M36 90 H64"/>`,
  portfolio: `<rect x="10" y="26" width="80" height="60" rx="4"/><path d="M36 26 V16 H64 V26 M10 50 H90"/><rect x="44" y="44" width="12" height="12" rx="2"/>`,
  cap: `<path d="M6 40 L50 20 L94 40 L50 60 Z"/><path d="M24 48 V70 Q50 84 76 70 V48 M86 44 V72"/>`,
  trophy: `<path d="M30 12 H70 V40 Q70 60 50 60 Q30 60 30 40 Z M30 20 H14 Q14 42 32 44 M70 20 H86 Q86 42 68 44 M50 60 V76 M34 88 H66 V76 H34 Z"/>`,
  handover: `<path d="M10 60 L30 46 L50 52 L64 46 M10 60 L32 80 L56 66 M64 46 L90 30"/><rect x="58" y="10" width="30" height="24" rx="2"/><path d="M64 18 H82 M64 26 H76"/>`,
});

/* ======================= SPRINT 6 · SEPTEMBER ======================= */
unit({ tab: "Sep", month: "September (light)", title: "Market Mapper", question: "How big is the market, who else is in it, and what does deck v2 need to prove?",
  art: ["map", "chart", "deck"], badge: "Market Mapper",
  badgeHow: "A CBSE 066 Market Survey built from your startup work, and pitch deck v2 updated with launch and traction evidence.",
  learn: ["estimate TAM, SAM and SOM", "design a fair market survey", "map competitors", "update the deck with evidence", "catch up in light weeks"] });

page({ sub: "Market size", title: "TAM, SAM, SOM", role: "Founder", gear: "Gear 1 · No AI",
  body: `${SEC("BRIEF")}${EX("Lucknow has about 1,200 schools with Classes 6–10 and roughly 400 students per school in those classes. 30% of families pay for after-school help. You can realistically reach 20 schools in year one.")}
  ${SEC("CHECK")}${TABLE(["Measure", "Working", "Answer"], 3, 12, ["TAM: all Class 6–10 students in Lucknow", "SAM: those whose families pay for help", "SOM: paying students in your 20 schools"])}
  ${Q(1, `Why do judges trust a bottom-up SOM more than ‘1% of India’? ${ANS(60)}`)}`,
  tip: "Show the working. Round sensibly.",
  ans: "TAM 1,200×400 = 480,000. SAM 30% = 144,000. SOM 20×400×30% = 2,400. Q1 It’s built from reachable, checkable numbers, not a guess." });

page({ sub: "Survey design", title: "Market survey", role: "Research Lead",
  body: `${SEC("BUILD")}${TABLE(["#", "Question", "Type (MCQ / scale / open)", "Fair? (not leading)"], 6, 11, ["1", "2", "3", "4", "5", "6"])}
  ${Q(1, `Target number of responses and who: ${ANS(60)}`)}`,
  tip: "This becomes your CBSE 066 Market Survey project.", time: 30,
  ans: "Open answers." });

page({ sub: "Competitors", title: "Competitor map", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Competitor / alternative", "Price", "Strength", "Weakness", "Users say"], 5, 12, ["Doing nothing", "WhatsApp / spreadsheet", "", "", ""])}
  ${Q(1, "Plot them: price (x) vs ease (y). Mark your position.")}${DRAW(40)}`,
  tip: "‘Doing nothing’ and WhatsApp are your biggest competitors.",
  ans: "Open answers." });

page({ sub: "Results", title: "Read the survey", role: "Research Lead",
  body: `${SEC("BRIEF")}${BARS([["Daily", 14], ["Weekly", 22], ["Monthly", 9], ["Never", 5]], 25, false, 46, 5)}
  ${EX("50 responses to ‘How often do you face this problem?’")}
  ${SEC("CHECK")}${Q(1, `Percent facing it at least weekly: ${ANS(20)}`)}
  ${Q(2, `One limitation of this survey: ${ANS(70)}`)}`,
  tip: "Always state who answered and how they were found.",
  ans: "1 (14+22)/50 = 72%. 2 e.g. small sample, only from our school, people who already liked us." });

page({ sub: "Deck v2", title: "What changed since v1?", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Slide", "v1 (Class 11)", "v2 (now, with evidence)"], 6, 13, ["Problem", "Solution", "Traction", "Business model", "Competition", "Ask"])}`,
  tip: "Replace every assumption you can with real numbers.",
  ans: "Open answers." });

page({ sub: "Traction slide", title: "Honest traction", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Fix each traction line.")}
  ${TABLE(["Line", "Problem", "Honest version"], 4, 13, ["‘Thousands of users’ (we have 64)", "Cumulative sign-ups chart only", "‘Growing 300%!’ (from 1 to 4)", "Logos of schools that never used it"])}`,
  tip: "Judges check. Honesty is your competitive advantage.",
  ans: "‘64 users, 23 weekly active’; show activation/retention too; give absolute numbers; remove logos." });

page({ sub: "Catch-up", title: "Exam-week card", role: "Everyone", gear: "Gear 1 · No AI",
  body: `${Q(1, "Fill in the blanks.")}
  ${FILL(["activation", "retention", "SOM", "iteration log", "dark pattern"], ["First real value for a user is ___.", "Users coming back in a later week is ___.", "The share of the market you can realistically reach is the ___.", "Hypotheses, changes and decisions are kept in the ___.", "A design that tricks users is a ___."])}`,
  tip: "Missed a session for half-yearlies? This page plus 20 minutes catches you up.",
  ans: "activation, retention, SOM, iteration log, dark pattern." });

page({ sub: "Mentor review", title: "Deck v2 feedback", role: "Team",
  body: `${SEC("REFLECT")}${TABLE(["Slide", "Mentor said", "Our change"], 5, 13)}`,
  tip: "Ask your mentor: ‘Which slide would you cut?’",
  ans: "Open answers." });

page({ sub: "Metrics", title: "Product heartbeat", role: "Metrics Lead",
  body: `${SEC("BUILD")}${TABLE(["Week", "Active users", "Activation %", "Retention %", "Note"], 4, 11, ["1", "2", "3", "4"])}
  ${Q(1, `Maintenance-only mode this month? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "In exam months, keep the product alive. Don’t add features.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 6 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Pitch season starts next month.",
  ans: "Open answers." });

/* ======================= SPRINT 7 · OCTOBER ======================= */
unit({ tab: "Oct", month: "October", title: "Pitch Ready", question: "Can we tell our story in three minutes, demo it live, and handle any question?",
  art: ["mic", "deck", "trophy"], badge: "Pitch Ready",
  badgeHow: "A pitch video under 5 minutes, a written concept, and a live Q&A drill passed with your mentor.",
  learn: ["structure a 3-minute pitch", "open with a story", "demo without risk", "answer hard questions", "prepare a Diamond Challenge entry"] });

page({ sub: "Story", title: "Open with a person", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Which opening is strongest? Circle one.")}
  ${OPTS(["Hi, we are Team Saar and we made an app.", "Every Monday, Sunita aunty gets three English circulars she can’t read. Last month she missed her son’s exam-fee date.", "The edtech market is worth $10 billion."], 1)}
  ${Q(2, "Write your 15-second opening.")}${LINES(3)}`,
  tip: "Start with a real (anonymised) person and a moment.",
  ans: "Q1 the second." });

page({ sub: "Structure", title: "Three-minute pitch", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Part", "Seconds", "What we say / show"], 7, 12, ["Hook (a person)", "Problem + evidence", "Live demo", "Traction (honest)", "Market + model", "Team", "Ask"]).replace("<td>Hook (a person)</td><td></td>", "<td>Hook (a person)</td><td>15</td>").replace("<td>Problem + evidence</td><td></td>", "<td>Problem + evidence</td><td>30</td>").replace("<td>Live demo</td><td></td>", "<td>Live demo</td><td>45</td>").replace("<td>Traction (honest)</td><td></td>", "<td>Traction (honest)</td><td>30</td>").replace("<td>Market + model</td><td></td>", "<td>Market + model</td><td>25</td>").replace("<td>Team</td><td></td>", "<td>Team</td><td>15</td>").replace("<td>Ask</td><td></td>", "<td>Ask</td><td>20</td>")}`,
  tip: "Time it with a stopwatch. 3:00 means 3:00.", time: 30,
  ans: "Open answers." });

page({ sub: "Demo", title: "A demo that can’t fail", role: "Developer",
  body: `${SEC("CHECK")}${Q(1, "Tick your demo safety net.")}
  ${ORDER([[null, "Demo account with realistic data"], [null, "Recorded backup video"], [null, "Phone hotspot"], [null, "Screens pre-loaded in tabs"], [null, "Notifications off"], [null, "One person drives, one talks"]], 2)}
  ${Q(2, `Show the core action in how many clicks? ${ANS(20)}`)}`,
  tip: "Demo the core action, not every feature.",
  ans: "Open answers." });

page({ sub: "Q&A", title: "Hard questions drill", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Question", "Our answer (key points)", "Who answers"], 6, 12, ["Why won’t a big company copy you?", "How do you know people will pay?", "What’s your retention?", "Why are you the right team?", "What happens when you start college?", "What’s the biggest risk?"])}`,
  tip: "Short, honest answers. ‘We don’t know yet; here’s our test’ is fine.",
  ans: "Open answers." });

page({ sub: "Video", title: "Pitch video plan", role: "Designer",
  body: `${SEC("BUILD")}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">${["Hook", "Problem", "Demo", "Evidence", "Team", "Ask"].map((t) => DRAW(40, t)).join("")}</div>
  ${Q(1, `Length (under 5 min): ${ANS(20)}  Captions and credits? ${OPTS(["Yes", "Not yet"], 2)}`)}`,
  tip: "Good sound matters more than good video.",
  ans: "Open answers." });

page({ sub: "Written concept", title: "One-page concept", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Section", "Draft (2–3 lines)"], 6, 14, ["Problem", "Solution", "Customer and market", "Evidence and traction", "Business model", "Impact"])}`,
  tip: "Diamond Challenge and most competitions ask for a written concept.",
  ans: "Open answers." });

page({ sub: "Delivery", title: "Voice, body, slides", role: "Founder",
  body: `${SEC("REFLECT")}${TABLE(["Skill", "Rehearsal 1", "Rehearsal 2", "Rehearsal 3"], 6, 10, ["On time", "Eye contact", "No reading slides", "Clear demo", "Calm Q&A", "Shared speaking"])}`,
  tip: "Record one rehearsal on a phone and watch it once.",
  ans: "Open answers." });

page({ sub: "Ethics", title: "Pitch honestly", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["We can round 64 users up to ‘about 100’.", "Assumptions must be labelled as assumptions.", "We can show a user quote only with consent.", "Earnings claims about ourselves are fine if they’re exciting.", "We credit music, images and data sources."])}`,
  tip: "No invented numbers, logos or testimonials. Ever.",
  ans: "F, T, T, F, T." });

page({ sub: "Competition", title: "Diamond Challenge prep", role: "Team",
  body: `${SEC("BUILD")}${TABLE(["Item", "Owner", "Due", "Done?"], 6, 11, ["Check official rules and dates", "Written concept", "Pitch video", "Team details and consent", "Mentor review", "Submit (by the Lead)"])}`,
  tip: "Check the official site every cycle. Rules change.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 7 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "The question that stumped us, and our better answer now:")}${LINES(3)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Next month: portfolio v2 and college applications.",
  ans: "Open answers." });

/* ======================= SPRINT 8 · NOVEMBER ======================= */
unit({ tab: "Nov", month: "November", title: "Portfolio Pro", question: "How do I show four years of building in a way colleges and future teams can trust?",
  art: ["portfolio", "cap", "deck"], badge: "Portfolio Pro",
  badgeHow: "Portfolio v2 with 4–5 case studies, aligned with your college applications, and a Studio Lead recommendation letter request.",
  learn: ["pick 4–5 case studies", "write impact with evidence", "align with college essays", "request a recommendation", "check permissions"] });

page({ sub: "Selection", title: "Choose your case studies", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["Project", "Year", "My role", "Best evidence", "Include?"], 7, 10, ["Startup (Class 12)", "Studio client #1", "Studio project #2", "AI capstone (Class 10)", "Full-stack app (Class 9)", "Hackathon", "Other"])}`,
  tip: "Variety matters: one startup, one client, one technical, one team.",
  ans: "Open answers." });

page({ sub: "Case study", title: "The startup case study", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["Section", "Draft"], 7, 12, ["Problem and who", "What we built (my part)", "Launch and users", "A decision from data", "A mistake and what changed", "Result (honest numbers)", "What I learnt"])}`,
  tip: "‘I’ for your work, ‘we’ for the team. Never take credit for a teammate.", time: 30,
  ans: "Open answers." });

page({ sub: "Impact lines", title: "Write impact, not tasks", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Rewrite each line to show impact with evidence.")}
  ${TABLE(["Weak", "Strong"], 4, 14, ["Made a website for a bakery.", "Worked on the backend.", "Did user research.", "Was PM of a project."])}`,
  tip: "Verb + what + result (with a number if honest).",
  ans: "e.g. ‘Built the bakery’s 5-page site; Sunday-hours calls dropped, owner reported’; ‘Designed RLS-secured booking tables for 64 users’; ‘Ran 32 interviews that changed our customer from students to parents’; ‘Led a 4-person team to deliver on time within exam blackouts’." });

page({ sub: "Colleges", title: "Align with applications", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["College / programme", "Deadline", "What they ask", "Which case study fits"], 5, 12)}
  ${Q(1, `Nov 1 EA/ED applications: ready? ${OPTS(["Yes", "No", "Not applying"], 3)}`)}`,
  tip: "Your portfolio should support your essay, not repeat it.",
  ans: "Open answers." });

page({ sub: "Essay", title: "Essay seed", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "A moment in my four years of building that changed how I think:")}${LINES(4)}
  ${Q(2, "What it says about who I am:")}${LINES(3)}`,
  tip: "Write it yourself. AI may give feedback, never the words.", gear: "Gear 2 · feedback only",
  ans: "Open answers." });

page({ sub: "Recommendation", title: "Ask for a letter", role: "Everyone",
  body: `${SEC("BUILD")}${Q(1, "Draft your request to your Studio Lead.")}${LINES(4)}
  ${Q(2, "Attach a brag sheet: 3 things you want them to mention, with evidence.")}${LINES(3)}`,
  tip: "Ask at least 4 weeks before the deadline. Make it easy for them.",
  ans: "Open answers." });

page({ sub: "Permissions", title: "Final permission check", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Tick each before publishing.")}
  ${ORDER([[null, "Client consent for each client case study"], [null, "Teammates credited by role"], [null, "No personal data in screenshots"], [null, "No private repo code"], [null, "School-safe email"], [null, "Parent opt-in if full name shown"]], 2)}`,
  tip: "Under DPDP, public name and photo need parent opt-in.",
  ans: "Open answers." });

page({ sub: "Review", title: "Peer portfolio review", role: "Reviewer",
  body: `${SEC("REFLECT")}${TABLE(["Question", "Reviewer’s answer"], 5, 13, ["In 2 minutes, what can this person do?", "Strongest case study", "Any claim without evidence?", "Anything confusing?", "One fix"])}`,
  tip: "A stranger should understand you in two minutes.",
  ans: "Open answers." });

page({ sub: "Links", title: "My public profile", role: "Everyone",
  body: `${SEC("BUILD")}${TABLE(["Item", "Link / status"], 5, 12, ["Portfolio v2 URL", "GitHub profile README", "Startup live URL", "Pitch video", "Badges (Open Badges)"])}`,
  tip: "Pin your best repos on GitHub.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 8 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Next month: Demo Day and graduation.",
  ans: "Open answers." });

/* ======================= SPRINT 9 · DECEMBER ======================= */
unit({ tab: "Dec", month: "December", title: "Demo Day", question: "Can we pitch with evidence to external judges, and graduate as founders?",
  art: ["trophy", "mic", "cap"], badge: "Capstone Complete",
  badgeHow: "Pitch at Revonix Demo Day to external judges, submit the Diamond Challenge entry, and complete the Founder certificate requirements.",
  learn: ["rehearse under pressure", "run a booth", "learn from judge feedback", "submit a competition entry", "graduate with a plan"] });

page({ sub: "Run-sheet", title: "Our Demo Day plan", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Time", "What", "Who"], 6, 12, ["Before", "Setup", "Pitch slot", "Q&A", "Booth", "After"])}`,
  tip: "Arrive early. Test the projector and the Wi-Fi.",
  ans: "Open answers." });

page({ sub: "Final deck", title: "Final deck check", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Tick each.")}
  ${ORDER([[null, "Every claim tagged evidence or assumption"], [null, "Real traction numbers"], [null, "Live demo + backup"], [null, "Readable from the back row"], [null, "Under 3:00 in rehearsal"], [null, "Credits slide"]], 2)}`,
  tip: "Fewer words, bigger numbers.",
  ans: "Open answers." });

page({ sub: "Booth", title: "Booth conversations", role: "Everyone",
  body: `${SEC("BUILD")}${Q(1, "Write your 20-second booth pitch.")}${LINES(3)}
  ${Q(2, "Three questions to ask visitors:")}${LINES(3)}`,
  tip: "At a booth, listen more than you talk.",
  ans: "Open answers." });

page({ sub: "Judges", title: "Judge feedback", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Judge", "Liked", "Worried about", "Suggested"], 4, 14)}`,
  tip: "Write feedback down word for word.",
  ans: "Open answers." });

page({ sub: "Diamond Challenge", title: "Submission check", role: "Team",
  body: `${SEC("CHECK")}${TABLE(["Item", "Done?"], 6, 10, ["Written concept final", "Pitch video final", "Team consent forms", "Mentor review", "Submitted by the Lead", "Confirmation saved"])}`,
  tip: "Competition badge is for entering, never only for winning.",
  ans: "Open answers." });

page({ sub: "Certificate", title: "Founder certificate check", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Badges earned (tick):")}
  ${ORDER([[null, "Idea Locked"], [null, "MVP Shipped"], [null, "Launch Pilot"], [null, "Iteration Engine"], [null, "GTM Scientist"], [null, "Market Mapper"], [null, "Pitch Ready"], [null, "Portfolio Pro"]], 2)}
  ${Q(2, `Attendance ≥ 75%? ${OPTS(["Yes", "No"], 2)}`)}`,
  tip: "Badges recognise evidence of learning, never revenue.",
  ans: "Open answers." });

page({ sub: "Team retro", title: "Founding team retro", role: "Team",
  body: `${SEC("REFLECT")}${TABLE(["Teammate", "What they did brilliantly", "What I learnt from them"], 5, 13)}`,
  tip: "Say thank you in person too.",
  ans: "Open answers." });

page({ sub: "Reflection", title: "From Class 3 to founder", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "The first thing I ever built at Revonix:")}${LINES(2)}
  ${Q(2, "The thing I’m proudest of now:")}${LINES(2)}
  ${Q(3, "What I’d tell a Class 3 student starting today:")}${LINES(3)}`,
  tip: "Explorer → Builder → Creator → Founder.",
  ans: "Open answers." });

page({ sub: "Graduation", title: "Graduation pledge", role: "Everyone",
  body: `${SEC("REFLECT")}${EX("“I will build things people want, prove it with evidence, protect the people who trust me with their data, and give credit honestly.”")}
  ${Q(1, "My own line to add:")}${LINES(2)}
  ${Q(2, "Signature and date:")}${LINES(1)}`,
  tip: "Congratulations, founder.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 9 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try after school"], 3, 14)}`,
  tip: "Now focus on your boards. The startup can wait.",
  ans: "Open answers." });

/* ======================= SPRINT 10 · JANUARY ======================= */
unit({ tab: "Jan", month: "January (async)", title: "Handover & Alumni", question: "What happens to our product while we sit our boards, and how do we stay connected?",
  art: ["handover", "portfolio", "users"], badge: "Steady Maintainer (bonus)",
  badgeHow: "A handover or pause plan for your startup, a finished portfolio, and your place in the Revonix alumni network. Optional and async.",
  learn: ["choose continue, hand over or pause", "write a pause notice", "protect users’ data", "finalise the portfolio", "join the alumni network"] });

page({ sub: "Decision", title: "Continue, hand over or pause?", role: "Team",
  body: `${SEC("CHECK")}${Q(1, "Which fits? Write Continue, Hand over or Pause.")}
  ${TABLE(["Situation", "Decision"], 4, 11, ["Weekly active users: 40, a teacher wants to run it", "Weekly active users: 0 for a month", "Team wants to restart after boards", "School wants it for next year’s Class 6"])}
  ${Q(2, `Our decision and why: ${ANS(60)}`)}`,
  tip: "Pausing well is a professional decision, not a failure.",
  ans: "Hand over; Pause (or close); Pause; Hand over." });

page({ sub: "Pause notice", title: "Tell users kindly", role: "Founder",
  body: `${SEC("BUILD")}${Q(1, "Write the in-app or email notice (sent from the Revonix channel).")}${LINES(6)}
  ${Q(2, `What happens to users’ data during the pause? ${ANS(60)}`)}`,
  tip: "Give a date, a reason, and what happens to their data.",
  ans: "Open answers." });

page({ sub: "Data", title: "Data on pause", role: "Developer",
  body: `${SEC("CHECK")}${Q(1, "Tick the safe steps.")}
  ${ORDER([[null, "Export and delete data users asked to remove"], [null, "Keep everything forever, just in case"], [null, "Remove team members who left from the database"], [null, "Rotate any shared credentials (via the Lead)"], [null, "Turn off unused AI and paid services"], [null, "Leave the admin page public"]], 2)}`,
  tip: "Under DPDP, keep personal data only as long as the purpose needs.",
  ans: "Safe: 1, 3, 4, 5." });

page({ sub: "Handover doc", title: "Startup handover", role: "PM",
  body: `${SEC("BUILD")}${CODE(["# Handover: ___", "What it does and for whom: ?", "Live URL and status: ?", "Accounts and owners (no passwords): ?", "How to run and deploy: ?", "Users and support channel: ?", "Known issues and next ideas: ?"], { file: "HANDOVER.md" })}`,
  tip: "Never write secret values. Names of env vars only.", time: 30,
  ans: "Open answers." });

page({ sub: "Founders’ agreement", title: "If we restart at 18", role: "Team",
  body: `${SEC("BUILD")}${TABLE(["Question", "Our answer"], 5, 13, ["Who owns the idea and code now?", "If one of us leaves, what happens?", "How would we split ownership?", "Who decides on money?", "When will we talk again?"])}`,
  tip: "Literacy only, not a legal contract. Get proper advice at 18.",
  ans: "Open answers." });

page({ sub: "Portfolio", title: "Final portfolio checklist", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "Tick each.")}
  ${ORDER([[null, "4–5 case studies live"], [null, "Pitch video linked"], [null, "Badges linked"], [null, "Permissions checked"], [null, "Contact is school-safe"], [null, "Mobile-friendly, Lighthouse 90+"]], 2)}`,
  tip: "Update it once after boards with your final results.",
  ans: "Open answers." });

page({ sub: "Alumni", title: "Give back", role: "Alumni",
  body: `${SEC("BUILD")}${Q(1, "How I could help future Revonix students (tick):")}
  ${ORDER([[null, "Judge a junior Demo Day"], [null, "Mentor a Class 11 team (18+)"], [null, "Speak about college"], [null, "Review portfolios"], [null, "Join as an 18+ Studio alumnus"], [null, "Share job and internship leads"]], 2)}`,
  tip: "18+ alumni can be vetted as Studio Leads.",
  ans: "Open answers." });

page({ sub: "Next five years", title: "My building plan", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["When", "What I want to build or learn"], 5, 13, ["After boards", "First year of college", "By 20", "By 22", "Someday"])}`,
  tip: "Plans change. Writing them down still helps.",
  ans: "Open answers." });

page({ sub: "Thanks", title: "Thank-you notes", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["To", "Thank you for…"], 5, 15, ["My users", "My co-founders", "My mentor", "My teachers", "My family"])}`,
  tip: "No founder builds alone.",
  ans: "Open answers." });

page({ sub: "Last page", title: "Founder Sprint complete", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "Finish the sentence from the first page of this book:")}
  ${EX("“I took a validated idea, built a product, put it in front of real users, measured what they did, changed it because of what I learned, and can pitch it with evidence.”")}
  ${Q(2, "The evidence that proves it, in one line each:")}${LINES(4)}`,
  tip: "All the best for your board exams, and for everything you build next.",
  ans: "Open answers." });
