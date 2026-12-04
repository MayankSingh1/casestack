# Problem Statement

The problem statement is the most important sentence in a case study. If a reviewer doesn't understand the problem in the first few sections, they stop reading.

It answers four questions. Casestack calls this **U-B-I-B**:

| Letter | Question |
|--------|----------|
| **U**ser | Who experiences the problem? Name a specific segment, not "users." |
| **B**arrier | What prevents them? Name the root cause, not the symptom. |
| **I**mpact | What happens to them as a result? |
| **B**usiness | Why should the business care? Cost, churn, adoption, revenue, risk. |

## The Formula

```
[User] struggle to [complete a task] because [underlying barrier],
resulting in [user impact] and [business consequence].
```

With evidence, lead with it:

```
[X% of a specific user segment] [fail at / abandon / struggle with a task]
because [underlying barrier], [causing user impact and business consequence].
```

## Three Types of Problem Statement

| Type | What it does | Example | Verdict |
|------|--------------|---------|---------|
| 1. Generic | Names a symptom | "The onboarding experience is confusing." | ❌ Which users? Confusing how? No consequence. |
| 2. Solution-based | Prescribes an answer | "We need to redesign the settings page to improve usability." | ❌ Assumes the solution. A redesign may not touch the real cause. |
| 3. Real problem | Explains the struggle | "New team admins can't tell which permissions a role grants because permissions are listed by internal API name, so they over-grant access to avoid blocking teammates, which creates audit findings for security teams." | ✅ User, barrier, impact, and business consequence are all present |

**"Redesign" is a solution, not a problem.** So are "improve the UX," "modernize the dashboard," and "add AI." If the draft starts with one of these, ask what was broken and for whom.

## Original Examples

These are illustrative. The numbers are made up for teaching. Never copy them into a real case study.

### Consumer

| Area | Generic or solution-based | Evidence-led |
|------|---------------------------|--------------|
| Fitness app | "Redesign the workout tracker to improve retention." | "38% of new members stop logging workouts in week two because the app asks for sets, reps, and weight before every exercise, which turns a 30-minute session into constant data entry and drives early cancellations." |
| Grocery delivery | "Improve the substitution experience." | "Shoppers reject about 1 in 4 substitutions because they only learn about the swap at the door, with no chance to approve it, leading to refunds and lower reorder rates." |
| Personal finance | "Make the budgeting screen easier to use." | "First-time budgeters abandon setup at the category step because they're asked to set limits for 14 categories before seeing any of their own spending, so the product never reaches its core value." |

### Enterprise

| Area | Generic or solution-based | Evidence-led |
|------|---------------------------|--------------|
| HR onboarding | "Redesign the onboarding portal." | "Hiring managers miss about a third of day-one access requests because tasks for IT, payroll, and facilities live in three separate tools, so new hires start without laptops or accounts." |
| Procurement | "Streamline purchase approvals." | "Finance approvers send back 30% of purchase requests for missing information because the request form doesn't show which fields policy requires for each spend tier, which delays purchases by about four days." |
| Analytics platform | "Add AI to help analysts build reports." | "Analysts new to the platform take about three weeks to publish their first dashboard because data sources, joins, and metric definitions are documented in different places, which slows team adoption after purchase." |

## Why Now

Pair the problem statement with four lines of context:

| Part | Question |
|------|----------|
| Business goal | What is the product or company trying to achieve? |
| User and workflow | Who uses it, and in what situation? |
| Current gap | What is stopping the business from reaching that goal? |
| Success measure | What evidence would show the problem is solved? |

The success measure becomes the baseline you report against in Impact.

## Evidence Integrity

Numbers make the problem real, show you went beyond assumptions, and set a baseline for impact. Unsupported numbers destroy credibility.

- **Every number must trace to research.** The problem statement repeats the strongest finding from Research. It doesn't invent a new one.
- **Name the source**: analytics, survey (n=…), usability test (n=…), support tickets, interviews.
- **Separate measured from assumed.** Label estimates, illustrative numbers, and hypotheses as what they are.
- **No numbers?** Use honest qualitative language and say where it came from ("In 9 of 12 interviews…"). Words like "many" or "most" make readers assume a large share, so only use them when they're true.
- **Students and concept projects**: write the statement as a hypothesis to validate ("I expected… because…"), then show what research confirmed or changed.

Don't add numbers to look impressive. Use them to show why the problem matters.

## Order of Thinking

```
Context → Problem statement → Hypotheses → Research objective → Research → Insight
```

- The **problem statement** stays stable. **Hypotheses** change as you learn.
- Deep, generative research can legitimately reframe the problem. When that happens, say so. A reframed problem is a strong story beat.
- Use one problem statement per case study. If you have three, you have three case studies, or one problem you haven't found yet.

## Quick Check

- [ ] Names a specific user segment
- [ ] Names a barrier (cause), not a symptom
- [ ] States the impact on the user
- [ ] States the business consequence
- [ ] Contains no solution words (redesign, revamp, add AI, improve UX)
- [ ] Any number has a named source in Research
- [ ] Is one or two sentences
