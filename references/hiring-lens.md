# Hiring Lens

What reviewers look for, how they read, and what makes them stop. The interview, write, and review steps all use this file.

## 1. Reading Passes

| Pass | Time | Question the reviewer asks | Fails when |
|------|------|----------------------------|------------|
| Headline | 0–10 s | What is this and why does it matter? | No product, role, or outcome visible |
| Skim | 10–60 s | Do the headings tell the story alone? | Generic headings; no problem, insight, or result |
| Read | 1–5 min | Is the thinking visible? | No alternatives, trade-offs, or collaboration |
| Probe | Interview | Can you defend each decision? | No answer to "Why not X?" or "What would you change?" |

## 2. Eight Signals

| Signal | What it tells them | How to prove it on the page |
|--------|-------------------|-----------------------------|
| Clear ownership | You can be trusted with scope | Role and team size in the first lines. "I" for your decisions, "we" for shared work |
| Problem framing | You solve the right problem | One U-B-I-B sentence: what broke, for whom, and what it cost |
| Judgment & trade-offs | You can work without a spec | Two or three rejected options, each with a reason |
| Research that changed something | You learn, not just perform research | The one insight that reframed the solution, with a real (anonymized) user quote |
| Craft | You can ship quality | A few annotated, high-fidelity key screens |
| Collaboration | You make engineering, PM, and data better | One constraint from engineering or data and how the design adapted |
| Impact | Your work matters | Metrics or a clear qualitative effect, tied to the original problem, with a baseline |
| Reflection | You'll keep growing | What failed, what you'd do next, what you'd measure differently |

For AI products, add the lens in `references/ai-native-case-study.md`: model literacy, behavior design, trust calibration, evaluation.

## 3. Emphasis by Target Company

Hiring loops at large companies typically score candidates on five to seven pillars. A weak score on one or two can block an offer even if everything else is strong, and earlier interviewers flag gaps for later ones. Tune the case study to the target:

| Target | Lean into |
|--------|-----------|
| **Big tech (platform and ecosystem companies)** | Systems and product thinking, craft and detail, accessibility and inclusion, research and evidence, responsible AI, collaboration, growth mindset |
| **Enterprise SaaS / B2B** | Enterprise complexity (roles, permissions, data flows, integrations), system thinking, customer success, trusted AI, stakeholder storytelling across many teams |
| **Consumer** | Craft, simplicity, behavior change, experimentation, emotion, speed to learn |
| **Startup / early stage** | Range, speed, ownership, scrappy research, shipping and measuring |
| **Agency / services** | Client outcomes, process clarity, versatility across domains |

- **Moving from consumer to enterprise**: show complexity. Multiple roles, permissions, content architecture by role, systems talking to each other, authentication, data sync.
- **Small team or solo designer applying to large companies**: frame the work inside the wider team (engineers, PM, stakeholders) and show how you'd collaborate at scale.

## 4. Red Flags That End the Read

| Red flag | What it looks like | Fix |
|----------|-------------------|-----|
| Process diary | "First I did interviews, then personas, then a journey map." | Rewrite as decisions and consequences |
| Solution-first problem | "We needed to redesign the dashboard." | U-B-I-B problem statement |
| Invisible role | "We redesigned the platform." | Say what *you* decided |
| Results with no baseline | "Users loved it." | Compared with what? Measured how? |
| Happy-path AI | The assistant always understands | Show failure, refusal, hand-off |
| "We added AI" | AI as the starting point | Start from the user problem |
| The wall | 4,000 words, 40 images | Cut to one problem, one workflow, 2–3 key screens |
| Screens only | No use case, flow, or research | Use case → flow → journey → screens |
| Research buried | Research starts on page 10+ | Move it into the first five sections |
| Basic depth at senior level | A 7+ year designer with a student-level case study | Show trade-offs, systems, influence, numbers |
| Blaming partners | "The PM wouldn't listen." | "We aligned on…" or "I proposed an alternative…" |
| Real names | Participant or customer names | Anonymize (P1, "an enterprise admin") |
| Generic AI prose | Template-sounding text | The designer's own voice. See `ai-portfolio-rules.md` |

## 5. Words to Avoid or Replace

| Avoid | Why | Use instead |
|-------|-----|-------------|
| "UI/UX designer" | Signals a narrow role | Product designer, UX designer, or AI-native product designer (if true) |
| "UI designer" for yourself | Few product companies hire for this title | Product or UX designer |
| "Findings" (for what you present) | Raw and unprioritized | "Insights" (top 3–5) |
| "Output" | Focuses on deliverables | "Outcome" |
| "Redesign…" as the problem | It's a solution | The U-B-I-B problem |
| "Persona" (for big tech or enterprise targets) | Reads as dated there | Jobs to be done, behavioral composite |
| "Conversational UX" | Not a real discipline | Conversational AI or conversational UI |
| "Chatbot" (for an AI assistant) | Implies a scripted tree | Conversational assistant, agent |
| "Users loved it" | No evidence | The metric, quote, or measured effect |
| "Leveraged," "utilized," "synergy," "seamless" | Filler | Plain verbs. See `writing-rules.md` |

Review can grep for these:

```bash
grep -inE "ui/ux|ux/ui|findings|\boutput\b|redesign|persona|conversational ux|chatbot|users loved|leverag|utiliz|synerg|seamless" content/work/[slug].mdx
```

Each hit is a prompt to check the context, not an automatic failure. "Persona" is fine for a consumer startup target.

## 6. Positioning Basics

Before writing, the designer should be able to answer:
1. Which role am I aiming for? (UX designer, product designer, researcher, AI-native product designer)
2. Which type of company? (Big tech, enterprise, consumer, startup, agency)
3. Which three skills should stand out? (For example: product thinking, research, system thinking)
4. What should someone know about me in two minutes, in one sentence?

## 7. Choosing Which Project to Write Up

When the designer has several projects, pick with four filters:
1. **Role fit**: does it support the role they're aiming for?
2. **Complexity**: is the difficulty of the problem clear?
3. **Own role**: is it clear what *they* did, not just the team?
4. **Result and next**: is there a number or clear impact, and a view of what comes next?

Prefer real problems over redesigns of famous apps. Food-delivery and grocery redesigns are overrepresented in portfolios and rarely stand out.
