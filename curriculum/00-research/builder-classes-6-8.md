# Research Brief: BUILDER Level (Classes 6–8, ages ~11–14)

**Revonix Labs, Curriculum 2.0. Research input, October 2026**
Scope: web basics with AI help, beginner app building (MIT App Inventor), basic electronics and IoT.
Visible outputs: a personal website, a first app, a working gadget.
Entry profile: students have done Scratch, computational thinking (CT) and playful AI tools in Classes 3–5.

> Caveat on sources: prices, tool terms of service and CBSE circular details change often. Several figures below come from secondary sources (vendor blogs, legal commentary). Items marked *(verify)* should be checked against the primary source before going into parent-facing material.

---

## 1. Executive summary

1. **Standards are moving our way.** From 2026–27, CBSE's *Computational Thinking & AI* framework for Classes 3–8 (circulars Acad-15/2026 and Acad-18/2026) brings foundational AI concepts into Classes 6–8. It is platform-agnostic, which leaves room for a hands-on provider. CSTA Level 2 (grades 6–8) asks for hardware+software data projects (2-CS-02), systematic testing (2-AP-17) and documentation (2-AP-19). Our three outputs map onto these directly.
2. **The benchmark curriculum has pivoted to AI.** Code.org's CS Discoveries (Web Lab, App Lab, Physical Computing) is being succeeded by **AI Discoveries** for 2026–27. The global middle-school template is now "make things, with AI as a collaborator and a topic". Revonix should present itself the same way.
3. **AI tool age limits are the binding constraint.** Under India's DPDP Act 2023 every student is a "child" (under 18), and the DPDP Rules notified in November 2025 require verifiable parental consent. Claude.ai's consumer terms require 18+. ChatGPT and consumer Copilot require 13+ with parental permission. Gemini is reachable for under-13s only through Family Link or a Workspace for Education admin. **Recommendation: no direct student logins to general chatbots in Class 6. Use a teacher-mediated or Revonix-proxied AI helper with consent on file, and give limited, supervised direct access in Classes 7–8.**
4. **Hardware can be cheap.** A compatible Arduino Uno costs about ₹350–900, an ESP32 DevKit about ₹200–450, and a micro:bit V2.2 about ₹1,999. With **Tinkercad Circuits and Wokwi** (free, browser-based) used first, a full Builder kit costs about ₹1,500–2,500 per student or ₹600–900 per student shared 1:3.
5. **Progression:** Class 6 = *Maker* (static web, block apps, simple circuits). Class 7 = *Coder* (JavaScript, apps that store data, Arduino with sensors). Class 8 = *Shipper* (a published personal site, an installable app, an IoT gadget, all in one portfolio).

---

## 2. Standards landscape

### 2.1 CSTA K-12 Standards, Level 2 (grades 6–8)
The identifier format is Level–Concept–Number, and Level 2 covers grades 6–8. CSTA is revising the standards in 2026, and its literature review treats the 2017 set as a "solid starting ground".

| CSTA code | Standard (abridged) | Where Revonix hits it |
|---|---|---|
| 2-CS-01 | Recommend device design improvements based on how users interact | Class 6 gadget teardown and redesign |
| 2-CS-02 | Design projects combining hardware and software to collect and exchange data | Class 7 Arduino sensor logger, Class 8 ESP32 IoT gadget |
| 2-CS-03 | Systematically troubleshoot hardware/software | Debug journal, every class |
| 2-NI-04/05 | Network protocols; cybersecurity threats | Class 8 Wi-Fi/IoT security lesson |
| 2-DA-08/09 | Collect data with tools; refine models from data | Class 7 App Inventor + TinyDB / sensor CSV |
| 2-AP-13…19 | Decompose, variables, control, procedures, iterate with feedback, test, document | All app and JS work |
| 2-IC-20…23 | Impacts of computing, bias, accessibility, licensing and attribution | AI ethics strand, image credits on websites |

### 2.2 CBSE (India)
- **Skill modules (2023–2026):** 33 skill modules for Classes 6–8 of 12–15 hours each. They include AI, Coding (Classes 6–8, built with Microsoft) and Data Science (Class 8). By August 2025, 18,839 CBSE schools offered AI as a skill subject, 8,834 of them in Classes 6–8.
- **CT & AI curriculum (from 2026–27):** a framework for Classes 3–8 with student and teacher handbooks. Classes 3–5 integrate CT across subjects. **Classes 6–8 introduce foundational AI concepts alongside CT.** It aims to create "AI-literate learners by 2030" and is explicitly platform-independent. Secondary sources cite substantial annual hours *(verify against cbseacademic.nic.in/ct-ai.html)*. Older AI courses for Class 9 are discontinued from 2026–27.
- **Implication:** schools need a delivery partner that turns a platform-agnostic framework into concrete projects. Revonix's Builder level should publish a **CBSE CT&AI mapping sheet** per class.

### 2.3 NEP 2020 / NCF-SE 2023
- Vocational Education is a separate curricular area in the Middle Stage (Grades 6–8), one of nine subjects. It is delivered through NCERT's **Kaushal Bodh** books (Grades 6, 7, 8) and PSSCIVE handbooks.
- It is organised around **three forms of work: with life forms, with machines and materials, and in human services.** Coding is not named as its own form. Our electronics and IoT projects fit naturally under *machines and materials*, and a helpful app or website for a community fits *human services*. Positioning the Builder projects as vocational *projects* (not just "computer class") makes them easier for schools to timetable.
- NEP 2020 calls for coding from the Middle Stage, project-based learning, and a 10-day bagless period. That period is a good slot for a gadget-building sprint.

### 2.4 Atal Tinkering Labs (ATL)
- There are over 10,000 ATLs today. **Union Budget 2025–26 announced 50,000 more ATLs in government schools over 5 years.** Commonly cited funding is ₹20 lakh per lab, split as ₹12 lakh capital and ₹8 lakh operations *(verify current AIM norms)*.
- The AIM ATL curriculum page lists an **Arduino Module, a Physical Computing (IoT) Module, AIoT Integration, and 3D Design & Printing**, structured as three levels of increasing difficulty.
- **Opportunity:** many ATL schools have kits but no teachers trained to run them. The Builder hardware track should be **ATL-kit compatible** (Uno, common sensors, ESP32/NodeMCU) so Revonix can be sold as an "ATL activation" partner.

---

## 3. Benchmark curricula

| Benchmark | What it does well | What to borrow |
|---|---|---|
| **Code.org CS Discoveries** (Units: Problem Solving, Web Development in Web Lab, Interactive Animations, Design Process/App Lab, Data, Physical Computing on Circuit Playground) | Modular units; design-process framing; web unit is HTML/CSS-only | The *unit-as-standalone* structure; the "app for a target user" design unit |
| **Code.org AI Discoveries** (2026–27 successor) | Rebuilt around AI literacy for middle school | Framing AI both as a tool *and* as a subject of study |
| **MIT App Inventor** | Teaching Modules (Magic 8-Ball, PaintPic, Pong, then games/animation); 10-unit CT curriculum (~50 h, middle school+); *AI with App Inventor* (CSTA-aligned); *Generative AI with App Inventor* (2–3 h chatbot unit); **Aptly**, an LLM that turns plain-language descriptions into App Inventor blocks (research stage, 2025) | Class 6 = first three modules; Class 7 = data/TinyDB + AI units; Aptly-style "describe then inspect the blocks" as a prompt-literacy exercise |
| **freeCodeCamp / MDN "Getting started with the web"** | Plain HTML→CSS→JS progression; real tools | MDN as the reference students learn to read; freeCodeCamp Responsive Web Design exercises for Class 7–8 practice |
| **BBC micro:bit (Micro:bit Educational Foundation)** | Onboard sensors, radio, speaker/mic (V2); MakeCode blocks→JS/Python; CreateAI for ML | Ideal Class 6 bridge from Scratch: same block feel, real hardware |
| **Arduino Education (Starter Kit, CTC GO)** | 15-project Starter Kit book; teacher-led labs | Project sequence for Class 7 (LED→button→sensor→servo→LCD) |
| **Tinkercad Circuits** | Free, browser-based breadboard + Arduino simulation with code blocks; teacher-managed classes | First-contact circuits with no damage risk; homework without kits |
| **Wokwi** | Browser simulator for Uno, Nano, Pico, ESP32 incl. Wi-Fi; free tier | Class 8 ESP32/IoT prototyping before touching hardware |
| **Raspberry Pi Foundation** (Code Club projects, Experience AI) | Free, well-sequenced web (HTML/CSS) and Python projects; Experience AI lessons co-developed with Google DeepMind for ages 11–14 | Off-the-shelf AI-literacy lessons; Code Club web project paths |

---

## 4. Teaching HTML/CSS/JS with AI, responsibly, at ages 11–14

### 4.1 Legal and ToS constraints

| Tool | Minimum age (consumer) | Notes for Revonix |
|---|---|---|
| Claude.ai (Anthropic) | 18+ | Not for direct student accounts. Revonix may use the API behind its own moderated, consented helper. |
| ChatGPT (OpenAI) | 13+, parental permission under 18 | Classes 7–8 only, consent on file, supervised |
| Microsoft Copilot (consumer) | 13–17 with parent/guardian supervision and written agreement | As above |
| Google Gemini | Under-13 via Family Link (2025); in Workspace for Education it is a core service governed by school admin | Best option where the school runs Workspace for Education |
| GitHub / Replit | 13+ | Class 8 publishing only; Class 6–7 use teacher-managed hosting |
| Code.org, App Inventor, Tinkercad, MakeCode, Wokwi | Education-friendly; teacher-managed or no-login modes | Default tools for under-13 |

**India DPDP Act 2023 and DPDP Rules (notified November 2025):**
- Every person under 18 is a child, and verifiable parental consent is needed before processing their data (Rule 10 mechanisms include DigiLocker-style tokens or verified records).
- Behavioural tracking and targeted ads aimed at children are banned outright; parental consent does not lift that ban.
- A school's own educational processing is partly exempt, but a third-party provider like Revonix should assume full obligations: purpose-specific consent, minimal data, no profiling.
- Consequence: **do not have students paste personal data (photos, full names, school, address) into AI tools or onto public websites.** Use a first name or pseudonym and an avatar on public pages.

**Recommended AI access model:**

| Class | AI access | Mode |
|---|---|---|
| 6 (mostly under 12) | **No individual chatbot accounts.** Teacher drives AI on the projector ("class prompt"), or students use a Revonix-hosted, moderated helper (no stored PII, logs reviewed) with parental consent | Explain, hint and critique only. No full-code generation. |
| 7 | Moderated helper, or Gemini via school Workspace | AI as "pair programmer": explains errors, suggests one fix at a time |
| 8 (13–14) | Consented, supervised access to a mainstream assistant | AI can generate code, but the student must annotate every AI-written line and show what they changed |

### 4.2 Pedagogy: "Write it, then ask AI"
- **Fundamentals before generation.** Students hand-write tags, selectors and simple JS before using AI to extend them. Research-informed practice (Code.org's AI guidance and the Raspberry Pi Foundation's Experience AI) stresses that novices who outsource early don't form mental models.
- **PRIMM + AI:** Predict, Run, Investigate, Modify, Make. AI is allowed at *Investigate* ("explain this line") and *Modify* ("suggest one change"). It is not allowed at *Predict*.
- **AI-use disclosure on every project:** a short "AI log" listing the prompt, what came back, what I kept, what I changed, and why. This is assessed (see §7).
- **Prompt literacy ladder:**
  - Class 6: be specific; give context; ask for explanation, not answers.
  - Class 7: role + task + constraints + example ("You are a tutor. Explain this CSS error in two sentences. Don't fix it.").
  - Class 8: iterate and verify. Write tests or checklists, compare two AI answers, spot hallucinated APIs.
- **AI ethics strand (about 1 lesson per month):** bias in training data; deepfakes and image consent; copyright and attribution for images and code; privacy and DPDP basics in kid language; energy cost of AI; when *not* to use AI.

---

## 5. Hardware: kits, prices (INR), simulators, safety

### 5.1 Indicative prices (retail, 2025–26; volatile)

| Item | Price (₹) | Use |
|---|---|---|
| BBC micro:bit V2.2 board | ~1,999 (Probots, Moglix) | Class 6 |
| Arduino Uno R3 *compatible* (CH340) | ~350–900 (genuine ~1,800–2,500) | Class 7 |
| ESP32 DevKit (30-pin) | ~200–450 (S3/C6: 600–1,200) | Class 8 |
| Breadboard + 40 jumper wires | ~120–200 | All |
| LEDs, resistors, buttons, buzzer, LDR, pot assortment | ~150–250 | 6–7 |
| Sensors: DHT11, HC-SR04 ultrasonic, soil-moisture, PIR | ~60–150 each | 7–8 |
| SG90 servo; 16×2 I2C LCD or 0.96" OLED | ~100–150; ~180–250 | 7–8 |
| USB cable, AA/USB power bank holder | ~100–200 | All |

**Suggested Revonix kit bundles**
- **Class 6 kit:** micro:bit V2.2, crocodile clips, LED/buzzer set, cardboard enclosure. About ₹2,400 retail, less in bulk; shared 1:2. Low-cost alternative: Tinkercad only, plus a ₹400 LED/breadboard/battery kit.
- **Class 7 kit:** Uno-compatible, breadboard, 10 basic components, DHT11, ultrasonic, servo, LCD. About ₹1,500–1,800.
- **Class 8 kit:** ESP32, OLED, 2–3 sensors, relay module (low-voltage loads only), enclosure. About ₹1,000–1,400 (reuses Class 7 parts).

### 5.2 Simulators first
- **Tinkercad Circuits:** every new circuit is built virtually first (Ohm's law, LED resistors, Arduino code blocks to text). It's free and lives in teacher-managed classes.
- **Wokwi:** ESP32 Wi-Fi and MQTT/HTTP projects run in the browser, so the IoT logic can be taught before boards arrive and homework works without a kit.
- **MakeCode simulator:** the micro:bit runs on-screen. That allows a 1:3 hardware ratio.

### 5.3 Safety rules (non-negotiable)
- 5V/3.3V only. No mains (230V) wiring, ever. Relay demos switch only LED strips or low-voltage fans.
- No loose Li-ion 18650 cells for Class 6–7. Use AA packs or USB power banks.
- Soldering only in Class 8, if at all: temperature-controlled iron, eye protection, fume extraction, 1:4 adult supervision. Prefer solderless.
- A short-circuit check before powering on (peer check-list); unplug before rewiring.
- Wi-Fi devices go on a separate guest network. No default passwords. No cameras (ESP32-CAM) pointed at people without consent.

---

## 6. Progression design

### Year focus at a glance

| | **Class 6: "Maker"** | **Class 7: "Coder"** | **Class 8: "Shipper"** |
|---|---|---|---|
| Big idea | Computers you can *see and touch*: structure and input→output | Programs that *remember and decide*: data and logic | Products *other people use*: publish, connect, iterate |
| Web | HTML + CSS: a 3-page "All About Me / My Hobby" site (pseudonymous), built by hand | Intro **JavaScript**: DOM events, variables, if/else, arrays (quiz, to-do, calculator); responsive CSS (flexbox) | **Full personal portfolio site**: multi-page, responsive, accessible, JS interactions, fetches JSON; published on GitHub Pages/Netlify (13+, consent) |
| Apps | App Inventor basics: buttons, labels, sound, canvas (Magic 8-Ball, PaintPic, Pong) | App Inventor with **data**: TinyDB, lists, clock, sensors (accelerometer, location), an AI component (image classifier) | **Publishable app**: multi-screen, cloud data (CloudDB/Firebase), user testing; installable APK shared via QR. Optionally Aptly-style AI generation, then a rewrite |
| Electronics | Circuits from zero: LED, switch, resistor in **Tinkercad**; then **micro:bit** sensors (light, temp, accel, radio) | **Arduino Uno**: digital/analog I/O, sensors (DHT11, ultrasonic, LDR), servo, LCD; serial data logging; Blocks→C++ text | **ESP32 IoT**: Wi-Fi, web dashboard / MQTT / phone control (App Inventor ↔ ESP32), OLED, low-power basics, IoT security |
| AI | Teacher-led AI demos; "explain my code" helper; AI ethics basics (is AI always right?) | AI as pair programmer; train a classifier (Teachable Machine / App Inventor PIC); bias in data | Supervised direct AI use; AI log mandatory; evaluate AI output; AI inside a product (chatbot/vision feature) |
| CSTA emphasis | 2-CS-01, 2-AP-13/15, 2-IC-23 | 2-DA-08/09, 2-AP-11/12/17, 2-CS-02 | 2-NI-04/05, 2-AP-19, 2-IC-20/22 |
| Approx. hours (sample 60–80 h/yr) | Web 20 · Apps 20 · Electronics 25 · AI/ethics 10 | Web 20 · Apps 20 · Electronics 25 · AI/ethics 10 | Web 20 · Apps 15 · IoT 30 · Capstone/demo 10 |

### Recommendations for Class 6 / 7 / 8 progression

**Class 6: Maker (structure, blocks, circuits).**
- Start from Scratch familiarity. Treat App Inventor and MakeCode as "Scratch that leaves the screen".
- Web is hand-written HTML/CSS only, with no AI generation. AI explains code; it doesn't write it.
- Everything electronic is simulated in Tinkercad first, then built on micro:bit.
- **Exit capability:** can build a 3-page static site, a 2-screen block app, and a sensor→output micro:bit gadget, and can say what each part does.

**Class 7: Coder (logic, data, sensors).**
- Bridge from blocks to text in all three strands at once: JS on the web, App Inventor with lists/TinyDB (still blocks, but data-centred), and Arduino moving from blocks to C++.
- Introduce data as the unifying theme: the app stores scores, Arduino logs sensor readings, and the website renders a JS array.
- Bring in AI as a pair programmer under the "Write it, then ask AI" rule.
- **Exit capability:** writes about 50-line JS programs, builds an app that saves data, and builds an Arduino circuit that measures and reacts.

**Class 8: Shipper (publish, connect, integrate).**
- One integrated capstone joins all three strands: the ESP32 gadget sends data → the App Inventor app controls or reads it → the personal website documents the project (and optionally shows live data).
- Students publish for real to an audience (site live, APK shared, demo day for parents and juniors) with consent and privacy controls.
- Supervised direct AI use, with mandatory AI logs and code annotation.
- **Exit capability:** a public portfolio with three artefacts and a recorded 2-minute demo, ready for Revonix's next level.

---

## 7. Capstone ideas and assessment

### 7.1 Capstone menu

| Class | Website | App | Gadget |
|---|---|---|---|
| **6** | "My World" 3-page site: me (pseudonym/avatar), my hobby, my favourite place in my city | Hindi/regional-language flashcard app; Magic 8-Ball "exam-luck" app; class quiz | micro:bit step counter; "Is my room too hot?" thermometer; radio-messaging between two micro:bits; plant thirst alarm |
| **7** | Interactive JS site: recipe scaler, local-history quiz, monsoon-safety tips with a checklist | Pocket expense tracker (TinyDB); water-intake reminder; tree-species identifier (image classifier) | Arduino parking sensor (ultrasonic + buzzer); smart dustbin lid (servo); classroom noise/temperature logger with LCD |
| **8** | Full portfolio site (About, Projects, AI log, Contact form with no PII stored) | Community app: school lost-and-found, bus-stop tracker, tiffin-swap board (cloud DB, user-tested with 5 people) | ESP32 IoT gadget: plant monitor with phone alerts, home air-quality dashboard, smart doorbell (no camera), water-tank level meter. Integrated with the app and website |

**Signature Class 8 integrated project, "Solve one problem at my school/home":** a single problem statement drives all three artefacts. It aligns with NCF *work with machines and materials* and *human services*, with CSTA 2-CS-02, and with ATL themes.

### 7.2 Assessment

**Portfolio (core instrument).** Every student keeps a Revonix Builder Portfolio: the live or exported site, the app (.aia and .apk), a gadget photo and video, design notes, a debug journal and AI logs. In Class 8 the portfolio *is* the personal website.

**4-level rubric used across all projects** (Beginning / Developing / Proficient / Extending):

| Criterion | Weight | Proficient looks like |
|---|---|---|
| Functionality | 25% | Works as specified; handles 2+ edge cases |
| Design and user focus | 15% | Clear layout; accessible (alt text, contrast, readable fonts); tested with a real user |
| Code / build quality | 15% | Meaningful names, comments (2-AP-19), tidy wiring and labelled breadboard |
| Process and debugging | 15% | Debug journal shows hypothesis→test→fix cycles (2-AP-17, 2-CS-03) |
| Responsible AI use | 15% | AI log complete; can explain every AI-assisted line; nothing copied without understanding |
| Ethics, safety and privacy | 5% | No PII published; credits sources and images; follows electrical safety rules |
| Communication | 10% | 2-minute demo/pitch: problem, solution, what I'd improve |

**Other mechanisms**
- **Formative:** exit tickets with a "predict the output" question each session; short code-reading quizzes with no AI; hardware build checks.
- **AI-resilient checks:** a 5-minute oral "walk me through it" for every capstone, and live modification ("make the LED blink twice as fast") during demo.
- **Badges per strand** (Web, App, Hardware, AI-literate) at Bronze, Silver and Gold. They map onto the Revonix level ladder and give parents something visible.
- **Showcase:** a termly Demo Day for parents and the school, plus an optional ATL Marathon or Code Club entry in Class 8.
- **Reporting:** a CSTA/CBSE CT&AI mapping per rubric line, so schools can use our grades in their CBSE skill-subject records.

---

## 8. Key risks and mitigations

| Risk | Mitigation |
|---|---|
| AI makes students passive | "Write it, then ask AI"; oral defence; AI log weighted 15% |
| DPDP non-compliance | Verifiable parental consent; no PII in AI or public sites; Revonix-proxied AI for under-13s; no behavioural profiling |
| Kit cost and breakage | Simulator-first (Tinkercad/Wokwi/MakeCode); 1:2–1:3 sharing; compatible boards; ATL kit reuse |
| Teacher capacity | Scripted lesson plans; 2-day hardware bootcamp; "ATL activation" training |
| Tool churn (Glitch hosting ended 2025; CS Discoveries succeeded) | Prefer open, standards-based tools (plain HTML/JS, App Inventor, Arduino); host on GitHub Pages/Netlify or a Revonix static host |

---

## 9. Sources

Standards and policy
- CSTA standards, Grades 6–8 (OSPI PDFs): https://ospi.k12.wa.us/sites/default/files/2022-12/cs-standards-6-8.pdf ; https://ospi.k12.wa.us/sites/default/files/2022-12/cs-standardsalgorithmsprogramming.pdf ; https://ospi.k12.wa.us/sites/default/files/2022-12/cs-standardscomputingsystems.pdf
- CSTA literature review (2026 revision): https://csteachers.org/algorithms-and-programming-literature-review/
- CBSE CT & AI page: https://cbseacademic.nic.in/ct-ai.html
- CBSE Circular 18/2026: https://cbseacademic.nic.in/web_material/Circulars/2026/18_Circular_2026.pdf
- CBSE CT&AI coverage: https://morungexpress.com/cbse-rolls-out-curriculum-on-computational-thinking-ai-for-classes-3-8-from-2026-27 ; https://www.aakash.ac.in/blog/cbse-ai-curriculum-2026-27-classes-3-to-8-ct-framework/
- CBSE AI skill subject, 18,839 schools: https://news.careers360.com/18839-cbse-schools-offer-artificial-intelligence-as-a-skill-subject-from-class-6-nep-2020-recommendations-education-ministry
- CBSE 33 skill modules for Classes 6–8: https://onmanorama.com/career-and-campus/top-news/2023/05/04/cbse-introduces-33-new-subjects-for-classes-6-8.html ; https://www.dtnext.in/news/national/cbse-introduces-coding-data-science-from-current-session
- Kaushal Bodh Grades 6–8: https://cbseacademic.nic.in/web_material/Curriculum26/publication/middle/KaushalBodh6.pdf (also KaushalBodh7.pdf, KaushalBodh8.pdf)
- PSSCIVE Handbook, Vocational Education at the Middle Stage: https://psscive.ac.in/storage/uploads/documents/1754382865_Handbook for the Implementation of Vocational Education at the Middle Stage.pdf
- ATL curriculum (AIM): https://aim.gov.in/atl-curriculum.php
- Budget 2025–26, 50,000 ATLs (PIB): https://education.gov.in/sites/upload_files/mhrd/files/PIB2098805.pdf
- DPDP Rules and children's data: https://www.orfonline.org/expert-speak/dpdp-rules-and-the-future-of-child-data-safety ; https://ssrana.in/articles/schools-coaching-centres-platforms-processing-childrens-data-are-you-compliant/ ; https://ksandk.com/data-protection-and-data-privacy/childrens-data-protection-under-indias-dpdp-rules/

Curricula and tools
- Code.org CS Discoveries / AI Discoveries: https://code.org/educate/csd ; https://code.org/files/CSDiscoveries_1-pager.pdf
- MIT App Inventor teaching: https://appinventor.mit.edu/explore/teach ; https://appinventor.mit.edu/explore/teach/mitcurriculum ; research (Aptly): https://appinventor.mit.edu/explore/research
- AI with MIT App Inventor (RAISE): https://raise.mit.edu/resources/curricula/ai-with-mit-app-inventor ; Generative AI unit: https://dayofai.org/units/generative-ai-with-mit-app-inventor
- MDN Getting started with the web: https://developer.mozilla.org/en-US/docs/Learn ; freeCodeCamp: https://www.freecodecamp.org/learn
- micro:bit: https://microbit.org/teach/ ; Arduino Education: https://www.arduino.cc/education ; Tinkercad Circuits: https://www.tinkercad.com/circuits ; Wokwi: https://wokwi.com ; https://www.cnx-software.com/2023/04/10/wokwi-arduino-raspberry-pi-pico-esp32-board-simulator/
- Raspberry Pi Foundation projects: https://projects.raspberrypi.org ; Experience AI: https://experience-ai.org

AI tool age policies
- Gemini for under-13s: https://techcrunch.com/2025/05/02/google-will-soon-start-letting-kids-under-13-use-its-gemini-chatbot
- Age restrictions overview (Jisc): https://nationalcentreforai.jiscinvolve.org/wp/2024/08/09/age-restrictions-and-consent-to-use-generative-ai/
- ChatGPT age terms: https://esparklearning.com/blog/can-students-use-chatgpt ; https://openai.com/policies/terms-of-use
- Claude.ai / Copilot terms summaries: https://conductatlas.com/platform/anthropic/claudeai-terms-of-service/minimum-age-and-coppa-compliance/ ; https://conductatlas.com/platform/microsoft-copilot/microsoft-copilot-terms-of-service/age-restriction-and-parental-consent-coppa/

Hardware pricing (India)
- Arduino Uno price guide 2026: https://thinkrobotics.com/blogs/product-reviews-buying-guides/arduino-uno-r3-price-in-india-complete-buying-guide-for-2026
- KSP Electronics dev boards: https://kspelectronics.in/product-category/development-boards/
- micro:bit V2.2 (Probots): https://probots.co.in/bbc-micro-bit-v2-2.html
- STEM lab budget / ATL kit guides (vendor): https://zbotic.in/atal-tinkering-lab-kit-best-components-to-buy-in-2026/ ; https://zbotic.in/stem-lab-setup-guide-arduino-equipment-list-and-budget-india/
