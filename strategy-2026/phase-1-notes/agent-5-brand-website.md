# Agent 5: Brand and Website Research

Prepared 2026-12-04 by the Brand and Website Researcher, Phase 1. Sources are the live site (attempted) and files in this repository. Quotes are verbatim. Where something could not be checked, these notes say so and do not fill the gap.

---

## 1. Website inventory

**Result: the live website could not be studied. Every fetch attempt failed on 2026-12-04.**

| URL | Method | Result (2026-12-04) |
|---|---|---|
| https://revonixlabs.in/ | curl via agent proxy | `curl: (56) CONNECT tunnel failed, response 403` (the proxy rejected the connection to `revonixlabs.in:443`) |
| https://revonixlabs.in/robots.txt | curl | same 403 |
| https://revonixlabs.in/sitemap.xml | curl | same 403 |
| https://www.revonixlabs.in/ | curl | same 403 |
| https://revonixlabs.in/, /robots.txt, /sitemap.xml | WebFetch | `getaddrinfo ENOTFOUND revonixlabs.in`. The tool says this happens when a host is outside the session's allowed network domains or does not exist. |
| Web search `"Revonix Labs" revonixlabs.in` | WebSearch | Nothing indexed for that name or domain. The nearest hits were unrelated companies with similar names ("Revonex" on Product Hunt, Revoltution Labs, Revin Labs). |

What this means:
- None of these could be recorded: hero copy, page list, CTAs, pricing, social proof, contact methods, tech stack, title/meta, mobile behaviour, or unverifiable claims. No screenshots were taken, because the page could not be reached and Playwright cannot get round a proxy block.
- The site may well exist. The 403 comes from this session's network policy, not from the site. **To unblock:** add `revonixlabs.in` (and `www.revonixlabs.in`) to the session's allowed network hosts, then re-run this section.
- The empty search result is a finding in its own right. As of today the brand has **no visible search footprint** under "Revonix Labs" in the search tool used. Either the site is new or not indexed, or it is indexed under a different name. Agents in Phase 7 should confirm this with Google Search Console or a `site:` query from an unrestricted network.
- No file in the repository contains the string `revonixlabs.in`. The only web references are relative paths (`/demo`) and the Instagram handle `@revonix.labs` (MARKETING_PLAYBOOK.md; proposals/partnership-lab-fee.html).

Evidence from the repo about the state of the website (indirect):
- revonix-partnership-plan.html (dated 25 Oct 2026) budgets "Brochure design, website fixes | 10,000" (₹) as a one-time cost. This implies a site exists but needs work.
- revonix-legal-checklist.html includes "Update letterhead, invoices, website and email signature", "Move the domain, social accounts and Google Business Profile to company ownership", and "Website legal pages ... Privacy policy, terms of use, refund and cancellation policy, and a consent line on the demo and careers forms." So the site should have **demo and careers forms**, and it probably **lacks legal pages** today. This is unverified.
- MARKETING_PLAYBOOK.md sends all traffic to a `/demo` page: "link → `/demo` (or a link page with Demo / Careers / WhatsApp)".

---

## 2. Current positioning and messaging (from repo documents, since the site was unreachable)

The repo describes one consistent current business: **in-school robotics, AI and innovation labs run by Revonix mentors, in Haryana.** This is "Revonix Labs 2.0" (revonix-partnership-plan.html header: "Revonix Labs 2.0 · Founder decision · 25 Oct 2026"). The same plan notes "You closed Revonix once already."

Key verbatim positioning lines:
- Contact block descriptor: "Robotics, AI and innovation labs inside schools · Haryana" (proposals/partnership-lab-fee.html).
- Instagram bio draft: "Robotics • AI • Innovation labs inside schools 🚀 | Haryana | Students build real products | 👇 Free demo for your school" (MARKETING_PLAYBOOK.md §1).
- Brand partnership hero: "Make your school the place parents in your area know for robotics and AI. A Revonix Innovation Lab inside your school, plus a full year of events, content and promotion built around your students, with area exclusivity." (proposals/partnership-brand.html).
- Lab fee hero: "A Revonix Robotics, AI and Innovation Lab inside your school, run by our trained mentors. Parents pay a monthly lab fee, and your school keeps a fixed share of every rupee collected." (proposals/partnership-lab-fee.html).
- WhatsApp pitch: "We run a year-round robotics & innovation program inside schools (NEP 2020 aligned)." (MARKETING_PLAYBOOK.md §6).

Target audience: school principals, owners and trustees (buyers), parents (who influence schools), and mentors (hires). The playbook names five districts for outreach: "Mahendragarh, Rewari, Jhajjar, Gurugram, Bhiwani".

Value proposition: admissions and parent "wow". The playbook table says buyers want "Admissions boost, NEP compliance, parent "wow", low effort."

Offer and pricing (proposals, Session 2027–28):
- Brand & Admissions Partnership: "₹2,400" per student per year ("₹240 a month"), "Minimum 100 students", 3-session term, "no other Revonix partner school within 5 km for 3 years".
- Lab Fee Partnership: "Suggested ₹300–400 per student per month, for 10 months"; "25% of the lab fee stays with the school"; "₹0 setup cost for the school".
- Both: "76 hands-on sessions a year, 2 per week", kits and a mentor supplied, Demo Day plus Final Showcase.

Primary CTA everywhere: **"Free demo class"**, followed by a free 4-week pilot in Jan–Feb 2027.

Claims to watch for verifiability. These appear in repo marketing copy, and some may already be on the site:
- "At [Partner School], Class 6–9 students built 12 working prototypes this term." This is a placeholder template in the WhatsApp script. The claim must be backed by a real school and real count before use.
- "Your Atal Tinkering Lab is idle 90% of the time." No source is given.
- "Founder-led content gets 3–5x the reach of a logo page." This is an internal heuristic with no source.
- "Trained, police-verified Revonix mentor". This is a process promise and needs a documented verification step.
- "12+ reels and videos a year featuring your students". This is a delivery commitment.
- The proposals hedge well: "Press coverage cannot be guaranteed" and "This proposal is indicative."

---

## 3. Brand identity

### Logo
File: `book/shared/revonix-logo.png`. It is byte-identical to `book/class-03/assets/revonix-logo.png`. The file is a 2000×2000 RGB PNG on a **white, non-transparent** background with very large padding; the artwork fills roughly the middle third.

Composition:
- A mark of three slanted parallelogram tiles. Two are lime: one holds a blue circuit-brain icon, the other a glossy 3D chatbot-style robot head with a speech bubble. One grey tile carries the letters "AI".
- The wordmark "Revonix" is set in black and "Labs" in lime, in a geometric sans.

Pixel-sampled logo colours (by frequency, excluding white):
- Lime **#8EF012**
- Black **#000000**
- Grey **#A6A6A6**

Observations:
- The icons in the mark are detailed raster art (gradient robot, small brain). They will not read at favicon or YouTube-watermark size.
- No vector (SVG) or transparent version was found in the repo.
- The robot in the logo is a generic glossy chatbot head. It is **not** Robo Raju.

### Palette in CSS (book/shared/*.css and book HTML)
| Role | Hex | Where |
|---|---|---|
| Brand lime | **#8BEA13** (`--lime`) | maker.css, teacher-guide.css, workbook.css, book-1-hello-computer.html. Near-identical to the logo's #8EF012. |
| Lime dark | **#4F8F00** (`--lime-d`); #5FAE00 in book-1 | same files |
| Lime tints | #F4FBE8, #F3FBE6, #F1FBE2, #EEFBD9 | revonix-builder.css, teacher-guide.css, workbook.css, book-1 |
| Ink | **#111** (`--ink`), #141414 | maker/teacher-guide/workbook, book-1 |
| Soft/paper | #F4F4F1, #FCFCFA, #FFFDF7, rule #C9C9C9 | workbook, maker, book-1 |
| Founder level (Class 11–12) | navy **#14213D**, cream #FBF8F1 | founder.css |
| Creator level rail | #F2F3EF | creator.css |
| Class 3 kid accents | orange #FF8A1F, red #E2453A, yellow #F2C230, blue #3B7FD6, purple #8F6AE0 | book-1-hello-computer.html |
| Robo Raju storybook | brand **#E2572B**, mango #F59A23, sun #FFB627, sky #CFE9F7, leaf #5A9E5A, paper #FFFAF0, ink #3A2A1E | book/class-03/robo-raju.html |
| Proposals and partnership plan | teal accent **#0F6E8C**, ink #16212B, gold #9A6400, line #D5DDE3 | proposals/*.html, revonix-partnership-plan.html |

### Fonts
- Children's materials: **Nunito** (`--font` in revonix-builder, teacher-guide, workbook) plus **JetBrains Mono** for code.
- Each level has its own display face:
  - Maker: Archivo
  - Creator: IBM Plex Sans/Serif/Mono
  - Founder: Inter + Fraunces + JetBrains Mono
- Class 3 storybook: **Baloo 2** + Nunito.
- Proposals and partnership plan: **Bricolage Grotesque** + **Source Sans 3** + JetBrains Mono.

The logo's typeface is not identified in any file.

### Mascot: Robo Raju (plus cast)
Sources: book/class-03/robo-raju-story.md and book/class-03/assets/characters.js. The kit header reads "Revonix Class 3 character kit: Anaya, Kabir, Robo Raju, Dadi + props."

Locked spec: "silver-painted shoebox head with two green bottle-cap eyes and a drawn smile", "bent drinking-straw antenna with a red pom-pom on top", "brown carton body with three drawn buttons (red, yellow, blue)", "white paper-cup arms and legs".

The story already contains a **"Character Consistency Lock (CCLP, STRICT)"** and per-page prompts for "Google's "banana nano" (Gemini image) generator". In practice it is an AI-image production bible.

Pedagogy is built in: sequence, algorithm, bug, debugging, then the move to Scratch. It uses Indian settings (mango lassi, Dadi, durrie, neem tree) and bilingual lines (Hindi).

Minor inconsistencies:
- characters.js draws the antenna pink (`#ff8fb0`) where the spec says only a "bent drinking-straw antenna".
- The art style is "watercolor", which differs from the logo's glossy 3D robot.
- The tool is called "banana nano"; Google's product name is "Nano Banana". This is a naming slip.

### Voice
- Proposals: plain, concrete, numbers-first, honest hedges ("Press coverage cannot be guaranteed").
- Playbook: energetic social-media voice with Hinglish ("Use on-screen text in **Hinglish** + English captions").
- Children's books: warm and simple ("Robo Raju can only do what we tell him").
- Recurring proof devices: "Demo Day", "portfolio", "a working gadget", "Students build real products".

---

## 4. Marketing strategy in the repo (MARKETING_PLAYBOOK.md)

- **Two funnels:** Schools (buyers), with best offer "Free demo class / free lab audit", and Teachers/Mentors (hires).
- **Timing:** "Oct–Jan is the best window... Pitch "Start in April 2027, pilot in Jan–Feb.""
- **Content pillars:**
  - A "Student builds" 40%: real lab footage of kids, needs consent.
  - B "For principals" 25%.
  - C "Behind the brand / founder" 20%.
  - D "Join the team" 15%.
- **Cadence:** "Minimum: **4 reels + 2 carousels + daily stories / week**", built on "Batch-shoot every school visit: 20 clips per visit".
- **Channels:** Instagram (@revonix.labs), LinkedIn (founder-led), YouTube, Google Business Profile, Facebook, WhatsApp Business, and Meta ads at "₹300–500/day" geo-targeted to "Haryana radius 100 km". Also ManyChat auto-DM ("Comment LAB").
- **Outbound:** a list of "200 CBSE/HBSE private schools" (it exists as `leads/Revonix_School_Leads_*.csv/.xlsx`), walk-ins at "5 schools/day", events, referrals, and a "Young Inventor Challenge".
- **KPIs:** for example "School enquiries (form + WhatsApp) | 5–10" per week and "Schools signed (monthly) | 1–2".
- **Golden rule:** "every school visit = content."

---

## 5. Consistency check

Website versus repo: **cannot be assessed**, because the site was unreachable on 2026-12-04. Re-run once `revonixlabs.in` is allowed.

Within the repo:
| Topic | Consistent? | Notes |
|---|---|---|
| Core offer (in-school labs, mentors, kits, Haryana) | Yes | Same across playbook, both proposals and partnership plan. |
| Lime brand colour | Partly | Logo #8EF012 ≈ CSS #8BEA13 in student materials. But **proposals and the partnership plan use teal #0F6E8C, and none uses lime**. The Robo Raju storybook uses orange #E2572B as `--brand`. That makes three different "brand" colours. |
| Typography | No | About seven display families across materials (Nunito, Baloo 2, Archivo, IBM Plex, Inter/Fraunces, Bricolage Grotesque, Source Sans 3). There is no master type spec. |
| Logo use | Weak | No logo is embedded in the proposals (no `<img>` tags found in partnership-brand.html). |
| Programme levels | Mostly | Proposals: "Class 3–5 · Explorer / 6–8 · Builder / 9–10 · Creator / 11–12 · Founder". Lab-fee proposal also says "Class 3–9 one connected programme", while its level list goes to 12 ("Optional add-on"). Curriculum folders use yearly identities (story-explorers, game-builders, young-inventors, maker, coder, shipper, full-stack-designer, ai-product-builder, studio-apprentice, founder-sprint). |
| Mascot | Not connected | Robo Raju appears only in Class 3 books. The playbook, proposals and logo never mention him. The logo robot is a different character. |
| Handle and domain | Unclear | Instagram "@revonix.labs" versus domain revonixlabs.in. The legal checklist plans a trademark for "Revonix". |

---

## 6. Strengths

1. **A distinctive, ownable lime.** #8BEA13/#8EF012 is used consistently across the logo, workbooks and teacher guides, and it stands out against the blue/orange common in Indian edtech.
2. **Robo Raju is a ready-made animation asset.** The character has a strict visual lock, an Indian cast and setting, bilingual lines, and story beats that map one-to-one to concepts. A low-tech cardboard design is also easy for AI video generators to keep consistent across shots.
3. **Real curriculum depth.** Classes 3–12 have workbooks, teacher guides and month plans (book/, curriculum/). This is the hard part of turning videos into "structured courses".
4. **Honest, numbers-first B2B voice.** The proposals already speak a principal's language (NEP 2020, admissions, instalments, exits).
5. **School-sales know-how.** The repo holds lead lists, a seasonal timing insight (Oct–Jan), a demo-to-pilot-to-contract funnel, and a parent-pressure tactic.

---

## 7. Misalignments for the new direction (AI-animated cartoon videos → structured STEM courses, Classes 3–12, licensed to schools)

1. **The offer is labour and hardware, not licensed content.** Every asset sells mentors, kits, lab rooms and "76 hands-on sessions". A content licence removes the mentor, the kit and the "police-verified mentor" promise. The main selling points in the proposals ("Trained ... mentor on campus", "All robotics and electronics kits supplied") stop applying.
2. **The proof assets will not exist in the same form.** The playbook's 40% pillar is "real lab footage" of students building. A video-licensing model needs different proof: classroom screenings, teacher testimonials, learning-outcome data, and sample episodes.
3. **The geography is hyper-local.** "Haryana", "5 km" exclusivity, district lists and walk-ins suit field services. Licensed digital content scales across states and boards (CBSE/ICSE/state). Exclusivity terms and messaging need rethinking.
4. **The logo signals "AI chatbot/robotics", not "animated learning".** The grey "AI" tile and glossy chatbot head lean towards AI and tech. Its raster detail also fails at small sizes such as video watermarks, app icons and YouTube avatars.
5. **The mascot is siloed and stylistically split.** Robo Raju is watercolour and Class-3-only. The logo robot is glossy 3D, and the books' lime/kid palette differs from the storybook's orange "brand". A cartoon-video company needs one mascot system across all grades. That means either an age-adaptive Robo Raju or a cast for each level band.
6. **The visual system is fragmented.** There are three competing brand colours (lime, teal, orange) and about seven display fonts. Video intros, lower-thirds and thumbnails will magnify that inconsistency.
7. **"AI-generated" is a perception risk.** Schools and parents may question AI-made content on accuracy and quality. The current messaging stresses hands-on and "real" work, so a pivot must reframe AI as a production method under human pedagogical review, not as a gimmick. Legal and IP items also become central: rights to AI outputs, voice and likeness. The legal checklist already plans IP assignment and the "Revonix" trademark.
8. **The pricing model does not transfer.** "₹2,400 per student per year" bundles mentors and kits. Licensing will need its own per-school, per-student or per-grade pricing (Phase 3).
9. **There is no web or search presence to build on (as observed).** The search returned nothing for "Revonix Labs". A content brand depends on discoverability (YouTube, SEO, sample lessons). This is unverified until the site can be fetched.
10. **"Hands-on" is a promise the product may not keep.** Products such as "A working gadget by Class 8" require kits. Video courses must either drop that promise or include low-cost activity sheets (the Class 3 "Your turn!" worksheet is a good model).

---

## 8. Reusable brand assets

| Asset | Reuse verdict | Action |
|---|---|---|
| Name "Revonix Labs" | Reuse | Keep (trademark already planned). "Labs" still fits a studio that builds courses. |
| Lime #8BEA13 / #8EF012 + ink #111 + dark lime #4F8F00 | Reuse as core | Make it the single master accent. Retire teal #0F6E8C from customer-facing material, or limit it to documents. |
| Logo | Reuse with refresh | Keep the wordmark and lime/black split. Commission a vector, transparent, simplified mark that works at 32 px. Consider swapping the chatbot head for a Robo Raju silhouette. |
| Robo Raju + Anaya, Kabir, Dadi | Strong reuse | Promote to company-wide mascot and recurring cast. The CCLP consistency lock is directly usable for Gemini/Veo prompts (Phase 5). Fix the antenna-colour mismatch and pick one art style for video. |
| Nunito (+ Baloo 2 for kids' titles, JetBrains Mono for code) | Reuse | Pick one display face and one body face for the brand. Keep level faces only inside books, if at all. |
| Level identities (Explorer/Builder/Creator/Founder; yearly names) | Reuse | These map naturally to course series and seasons. |
| Bilingual / Hinglish voice, Indian settings | Reuse | A clear point of difference for Indian schools. Extend it to voice-over. |
| B2B proposal tone and structure | Reuse | Rewrite the content around licensing, but keep the format (key numbers, what school provides, exit terms). |
| Free demo → pilot → April start funnel; Oct–Jan timing; lead lists | Reuse | Change "free demo class" to "free sample unit / screening". |

---

## 9. Open questions

1. What is actually on https://revonixlabs.in/ today? This needs network access to the host, then a full crawl, screenshots, title/meta and claims audit. Who controls the domain (the legal checklist says it is not yet company-owned)?
2. Does @revonix.labs exist, and how many followers and how much content does it have? Is there a YouTube channel or a Google Business Profile?
3. Is there a vector or source file for the logo, and who holds its copyright (designer contract or IP assignment)?
4. Should Robo Raju become the all-grade mascot, or is a different cast needed for Classes 9–12, whose audience may find a cardboard robot childish?
5. Which art style should the videos use: the watercolour storybook look or a cleaner cartoon look? This depends on what Gemini/Veo can keep consistent (Phase 5).
6. Are any website or playbook claims ("12 working prototypes", partner-school results, "idle 90%") already published? If so, are they substantiated?
7. Will the in-school lab business continue alongside licensing (a hybrid), or stop? The answer decides whether "mentors, kits, Demo Day" messaging stays.
8. How should AI-generated content be disclosed to schools and parents, and what human QA is promised?
9. Is "Revonix" clear for trademark in education and animation classes (Classes 9, 16, 41)? The legal checklist plans to file but shows no search result.
