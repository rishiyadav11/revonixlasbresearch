# Research Brief: EXPLORER Level (Classes 3–5, ages ~8–11)

*Revonix Labs curriculum research. Prepared October 2026. Scope: computational thinking (CT), Scratch/ScratchJr, and AI literacy taught through play and storytelling. Visible outputs: animated stories and simple games.*

---

## 1. Executive summary

- **The Indian context changed in 2026.** CBSE introduced a Computational Thinking & AI (CT&AI) curriculum for Classes 3–8 from session 2026–27, announced 1 April 2026. For Classes 3–5 (NCF-SE's "Preparatory Stage"), it is **unplugged, puzzle-based CT built into Mathematics and "The World Around Us" (TWAU) periods**, with about **50 hours a year** suggested and **no coding tool or AI tool**. Formal AI content starts in Classes 6–8.
- **This is Revonix's opening.** Schools will cover CT *reasoning*. Revonix should cover CT *creation*: plugged Scratch projects, stories and games that parents can see, plus age-appropriate "how machines learn" play. Map every module to the CBSE CT strands (abstract thinking, pattern recognition, decomposition, algorithmic thinking) so schools see Revonix as **reinforcing, not competing with**, the mandated curriculum.
- **Global benchmarks agree on the formula for ages 8–11.** Block-based creative coding (Scratch), CSTA 1B practices (decompose, remix, iterate, debug, explain), and AI literacy taught *conceptually* (pattern-finding, training data, bias, "AI is made by people"). Children do **not** use open-ended generative chatbots at this age.
- **Child-data law is the hard constraint.** India's DPDP Act 2023 and the DPDP Rules (notified November 2025, phased in) treat **everyone under 18** as a child. They require *verifiable parental consent* and ban tracking, behavioural monitoring, and targeted ads aimed at children. The US COPPA amendments (compliance date 22 April 2026) add biometrics such as face and voice to "personal information". Design around tools that are **accountless or run in the browser**.

---

## 2. Standards and frameworks

### 2.1 CBSE / NEP 2020 / NCF-SE 2023 (primary reference for Indian schools)

| Item | What it says (Classes 3–5) |
|---|---|
| Stage | NCF-SE "Preparatory Stage" = Grades 3–5, the bridge between the Foundational and Middle stages |
| CBSE CT&AI curriculum | Launched April 2026 for 2026–27. Classes 3–5 = introduction to CT. Classes 6–8 = advanced CT plus foundational AI. Developed with IIT Madras, Azim Premji University, and others, with curation by IIT Gandhinagar's CCL. Approved by NCERT. Comes with a Teachers' Handbook and Teaching Learning Material (TLM) |
| Time | **50 hrs/year** across the Preparatory Stage, *integrated* into Maths and TWAU periods rather than taught as a separate subject (Class 5 Teacher Handbook) |
| Class 5 curricular goals | CG-1 problem solving with procedural fluency. CG-2 analytical, verbal, and visual reasoning. CG-3 **basic concepts of computers, hardware and software** |
| Learning-outcome strands | **Abstract thinking** (3D views, flips/turns, symmetry, missing parts). **Pattern recognition** (number, shape, and letter progressions). **Decomposition** (multi-clue problems, tables, sorting). **Algorithmic thinking** (grid movement, multi-step rules, ordering, sequences) |
| Pedagogy | Games, puzzles, interactive worksheets, group work. "Process of thinking > correct answer" |
| Assessment | Formative and competency-based. CT puzzle tests, group tasks, a **Teacher Observation Journal**, and credit for creativity |
| Handbook design | Follows the NCERT Maths textbook chapter by chapter, e.g. *Maths Mela* Class 5: "We the Travellers", "Fractions", "Angles as Turns", "Maps and Locations", "Data Through Pictures" |

**Implication:** Tie Revonix lessons to the same NCERT chapter themes. For example, "Angles as Turns" links to Scratch `turn 90°` and pen drawing, "Maps and Locations" to grid-maze games, and "Data Through Pictures" to sorting training data. A school can then count Revonix time toward its CT hours. Commentators have flagged that schools lack teacher training and timetable hours for CT&AI, which strengthens a "turnkey partner" pitch.

### 2.2 CSTA K-12 CS Standards, Level 1B (Grades 3–5)

Key Algorithms & Programming (AP) standards to build progression around:
- **1B-AP-08/09/10** (from the 2017 numbering): compare and refine algorithms, use variables, build programs with sequences, events, loops, and conditionals.
- **1B-AP-11** Decompose problems into subproblems.
- **1B-AP-12** Modify, remix, or incorporate parts of existing programs.
- **1B-AP-13** Plan iteratively, considering user preferences.
- **1B-AP-15** Test and debug.
- **1B-AP-16** Take on collaborative roles (driver/navigator).
- **1B-AP-17** Explain choices through comments, presentations, and demos.

Other 1B strands cover computing systems (hardware/software, troubleshooting), data (collect and visualise), and impacts of computing (accessibility, online safety, digital footprint). CSTA published a **revised standards document in 2025**. Check the final numbering against it before publishing alignment tables.

### 2.3 ISTE Standards for Students

Use as the "disposition" layer: **Empowered Learner, Digital Citizen, Knowledge Constructor, Innovative Designer, Computational Thinker, Creative Communicator, Global Collaborator**. At the Explorer level, prioritise Computational Thinker, Creative Communicator (stories), and Digital Citizen.

### 2.4 AI literacy frameworks

- **AI4K12 "Five Big Ideas":** (1) Perception, (2) Representation & Reasoning, (3) Learning ("computers learn from data"), (4) Natural Interaction, (5) Societal Impact. Grade-band progression charts exist for 3–5 (draft). For this band the emphasis is: sensors versus human senses, sorting and decision trees, *training data → model → prediction*, and the idea that AI can be unfair if its data is unfair.
- **UNESCO AI Competency Framework for Students (2024):** 12 competencies in 4 dimensions (Human-centred mindset, Ethics of AI, AI techniques & applications, AI system design), each at 3 levels (**Understand → Apply → Create**). Explorer should sit at the **"Understand"** level for all four dimensions, with a light "Apply" step (training a classifier).

---

## 3. Benchmark curricula

| Program | Ages/grades | What to borrow |
|---|---|---|
| **Creative Computing Curriculum** (Harvard Creative Computing Lab, Scratch 3.0) | 8+ | 7 units (Unit 0 "Getting Started" → Arts → Stories → Games → Final project). **Design notebooks, critique groups, "remix" culture, CT concepts/practices/perspectives framework** (Brennan & Resnick) |
| **ScratchJr** | 5–7 | Use only as a 2–3 session on-ramp for Class 3 children who have never coded |
| **Code.org CS Fundamentals** | Course C (gr 2–3), D (3–4), E (4–5) | A clean concept order (sequence → loops → events → conditionals → variables/functions in Sprite Lab). Unplugged lessons such as "Graph Paper Programming" and "My Robotic Friends" |
| **Code.org Hour of AI** (Dec 2025) | 3+ | **AI for Oceans** (train a model on fish versus trash, then see bias), Dance Party: AI Edition / Mix & Move with AI. Code.org runs **India Hour of AI partners** (ENpower, LFE, Creya, SwiftChat) |
| **Day of AI** (MIT RAISE) | Separate 3–5 band | Free under CC BY-NC-SA. 30–45 min lessons. The 3–5 theme is **machine learning and bias** (Teachable Machine, "AI Blueprint/Bill of Rights"). Has an India programme |
| **AI4K12** | K-12 | Concept progression charts |
| **CS Unplugged** (Univ. of Canterbury) | 5–14 | Binary cards, sorting networks, error detection (parity magic trick), "Kidbots" |
| **Raspberry Pi Foundation** | Code Club 9–13; Experience AI is **11–14** | Code Club Scratch project paths for after-school clubs. Experience AI is too old for Explorer and works as a *bridge* for Class 6+ |
| **Machine Learning for Kids** (Dale Lane) | 8+ | Train text/image/number models and use them in Scratch ("Try it now" mode needs no account but can't save) |

### Research evidence: unplugged versus plugged

- For **ages 5–7**, unplugged programming produced larger CT gains than ScratchJr in a 5×45-minute study (Netherlands, 2022).
- For **elementary ages 8+**, studies find **no difference in concept mastery** between unplugged-first and plugged-first. Unplugged-first improved self-efficacy. Plugged work gave higher perceived competence and more fun (a Hong Kong study with 400 fourth-graders).
- Researchers note unplugged work is **not sufficient alone**.
- **Conclusion:** use a short unplugged *warm-up/concept hook* and then plugged *making*. Shift the ratio toward plugged as the child ages.

---

## 4. Safe, free AI tools for ages 8–11 (2026) and legal constraints

### 4.1 Legal guardrails

- **India DPDP Act 2023 + DPDP Rules 2025:** A child is anyone under **18**. A data fiduciary such as Revonix needs **verifiable parental consent** under Rule 10. Accepted routes include verified records, parent-supplied details, or a DigiLocker-type token. Revonix **must not track or behaviourally monitor children or target ads at them**. Schools get a narrow Schedule 4 exemption limited to their own educational activities. That exemption does not automatically extend to a third-party vendor using data for other purposes.
- **US COPPA (amended 2025, compliance by 22 April 2026):** This applies to the US tools Revonix uses. Biometric identifiers (face, voice) now count as personal information. Separate consent is required for ad use. The school-authorisation exception was **not** finalised.
- **Consumer GenAI age gates (verify against current terms before every term):** ChatGPT is 13+ (parental consent 13–18). Gemini is 13+, though under-13s can be enabled via Google **Family Link** or Workspace for Education. Claude consumer apps are 18+. **Conclusion: no student logins to general chatbots in Explorer.** If a generative demo is needed, the *teacher* runs it on a projector.
- **Scratch accounts:** Parental/guardian email confirmation is required for young users. Unverified accounts can create and save but cannot share or comment. **Teacher Accounts** let a teacher create student accounts without student emails. Recommend Teacher Accounts plus parental consent at enrolment, using first-name + number usernames and no photos.

### 4.2 Recommended tool stack

| Tool | Use | Data posture | Verdict |
|---|---|---|---|
| **Scratch 3** (online with Teacher Account, or **Scratch Desktop offline**) | Core creation platform | Offline desktop app = no data collection | **Core** |
| **Scratch extensions**: Text-to-Speech, Translate, Video Sensing, Music, Pen | "AI-flavoured" features inside safe Scratch | Video Sensing uses the webcam locally | Core (Class 4–5) |
| **ScratchJr** (tablet app) | On-ramp for first-time Class 3 coders | Local app, no account | Optional |
| **Google Teachable Machine** | Train image/sound/pose classifiers | **No account. Training runs in the browser tab. Samples are not uploaded unless saved to Drive** | **Core AI tool**. Prefer *object* and *sound* models over faces |
| **Code.org AI for Oceans / Hour of AI** | Guided ML and bias lesson | Playable without login | Core (Class 4) |
| **Machine Learning for Kids** | Text/image ML into Scratch | "Try it now" works without an account (cannot save). Teacher-created class accounts are available | Class 5, teacher-managed |
| **Quick, Draw! / AutoDraw** (Google) | Shows how AI recognises sketches | No account, but **Quick, Draw! drawings feed a public dataset**. Tell children and get consent | Demo (teacher-led) |
| **Day of AI lessons** | Ready lessons on ML and bias | Offline slides/worksheets | Core source material |
| Generative chatbots / image generators | — | Age-gated; collect inputs | **Teacher-demo only**, never student accounts |
| Scratch generative AI (Scratch 4.0 plans) | Watch; not yet confirmed released | — | Re-evaluate in 2027 |

Rule of thumb for any new tool: **no child account, no camera/face data stored, no free-text chat with a model, nothing personal typed in.**

### 4.3 Teaching AI literacy and ethics at 8–11

- **Core messages:** "AI learns from examples (data)." "AI makes guesses, not truths." "People make AI, and people choose the data." "If the examples are unfair or missing, the AI is unfair." "Never tell AI your secrets (name, school, photo, address)."
- **Methods:**
  - Embodied unplugged games: "Be the classifier" sorting cards by rules versus by examples.
  - "Human robot" sensors (Perception).
  - **Break-the-model challenges:** train Teachable Machine on only red apples, then show a green apple.
  - Story dilemmas with puppets ("Should the robot decide who gets the last ladoo?").
  - Indian-context examples: voice assistants in regional languages, UPI fraud alerts, crop-disease apps.
- **Avoid:** anthropomorphising ("the AI thinks/feels"), fear framing, and letting children chat with bots unsupervised.

---

## 5. Developmental appropriateness

| Factor | Class 3 (8–9) | Class 4 (9–10) | Class 5 (10–11) |
|---|---|---|---|
| Recommended session | 45–60 min | 60 min | 60–75 min |
| Focus chunk before switching activity | ~10–15 min | ~15–20 min | ~20–25 min |
| Unplugged : plugged | **40 : 60** | **30 : 70** | **20 : 80** |
| Reading/typing | Emergent. Use icon-heavy, audio, picture cards. Avoid typing | Short labels and dialogue | Comfortable with dialogue, variables named in words |
| Abstraction | Concrete; one sprite, linear story | 2–3 sprites interacting; repeat/forever | Variables, conditionals, broadcasts, simple state |
| Collaboration | Pairs with fixed roles | Pair programming with role swaps | Small teams (3) with design roles |
| Frustration tolerance | Low. Use "bug hunts" as games | Growing. Use debugging checklists | Can iterate with peer critique |

*Note:* Attention-span figures are practitioner heuristics (commonly cited as about 2–3× age in minutes for focused tasks), not research-validated numbers. Use them only to plan activity switches.

**Suggested 60-minute session shape:**
1. Hook/story (5 min)
2. Unplugged concept game (10–15 min)
3. Guided build (15 min)
4. Free remix/extension (15 min)
5. Share and reflect with a "gallery walk" or 2-minute demo (5–10 min)

**Device reality:** Plan for shared laptops (1:2) and patchy internet. Scratch Desktop offline and Teachable Machine (loads once, then trains locally) both suit this.

---

## 6. Concrete project ideas (showcase-ready)

### Class 3: "Story Makers" (sequence, events, simple loops)
1. **All About Me / My Name animation:** letters spin, change colour, and play sounds when clicked.
2. **Panchatantra retold:** a 2-scene animated story (e.g. "The Monkey and the Crocodile") with dialogue and a backdrop change.
3. **Festival greeting card:** a Diwali/Eid/Onam animated card with music, sent home as a video.
4. **Dance party:** a sprite with repeat loops and costume changes set to music.
5. **Unplugged:** "Program your teacher-robot", grid-path puzzles (linked to the NCERT maps chapter), and a binary bead bracelet.
6. **AI taste-test (unplugged):** sort fruit cards by rules versus "learn from examples". Then a teacher-led Quick, Draw! demo.

### Class 4: "Game Builders + How Machines Learn" (loops, conditionals, coordinates, sensing)
1. **Catch the falling mangoes:** random position, `if touching`, score (introduces variables lightly).
2. **Maze game** on an Indian city map (ties to "Maps and Locations"; arrow-key control, wall collision).
3. **Interactive quiz on the Solar System / Indian states** using `ask` and `if-else` (TWAU tie-in).
4. **Pen-art geometry:** make rangoli/kolam patterns with repeat and turn (ties to "Angles as Turns", symmetry).
5. **AI for Oceans + Teachable Machine sorter:** train "recyclable versus not" with real objects, then debate what went wrong.
6. **Talking storybook** with Text-to-Speech and Translate (narration in Hindi/regional language).

### Class 5: "Inventors" (variables, broadcasts, multi-level games, AI + Scratch)
1. **Multi-level platformer or "Clean India" game:** lives, levels, timer, start/end screens.
2. **AI-powered game:** a rock-paper-scissors or "gesture controller" with a Teachable Machine / ML-for-Kids model in Scratch, or a sound-command game ("clap to jump").
3. **Smart helper simulation:** a Scratch chatbot that uses *rules* (if keyword then reply), contrasted with an ML text classifier, to show the rule-based versus learned difference.
4. **Data story:** survey the class (favourite sport, travel to school), show results as a Scratch animated chart (ties to "Data Through Pictures").
5. **Capstone "Solve a problem in my school/community":** teams design a game or interactive story with a pitch poster and an ethics card ("Who could this be unfair to?").
6. **Bias detective:** a deliberately biased classifier gets fixed by improving the data, then the team presents before/after.

**Parent showcase formats:**
- A term-end **"Revonix Expo"** with a live arcade of student games.
- A QR-code **digital portfolio** (studio page or offline export plus screen-recorded video).
- An **animated story premiere** with children narrating.
- A printable **certificate + badge card**.

---

## 7. Assessment approaches

- **Portfolio-first.** Every child keeps 6–10 projects a year (Scratch files + 30–60 s screen recording + one-line reflection). This aligns with CBSE's project-based, formative stance and NEP's 360° Holistic Progress Card (HPC).
- **Rubric (4-level: Beginning / Developing / Proficient / Extending)** across five criteria. Use **child-friendly "I can" versions** with emoji/star scales for Class 3.
  1. CT concepts used (sequence, loops, events, conditionals, variables)
  2. Debugging/iteration
  3. Creativity and storytelling
  4. Explaining choices (CSTA 1B-AP-17)
  5. Collaboration/AI-ethics thinking
- **Scratch-specific tools:** the Harvard/ScratchEd CT framework (concepts, practices, perspectives). An automated code-analysis tool such as Dr. Scratch may be used by the *teacher* on downloaded .sb3 files.
- **Artifact-based interviews:** a 2-minute "tell me how your game works" talk, recorded in the teacher observation journal. This mirrors CBSE's Teacher Observation Journal.
- **Micro-badges** (physical stickers plus an in-portfolio record, with no public leaderboard to stay DPDP-safe). Examples: *Storyteller, Loop Master, Bug Hunter, Game Designer, AI Trainer, Fair-AI Detective, Team Player*. Award three to four badges per term.
- **Self- and peer-assessment:** "Two stars and a wish" in gallery walks; a design-notebook reflection each session (drawn for Class 3, written for Class 5).
- **Mapping:** tag each rubric criterion to a CBSE CT strand, a CSTA 1B code, and an AI4K12 big idea. The parent report can then say, for example, "aligned to CBSE CT&AI 2026–27".

---

## 8. Recommendations for Class 3 / Class 4 / Class 5 progression

Design principle: each year has a **distinct identity, a distinct headline output, and one new "big idea"**, and recycles prior concepts in harder contexts (spiral).

### Class 3: "Story Explorers" (ages 8–9)
- **Identity:** I can tell a story with code.
- **CT focus:** sequence, events, simple repeat, and decomposition of a story into scenes. Algorithms as recipes and routes (unplugged).
- **Tools:** unplugged cards and grids → (optional 2–3 sessions of ScratchJr) → Scratch with limited block categories (Motion, Looks, Sound, Events, Control: repeat/wait).
- **AI strand (conceptual, mostly unplugged):** "What is AI? Where do I see it?" Humans versus machine senses (AI4K12 Perception). "Learning from examples" sorting game. Teacher-led Quick, Draw!. Safety rule: "Never share secrets with apps."
- **Headline outputs:** an animated Panchatantra/folk-tale story and a festival greeting card.
- **Ratio:** 40% unplugged / 60% plugged; 45–60 min sessions.

### Class 4: "Game Builders" (ages 9–10)
- **Identity:** I can make things people play, and I know machines learn from data.
- **CT focus:** forever loops, conditionals (`if`, `if-else`), sensing, the x-y coordinate grid, simple score variable, debugging routines, and remixing others' projects (1B-AP-12).
- **Tools:** Scratch (full palette, incl. Pen, Text-to-Speech, Translate), Code.org AI for Oceans, and Teachable Machine (image/sound, objects not faces).
- **AI strand (Understand → light Apply):** train-test-improve cycle; **bias from bad data**; AI makes guesses with confidence; AI and jobs/helpers in India.
- **Headline outputs:** a catch/maze/quiz game, a kolam pen-art pattern, and a "recycle sorter" AI demo.
- **Ratio:** 30 / 70; 60 min sessions.

### Class 5: "Young Inventors" (ages 10–11)
- **Identity:** I can design a solution, combine code + AI, and explain whether it is fair.
- **CT focus:** multiple variables, broadcasts/messages, multi-level game state, custom blocks (intro to functions), planning with storyboard/flowchart, and team roles (1B-AP-13/16).
- **Tools:** Scratch + Video Sensing, a Teachable Machine model in Scratch (via an ML-for-Kids/TM extension, teacher-managed), and Machine Learning for Kids (text classifier). Generative AI only as a **teacher-run demo** for discussion ("Is this picture real?").
- **AI strand (Apply + early Create):**
  - Rule-based versus learned systems.
  - Build an AI-controlled game.
  - Fix a biased model.
  - Talk about who is responsible when AI is wrong.
  - Basic deepfake/misinformation awareness.
  - The DPDP-style privacy idea that "my data belongs to me".
- **Headline outputs:** a multi-level game, an AI-controlled game (gesture/sound), and a **capstone community-problem project** pitched at the Expo.
- **Ratio:** 20 / 80; 60–75 min sessions.
- **Bridge:** ends with a "graduation" portfolio that hands off to the next Revonix level (e.g. Experience AI-style content and early text coding in Classes 6–8, aligned with CBSE's AI start in Class 6).

### Cross-cutting operating recommendations
1. **Align, don't duplicate CBSE.** Publish a mapping sheet that links each Revonix lesson to its CBSE CT strand, NCERT Maths/TWAU chapter, and CSTA 1B code. Sell Revonix as "the hands-on lab for CBSE CT&AI".
2. **Privacy by design:** use Scratch Teacher Accounts or offline Scratch. Collect DPDP-compliant verifiable parental consent at enrolment. Store no face, voice, or photo data. Run no analytics on children. Keep portfolios private and share them with parents by link.
3. **Teacher enablement:** provide scripted 60-minute lesson plans, unplugged kits (printable cards), and solution .sb3 files, given the documented gap in CT teacher training.
4. **Localisation:** use Indian stories, festivals, and places, and Hindi/regional narration via Scratch Translate/TTS.
5. **Review annually:** watch Scratch 4.0 (generative AI), CSTA's revised standards, CBSE TLM updates, and the AI tool age policies.

---

## 9. Sources

**India: CBSE / NEP / NCF / DPDP**
- CBSE CT&AI Class 5 Teacher Handbook 2026–27: https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri5TH_2026-27.pdf
- CBSE CT&AI Class 5 Student Handbook 2026–27: https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri5SH_2026-27.pdf
- Careers360, CBSE launches CT & AI curriculum for Classes 3–8: https://news.careers360.com/cbse-syllabus-computational-thinking-ai-artificial-intelligence-class-3-8-ncert-scert-iit-madras-gandhinagar-pisa-semiconductor/amp
- Morung Express, CBSE rolls out CT & AI for Classes 3–8 from 2026–27: https://morungexpress.com/cbse-rolls-out-curriculum-on-computational-thinking-ai-for-classes-3-8-from-2026-27
- Vision IAS / Indian Express, "CBSE's AI curriculum — lofty goals, little clarity": https://visionias.in/current-affairs/upsc-daily-news-summary/article/2026-04-10/the-indian-express/polity-and-governance/cbses-ai-curriculum-lofty-goals-little-clarity
- The Ken, CBSE's AI experiment: https://the-ken.com/story/cbses-big-ai-experiment-teaching-machines-without-the-machines/
- NCERT Grade 5 Maths (Maths Mela), Preparatory Stage framing: https://www.ncert.nic.in/textbook/pdf/eemm1ps.pdf
- IndiaAI, Intel × CBSE AI curriculum (Class 8+): https://indiaai.gov.in/news/intel-partners-cbse-to-teach-ai-in-high-school
- ORF, DPDP Rules and child data safety: https://www.orfonline.org/expert-speak/dpdp-rules-and-the-future-of-child-data-safety
- KS&K, Children's data under DPDP Rules: https://ksandk.com/data-protection-and-data-privacy/childrens-data-protection-under-indias-dpdp-rules/
- S.S. Rana, Schools & platforms processing children's data: https://ssrana.in/articles/schools-coaching-centres-platforms-processing-childrens-data-are-you-compliant/

**Standards and frameworks**
- CSTA K-12 CS Standards (revised, 2025): https://csteachers.org/wp-content/uploads/2025/03/csta-k-12-computer-science-standards-revised.pdf
- WA OSPI, CSTA-based standards grades 3–5: https://ospi.k12.wa.us/sites/default/files/2022-12/cs-standards-3-5.pdf
- AI4K12 grade-band progression charts: https://ai4k12.org/gradeband-progression-charts/
- UNESCO AI Competency Framework for Students (2024): https://raise.mit.edu/wp-content/uploads/2025/04/391105eng.pdf
- ISTE Standards for Students: https://iste.org/standards/students

**Curricula and tools**
- Creative Computing Curriculum (Harvard): https://creativecomputing.gse.harvard.edu/creative-computing-curriculum
- ScratchEd CT rubrics: https://scratched.gse.harvard.edu/resources/computational-thinking-rubrics.html
- Code.org CS Fundamentals: https://code.org/educate/csf
- Code.org AI modules: https://csforall.org/members/codeorg/curriculum/artificial_intelligence_ai_modules
- Code.org 2024–25 curriculum updates: https://codeorg.medium.com/ai-game-design-and-more-in-code-orgs-2024-25-curriculum-updates-caff691935ad
- Code.org Hour of AI India partner (ENpower): https://code.org/en-US/india/enpower
- Day of AI, scope & sequence: https://dayofai.org/units/scope-and-sequence-for-foundational-lessons
- Day of AI India: https://dayofai.org/global-india
- Day of AI 2023 impact report (MIT RAISE): https://raise.mit.edu/wp-content/uploads/2025/08/2023-Day-of-AI-Impact-Report-Final1.pdf
- Raspberry Pi Foundation, Experience AI (ages 11–14): https://experience-ai.org/
- RPF AI literacy resources: https://www.raspberrypi.org/blog/ai-education-resources-ai-awareness-day/
- Teachable Machine privacy notes (AI4K12 list): https://lists.aaai.org/ai4k12/msg/22779588/
- Machine Learning for Kids, Common Sense review: https://www.commonsense.org/education/reviews/machine-learning-for-kids
- Technovation, ML for Kids no-account usage: https://technovationchallenge.org/lesson-category/scratch
- Scratch generative AI research prototype (MIT, 2025): https://dspace.mit.edu/handle/1721.1/162715

**Child privacy (US) and AI age policies**
- FTC COPPA Rule amendments, Federal Register, 22 Apr 2025: https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- K-12 Dive, COPPA effective date: https://www.k12dive.com/news/new-coppa-rule-effective-date-2025-ftc/746406/
- Parental controls for AI apps 2026 (secondary): https://www.kidsaitools.com/en/articles/parental-controls-ai-apps-guide-2026

**Research on pedagogy**
- Unplugged vs ScratchJr, ages 5–7 (CTE-STEM 2022): https://proceedings.open.tudelft.nl/cte-stem2022/article/view/451
- Plugged-first vs unplugged-first controlled experiment (TU Delft): https://research.tudelft.nl/en/publications/to-scratch-or-not-to-scratch-a-controlled-experiment-comparing-pl
- Unplugged vs plugged, 4th graders Hong Kong (HKU): https://repository.hku.hk/bitstream/10722/258069/1/Content.pdf

*Verification notes:*
- CBSE details for Classes 3–4 are inferred from the Class 5 handbook and press coverage. Pull the Class 3 and 4 handbooks from cbseacademic.nic.in (same URL pattern) to confirm.
- AI-tool age policies and Scratch account rules change often. Re-check the vendors' official terms before each academic year.
- CSTA 1B codes follow the 2017 numbering and should be checked against the 2025 revision.
