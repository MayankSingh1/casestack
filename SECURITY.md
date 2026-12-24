# Security Policy

## Supported versions

Security fixes land on the latest release only.

| Version | Supported |
| ------- | --------- |
| 1.2.x   | Yes       |
| < 1.2   | No        |

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub:

1. Go to the [Security tab](https://github.com/MayankSingh1/casestack/security) of this repository.
2. Click **Report a vulnerability**.
3. Describe the problem, the affected version, and the steps to reproduce it.

You can expect a first reply within 7 days. If the report is confirmed, a fix
is released as a new patch version and the report is credited in the changelog,
unless you ask to stay anonymous.

## Scope

casestack is a set of skill files (Markdown, JSON and templates) plus a small
Node.js CLI (`bin/casestack.js`, `lib/`) that copies those files into a project
or a Claude/Cursor/Codex skills folder and can build a zip for Claude.ai. The
CLI has no runtime dependencies and makes no network requests.

In scope:

- The CLI writing or overwriting files outside the target directory (path
  traversal, unsafe handling of symlinks or of user-supplied paths).
- The zip export including files it should not, such as files outside the
  skill folder.
- Skill, template or reference content that instructs an AI agent to do
  something harmful: leak secrets, run destructive commands, or send project
  data to a third party.
- Generated Next.js page templates that introduce a vulnerability, such as
  script injection from case-study content.

Out of scope:

- Vulnerabilities in the AI tools that load these skills (Claude, Claude Code,
  Cursor, Codex) or in Figma, Next.js or Node.js themselves. Report those to
  their vendors.
- The bundled `skills/awwwards-*` skills, which are third-party work under
  their own license. Report problems in them to their author; if the problem is
  in how casestack ships them, report it here.
- Content of a case study you generate. You are responsible for what you
  publish, including anything covered by an NDA.

## Using casestack safely

- Skills are instructions that an AI agent follows with your permissions. Read
  a skill before installing it from any fork or copy you did not get from this
  repository or the `casestack-skills` npm package.
- Keep confidential source material (internal docs, unreleased designs, real
  metrics) out of public repositories. See
  [references/nda-handling.md](references/nda-handling.md).
