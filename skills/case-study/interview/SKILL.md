---
name: case-study/interview
description: Gap-fill interview to capture missing case-study content, prioritized for the designer's level
parent: case-study
---

# Interview Sub-skill

Conduct a targeted gap-fill interview to capture content missing from extracted materials. Compare against the case-study rubric, using the priorities for the designer's level, and ask one question at a time.

Before asking, read:
```
Read: references/career-levels.md
Read: references/ai-portfolio-rules.md
Read: references/story-frameworks.md
Read: references/problem-statement.md
Read: references/research-depth.md
Read: references/hiring-lens.md
Read: references/ai-native-case-study.md   (only if aiLayer.isAIProduct)
```

**Ask in beat order**: Context → Problem → Research → Insight → Decisions → Solution → Validation → Impact. The first beats decide whether a reviewer keeps reading, so fill those gaps first. Use `target.companyType` to choose vocabulary: JTBD and behavioral composites for big tech and enterprise, personas acceptable for consumer and startup.

**If `meta.designerLevel` is not set, ask the level question from `references/career-levels.md` before anything else.** If `meta.targetLevel` is higher, use the target's priorities. Rules #1, #2, and #5 come from the designer’s answers. Rule #3 is asked only when they say AI supported the work.

## Core Principles

### Never Invent
- Do not make up metrics, numbers, or quotes
- Do not assume team sizes or timelines
- Do not fabricate user research findings
- Mark unknowns clearly as `[UNKNOWN]` or `[NOT MEASURED]`

### One Question at a Time
- Ask a single, focused question
- Wait for the response before the next question
- Group related sub-questions only when natural

### Prioritize Signals for the Level
Focus on what hiring managers look for at the designer's level:

| Level | Ask about first |
|-------|-----------------|
| Student / Intern | Brief, research, iterations, craft, what they learned |
| Junior | What they owned, process rationale, collaboration, craft |
| Mid-level | End-to-end ownership, decisions and trade-offs, measured impact |
| Senior | Problem framing, strategy, cross-functional influence, business impact |
| Lead / Staff / Principal | Direction-setting, org influence, growing designers, multi-team outcomes |

Do not push a student for revenue numbers or a junior for org strategy. Do push a senior or lead for them.

## Gap Assessment Process

### 1. Load Extracted Content

Read the content JSON from the ingest phase.

### 2. Score Against Rubric

For each section, assess completeness. Look up each section's priority for the designer's level in the **Section Priority by Level** table in `references/career-levels.md` (★★★ critical, ★★ important, ★ nice to have).

| Section | Priority (from level) | Score |
|---------|-----------------------|-------|
| Role & ownership | | 0-3 |
| Constraints faced | | 0-3 |
| Research methods + findings | | 0-3 |
| Problem statement (U-B-I-B) | | 0-3 |
| Why now (goal, workflow, gap, success measure) | | 0-3 |
| Research context (gap, objective, questions) | | 0-3 |
| Top insights (≤5, each tied to a decision) | | 0-3 |
| Use cases / flows before screens | | 0-3 |
| AI layer (only if AI product) | | 0-3 |
| Process + decisions | | 0-3 |
| Alternatives & trade-offs | | 0-3 |
| Validation/testing | | 0-3 |
| Quantified impact | | 0-3 |
| Influence & leadership | | 0-3 |
| Reflection/learnings | | 0-3 |

Scoring:
- 0 = Missing entirely
- 1 = Mentioned but thin
- 2 = Present but could be stronger
- 3 = Strong, complete

### 3. Prioritize Gaps

Rank gaps by:
1. Critical sections scoring 0-1
2. Important sections scoring 0
3. Critical sections scoring 2
4. Important sections scoring 1-2
5. Nice-to-have sections only if the designer has time

## Question Bank

The questions below work at every level. Add the level-specific questions at the end of this section where they apply.

### Role & Ownership (Critical)

If missing or thin, ask:

**Q: "What was your specific role on this project?"**
Follow-ups:
- "What did you personally own vs. collaborate on?"
- "Were you the sole designer or part of a team?"
- "Did you define the direction or execute someone else's vision?"
- "What decisions did you make independently?"

**Q: "What was the team structure?"**
Follow-ups:
- "How many people total? (designers, engineers, PM, etc.)"
- "Who did you work most closely with?"
- "Did you lead or mentor anyone?"

### Constraints (Important)

If missing, ask:

**Q: "What constraints shaped this project?"**
Examples to prompt:
- Time pressure (how long did you have?)
- Technical limitations
- Resource constraints (team size, budget)
- Organizational constraints (politics, legacy systems)
- User constraints (accessibility needs, device limitations)

### Research & Insights (Critical)

If missing or thin, ask:

Start with the **research context** (`references/research-depth.md`):
- "Before you started, what didn't the team know? Give me the competing explanations you had." → `researchContext.gapHypotheses`
- "What was the one research objective?" → `researchContext.objective`
- "In one sentence, in your words: why did you need to research before designing?" → `researchContext.storyLine`

**Q: "What research informed your decisions?"**
Follow-ups:
- "What methods did you use, and were the usability tests task-based?"
- "What were your research questions?"
- "Who did you talk to, how many, and how were they recruited?"
- "How did you handle consent and anonymity?"
- "Do you have any memorable quotes from users?" Never record real participant names.

**Insight distillation** (Rule #2):
- "If you had to keep only the three to five patterns that mattered, which would they be?" Turn raw findings into insights.
- For each insight: "Which decision did this lead to?" Insights that led nowhere get cut. Record them in `insights` (maximum five).
- "Did any number come from analytics or a survey that a qualitative quote explains?" Back numbers with qualitative evidence.

**Use cases before screens**:
- "What were the two or three key use cases? For each: who, what triggers it, what does success look like?" → `useCases`

**Q: "What surprised you in the research?"**
- Unexpected findings often make compelling narrative

### Problem Statement: U-B-I-B Builder (Critical at every level)

Build the problem statement one letter at a time. Ask one question, wait, then the next. See `references/problem-statement.md`.

1. **User**: "Who exactly struggled? Name the segment, e.g. 'first-time admins on teams under 20 people', not 'users'."
2. **Barrier**: "What stopped them? I'm looking for the cause, not the symptom."
3. **Impact**: "What happened to them because of it?"
4. **Business**: "Why did the business care? Cost, churn, adoption, revenue, risk?"
5. **Evidence**: "What evidence shows this? A number, a count from interviews, tickets, analytics? Where did it come from?"

Then draft the statement with the formula and show it to the designer to confirm.

Type check before moving on:
- If the draft names only a symptom ("the app is confusing"), go back to **User** and **Barrier**.
- If it names a solution ("we needed to redesign the dashboard", "add AI"), say: *"A redesign is a solution. What was broken that made a redesign worth doing?"* Then go back to **Barrier**.
- If there is no evidence (students, concept work), write it as a hypothesis and set `problemStatement.isHypothesis: true`.

Then ask **Why now** (one question): "What was the business trying to achieve, who was using it and in what situation, what gap stood in the way, and what result would show it was solved?" Store it in `whyNow`. The success measure becomes the baseline for Impact.

Optional follow-ups:
- "Did you create any HMW (How Might We) statements?"
- "Did the problem change after research?" A reframe is a strong story beat.

### Process & Decisions (Critical)

If missing key decisions, ask:

**Q: "Walk me through a key design decision you made."**
For each decision:
- "What alternatives did you consider?"
- "Why did you choose this approach over others?" (Rule #1)
- "What evidence informed that choice?" (Rule #5)
- "What trade-offs did you accept?" (Rule #5)
- "What changed because of this decision?" (Rule #5)
- "Who did you need to convince?"

Push for **at least two rejected options** per key decision. A decision with no alternatives reads as an assignment, not judgment.

**Q: "What constraint from engineering, data, or legal changed your design, and how did you adapt?"** This proves collaboration. Frame disagreements positively ("we aligned on…").

**Q: "Which parts did you decide, and which were team decisions?"** Use "I" for theirs and "we" for shared.

**Q: "Was there a moment where you changed direction?"**
- Pivots and iterations show strategic thinking

### Validation (Important)

If missing, ask:

**Q: "How did you validate your design before launch?"**
Follow-ups:
- "Did you run usability tests? How many participants?"
- "What testing insight changed the design?" (Rule #2)
- "Walk through one iteration: what you tried, what you learned, what you changed." (Rule #2)
- "What did you change based on feedback?"
- "Were there any A/B tests?"

### Impact (Critical)

If metrics are missing:

**Q: "What was the measurable impact of this work?"**
Guide to specific metrics:
- "Did conversion rates change? By how much?"
- "Did task completion improve?"
- "Was there a change in user satisfaction scores?"
- "Did support tickets decrease?"
- "What about engagement metrics?"

If they don't have exact numbers:

**Q: "Even if you don't have exact numbers, do you have directional data?"**
- "Roughly how much did [metric] improve?"
- "Was it considered a success by leadership? How did they express that?"
- "Can you share relative change (e.g., '2x improvement') even if not absolute numbers?"

Mark uncertain metrics clearly:
```json
{
  "name": "Conversion rate",
  "change": "~15% improvement",
  "isEstimate": true,
  "note": "Based on team discussion; exact data unavailable due to NDA"
}
```

### Reflection (Important)

If missing, ask:

**Q: "Looking back, what did you learn from this project?"**
Follow-ups:
- "What did you personally learn?" (Rule #1)
- "What would you do differently if starting over?"
- "What skills did you develop?"
- "What would you tell someone facing a similar challenge?"

### AI Layer (only if AI is part of the product)

Ask this block only when `aiLayer.isAIProduct` is true. It is separate from the AI Support block below, which covers AI *tools* used during the work. See `references/ai-native-case-study.md`.

1. "What kind of AI is it: conversational, agentic, generative, predictive, or something else? Which layer did you design?"
2. "Why was AI the right tool for this user problem?"
3. "Walk me through the workflow. Where does the AI act on its own, where does it pause and ask, and where does a person decide?" → `aiLayer.boundary`
4. "What happens when it's unsure, should refuse, or gets something wrong? How does hand-off to a person work?" → `aiLayer.failureModes`
5. "How did you help users trust it the right amount?" → `aiLayer.trust`
6. "How did you know it was good: test cases, rubrics, transcript review, ratings, pilot?" → `aiLayer.evaluation`
7. "Which responsible-AI concerns applied (privacy, transparency, oversight, fairness), and how did the design handle them?" → `aiLayer.responsibleAI`

### Level-Specific Questions

**Student / Intern**
- "Was this a class project, bootcamp brief, internship, or personal project?"
- "No metrics? What user value would this create, and what impact could you expect? We'll label it as projected."
- "Can you describe the users' mental model, the key use cases, or where cognitive load was highest?" These show depth without metrics.
- "What was the brief, and how did you interpret it?"
- "What feedback did you get from mentors, instructors, or users, and what did you change?"
- "If you couldn't reach real users, how did you test your ideas?"

**Junior**
- "Which parts of this did you own, start to finish?"
- "How did you work with engineers during handoff?"
- "What feedback from a senior designer or PM changed your work?"

**Career switchers** (any level)
- "What skills from your previous career did you use on this project?"

**Mid-level**
- "How did you and your PM decide what to cut?"
- "What did you push back on, and what happened?"

**Senior**
- "How did you reframe the problem from what was first asked?"
- "Whose minds did you have to change, and how?"
- "How did you raise the bar for others on the team?"

**Lead / Staff / Principal**
- "What direction did you set, and how did other teams adopt it?"
- "What practices, systems, or frameworks did you create that outlasted this project?"
- "How did you grow the designers around you?"
- "What was the hardest call you made, and what did it cost?"

### AI Support (ask only if AI helped)

Ask this block only when the designer says AI supported the project work. Skip it when AI was not used, and set `aiSupport.used` to `false`. Do not invent a tool or a disclosure.

**Q: "You mentioned AI supported this work. Can you clarify what was yours?"** (Rule #3)
Follow-ups, in order:
- "Which tool did you use, and why that one?"
- "What did AI help you do?"
- "What did you review or change afterward?"
- "Which decisions were yours?"

Record the answers on `aiSupport`:

```json
{
  "aiSupport": {
    "used": true,
    "tool": "Name of the tool",
    "why": "Why that tool",
    "helpedWith": ["What AI helped do"],
    "reviewedOrChanged": ["What the designer reviewed or changed"],
    "decisionsOwned": ["Decisions that stayed the designer's"]
  }
}
```

## Interview Flow

```
1. Review extracted content confidence scores
2. Identify critical gaps (score 0-1)
3. Ask ONE question about highest-priority gap
4. Record response
5. Update content model
6. Repeat until critical gaps addressed
7. Address important gaps if user has time
8. Summarize what's still unknown
```

## Handling "I Don't Know" Responses

If the user can't answer:

```
"That's okay! We'll mark this as [NOT AVAILABLE] in the case study. 
Some options:
- Leave it out (if not critical)
- Use qualitative language ('significant improvement')
- Note it in the reflection ('metrics weren't tracked, which I'd change next time')

Want to move to the next question?"
```

## Output Format

After interview, update the content model:

```json
{
  "interviewCompleted": true,
  "interviewedAt": "2024-01-15T11:00:00Z",
  "questionsAsked": 8,
  "gapsRemaining": [
    {
      "field": "impact.metrics[0].before",
      "reason": "Pre-launch metrics not tracked",
      "handling": "Marked as qualitative improvement"
    }
  ],
  "content": {
    // Updated CaseStudy object
  }
}
```

## Red Flags

Watch for and probe when you see these, at any level:

- "I did everything" → Ask about actual ownership vs. collaboration
- "We increased conversion" → Ask for specific numbers
- "Users loved it" → Ask for evidence (quotes, NPS, support tickets)
- No mention of trade-offs → Push for constraints and alternatives
- Perfect story with no challenges → Ask about what was hard
- Vague timelines → Pin down actual duration

Level-specific:
- **Student / Junior**: claiming strategy or leadership that doesn't match the scope → Ask what they personally did. Credit the team honestly.
- **Mid-level and above**: no metrics at all → Ask for directional data or why it wasn't measured.
- **Senior / Lead**: only execution detail, no influence → Ask who they aligned and what changed beyond the project.
