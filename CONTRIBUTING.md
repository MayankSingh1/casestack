# Contributing to casestack

Thanks for wanting to improve casestack. This page explains how changes get in.

## How changes are merged

- Contributors cannot push to `main` directly. Every contribution arrives as a
  pull request.
- A pull request is merged only after the maintainer
  ([@MayankSingh1](https://github.com/MayankSingh1)) has reviewed and approved
  it. Opening a pull request does not merge anything.
- If you push new commits after an approval, the approval is dismissed and the
  pull request needs a fresh review.
- Every review comment thread must be resolved before the merge.

## Before you start

- For a typo, a broken link or a small wording fix, open a pull request
  straight away.
- For anything larger (a new skill, a change to the content model, a new CLI
  command or flag), open an
  [issue](https://github.com/MayankSingh1/casestack/issues) first and describe
  what you want to change and why. This saves you from building something that
  will not be merged.
- For a security problem, do not open an issue or a pull request. Follow
  [SECURITY.md](SECURITY.md).

## Making a change

1. Fork the repository and create a branch from `main`.
2. Make your change. Keep one pull request to one topic.
3. Run the validator. It needs Node.js 18 or later and has no dependencies to
   install:

   ```bash
   npm test
   ```

4. If your change affects how people use casestack, update `README.md` and add
   a line to `CHANGELOG.md`.
5. Open a pull request against `main`. Say what changed, why, and how you
   checked it.

## What a good pull request looks like

- Skill and reference text follows
  [references/writing-rules.md](references/writing-rules.md): plain, specific,
  no filler.
- Examples stay fictional. Do not add real company names, real metrics or
  anything covered by an NDA.
- The CLI keeps zero runtime dependencies and makes no network requests.
- No unrelated reformatting mixed in with the change.

## License

By contributing, you agree that your contribution is licensed under the
[MIT License](LICENSE) that covers this project.
