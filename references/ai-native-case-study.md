# AI-Native Case Study

Use this module when **AI is part of the product** the designer worked on: a copilot, agent, assistant, recommender, summarizer, classifier, or similar.

This file is separate from `references/ai-portfolio-rules.md`:

| Situation | Read |
|-----------|------|
| The designer used AI tools while doing the work (drafting, research synthesis, prototyping) | `ai-portfolio-rules.md`, Rule #3: disclose and clarify ownership |
| The product itself uses AI | This file: design the AI layer and show it |
| Both | Both |

Teams hiring for AI products ask questions a classic UX case study never answers. Answer them.

## 1. Name the AI Type

| Type | What it does | Typical examples |
|------|--------------|------------------|
| Conversational | Natural, multi-turn interaction through text or voice | Support assistants, in-app copilots, voice assistants |
| Agentic | Pursues a goal through multi-step planning, tool use, and actions, with some autonomy | Agents that research, fill forms, call APIs, complete tasks |
| Generative | Creates content | Summaries, drafts, images, code |
| Predictive | Forecasts or scores | Churn risk, fraud flags, demand forecasts |
| Perception | Understands input | Speech recognition, document extraction, image recognition |
| Optimization / decision | Ranks, plans, allocates | Routing, scheduling, ranking |

Conversational and agentic are the **interaction layer** you design. The others are capabilities underneath. Say which layer you designed.

Separate the **AI** from the **UI**:
- Conversational AI covers how the whole workflow behaves.
- Conversational UI is the flows and screens around it.

The same split applies to agentic. Design the end-to-end workflow first, then decide where the agent acts.

## 2. Why AI?

State why AI was the right tool for this user problem. Begin with the problem from `references/problem-statement.md`, not with the technology. If a simpler non-AI solution would have worked, say why you didn't use it.

## 3. Human-AI Boundary Map

The core design decision in AI products is **who does what**. Map each step:

| Step | AI does | Human does | Why here |
|------|---------|------------|----------|
| Gather evidence | ✅ Searches records, drafts summary | Reviews | Low risk, high effort |
| Consequential action (payment, deletion, sharing data, sending externally) | ⏸ Pauses and asks | ✅ Approves or edits | High risk, needs accountability |
| Ambiguous request | Asks a clarifying question | Answers | Guessing would mislead |

Rule of thumb: the AI can prepare, but a person authorizes anything costly, irreversible, or sensitive.

## 4. Design for Failure

Reviewers know AI breaks. A demo where the assistant always understands and the agent never fails is a red flag. Show how the design handles:
- **Uncertainty**: low confidence, partial data. What does the system say?
- **Refusal**: requests it should not fulfil
- **Hand-off**: escalating to a person with full context, so the user doesn't repeat themselves
- **Wrong answers**: how users notice, correct, and recover
- **Untrusted input**: content that tries to steer the AI (for example, instructions hidden in a document) is treated as data, not authority

## 5. Trust Calibration

The goal is the **right amount** of trust. Over-trust is as dangerous as under-trust. Show the cues you designed:
- Sources and evidence shown next to answers
- Clear labels for what the AI did vs. what the person did
- Visible limits ("I can't see invoices older than 12 months")
- Avoid bare confidence scores that users can't interpret

## 6. Evaluation

How did you know it was good?
- Evaluation sets or test cases (including edge cases)
- Rubrics for answer quality
- Transcript or log review
- Human ratings
- A/B tests or pilots, with sample size, timeframe, and limits

Report evaluation results with the same honesty rules as Impact: baseline, denominator, timeframe, and labels for simulated or pilot data.

## 7. Responsible AI

Cover the principles that applied, briefly and concretely:

| Principle | What to show |
|-----------|--------------|
| Fairness | How you checked for and reduced bias |
| Transparency | How users know AI is involved, and what it can and can't do |
| Privacy | What data is used, permissions, retention |
| Safety & security | Misuse prevention, guardrails |
| Human oversight | Review, control, and escalation points (your boundary map) |
| Accountability | Who owns monitoring and fixes |

For agentic or multi-source products, also show **where data comes from**: which systems, how authentication and permissions work, and how data stays in sync.

## 8. Positioning

- "AI-native designer" means design + research + AI understanding together. Use the term only if the work supports it.
- Knowing a tool (a chat assistant, an image generator, a coding agent) is not the same as knowing AI. Don't lead with tool names.
- One conversational case study and one agentic case study together make a strong AI portfolio.

## Red Flags

- **"We added AI"**: AI as the starting point instead of the user problem
- **Happy-path demo**: no uncertainty, refusal, or hand-off designed
- **Chatbot as AI**: a scripted decision tree presented as conversational AI
- **No boundary**: the agent takes consequential actions without human approval
- **Tool name-dropping** instead of design decisions
- **"Conversational UX"**: say conversational AI (behavior) or conversational UI (interface)

## Content Model

```json
{
  "aiLayer": {
    "isAIProduct": true,
    "type": "agentic",
    "whyAI": "Why AI fits this user problem",
    "boundary": [{ "step": "", "ai": "", "human": "", "why": "" }],
    "failureModes": ["uncertainty", "refusal", "hand-off"],
    "trust": "Cues designed to calibrate trust",
    "evaluation": "How quality was measured",
    "responsibleAI": ["transparency", "human oversight"]
  }
}
```
