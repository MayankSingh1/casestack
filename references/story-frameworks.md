# Story Frameworks

How a Casestack case study is framed. Every case study ships as **one story told at two lengths**:

1. **Overview card (CPPPR)**: a short version someone can scan in about a minute. It goes on the portfolio grid, the first screen of the case study, or the recruiter PDF.
2. **Long-form article (8 beats)**: the full case study page.

Both tell the same story. The card is the promise and the article is the proof.

> A case study is a story of decisions and their consequences. It is not a list of activities.

```
"I ran interviews, made personas, built wireframes, designed the UI."
  → activity list: no thinking, no decisions, no impact

"Interviews showed admins quit at the permissions step. I used that to push back on the
 original 'add a tutorial' plan, tested two alternatives, and shipped the one that cut
 setup drop-off."
  → story of decisions: what you learned, what you chose, what changed
```

---

## How Reviewers Read

Reviewers skim first and read second. Design the case study for every pass:

| Pass | Time | What they check | What must be there |
|------|------|-----------------|--------------------|
| Headline | 0–10 s | What is this, and why does it matter? | Product, your role, the outcome |
| Skim | 10–60 s | Do the headings tell the story on their own? | Problem, key insight, one hero screen, the result |
| Read | 1–5 min | Is the thinking visible? | Trade-offs, rejected options, how you worked with engineering and data |
| Probe | Interview | Can you defend every decision? | "Why not X?" and "What would you change?" have answers |

The first three to five sections decide whether anyone reads the rest. Put the problem, the research, and your strongest material there, not on page 10.

---

## Short Form: CPPPR Overview Card

| Letter | Part | Length | Content |
|--------|------|--------|---------|
| C | Context | 1–2 sentences | Business, product, stage, team, scale |
| P | Problem | 1 sentence | What was not working. Use the U-B-I-B statement from `references/problem-statement.md` |
| P | Process | 3–5 bullets | How you thought: the key insight and the decisions, including what you rejected |
| P | Proposal | 1–2 sentences + 1 hero screen | What you built and why it took this shape |
| R | Result | 1–3 metrics or a clear effect | What changed, with honest labels |

Goal: the card can be scanned in one minute. Details live in layers below it.

---

## Long Form: The 8 Beats

| # | Beat | Prompt | Maps to card |
|---|------|--------|--------------|
| 1 | **Context** | Set the stage. What were the business, the product, and the team's goal before the problem came up? | C |
| 2 | **Problem** | Name the challenge. Which user struggles, what blocks them, and why does the business care? | P (Problem) |
| 3 | **Research** | Show how you learned. What did you need to know, how did you find out, and what surprised you? | P (Process) |
| 4 | **Insight** | The turning point. What did the evidence reveal that changed how you framed the solution? | P (Process) |
| 5 | **Decisions** | Show judgment. What options did you weigh, what did you reject, and what trade-off did you accept? | P (Process) |
| 6 | **Solution** | Show the work. What did you design, and how does each part answer an insight? | P (Proposal) |
| 7 | **Validation** | Close the loop. How did you test it, what failed, and what did you change? | P (Process) |
| 8 | **Impact** | Land the outcome. What changed for users and the business? Then reflection and what's next. | R |

Context and Impact are the bookends: readers look at them first and last. Craft shows up in **Decisions**, not in the number of screens in **Solution**.

### Where the supporting blocks go

The supporting material (role, constraints, use cases, reflection) sits inside the beats:

| Supporting block | Lives in beat |
|------------------|---------------|
| Hero, meta (role, team, timeline, platform) | Above beat 1 |
| TL;DR | The overview card |
| My role & collaboration | 1 Context (role) and 5 Decisions (who you aligned) |
| Constraints | 1 Context, or 5 Decisions when a constraint drove a trade-off |
| Research methods, questions, protocol | 3 Research |
| Problem framing, HMW, success metrics | 2 Problem |
| Use cases, flows, journeys | 4 Insight → 6 Solution (before any screens) |
| AI layer (if the product uses AI) | 5 Decisions and 6 Solution. See `references/ai-native-case-study.md` |
| Reflection & learnings, what's next | 8 Impact |

### Senior and lead variant: impact first

For designers with roughly 9 or more years of experience (`lead`, and `senior` when targeting staff roles), open with the result. Put two or three headline numbers in the hero, then go to Context. Leaders think in outcomes and decide in the first slides.

---

## Story Headings

A heading should say what happened, not just name the section. A reviewer skimming only the headings should get the whole story.

| Generic heading | Story heading |
|-----------------|---------------|
| Problem | First-time sellers abandon listing setup at the pricing step |
| User research | Sellers didn't trust the suggested price because it showed no comparables |
| Prototype | A price range with three nearby sales replaced the single suggested price |
| Results | Listing completion rose from 41% to 58% over six weeks |

Keep the beat name as a small eyebrow label above the story heading so the structure stays visible.

---

## Show the Real Path

A perfect, straight-line process doesn't read as real. Show:
- A pivot: the moment evidence changed the direction
- A disagreement with a PM, engineer, or stakeholder, framed respectfully ("We aligned on…", not "My PM was wrong")
- A constraint that forced a trade-off
- Something that failed in testing and what you changed

The idealized arc is a smooth line upward. Real projects are jagged, and reviewers trust the jagged one.

---

## Scope and Length

- **One problem, one end-to-end workflow.** Don't stack three problem statements. A whole product rarely fits in a 20-minute walkthrough.
- **Two or three key screens.** Show before and after, annotated with why. A gallery of 30 unlabelled artboards is not craft.
- **Use cases, flows, and journeys come before screens.** Screens without a use case don't show a decision.
- **Length is not rigor.** About 10–20 page-equivalents is plenty. A 4,000-word, 40-image case study is a wall.
- **Two or three tight case studies beat six loose ones.** Most reviewers only open the first one.

---

## Choosing a Framing

The 8-beat structure is the default. The person can pick another framing; the overview card stays CPPPR in every case.

| Framing | Best for | Structure |
|---------|----------|-----------|
| **8-beat** (default) | Most case studies | Context → Problem → Research → Insight → Decisions → Solution → Validation → Impact |
| **HIRE** | Research-led stories | **H**uman & problem → **I**nvestigation & insights → **R**easoning & resolution → **E**xecution & experience → **!** Impact & learning |
| **JTBD-led** | Enterprise, SaaS, complex workflows, AI products | Identify the job (who, trigger, desired outcome, what blocks them) → Investigate with mixed methods → Translate insights → Design, validate, track |
| **Story arc** | Projects with a strong turning point | Background → Conflict → Rising action (tries and failures) → Climax → Falling action → Resolution |

All four contain the same information. Map every framing back to the 8 beats in the content model so review and page generation work the same way.

---

## Two Portfolio Formats

| Format | Audience | Style |
|--------|----------|-------|
| Readable document (PDF or page) | Recruiters and hiring managers reading alone | More text, self-explanatory, because you aren't there to explain |
| Presentation | Portfolio round | Fewer words, you narrate. Hook in the first 5 minutes. Never read slides line by line |

When time is short, compress. With 20 minutes, use about 10 slides. With 5 minutes, use about 5 slides: problem, insight, decision, before/after, result.
