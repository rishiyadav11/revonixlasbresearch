/* Class 12 workbook (Founder Sprint, Founder level), Sprints 1–5 (April to August). Follows curriculum/class-12-founder-sprint. */

const T = (s) => `<code class="ic2">${esc(s)}</code>`;

Object.assign(LA, {
  lock: `<rect x="20" y="44" width="60" height="46" rx="6"/><path d="M32 44 V30 Q32 12 50 12 Q68 12 68 30 V44"/><circle cx="50" cy="64" r="6"/><path d="M50 70 V78"/>`,
  rocket: `<path d="M50 8 Q72 28 68 66 H32 Q28 28 50 8 Z"/><circle cx="50" cy="38" r="8"/><path d="M32 54 L18 72 L32 70 M68 54 L82 72 L68 70 M42 66 L50 90 L58 66"/>`,
  build: `<rect x="10" y="12" width="80" height="76" rx="3"/><path d="M10 28 H90"/><path d="M30 46 L20 56 L30 66 M70 46 L80 56 L70 66 M56 42 L44 70"/>`,
  chart: `<path d="M12 10 V88 H92"/><path d="M20 74 L38 58 L52 64 L70 38 L86 26"/><circle cx="38" cy="58" r="3"/><circle cx="70" cy="38" r="3"/>`,
  loop: `<path d="M24 36 A28 28 0 0 1 76 36 M76 64 A28 28 0 0 1 24 64"/><path d="M76 22 V38 H60 M24 78 V62 H40"/>`,
  megaphone: `<path d="M14 40 V60 H28 L70 82 V18 L28 40 Z"/><path d="M28 60 L34 86 H44 L40 64"/><path d="M80 38 Q88 50 80 62"/>`,
  gov: `<path d="M10 36 L50 12 L90 36 Z M14 84 H86 M18 92 H82"/><path d="M24 40 V80 M42 40 V80 M58 40 V80 M76 40 V80"/>`,
  users: `<circle cx="34" cy="34" r="12"/><circle cx="68" cy="34" r="12"/><path d="M10 84 Q10 56 34 56 Q58 56 58 84 M48 60 Q56 54 68 54 Q90 54 90 82"/>`,
  shield: `<path d="M50 8 L86 22 V48 Q86 78 50 92 Q14 78 14 48 V22 Z"/><path d="M34 50 L46 62 L68 38"/>`,
  deck: `<rect x="10" y="16" width="80" height="54" rx="3"/><path d="M50 70 V86 M34 88 H66"/><path d="M22 58 L38 40 L50 50 L66 30 L78 38"/>`,
});

/* ======================= SPRINT 1 · APRIL ======================= */
unit({ tab: "Apr", month: "April", title: "Idea Lock", question: "Is our idea validated enough to spend the summer building, and what exactly is the smallest thing we build?",
  art: ["lock", "users", "build"], badge: "Idea Locked",
  badgeHow: "Pass the Idea Lock Memo review, sign the MVP spec as a team, and send your first weekly founder update.",
  learn: ["re-check evidence from Class 11", "write an Idea Lock memo", "pick one core user action", "scope an MVP spec", "run founder rituals"] });

page({ sub: "Thesis", title: "Make something people want", role: "Founder",
  body: `${SEC("BRIEF")}${EX("YC’s thesis: <b>make something people want</b>, and prove it with <b>evidence</b>, not opinions. This year your team is the client. Your mentor asks hard questions; they don’t do the work.")}
  ${SEC("CHECK")}${Q(1, "Evidence (E) or opinion (O)?")}
  ${TABLE(["Statement", "E / O"], 6, 10, ["My friends say it’s a great idea", "41 waitlist sign-ups from 300 visitors", "12 of 30 interviewees already pay for a workaround", "We think parents will love it", "3 teachers asked when they can try it", "It’s like Uber, but for tuition"])}`,
  tip: "By December you should say: ‘We built it, users used it, we changed it, here’s the proof.’",
  ans: "O, E, E, O, E, O." });

page({ sub: "Evidence audit", title: "What do we actually know?", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Evidence from Class 11", "Number / quote", "Strong / weak"], 6, 12, ["Problem interviews", "People who already pay or work around it", "Smoke-test conversion", "Waitlist size", "Strongest quote", "Biggest open question"])}`,
  tip: "Bring your Class 11 interview log and smoke-test data.", time: 30,
  ans: "Open answers." });

page({ sub: "Idea Lock memo", title: "Write the memo", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Section", "Our answer (2–3 lines)"], 6, 15, ["Who exactly has the problem", "The problem, in their words", "How they solve it today", "Our evidence (numbers)", "Why us, why now", "What would make us stop"])}`,
  tip: "Teams don’t enter May without passing Idea Lock.",
  ans: "Open answers." });

page({ sub: "Core action", title: "One core user action", role: "PM",
  body: `${SEC("BRIEF")}${EX("An MVP is built around <b>one core action</b>: the single thing a user does that proves value. For a tuition-matching app: ‘a parent books a trial class’.")}
  ${SEC("CHECK")}${Q(1, "Which is a good core action? Circle one per product.")}
  <table class="tbl"><tr><th>Product</th><th>Option A</th><th>Option B</th></tr>${[["Doubt-solver for Class 8", "User signs up", "Student gets a hint and marks it helpful"], ["Second-hand textbook swap", "Two students complete a swap", "User browses listings"], ["Canteen pre-order", "Student opens the menu", "Student collects a pre-paid order"]].map((r) => `<tr style="height:12mm">${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>
  ${Q(2, `Our core action: ${ANS(90)}`)}`,
  tip: "Signing up is not value. Value is what happens after.",
  ans: "B, A, B (the action that delivers value)." });

page({ sub: "MVP spec", title: "Scope the MVP", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Must have (core action only)", "Not now (cut list)"], 6, 11)}
  ${Q(1, `Launch date (before 30 June): ${ANS(40)}`)}
  ${Q(2, "Team signatures (first names):")}${LINES(1)}`,
  tip: "If it doesn’t help the core action, it goes on the cut list.",
  ans: "Open answers." });

page({ sub: "Stack", title: "Choose the stack", role: "Developer",
  body: `${SEC("BUILD")}${TABLE(["Layer", "Choice", "Why", "Who owns"], 6, 11, ["Front end", "Database + auth", "Hosting", "AI (if any)", "Analytics", "Support channel"])}
  ${Q(1, `Who registers the domain? ${ANS(60)}`)}`,
  tip: "Boring, familiar tools ship faster. Use what you learnt in Classes 9–11.",
  ans: "Open. Domain: registered in Revonix’s or a parent’s name, never the student’s." });

page({ sub: "Founder update", title: "Weekly founder update", role: "PM",
  body: `${SEC("BRIEF")}${CODE(["Week __ · Team ___", "Metric this week: ___ (last week ___)", "Shipped: ?", "Learned: ?", "Next week we commit to: ?", "Blocked by / need help with: ?", "Hours (each member): ?"], { file: "founder-update.md" })}
  ${SEC("CHECK")}${Q(1, `Why does every update start with a number? ${ANS(70)}`)}`,
  tip: "Send it every week, on time, even when the news is bad.",
  ans: "Q1 It keeps the team honest about progress and shows trends week to week." });

page({ sub: "Roles", title: "Founding team roles", role: "Team",
  body: `${SEC("BUILD")}${TABLE(["Name", "Role", "Owns", "Track (Full / Lite)", "Hours/week"], 5, 12)}
  ${Q(1, `Lite members’ one bounded deliverable: ${ANS(60)}`)}`,
  tip: "Founder Lite is a planning choice for JEE/NEET students, never a downgrade.",
  ans: "Open answers." });

page({ sub: "Workload", title: "Protect the boards", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "True or false?")}
  ${TF(["Full track cap is 6 h/week in term and 12 h/week in May–June.", "Work after 9 pm counts towards our targets.", "There is no required work during unit tests or half-yearlies.", "Lite members can switch track once, at the end of June.", "The programme ends with Demo Day in December."])}
  ${Q(2, `My exam dates this year: ${ANS(60)}`)}${LINES(1)}`,
  tip: "The year is front-loaded so your boards stay safe.",
  ans: "T, F, T, T, T." });

page({ sub: "Retro", title: "Sprint 1 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Idea Lock: ${OPTS(["Passed", "Revalidating"], 2)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Next month you build. Rest before the intensive.",
  ans: "Open answers." });

/* ======================= SPRINT 2 · MAY ======================= */
unit({ tab: "May", month: "May intensive", title: "MVP Shipped", question: "Can we build the core action so it works end to end, safely, on a real URL?",
  art: ["build", "shield", "rocket"], badge: "MVP Shipped",
  badgeHow: "The core action works end to end on a live URL, with a privacy notice, test cases and a 5-person hallway test.",
  learn: ["plan one-week build sprints", "design the data model", "secure data with RLS", "write a privacy notice and consent flow", "run a hallway test"] });

page({ sub: "Sprint plan", title: "Two build sprints", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Sprint", "Goal", "Issues", "Owner", "Done?"], 4, 13, ["1a", "1b", "2a", "2b"])}
  ${Q(1, `Demo date at the end of sprint 2: ${ANS(40)}`)}`,
  tip: "Each sprint ends with something a user could click.",
  ans: "Open answers." });

page({ sub: "User flow", title: "Core action flow", role: "Designer",
  body: `${SEC("BUILD")}${Q(1, "Draw every screen from landing to the core action being done.")}
  <div style="display:flex;gap:4mm;justify-content:space-between">${["1", "2", "3", "4"].map((s) => PHONE("", `Step ${s}`)).join("")}</div>
  ${Q(2, `Number of taps to the core action: ${ANS(20)}  Can we cut one? ${ANS(40)}`)}`,
  tip: "Every extra step loses users.", time: 30,
  ans: "Open answers." });

page({ sub: "Data model", title: "Design the tables", role: "Developer",
  body: `${SEC("BUILD")}${TABLE(["Table", "Columns (type)", "Personal data?", "Needed?"], 4, 14)}
  ${Q(1, `One field we decided NOT to collect, and why: ${ANS(40)}`)}${LINES(1)}`,
  tip: "DPDP: collect only what the core action needs.",
  ans: "Open answers." });

page({ sub: "Security", title: "Row Level Security check", role: "Developer",
  body: `${SEC("BRIEF")}${CODE(["alter table bookings enable row level security;", "create policy \"own bookings\" on bookings", "  for all using ( auth.uid() = parent_id );"], { file: "policy.sql" })}
  ${SEC("CHECK")}${Q(1, `What can a signed-in parent see? ${ANS(60)}`)}
  ${Q(2, `What happens if you forget the first line? ${ANS(70)}`)}
  ${Q(3, `How do you test the policy? ${ANS(70)}`)}`,
  tip: "Test RLS as a second user. Never assume.",
  ans: "1 Only their own bookings. 2 Policies are ignored; anyone with the anon key can read every row. 3 Sign in as another test user and try to read/change the first user’s rows." });

page({ sub: "Privacy", title: "Privacy notice and consent", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["Question", "Plain answer"], 6, 12, ["What we collect", "Why", "Who sees it", "How long we keep it", "How to delete your data", "Contact (Revonix-held channel)"])}
  ${Q(1, `If users are under 18, what extra step is needed? ${ANS(60)}`)}`,
  tip: "Short and plain beats long and legal.",
  ans: "Open. Q1 Verifiable parental consent (DPDP)." });

page({ sub: "Testing", title: "Test cases", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["ID", "Steps", "Expected", "Android", "Laptop"], 6, 12, ["T1 core action", "T2 empty input", "T3 wrong user", "T4 slow 3G", "T5 sign out", "T6 delete my data"])}`,
  tip: "Most Indian users are on a low-end Android phone. Test there first.",
  ans: "Open answers." });

page({ sub: "AI feature", title: "If you use AI", role: "Developer",
  body: `${SEC("CHECK")}${Q(1, "True or false for an AI feature in your MVP?")}
  ${TF(["Calls go through the Revonix AI Gateway from server code.", "We can put the production key in the front end to save time.", "We validate AI output before showing it.", "Users are told when they are reading AI-generated text.", "We tested it with a golden set and adversarial inputs."])}
  ${Q(2, `Does your core action need AI? Why? ${ANS(60)}`)}`,
  tip: "AI should earn its place. Many great MVPs have none.",
  ans: "T, F, T, T, T." });

page({ sub: "Hallway test", title: "Five strangers, one task", role: "QA",
  body: `${SEC("BUILD")}${TABLE(["Tester (role)", "Completed?", "Time", "Where stuck"], 5, 12, ["1", "2", "3", "4", "5"])}
  ${Q(1, `Fix before launch: ${ANS(80)}`)}`,
  tip: "Don’t help. Watch, note, and fix afterwards.",
  ans: "Open answers." });

page({ sub: "Demo", title: "MVP demo checklist", role: "Team",
  body: `${SEC("CHECK")}${Q(1, "Tick before the badge demo.")}
  ${ORDER([[null, "Live URL works on phone"], [null, "Core action end to end"], [null, "Privacy notice + consent"], [null, "RLS tested as 2nd user"], [null, "Test cases pass"], [null, "Hallway test done"], [null, "No secrets in repo"], [null, "Founder updates sent"]], 2)}`,
  tip: "Show it working, not slides about it working.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Intensive A retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Hours this month (each, ≤12/week): ${ANS(60)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Next month: real users.",
  ans: "Open answers." });

/* ======================= SPRINT 3 · JUNE ======================= */
unit({ tab: "Jun", month: "June intensive", title: "Launch Pilot", question: "Will real people, not friends or family, complete the core action, and can we measure it?",
  art: ["rocket", "chart", "users"], badge: "Launch Pilot",
  badgeHow: "A public launch through the checklist, at least 10 real users completing the core action, and a working activation and retention dashboard.",
  learn: ["run a launch checklist", "set up support and rollback", "define activation and retention", "instrument events privately", "build a metrics dashboard"] });

page({ sub: "Launch", title: "Launch checklist", role: "PM",
  body: `${SEC("CHECK")}${TABLE(["Item", "Owner", "✓"], 9, 9, ["Production URL and domain", "Privacy notice live", "Support channel (Revonix-held)", "Rollback plan written", "Analytics events firing", "Error page and empty states", "Launch message drafted", "Mentor sign-off", "Exam dates checked"])}`,
  tip: "Launch early in the day, mid-week, when the team can respond.",
  ans: "Open answers." });

page({ sub: "Rollback", title: "If launch breaks", role: "Developer",
  body: `${SEC("BUILD")}${TABLE(["What breaks", "Signal", "Rollback step", "Who"], 4, 13, ["Site down", "Sign-up fails", "Data shows to wrong user", "AI gives harmful reply"])}
  ${Q(1, `Which one means: take the site offline immediately? ${ANS(60)}`)}`,
  tip: "Vercel and Netlify can roll back to the last good deploy in one click.",
  ans: "Open. Q1 Data showing to the wrong user (privacy breach); tell the mentor at once." });

page({ sub: "Real users", title: "Who counts as a user?", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Counts toward the 10 real users? Yes or No.")}
  ${TABLE(["Person", "Yes / No"], 6, 10, ["A teammate testing", "Your mother", "A parent from the school WhatsApp group who found your poster", "A classmate who signed up but never did the core action", "A teacher who completed the core action twice", "A bot from a link-sharing site"])}`,
  tip: "Real = not team, not family, and completed the core action.",
  ans: "No, No, Yes (if they completed it), No, Yes (counts once), No." });

page({ sub: "Activation", title: "Define activation", role: "Founder",
  body: `${SEC("BRIEF")}${EX("<b>Activation</b>: the first time a user gets real value (usually the core action). <b>Retention</b>: they come back and do it again in a later week.")}
  ${SEC("CHECK")}${Q(1, "Write activation and retention for each.")}
  ${TABLE(["Product", "Activation", "Retention"], 3, 13, ["Doubt-solver", "Textbook swap", "Our product"])}`,
  tip: "Pick definitions before launch, so you can’t move the goalposts.",
  ans: "Doubt-solver: first helpful hint / asks again next week. Swap: first completed swap / second swap within 30 days. Ours: open." });

page({ sub: "Instrumenting", title: "Events, not people", role: "Developer",
  body: `${SEC("BRIEF")}${CODE(['posthog.capture("core_action_done", { product_area: "booking" });', "// autocapture: OFF   session recording: OFF"], { file: "analytics.js" })}
  ${SEC("CHECK")}${Q(1, "List the 4 events you will track.")}${TABLE(["Event name", "When it fires", "Properties (no personal data)"], 4, 12)}
  ${Q(2, `Why turn off session recording? ${ANS(70)}`)}`,
  tip: "No third-party ad trackers, ever.",
  ans: "Open. Q2 It can capture personal data people type; it isn’t needed to learn." });

page({ sub: "Funnel", title: "Read the launch funnel", role: "Founder",
  body: `${SEC("BRIEF")}${BARS([["Visited", 240], ["Signed up", 60], ["Activated", 18], ["Week 2", 7]], 250, false, 48, 50)}
  ${SEC("CHECK")}${TABLE(["Step", "Rate"], 3, 10, ["Visit → sign-up", "Sign-up → activated", "Activated → returned week 2"])}
  ${Q(1, `Biggest leak, and one idea to fix it: ${ANS(50)}`)}${LINES(1)}`,
  tip: "Fix the leak closest to the core action first.",
  ans: "25%; 30%; ≈39%. Biggest leak: sign-up → activated (70% lost); e.g. shorter onboarding, guide to first action." });

page({ sub: "Dashboard", title: "Weekly dashboard", role: "Metrics Lead",
  body: `${SEC("BUILD")}${TABLE(["Week", "New users", "Activated", "Activation %", "Returned", "Retention %"], 6, 10, ["1", "2", "3", "4", "5", "6"])}`,
  tip: "A spreadsheet dashboard is perfectly fine.",
  ans: "Open answers." });

page({ sub: "Support", title: "Support log", role: "Support Lead",
  body: `${SEC("BUILD")}${TABLE(["Date", "Issue (no personal data)", "Reply sent", "Fixed?"], 6, 12)}
  ${Q(1, `Rule: who may message users, and from where? ${ANS(60)}`)}`,
  tip: "Never DM users from personal accounts.",
  ans: "Open. Rule: only via the Revonix/parent-held support channel." });

page({ sub: "Launch story", title: "Launch day notes", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, "What surprised us on launch day:")}${LINES(3)}
  ${Q(2, "First real user quote:")}${LINES(2)}`,
  tip: "Save this. It goes in your Demo Day pitch.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Intensive B retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Real users who completed the core action: ${ANS(20)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Lite members may switch track now (once).",
  ans: "Open answers." });

/* ======================= SPRINT 4 · JULY ======================= */
unit({ tab: "Jul", month: "July", title: "Iteration Engine", question: "How do we change the product because of evidence, not because of opinions?",
  art: ["loop", "chart", "users"], badge: "Iteration Engine",
  badgeHow: "At least 3 logged hypothesis-driven iterations with keep / kill / double-down decisions, and 4 on-time founder updates.",
  learn: ["write a testable hypothesis", "size a change", "run one change at a time", "decide keep, kill or double down", "mentor a Class 11 team (optional)"] });

page({ sub: "Hypothesis", title: "If we…, then…, because…", role: "Founder",
  body: `${SEC("BRIEF")}${EX("<b>If we</b> [change], <b>then</b> [metric] will move from [x] to [y] <b>within</b> [time], <b>because</b> [evidence].")}
  ${SEC("CHECK")}${Q(1, "Which is testable? Circle one.")}
  ${OPTS(["If we make the app nicer, people will like it more.", "If we cut onboarding from 4 screens to 1, activation will rise from 30% to 45% within 2 weeks, because 6 users quit on screen 3.", "We should add dark mode."], 1)}
  ${Q(2, "Write your first hypothesis.")}${LINES(3)}`,
  tip: "A number, a time limit and a reason.",
  ans: "Q1 the second." });

page({ sub: "ICE", title: "Pick what to try first", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Idea", "Impact 1–10", "Confidence 1–10", "Ease 1–10", "ICE (×)"], 5, 11)}
  ${Q(1, `Top idea: ${ANS(80)}`)}`,
  tip: "ICE is a guide, not a rule. Use judgement too.",
  ans: "Open answers." });

page({ sub: "Iteration log", title: "Iteration log", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["#", "Hypothesis", "Change shipped", "Before", "After", "Decision"], 4, 16, ["1", "2", "3", "4"])}`,
  tip: "Change one thing at a time, or you won’t know what worked.", time: 30,
  ans: "Open answers." });

page({ sub: "Read results", title: "Keep, kill or double down?", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Make a decision for each result.")}
  ${TABLE(["Result", "Decision", "Why"], 4, 13, ["Activation 30% → 46% in 2 weeks", "Retention 20% → 19%", "Sign-ups doubled, activation halved", "Only 4 users saw the change"])}`,
  tip: "Small samples lie. Say ‘inconclusive’ when it is.",
  ans: "Double down; Kill (no effect); Investigate / probably kill (low-quality sign-ups); Inconclusive, run longer." });

page({ sub: "User calls", title: "Talk to active and lost users", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["User type", "Question", "What they said"], 4, 14, ["Active user", "Active user", "Lost user", "Lost user"])}
  ${Q(1, `Pattern across both: ${ANS(80)}`)}`,
  tip: "Lost users teach you the most. Ask kindly why they stopped.",
  ans: "Open answers." });

page({ sub: "Updates", title: "Four founder updates", role: "PM",
  body: `${SEC("BUILD")}${TABLE(["Week", "Metric", "Shipped", "Learned", "On time?"], 4, 14, ["1", "2", "3", "4"])}`,
  tip: "Honest bad news on time beats good news late.",
  ans: "Open answers." });

page({ sub: "Mentoring", title: "Mentor a Class 11 team", role: "Mentor (optional)",
  body: `${SEC("BUILD")}${TABLE(["Session", "Their question", "What I shared", "Follow-up"], 3, 14)}
  ${Q(1, `One thing I learnt by teaching: ${ANS(60)}`)}`,
  tip: "Optional. Earns the Studio Mentor bonus badge.",
  ans: "Open answers." });

page({ sub: "Feature creep", title: "Say no to good ideas", role: "PM",
  body: `${SEC("CHECK")}${Q(1, "Build now, Later, or Never? Give a reason.")}
  ${TABLE(["Request", "Decision", "Reason"], 4, 13, ["A user asks for a chat feature", "Mentor: activation is low", "Teammate wants a logo redesign", "Investor-style friend says ‘add blockchain’"])}`,
  tip: "Every yes is a no to something more important.",
  ans: "Later (doesn’t serve core action yet); Now (core metric); Later; Never (no evidence)." });

page({ sub: "Metrics check", title: "Vanity or real?", role: "Metrics Lead",
  body: `${SEC("CHECK")}${Q(1, "Vanity (V) or actionable (A)?")}
  ${TABLE(["Metric", "V / A"], 6, 10, ["Total page views", "Week-2 retention", "Instagram followers", "Activation rate", "Total sign-ups ever", "Time to first core action"])}`,
  tip: "Actionable metrics tell you what to do next.",
  ans: "V, A, V, A, V, A." });

page({ sub: "Retro", title: "Sprint 4 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${Q(1, `Iterations logged: ${ANS(20)}  Best one: ${ANS(60)}`)}
  ${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}`,
  tip: "Iteration is the engine. Speed of learning wins.",
  ans: "Open answers." });

/* ======================= SPRINT 5 · AUGUST ======================= */
unit({ tab: "Aug", month: "August", title: "GTM Scientist", question: "Which channel brings users who stay, and how does a startup become a real company in India?",
  art: ["megaphone", "gov", "chart"], badge: "GTM Scientist",
  badgeHow: "At least 3 ethical go-to-market experiments compared honestly, and a CBSE 066 Business Plan draft (or a startup one-pager).",
  learn: ["design channel experiments", "compare cost per activated user", "avoid dark patterns (ASCI)", "explain business forms and DPIIT", "write a business plan from real data"] });

page({ sub: "Channels", title: "Pick three channels", role: "Growth Lead",
  body: `${SEC("BUILD")}${TABLE(["Channel", "Who it reaches", "Cost (₹)", "Effort (h)", "Success = ?"], 5, 12, ["School posters", "WhatsApp groups (via parents)", "Teacher referral", "Instagram reel", "Partner NGO"])}
  ${Q(1, `Our three experiments: ${ANS(90)}`)}`,
  tip: "Micro-budget is held and spent by Revonix. Never required.",
  ans: "Open answers." });

page({ sub: "Compare", title: "Cost per activated user", role: "Growth Lead",
  body: `${SEC("BRIEF")}${TABLE(["Channel", "Cost (₹)", "Hours", "Activated users"], 3, 10, ["Posters", "Reel", "Teacher referral"]).replace("<td>Posters</td><td></td><td></td><td></td>", "<td>Posters</td><td>300</td><td>4</td><td>6</td>").replace("<td>Reel</td><td></td><td></td><td></td>", "<td>Reel</td><td>0</td><td>10</td><td>5</td>").replace("<td>Teacher referral</td><td></td><td></td><td></td>", "<td>Teacher referral</td><td>0</td><td>2</td><td>8</td>")}
  ${SEC("CHECK")}${Q(1, "Value each hour at ₹100. Total cost per activated user:")}${TABLE(["Channel", "Working", "₹ per activated user"], 3, 11, ["Posters", "Reel", "Teacher referral"])}
  ${Q(2, `Double down on: ${ANS(50)}`)}`,
  tip: "Count your time. It isn’t free.",
  ans: "Posters (300+400)/6 ≈ ₹117; Reel 1000/5 = ₹200; Referral 200/8 = ₹25. Double down on teacher referral." });

page({ sub: "Ethics", title: "No dark patterns", role: "Everyone",
  body: `${SEC("CHECK")}${Q(1, "OK or dark pattern?")}
  ${TABLE(["Tactic", "OK / Dark"], 6, 10, ["‘Only 2 seats left!’ (not true)", "Clear ‘Unsubscribe’ link", "Pre-ticked box to share contacts", "Honest testimonial with consent", "Hiding the delete-account button", "Free trial that’s easy to cancel"])}
  ${Q(2, `Which ASCI principle covers ‘no misleading claims’? ${ANS(60)}`)}`,
  tip: "ASCI: ads must be honest, decent, and not exploit children.",
  ans: "Dark, OK, Dark, OK, Dark, OK. Q2 Honesty/truthfulness of representations (Chapter I of the ASCI code)." });

page({ sub: "Unit economics", title: "Break-even", role: "Founder",
  body: `${SEC("BRIEF")}${EX("Price ₹99/month. Cost to serve one user ₹19/month. Fixed costs ₹4,000/month (hosting, AI, domain).")}
  ${SEC("CHECK")}${TABLE(["Question", "Working", "Answer"], 3, 12, ["Contribution per user", "Break-even users", "Profit at 80 users"])}
  ${Q(1, `What is ROI if a ₹1,000 poster run brings 5 users who stay 6 months? ${ANS(40)}`)}`,
  tip: "This is CBSE 066 Unit 5 business arithmetic.",
  ans: "₹80; 4000/80 = 50 users; 80×80 − 4000 = ₹2,400. ROI: 5×80×6 = ₹2,400 contribution; (2400−1000)/1000 = 140%." });

page({ sub: "Business forms", title: "At 18: which entity?", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Join each form to its description.")}
  ${MATCH(["Sole proprietorship", "Partnership / LLP", "Private Limited Company", "One Person Company"], ["Two or more partners; LLP limits liability", "Separate legal entity; can raise equity; most startups pick this", "One owner, no separate entity, simplest", "A company with a single member"])}
  ${Q(2, `Why can’t you incorporate now? ${ANS(70)}`)}`,
  tip: "Literacy only. None of this applies until you are 18.",
  ans: "Sole → one owner; Partnership/LLP → partners; Pvt Ltd → separate entity, equity; OPC → single member. Q2 Minors can’t sign binding contracts or be directors." });

page({ sub: "Startup India", title: "DPIIT and funding words", role: "Founder",
  body: `${SEC("CHECK")}${Q(1, "Fill in the blanks.")}
  ${FILL(["DPIIT", "Seed Fund", "angel", "equity", "founders’ agreement"], ["Government recognition as a startup comes from ___.", "The Startup India ___ Scheme gives early grants and loans via incubators.", "An individual who invests early is an ___ investor.", "Giving part-ownership of the company is giving ___.", "Who owns what and what happens if someone leaves is in the ___."])}`,
  tip: "Talk about the founders’ agreement before money appears.",
  ans: "DPIIT, Seed Fund, angel, equity, founders’ agreement." });

page({ sub: "Business plan", title: "Business plan from real data", role: "Founder",
  body: `${SEC("BUILD")}${TABLE(["066 section", "Our evidence"], 7, 12, ["Executive summary", "Market and customer", "Product", "Marketing (GTM results)", "Operations", "Financials (unit economics)", "Risks"])}`,
  tip: "Reuse your iteration log and GTM numbers. No extra busywork.", time: 30,
  ans: "Open answers." });

page({ sub: "Experiment card", title: "GTM experiment card", role: "Growth Lead",
  body: `${SEC("BUILD")}${CODE(["Experiment: ?", "Channel: ?", "Hypothesis: ?", "Budget (₹) / hours: ?", "Success threshold: ?", "Result: ?", "Decision: keep / kill / double down"], { file: "gtm-card.md" })}`,
  tip: "One card per experiment. Three cards for the badge.",
  ans: "Open answers." });

page({ sub: "Honest compare", title: "Write up the results", role: "Founder",
  body: `${SEC("REFLECT")}${Q(1, "Our best channel, with numbers:")}${LINES(2)}
  ${Q(2, "A channel that failed, and what we learnt:")}${LINES(2)}
  ${Q(3, "What we’d try with ₹5,000 (no dark patterns):")}${LINES(2)}`,
  tip: "Failed experiments are evidence too.",
  ans: "Open answers." });

page({ sub: "Retro", title: "Sprint 5 retro", role: "Everyone",
  body: `${SEC("REFLECT")}${TABLE(["Keep doing", "Stop doing", "Try next sprint"], 3, 14)}
  ${Q(1, "The startup sprint ends here for Lite members. Thank-you note to them:")}${LINES(2)}`,
  tip: "September is light for half-yearlies.",
  ans: "Open answers." });
