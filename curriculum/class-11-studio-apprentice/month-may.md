# May Module — Studio Tech Bootcamp

Placement: between Month 1 (April) and Month 2 (July) · 8 sessions (Studio 90 / Check-in 60 alternating, S1 Studio) · Driving question: *"What would a Studio team need on the shelf so every client site starts fast, accessible and safe?"*

**Artifact:** the reusable **Studio starter template**: a client-ready site stack with a CMS-style content structure, accessibility defaults and a Lighthouse checklist. This is internal studio work: **no client contact in May; any contact with a client or their material happens only with a Studio Lead present.** Nothing in May is graded on revenue, hours billed or clients won.

- **Outcomes (students will be able to):**
  1. Set up and document a client-ready site stack (static site, components, content files, preview deploy) that a teammate can reuse in under 15 minutes.
  2. Separate content from layout using a CMS-style structure (Markdown or JSON content, editable fields) and explain why clients need this.
  3. Audit a page for accessibility (alt text, contrast, headings, keyboard, `lang`) and reach Lighthouse Accessibility, Performance and SEO scores of at least 90 on a mid-range phone profile.
  4. Write a README and handover checklist so someone else can use the template and a Studio Lead can approve it.
- **Standards:** CBSE 066 (Class 11): *Entrepreneurship: concept and functions* (an agency's reusable assets and tools as operating capital), *Understanding the market* (what clients expect from a vendor), *business arithmetic* (time saved by reuse, simple cost of delay). Cross-refs: CBSE 803 Web Application, CSTA 3B-AP-17, 3B-AP-20, 3A-IC-25; NEP 2020 vocational exposure.
- **Materials:** laptops with VS Code, Git, Node LTS; GitHub org repo access; Netlify or Cloudflare Pages preview deploys (free tier); a mid-range Android phone or Chrome device emulation; Lighthouse in Chrome DevTools; a free headless CMS or Markdown-based editor (Decap/Pages CMS); printed PR checklist and Lighthouse scorecard; summer note: schedule heavy builds early before 12 noon when labs are cooler.
- **Vocabulary:** starter template, boilerplate, component, content model, CMS, front matter, preview deploy, environment variable, Lighthouse, Core Web Vitals, WCAG AA, contrast ratio, handover, scope creep (internal), definition of done.
- **Professional ethics micro-lesson (S4, 12 min), "Reuse Without Copying Wrongly":** Studio templates may include open-source code only with a licence we can honour (MIT, Apache). Scenarios: pasting a paid theme, using a stock image without a credit, leaving a client's data in a demo. Rules: credit sources in the README, never commit secrets or real client data, ask your Studio Lead when unsure. Link to the April agreement and DPDP basics.
- **Skill Badge: Template Smith.** Criteria: (1) template repo builds and deploys a preview from a clean clone, tested by a teammate; (2) CMS-style content model with at least 3 editable content types; (3) Lighthouse Accessibility ≥90 and Performance ≥85 on the sample page; (4) README plus handover checklist rated Proficient; (5) licence and credit audit passed; (6) Studio Lead sign-off. Not tied to any revenue measure.
- **Parent update (send after S8):** In May the studio team built an internal toolkit: a reusable website starter kit that all future student teams will use. There was no contact with any client; all work was reviewed by a Studio Lead. Students learned to check websites for accessibility and speed, and to write instructions for others. Ask them how a person with a screen reader would use their page. Hour limits and exam-time pauses remain in force.
- **Troubleshooting:**
  1. Power cuts or slow broadband in May heat: commit and push every 20 minutes; keep a local `npm` cache and offline Lighthouse in DevTools; fall back to the shared pre-built repo ZIP on a pen drive.
  2. Team merge conflicts on the template: one team member owns each folder; use short branches and the April PR flow; Studio Lead pairs on the first conflict.
  3. Lighthouse scores swing between runs: always test in an incognito window, mobile profile, three runs, record the median; fix images and fonts first.

## Session plan

| Lesson ID | Type | Objective | Flow (minutes) | Deliverable |
|---|---|---|---|---|
| LF-C11-MAY-S1 | Studio 90 | Define the template's requirements and choose the stack | 10 Stand-up and Studio Lead briefing · 15 "What did our last three internal pages need?" requirements wall · 25 Compare 2 stack options with a decision matrix · 25 Scaffold repo, branches and issues board · 15 Assign folder owners | Written requirements (10 bullets) + stack decision log + repo with issues |
| LF-C11-MAY-S2 | Check-in 60 | Review the plan with the Studio Lead and fix risks | 5 Stand-up · 20 Each team demos repo and board · 20 Lead feedback on scope (must/should/could) · 10 Risk list: top 3 · 5 Next steps | Updated issue board with MoSCoW labels |
| LF-C11-MAY-S3 | Studio 90 | Build layout, components and design tokens | 5 Stand-up · 10 Mini-lesson: tokens, components, semantic HTML · 45 Build header, hero, card, footer, form as components · 20 PRs and peer review (kind, specific, actionable) · 10 Merge and preview deploy | Merged component library on a live preview URL |
| LF-C11-MAY-S4 | Check-in 60 | Licence, credit and secrets audit with the Studio Lead | 5 Stand-up · 12 Ethics micro-lesson · 20 Audit repo for licences, images and secrets · 15 Fix findings, add credits to README · 8 Agree what is "safe to demo" | Completed audit sheet + corrected README credits |
| LF-C11-MAY-S5 | Studio 90 | Add CMS-style content structure | 5 Stand-up · 10 Mini-lesson: content vs presentation · 20 Design 3 content models (page, service, testimonial placeholder) · 40 Wire Markdown/JSON content into components, add an editor UI · 15 Teammate test: edit content without touching code | Working content model with editor UI and 3 content types |
| LF-C11-MAY-S6 | Check-in 60 | Accessibility and Lighthouse review | 5 Stand-up · 15 Live demo of keyboard-only and screen-reader walk-through · 25 Run Lighthouse x3, log median scores, list top 5 fixes · 10 Lead coaches prioritisation · 5 Plan fixes | Baseline score table + prioritised fix list |
| LF-C11-MAY-S7 | Studio 90 | Fix, optimise and document | 5 Stand-up · 40 Implement fixes (alt text, contrast, heading order, image sizes, font loading) · 20 Re-test and record before/after scores · 20 Write README and handover checklist · 5 Open final PR | Merged final PR with before/after Lighthouse scores + README + checklist |
| LF-C11-MAY-S8 | Check-in 60 | Handover test, Lead sign-off and badge review | 5 Stand-up · 20 Another team clones and deploys in 15 minutes using only the README · 15 Studio Lead sign-off against checklist · 10 Retro: what to improve · 10 Preview July: client craft | Signed-off starter template tagged v1.0 + retro notes |

## Project / deliverable brief

Each team of 4 delivers the **Revonix Studio starter template v1.0**: a documented repo that builds from a clean clone, deploys a preview, supports editable content without touching code, and meets the accessibility and performance targets above. Individual contribution is evidenced by PRs, reviews and the handover test, not by hours or output volume. All work stays internal; the Studio Lead approves the tag.

| Criterion | Beginning (1) | Developing (2) | Proficient (3) | Exemplary (4) |
|---|---|---|---|---|
| Technical build | Does not build from a clean clone | Builds with manual fixes | Builds, previews and deploys cleanly with reusable components | Adds tokens, env config, helpful error messages and a CI check |
| Accessibility & performance | Fewer than half of checks pass | Scores below 90 on one or more | Accessibility ≥90 and Performance ≥85, keyboard usable | All scores ≥95, with documented reasons for each fix |
| Documentation & handover | README missing or unclear | README lists steps, gaps remain | Another team succeeds in 15 minutes with the checklist | Troubleshooting, credits and "how to extend" sections tested by a stranger |
| Professional practice | Skips reviews or credits | Reviews done late, partial credits | Kind and specific PR reviews, full licence audit, secrets clean | Coaches a peer, raises a risk early, records decisions in a log |

## Hand-off to Month 2

July's Client Craft unit assumes your template exists: you will use it to prototype a mock proposal's demo site and to estimate how much time it saves. Studio Leads keep the v1.0 tag; July discovery role-plays still use fictional clients only, and any live shadowing happens only with a Studio Lead present.
