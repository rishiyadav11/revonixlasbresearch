# May Module — Game Design Camp

Placement: between Month 1 (April) and Month 2 (July) · 8 sessions × 50 min · Driving question: **"How do I design the rules of a game on paper first so that other people want to play it?"**

Artifact: Scratch version of a traditional Indian game (Lagori dodge or Snakes & Ladders lite). Badge: **Rule Maker** (May Maker variant).

- **Outcomes** (students will be able to):
  1. Design an unplugged board game with a clear goal, rules, challenge and win/lose condition.
  2. Playtest a game with peers, record what confused players and revise one rule.
  3. Translate paper rules into Scratch using `if`, `repeat`, `random`, `broadcast` and a score variable.
  4. Explain how the paper game and the Scratch version differ and which rule had to change.
- **Standards**
  - CBSE CT&AI (Class 4): algorithmic thinking (rules as steps), decomposition (game into board, pieces, turns), debugging.
  - NCERT: Maths Magic Cl. 4 (multiplication, patterns, number grids, chance); EVS Cl. 4 (traditional play and games around us).
  - CSTA 1B: 1B-AP-10 (conditionals and loops), 1B-AP-11 (decompose), 1B-AP-12 (modify), 1B-AP-13 (user playtest), 1B-AP-15 (debug).
  - AI4K12: Big Idea 2 (Representation & Reasoning): a game "represents" the board with numbers and rules decide what happens next.
- **Materials** (offline fallback): Scratch 3 offline editor; chart paper, 1-6 dice, counters (bottle caps, tamarind seeds), Class 4 unplugged x-y grid mat, rule-card templates, playtest sheets. If PCs are down, run all 8 sessions as paper games; S6-S7 use a "human computer" (a student acts as Scratch script).
- **Vocabulary:** goal, rule, challenge, feedback, win/lose condition, prototype, playtest, random number, variable, broadcast.
- **Digital-citizenship micro-lesson (S5, 10 min): "Game Time vs Summer Time."** Students list how a game is designed to keep you playing (rewards, "one more turn") and decide a family screen-time plan for hot afternoons: a 45-minute screen limit, an outdoor game after 5 pm, water breaks. Each writes one personal rule for balance.
- **Skill Badge "May Maker" variant: Rule Maker.** Earned when the student (1) writes a paper game with goal, 3+ rules and a win/lose condition (S1-S3); (2) runs a playtest and records one change made because of it (S4); (3) builds a Scratch prototype using at least one `if`, one `random` and one variable that matches the revised rules (S6-S8).
- **Parent update (send end of May):** "This month your child designed a traditional-style board game, tested it with friends and turned the rules into a Scratch game. Ask them to teach you the rules in under one minute. Please help us keep summer play balanced between screens and outdoor games. July continues with Coordinates & Control."
- **Troubleshooting:**
  1. Game feels too easy: raise the challenge (fewer lives, faster dodging) rather than adding rules.
  2. `pick random` returns a decimal: use whole numbers only (`pick random 1 to 6`).
  3. Snakes and ladders sprite jumps wrongly: check the `go to x: y:` values against the x-y grid sheet and test one square at a time.

## Session table

| Lesson ID | Objective | Flow (50 min) | Support / Stretch | Exit ticket |
|---|---|---|---|---|
| LE-C4-MAY-S1 | Identify goal, rules, challenge and feedback in traditional games | 8 recap: Game Spark badge · 12 play Lagori, Pallanguzhi or Ludo in groups of 4, observe · 15 fill "game anatomy" sheet (goal, rules, challenge, feedback) · 10 compare two games · 5 share | Support: sheet pre-filled with sentence starters. Stretch: spot a rule that is never written down | "Name the goal and one rule of the game you played" |
| LE-C4-MAY-S2 | Design a paper game with a win/lose condition | 5 brainstorm summer themes (mango orchard, cricket, monsoon wait) · 10 teacher models a 3-rule game · 25 pairs draw board and write rules on a rule card · 5 label win and lose · 5 share | Support: use a Snakes & Ladders template. Stretch: add a "power square" rule | Rule card with a win/lose line, signed by both partners |
| LE-C4-MAY-S3 | Build the board and pieces; check rules are clear | 8 build-quality check · 25 make boards, dice and counters · 12 write a 3-line "how to play" and swap for a clarity read · 5 revise | Support: partner reads aloud to check. Stretch: add a variation for 2 or 4 players | "One rule another pair did not understand" |
| LE-C4-MAY-S4 | Playtest and improve a game | 5 playtest norms (Glow and Grow, kind players) · 25 two playtest rounds, observer notes confusion and pace · 12 pairs change one rule · 8 re-test the changed rule | Support: observer tick-sheet. Stretch: record how many turns a game lasts (data) | "The change I made and why" |
| LE-C4-MAY-S5 | Plan the Scratch version and plan screen balance | 10 digital-citizenship micro-lesson · 10 map board squares to x-y coordinates · 20 "blocks plan": list sprites, variables, events (flowchart) · 5 peer check · 5 share | Support: pre-drawn grid for square positions. Stretch: use `broadcast` for a "you win" message | Draw the first 3 blocks of your plan |
| LE-C4-MAY-S6 | Prototype the core mechanic | 5 starter check · 10 demo: `pick random 1 to 6`, variable `position`, `change position by` · 30 build the dice roll and one move; test on a 5-square track · 5 bug log | Support: starter file with dice done. Stretch: loop that moves the piece square by square | Show the dice and move working to a partner |
| LE-C4-MAY-S7 | Finish the game: win, lose and feedback | 5 recap · 10 demo: `if position > 20 then say You win!` and `broadcast` · 30 add win/lose, a sound and a score or turns variable; test against the paper rules · 5 fix one mismatch | Support: facilitator checks the win condition only. Stretch: second player sprite with turn switch | "Where does your Scratch version differ from your paper rules?" |
| LE-C4-MAY-S8 | Showcase and earn Rule Maker | 10 final fixes · 20 arcade gallery walk, rotating players with Glow and Grow · 10 badge check · 5 reflection write-up · 5 close | Support: explain one rule only. Stretch: explain one choice that made the game fairer | "What I would test next in July" |

## Project brief

**Traditional Indian game, Scratch edition.** Pairs or individuals rebuild their redesigned paper game (Lagori dodge or Snakes & Ladders lite) in Scratch with a start screen, a core mechanic, a win/lose message and one variable. They bring the paper rule card as the plan. No personal data, photos or voice recording appears in games.

**Rubric** (Beginning / Developing / Proficient / Advanced)

| Criterion | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Game rules | Goal unclear | Goal and one rule | Goal, 3+ rules, win/lose clear | Rules explained so a new player wins first try |
| Playtest and revision | No test done | Tested, no change | One change made from playtest | Changes backed by notes from 2 rounds |
| Scratch mechanic | Sprite only moves | Dice or click works | `random`, `if` and variable work together | Uses `broadcast` or a loop for turns |
| Fairness and feedback | No feedback | Message at the end only | Clear win/lose feedback | Feedback and sound guide the player each turn |

## Hand-off to Month 2

July's Coordinates & Control builds directly on May's board-square mapping: students already placed pieces by (x, y), so arrow-key movement is the next step. Their paper rules also pre-teach "Dabbawala Dash" win conditions.
