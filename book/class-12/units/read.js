/* Class 12 "Let's learn" pages: one or two textbook-style reading pages at the start of each unit,
   so students read the idea before they practise it. Also sets the photo on each unit opener.
   Load after units-a.js and units-b.js. Photo credits are in photos/credits.js. */

const READ = [
  /* 1 · Idea Lock */
  { photo: "photos/u1.jpg", read: [
    { title: "Locking the idea", photo: "photos/u1.jpg", caption: "A lock and key. Before building, a team “locks” one idea and one user action.",
      body: `<p>In Class 11 you interviewed 30 people and ran a smoke test. Now you decide: <b>is the evidence strong enough to spend the summer building?</b></p>
      <h3>The Idea Lock memo (one page)</h3>
      <ul><li><b>User</b> — exactly who (not “everyone”).</li><li><b>Problem</b> — with interview quotes and numbers.</li><li><b>Evidence</b> — how many of 30 had it; smoke-test conversion.</li><li><b>Core action</b> — the <i>one</i> thing a user must do to get value (e.g. “record a credit entry”).</li><li><b>Risks</b> — what could prove us wrong?</li></ul>
      <h3>MVP spec</h3>
      <p>An <b>MVP</b> (minimum viable product) does the core action well, and almost nothing else. Write: must-have screens, data stored, what is <b>out</b>, and the date it goes live.</p>
      <h3>Founder rituals</h3>
      <p>A weekly 30-minute meeting: last week’s numbers, what we learned, one decision, who does what. Write decisions down.</p>`,
      words: [["MVP", "the smallest product that delivers the core value"], ["core action", "the one thing users do that gives them value"]],
      tight: true,
      know: "Paul Graham of Y Combinator advises founders to “do things that don’t scale” at first — serve early users by hand." },
  ]},
  /* 2 · MVP Shipped */
  { photo: "photos/u2.jpg", read: [
    { title: "Building the MVP safely", photo: "photos/u2.jpg", caption: "A student building at a coding workshop in West Bengal.",
      body: `<h3>One-week sprints</h3>
      <p>Each week ends with something working on a real URL — even if small. Week 1: sign-in. Week 2: the core action. Week 3: polish and test.</p>
      <h3>Data model first</h3>
      <p>Decide the tables before coding: <code>users</code>, <code>entries</code> (user_id, amount, date, note). Store the <b>least</b> data you need.</p>
      <h3>Security: RLS</h3>
      <p><b>Row-Level Security</b> rules make the database itself refuse to show one user another user’s rows. Test it by signing in as two different users.</p>
      <h3>Privacy and consent</h3>
      <p>Before launch: a plain-language <b>privacy notice</b> and a clear consent step. Users under 18 need a parent’s consent under India’s DPDP Act.</p>
      <h3>Hallway test</h3>
      <p>Hand the phone to someone who has never seen it: “Please record a credit of ₹200.” Watch silently. Fix what confuses them.</p>`,
      words: [["RLS", "row-level security: database rules about who sees which rows"], ["consent", "clear permission to use someone’s data"]],
      tight: true },
  ]},
  /* 3 · Launch Pilot */
  { photo: "photos/u3.jpg", read: [
    { title: "Launch and measure", tight: true, photo: "photos/u3.jpg", caption: "ISRO’s family of launch vehicles — every launch is planned, measured and learned from.",
      body: `<p>A <b>pilot</b> is a launch to a small group of <b>real</b> users — at least 10 who are not friends or family.</p>
      <h3>Before launch</h3>
      <p>Checklist done · a support channel (email/WhatsApp via the team account) · a <b>rollback</b> plan to restore the last working version.</p>
      <h3>The two numbers that matter</h3>
      <div class="two"><div class="bx"><b>Activation</b><br>% of sign-ups who complete the core action at least once.<br><i>8 of 12 = 67%</i></div><div class="bx"><b>Retention</b><br>% still doing it a week later.<br><i>4 of 8 = 50% week-1 retention</i></div></div>
      <h3 style="margin-top:4mm">Measure privately</h3>
      <p>Log <b>events</b> (“entry_created”), not personal details. Build a simple dashboard: sign-ups, activation, retention by week.</p>
      <p>Sign-ups feel good but mean little. <b>Retention</b> shows whether you solved a real problem.</p>`,
      words: [["activation", "users who reach the core value"], ["retention", "users who come back"], ["rollback", "returning to the last working version"]],
      know: "Many investors look at retention before anything else — it’s the clearest sign people truly need a product." },
  ]},
  /* 4 · Iteration Engine */
  { photo: "photos/u4.jpg", read: [
    { title: "Changing because of evidence", photo: "photos/u4.jpg", caption: "Comparing versions on a phone. Change one thing, measure, decide.",
      body: `<p>Opinions are cheap — everyone has an idea for your product. Good founders change things because of <b>evidence</b>.</p>
      <h3>A testable hypothesis</h3>
      <div class="bx">If we <b>add a reminder after 3 days</b>, then <b>week-1 retention</b> will rise from <b>50% to 65%</b>, because <b>users said they forget to open the app</b>.</div>
      <h3 style="margin-top:4mm">Rules</h3>
      <ul><li><b>One change at a time</b>, or you won’t know what worked.</li><li>Decide the success number <b>before</b> you look at results.</li><li>Run long enough to get a fair sample.</li></ul>
      <h3>Keep, kill or double down</h3>
      <p>Hit the target → keep it. Missed badly → remove it. Big win → do more of it. Write each decision in your log.</p>`,
      words: [["iteration", "one cycle of change, measure, decide"], ["A/B test", "comparing two versions with different users"]] },
  ]},
  /* 5 · GTM Scientist */
  { photo: "photos/u5.jpg", read: [
    { title: "Go-to-market, honestly", photo: "photos/u5.jpg", caption: "T. Nagar market, Chennai. Somewhere in a crowd like this are your users — how will they find you?",
      body: `<p><b>Go-to-market</b> (GTM) is how users find you. Treat each channel as an experiment: WhatsApp groups, posters, a school stall, Instagram, partnering with a shop association.</p>
      <div class="bx"><b>Cost per activated user</b> = money + hours spent ÷ users who completed the core action. Compare channels on <i>this</i>, not on likes or views.</div>
      <h3 style="margin-top:4mm">No dark patterns</h3>
      <p>Fake countdown timers, hidden charges, pre-ticked boxes and fake reviews are dishonest — and the <b>ASCI</b> guidelines and consumer law in India prohibit misleading ads.</p>
      <h3>Becoming a company in India</h3>
      <p>Students under 18 can’t be company directors. At 18, founders often start as a <b>sole proprietorship</b> or <b>LLP</b>, and later form a <b>private limited company</b>. A <b>DPIIT</b>-recognised startup can get Startup India benefits like tax breaks and easier compliance.</p>`,
      words: [["GTM", "go-to-market: how you reach users"], ["dark pattern", "a design trick that misleads users"], ["DPIIT", "the government department that recognises startups"]],
      tight: true },
  ]},
  /* 6 · Market Mapper */
  { photo: "photos/u6.jpg", read: [
    { title: "Sizing the market", photo: "photos/u6.jpg", caption: "Hogg Market, Kolkata. How many of these shoppers — and shopkeepers — could be your users?",
      body: `<p>Investors and judges ask: <i>how big could this get?</i> Estimate from the bottom up, with sources:</p>
      <table class="tbl" style="font-size:10.5pt"><tr><th></th><th>Meaning</th><th>Example</th></tr><tr><td><b>TAM</b></td><td>everyone who could ever use it</td><td>all small shops in India</td></tr><tr><td><b>SAM</b></td><td>those you can actually reach</td><td>shops in our city with smartphones</td></tr><tr><td><b>SOM</b></td><td>those you can realistically win soon</td><td>200 shops in 3 markets in year 1</td></tr></table>
      <h3 style="margin-top:3mm">Competitor map</h3>
      <p>List direct competitors (other apps), indirect ones (paper notebooks, WhatsApp notes) and doing nothing. Compare on the 4–5 things users care about most.</p>
      <h3>Deck v2</h3>
      <p>Replace every claim with evidence: real retention, real quotes, sourced market numbers. Mark anything still assumed.</p>`,
      words: [["TAM / SAM / SOM", "total, serviceable and obtainable market"], ["competitor", "anything users use instead of you"]],
      know: "India has more than 6 crore small businesses — one reason so many Indian startups serve shopkeepers." },
  ]},
  /* 7 · Pitch Ready */
  { photo: "photos/u7.jpg", read: [
    { title: "The 3-minute pitch", photo: "photos/u7.jpg", caption: "A winning team receiving their trophy at a student hackathon.",
      body: `<table class="tbl" style="font-size:10.5pt"><tr><th>Time</th><th>Part</th></tr><tr><td>0:00–0:30</td><td><b>Story</b>: one real user, one real moment of pain</td></tr><tr><td>0:30–1:00</td><td><b>Problem</b> and who has it (evidence)</td></tr><tr><td>1:00–1:45</td><td><b>Demo</b> of the core action</td></tr><tr><td>1:45–2:30</td><td><b>Traction</b>: activation, retention, what you changed</td></tr><tr><td>2:30–3:00</td><td><b>Market, team, ask</b></td></tr></table>
      <h3 style="margin-top:3mm">Demo without risk</h3>
      <p>Use a test account with ready data, turn off notifications, have a recorded video and screenshots as backup.</p>
      <h3>Hard questions</h3>
      <ul><li>“Why won’t a big company just copy you?”</li><li>“What happens to user data if you stop?”</li><li>“What’s your weakest number?”</li></ul>
      <p>Answer briefly and honestly. “We don’t know yet — here’s how we’ll find out” is a strong answer.</p>`,
      words: [["traction", "evidence that real users want your product"], ["ask", "what you want from the audience"]],
      tight: true },
  ]},
  /* 8 · Portfolio Pro */
  { photo: "photos/u8.jpg", read: [
    { title: "Four years in one portfolio", photo: "photos/u8.jpg", caption: "Young builders presenting their work.",
      body: `<p>Your portfolio now covers four years of building: a Class 9 product, a Class 10 AI tool, Class 11 client work and a Class 12 startup.</p>
      <h3>Pick 4–5 case studies</h3>
      <p>Choose work that shows <b>range</b> (design, code, research, leadership) and <b>impact</b>.</p>
      <h3>Write impact with evidence</h3>
      <div class="two"><div class="bx"><b>Weak</b><br>“Made an app for shops.”</div><div class="bx"><b>Strong</b><br>“Led a 3-person team to launch a credit tracker; 23 shops used it, 52% still active after 4 weeks.”</div></div>
      <h3 style="margin-top:4mm">Colleges and recommendations</h3>
      <p>Your case studies can feed college essays — the same honest story of problems, failures and what you learned. Ask your Studio Lead or teacher for a recommendation <b>at least a month</b> ahead, with a one-page summary to help them.</p>`,
      words: [["impact", "the real difference your work made"], ["recommendation", "a letter from a mentor about your work"]] },
  ]},
  /* 9 · Demo Day */
  { photo: "photos/u9.jpg", read: [
    { title: "Demo Day and graduation", photo: "photos/u9.jpg", caption: "Student winners at an Indian hackathon. External judges reward evidence, not hype.",
      body: `<h3>Rehearse under pressure</h3>
      <p>Pitch to people who will interrupt you, with a timer. Practise the demo failing, and switching to the backup calmly.</p>
      <h3>Running a booth</h3>
      <ul><li>A one-line sign: who it’s for and what it does.</li><li>A 30-second version for walk-ups.</li><li>A way to try it: a QR code to a demo account.</li><li>A notebook to collect feedback and contacts (with permission).</li></ul>
      <h3>Learning from judges</h3>
      <p>Write down every piece of feedback, even if it stings. Sort it: <i>agree and act</i>, <i>test it</i>, or <i>disagree, with reason</i>.</p>
      <h3>Graduating as founders</h3>
      <p>You leave with a product, real users, evidence and a team. Whatever you do next, these are the skills of a builder.</p>`,
      words: [["booth", "a stand where visitors try your product"], ["feedback", "information that helps you improve"]],
      know: "Competitions like the Diamond Challenge and SBI Youth Ideathon welcome school founders — your Demo Day work can become an entry." },
  ]},
  /* 10 · Handover & Alumni */
  { photo: "photos/u10.jpg", read: [
    { title: "Continue, hand over or pause", photo: "photos/u10.jpg", caption: "Founders and mentors at the end of a long build.",
      body: `<p>Board exams come first. Your users still deserve care. Choose one path, together:</p>
      <div class="two" style="grid-template-columns:1fr 1fr 1fr"><div class="bx"><b>Continue</b><br>Light maintenance only, with a named owner and limited hours.</div><div class="bx"><b>Hand over</b><br>To a Class 11 team or partner, with a full handover doc.</div><div class="bx"><b>Pause</b><br>Tell users, freeze sign-ups, keep data safe, set a review date.</div></div>
      <h3 style="margin-top:4mm">Protecting users’ data</h3>
      <p>If you pause or close: let users export their data, delete what you no longer need, revoke keys, and remove team members’ access you no longer need.</p>
      <h3>Joining the alumni network</h3>
      <p>As a Revonix graduate you can mentor younger teams, judge Demo Days and find co-founders for what comes next. The ladder you climbed — Explorer, Builder, Creator, Founder — is now yours to help others climb.</p>`,
      words: [["pause notice", "a clear message telling users the product is paused"], ["alumni", "graduates who stay connected"]] },
  ]},
];

READ.forEach((r, i) => { const u = WB.units[i]; if (!u) return; if (r.photo) u.photo = r.photo; u.read = r.read; });
