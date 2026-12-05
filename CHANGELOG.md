# Changelog

All notable changes to casestack-skills will be documented in this file.

## [Unreleased]

## [1.2.1] - 2026-12-05

### Added
- **Claude and Claude Code support**: `install --claude` installs a self-contained `case-study` skill to `~/.claude/skills/` (or `./.claude/skills/` with `--project`); `export --claude-ai` builds a zip to upload in Claude.ai. `list` and `uninstall --claude` cover Claude Code installs

## [1.2.0] - 2026-12-05

### Added
- **Designer level selection**: every run now starts by asking the designer's level (Student/Intern, Junior, Mid-level, Senior, Lead/Staff/Principal), role track (UX or Product Designer), and optional target level
- `references/career-levels.md`: per-level priorities, interview questions, writing tone, and score thresholds
- Content model fields: `meta.designerLevel`, `meta.roleTrack`, `meta.targetLevel`, `meta.projectType`
- Guidance for concept, academic, and bootcamp projects
- **Story framework**: every case study ships as a CPPPR overview card plus an 8-beat article (Context, Problem, Research, Insight, Decisions, Solution, Validation, Impact) with story headings. Alternative framings: HIRE, JTBD-led, story arc
- New references: `story-frameworks.md`, `problem-statement.md` (U-B-I-B builder), `research-depth.md`, `ai-native-case-study.md`, `hiring-lens.md`
- Router steps for target company type, role aim, standout skills, source mode (public, private notes, verbatim), project picker, and framing choice
- Content model fields: `target`, `sourceMode`, `framing`, `overviewCard`, `storyHeadings`, `problemStatement`, `whyNow`, `researchContext`, `insights`, `useCases`, `aiLayer` (all optional)
- Review: four reader-pass gates, red-flag word scan, insights ≤ 5, research placement, impact baseline, AI layer and target-emphasis checks
- `validate.js` checks the new references and the optional new fields
- `private/` folder (git-ignored, not packaged) for personal study notes

### Changed
- Casestack now supports UX and product designers at every level, not only senior designers
- `references/senior-rubric.md` renamed to `references/case-study-rubric.md`, with per-level thresholds. `getReferencePath('senior-rubric')` still works as an alias
- Interview, write, review, and architecture skills calibrate to the designer's level
- "Seniority signals" renamed to "level signals"
- Interview asks beat by beat and builds the problem statement one letter at a time; ingest maps content into beats and flags AI products, solution-first problems, and findings dumps
- Rubric: U-B-I-B scoring for problem framing, insight-based research scoring, hiring-lens gates and red-flag deductions
- Page generator renders overview card and 8 beats with existing components (`SectionBlock`, `NumberedPhase`, `MetricCallout`, `DecisionCard`)
- Fictional example updated with a U-B-I-B statement, research context, insights, overview card, and story headings

## [1.1.0] - 2026-10-13

### Added
- **Style Presets Skill** (`case-study/style-presets/SKILL.md`)
  - Interactive Narrative (Sanvithi-style scrollytelling)
  - Editorial Long-form
  - Data/Metrics-Led
  - Visual Campaign
  - Design System Doc

- **7 Interaction Components** (all 4 styling systems)
  - `ScrollytellingSection` - Pinned text + transitioning images
  - `ScrollProgress` - Chapter-based navigation with progress bar
  - `ScrollReveal` - Intersection Observer fade/slide reveals
  - `CountUpMetric` - Animated number counting on scroll
  - `ImageComparisonSlider` - Before/after with draggable divider
  - `HorizontalGallery` - Horizontal scroll image gallery
  - `NumberedPhase` - Phase progression indicator (1/3, 2/3, 3/3)

- **Research documentation** (`research/case-study-patterns.md`)
  - Analysis of 12 senior designer portfolios
  - Cross-site pattern synthesis
  - Sanvithi scrollytelling deep dive

- **npm package installer** (`bin/casestack.js`)
  - `install` / `uninstall` / `list` commands
  - `--global` (default) and `--project` modes
  - Zero external dependencies

- **Package metadata** (`skill.json`)

### Changed
- Renamed package from `casestack` to `casestack-skills`
- Senior rubric expanded from 57 to 68 points (+11 presentation patterns)
- Templates now include 17 components (was 10)
- Router skill updated with preset selection step

### Removed
- `examples/` directory excluded from npm package (keeps tarball small)
- `research/screenshots/` excluded from npm package

## [1.0.0] - 2026-10-11

### Added
- Initial release
- 8 skills (router, ingest, interview, write, architecture, page-generator, review)
- 10 core components across 4 styling systems
- Senior rubric (57 points)
- Writing rules and NDA handling references
- Fictional example case study
- Package validation script
