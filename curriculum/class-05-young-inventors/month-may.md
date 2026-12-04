# May Module — Inventor Camp

Placement: between Month 1 (April) and Month 2 (July) · 8 sessions × 50 min · Driving question: **"How can a small invention help our family and neighbours beat the summer heat and save water?"**

Artifact: **"Beat the Heat"** water-saving Scratch game. Badge: **Heat Beater** (May Maker variant).

- **Outcomes** (students will be able to):
  1. Define a real summer problem (heat, water waste) and sketch a paper prototype of a solution.
  2. Draw a flowchart (oval, rectangle, diamond) and a 4-6 panel storyboard for a small game.
  3. Make a first variable (`water saved` or `score`) that changes with player actions in Scratch.
  4. Test with a peer, log a bug and improve the prototype using the inventor's cycle.
- **Standards**
  - CBSE CT&AI (Class 5): algorithmic thinking, decomposition, abstraction (a variable stands for a quantity).
  - NCERT: Maths Mela (litres, measurement, simple data); TWAU Cl. 5 (water and conservation, summer health).
  - CSTA 1B: 1B-AP-09 (variables), 1B-AP-10 (conditionals), 1B-AP-11 (decompose), 1B-AP-13 (playtest), 1B-AP-15 (debug), 1B-IC-18 (computing for social good).
  - AI4K12: Big Idea 2 (Representation & Reasoning): a variable "represents" the world with a number. AI demos are teacher-run only.
- **Materials** (offline fallback): Scratch 3 offline editor; cardboard, markers, sticky notes, flowchart symbol cards, role lanyards (Designer, Driver, Tester-Navigator), litre measuring jug and a bucket for a water demo. If PCs are down, run S5-S7 as paper-prototype "pretend Scratch" with sticky-note variables on a whiteboard.
- **Vocabulary:** prototype, flowchart, storyboard, variable, score, decision, bug, inventor's cycle, conservation.
- **Digital-citizenship micro-lesson (S4, 10 min): "Cool Screens, Cool Planet."** Students estimate how many hours a day they spend on screens in the holidays, connect devices to electricity use in a heat wave, and design a "screen-light summer" plan with outdoor play after sunset. They share one balancing tip, never personal details.
- **Skill Badge "May Maker" variant: Heat Beater.** Earned when the student (1) names a summer problem and draws a paper prototype (S1-S2); (2) draws a flowchart with a decision diamond plus a storyboard that matches the game (S3-S4); (3) builds a Scratch game where a variable changes with play and displays it (S5-S7); (4) completes two roles during the build.
- **Parent update (send end of May):** "This month your child acted as an inventor. They chose a summer problem (heat and water waste), planned a game on paper and built Beat the Heat in Scratch with their first variable. Ask them to explain how the score changes. Please encourage water-saving habits at home and balanced screen time. July's Game State month builds directly on this."
- **Troubleshooting:**
  1. Variable does not reset on restart: add `set water saved to 0` under `when green flag clicked`.
  2. Falling drops never touch the bucket: check `touching Bucket` inside a `forever` loop.
  3. Teams argue about roles: use the Designer / Driver / Tester-Navigator timer cards and swap every 10 minutes.

## Session table

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LE-C5-MAY-S1 | Notice a real summer problem | 8 recap: inventor's cycle · 12 water demo: measure leaks and waste of 1 litre · 15 teams list 5 heat/water problems at home or school · 10 vote on one problem · 5 share | Support: problem-picture cards. Stretch: estimate litres wasted per week | "Our problem is ___ because ___" |
| LE-C5-MAY-S2 | Sketch a paper prototype | 5 warm-up · 10 show Indian everyday inventions (matka cooler, jaggery water) · 25 teams build a cardboard or paper prototype of a heat or water helper · 5 peer feedback · 5 revise | Support: template with 3 boxes. Stretch: label parts and say what each does | Draw the prototype and name its one job |
| LE-C5-MAY-S3 | Draw a flowchart | 5 recap symbols · 10 demo: oval, rectangle, diamond for "tap dripping?" · 25 teams draw a flowchart for a "catch the drops" game with a decision (touching bucket?) · 5 swap and trace · 5 fix | Support: pre-printed symbols to place. Stretch: add a second decision (bucket full?) | "Point to your decision diamond and say yes/no paths" |
| LE-C5-MAY-S4 | Storyboard the game | 10 digital-citizenship micro-lesson · 15 teams draw a 4-6 panel storyboard from the flowchart · 15 label each panel with a Scratch block idea · 5 teacher check · 5 role swap | Support: storyboard frame with arrows. Stretch: add a power-up panel (cool lemon drink) | Which panel shows the variable changing? |
| LE-C5-MAY-S5 | Make a first variable | 5 recap · 10 demo: Make a Variable `water saved`, `set`, `change by 1`, `show variable` · 30 build the bucket moved by arrow keys and drops falling with `go to x: pick random` · 5 test | Support: starter with bucket done. Stretch: speed variable that rises after 5 catches | "What does `change water saved by 1` do?" |
| LE-C5-MAY-S6 | Add rules: win, lose and decisions | 5 recap · 10 demo: `if touching Bucket then change water saved by 1` and `if water saved = 10` · 30 teams add catch and miss rules, a sound and a message; Tester-Navigator logs 2 bugs · 5 role swap | Support: partner checks one rule at a time. Stretch: lives variable that drops on a missed drop | Bug log with one bug and one fix |
| LE-C5-MAY-S7 | Test and improve | 5 playtest norms · 25 two playtest rounds with a different team, Glow and Grow · 15 improve one thing from feedback and update flowchart · 5 ready check | Support: facilitator co-tests. Stretch: balance difficulty with a speed variable | "What changed because of testing, and why?" |
| LE-C5-MAY-S8 | Showcase Beat the Heat and earn Heat Beater | 10 final polish · 20 gallery walk, 1-minute pitch of the problem and prototype · 10 badge check with roles log · 5 reflection · 5 close | Support: pitch with prompt cards. Stretch: state one real action your game encourages | "One thing I will do at home to save water" |

## Project brief

**"Beat the Heat."** Teams of three build a Scratch game where the player saves water or stays cool (catch dripping taps, cover pots, turn off sprinklers). It must include a `water saved` variable that shows on stage, a win and a lose rule, and a matching flowchart plus storyboard. Teams swap Designer, Driver and Tester-Navigator at least twice. Games use drawn or library sprites and sounds; no photos or recordings of students and no real names on the stage.

**Rubric** (Beginning / Developing / Proficient / Advanced)

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Problem and prototype | Problem vague | Problem named, simple sketch | Clear problem and labelled prototype | Links the problem to data (litres saved) |
| Plan (flowchart and storyboard) | Missing or does not match | One of the two present | Both present and match the game | Plan updated with reasons after testing |
| Variable and rules | No variable | Variable changes but is hidden or wrong | Variable shown and changes correctly with a win/lose rule | Adds a second variable (lives or speed) |
| Teamwork and testing | One person did all roles | Roles swapped once | Two roles each and logged bugs | Tests with another team and applies feedback |

## Hand-off to Month 2

July's "Clean India" Game State month expands variables to score, lives, timer and game-state screens. May's first variable and decision rules mean students arrive ready to add more variables and start and end screens. Students who missed Heat Beater criteria can finish them in Month 2 S1 catch-up.
