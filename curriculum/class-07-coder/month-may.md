# May Module — JS Bridge Camp: The Mango Price Calculator

Placement: between Month 1 (April, Kick-off: Hello Coder, Console Fortune Teller) and Month 2 (July, JavaScript Basics: Pages That Talk Back) · 8 sessions × 70 min · Driving question: *"How does a seller in a mango market work out the price in seconds, and can I teach the browser to do it?"*

- **Outcomes.** Students will be able to: (1) translate Scratch blocks (variable, if, repeat, broadcast) to JavaScript statements and back; (2) draw a flowchart before writing code and trace it with test values; (3) use `let`, `const`, operators, `if/else`, a `for` loop and one function in the browser console; (4) apply the Write it, then ask AI rule and record each AI use in the AI log.
- **Standards.** CBSE CT&AI Grade 7: text-based programming, algorithms and flowcharts, problem solving, responsible AI. CSTA 2-AP-11 (variables), 2-AP-12 (control), 2-AP-13 (decomposition), 2-AP-15 (feedback), 2-AP-17 (testing), 2-IC-23 (ethics).
- **Materials.** Laptop with Chrome DevTools console, Scratch offline copy, printed block-to-JS cards and flowchart templates, mango price card (Alphonso, Dasheri, Langra, Kesar at invented INR per kg). Revonix-moderated helper or school Gemini (consent on file). Offline fallback: pen-and-paper JavaScript tracing plus printed flowcharts. No electronics this module.
- **Vocabulary.** variable, string, number, operator, condition, loop, function, parameter, flowchart, console, trace, bug.
- **Digital-citizenship micro-lesson (S5, 15 min): "Is the AI's price right?"** Class receives an AI-made price calculation with a hidden error and tests it with 3 values. Discuss: AI can sound sure and be wrong; verify with your own test; never paste a real shop name, phone or address into a prompt.
- **Skill Badge: Bridge Builder.** Criteria: (a) a calculator that takes kg and variety, applies a rate, a bulk discount (if/else) and a delivery charge, and prints a bill using only code the student can explain; (b) a flowchart that matches the code; (c) a test table of 5 inputs with expected and actual results; (d) at least 2 AI log rows showing Attempt 1 written first and one thing rejected or changed.
- **Parent update (2–3 lines).** "In May your child crossed from Scratch blocks to JavaScript and built a mango price calculator. We practise writing code first and only then asking the school-approved AI helper; every use is logged. Ask them to show a flowchart and test a price together."
- **Troubleshooting.** (1) `NaN` in the output: input from `prompt` is text; use `Number()` and print the type with `typeof`. (2) Code works once but not after reloading: console code is not saved, so keep it in the notebook or a `.js` snippet file. (3) Student pastes AI code they cannot explain: apply the explain-every-line check, take the line out and rewrite together.

## Sessions

| Lesson ID | Objective | Flow (70 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LB-C7-MAY-S1 | Map Scratch blocks to JavaScript. | 8 Recall: April fortune teller. 17 Matching card sort: Scratch block ↔ JS line. 20 Predict (pen only, no AI), then run 6 console lines. 15 Translate a 3-block Scratch script into JS. 10 Exit. Code idea: `let kg = 3; console.log(kg * 120);` | Support: half-filled translation cards. Stretch: translate `repeat` and `if` too. | Translate "set price to 120" into JS. |
| LB-C7-MAY-S2 | Use variables, operators and a flowchart. | 7 Warm-up trace. 18 Flowchart symbols (start/end, input, process, decision). 20 Draw the "price for one kind of mango" flowchart. 15 Code it in console and test 3 values. 10 Peer swap and trace. Code idea: `const rate = 140; let total = kg * rate;` | Support: pre-drawn flowchart to complete. Stretch: add delivery charge as a second variable. | Show your flowchart for kg × rate. |
| LB-C7-MAY-S3 | Read input and handle text vs number. | 8 Why is "5" + "5" = "55"? 20 `prompt()` for kg, fix with `Number()`, check with `typeof`. 22 Write Attempt 1 of the input step, then ask AI helper (role+task+constraints+example) for a hint only. 12 Fill AI log row 1. 8 Exit. Code idea: `let kg = Number(prompt("How many kg?"));` | Support: sentence starters for prompt. Stretch: reject kg below 1. | What did AI hint, and what did you keep? |
| LB-C7-MAY-S4 | Decide with `if/else`. | 8 Real shop rule: "10 kg or more gets 10% off". 20 Flowchart decision diamond. 22 Code the discount, test at 9, 10, 11 kg. 12 Bug hunt: planted `>` vs `>=` bug. 8 Exit. Code idea: `if (kg >= 10) { total = total * 0.9; } else { ... }` | Support: if-skeleton card. Stretch: three-tier discount with `else if`. | Which value of kg proves the boundary works? |
| LB-C7-MAY-S5 | Repeat with a loop; check AI output. | 8 Print a table of 1 to 5 kg prices. 22 `for` loop price table; trace on paper. 15 Digital-citizenship micro-lesson. 15 Test table template. 10 Exit. Code idea: `for (let kg = 1; kg <= 5; kg++) { console.log(kg, kg * rate); }` | Support: loop with start/end given. Stretch: print only multiples of 2. | How many times does your loop run, and why? |
| LB-C7-MAY-S6 | Group steps into a function. | 7 Recap messy copy-paste code. 15 Idea: function = named recipe (parameter, return). 25 Refactor discount into `function bill(kg, rate)`. 15 Test with 3 calls. 8 Ask AI helper to review only; log keep/reject. Code idea: `function bill(kg, rate) { ... return total; }` | Support: function shell given. Stretch: add delivery charge by distance zone. | What does `return` give back? |
| LB-C7-MAY-S7 | Build and test the full calculator. | 5 Plan with checklist. 30 Build: variety choice, kg, discount, delivery, bill line. 20 Test table (5 inputs, expected vs actual). 10 Peer test and one fix. 5 Save code to notebook. Code idea: `console.log("Bill: INR " + total);` | Support: use only one variety. Stretch: pick variety with an array lookup. | Which test failed first, and how did you fix it? |
| LB-C7-MAY-S8 | Present and reflect. | 10 Setup. 25 Gallery: demo calculator and flowchart to two visitors. 15 Class AI log review: share one rejected suggestion. 10 Self-assessment on the rubric. 10 Badge decision. Code idea: none new. | Support: demo script card. Stretch: explain how to move this into a web page next. | One thing you can now do in JS you could not in April. |

## Project brief and rubric

Build the **Mango Price Calculator** in the browser console: input kg and variety, calculate price with a bulk discount and delivery charge, print a neat bill. Submit the flowchart, code, test table and AI log. Use invented prices and your coder name only.

| Criterion | 1 Beginning | 2 Developing | 3 Proficient | 4 Advanced |
|---|---|---|---|---|
| Function | Prints a result only for one input | Works for normal inputs | Works across test table incl. boundary | Handles bad input and several varieties |
| Concept use | Variables only | Variables and one condition | Variable, if/else, loop, function used correctly | Reuses the function cleanly, no repeated code |
| Design | Hard to read | Some naming | Clear names, comments, readable bill | Flowchart and code match exactly |
| Process | No tests | Tests only happy path | 5-row test table, one fixed bug logged | Test table found and fixed 2+ bugs |
| Responsible AI use | No log | Log without Attempt 1 | Attempt 1 first, log complete, can explain lines | Rejected or corrected AI output with a reason |

## Hand-off to Month 2

July moves from the console to the page: the same `let`, `if` and functions will read an input box and change the DOM on a click. The calculator's `bill()` function and test table become the starter code for the quiz and score logic, and the AI log continues in the same row format.
