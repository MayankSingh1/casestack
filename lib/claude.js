/**
 * Build the Claude skill layout used by Claude Code and Claude.ai.
 *
 * Layout (one self-contained skill folder):
 *   case-study/
 *     SKILL.md            router (name + description frontmatter only)
 *     ingest/ interview/ write/ architecture/ style-presets/ page-generator/ review/
 *     references/
 *     templates/
 *
 * Paths inside the skill files are rewritten from `skills/case-study/x` to `x`,
 * so every `Read:` path resolves from the skill folder.
 */

const fs = require('fs');
const path = require('path');

const PACKAGE_ROOT = path.resolve(__dirname, '..');
const CLAUDE_SKILL_NAME = 'case-study';

const CLAUDE_DESCRIPTION =
  'Turn raw project material (notes, Figma, docs, transcripts) into a portfolio case study ' +
  'for UX and product designers at any level, from student to principal. Builds a CPPPR ' +
  'overview card and an 8-beat article (Context, Problem, Research, Insight, Decisions, ' +
  'Solution, Validation, Impact), interviews the designer to fill gaps, writes the story, ' +
  'can generate a Next.js page, and reviews it the way a hiring manager reads. Use when ' +
  'someone asks to write, improve, review, or build a design case study or portfolio project page.';

function copyRecursive(src, dest) {
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const f of fs.readdirSync(src)) copyRecursive(path.join(src, f), path.join(dest, f));
  } else {
    fs.copyFileSync(src, dest);
  }
}

function walk(dir, fn) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) walk(full, fn);
    else fn(full);
  }
}

function rewriteFrontmatter(text) {
  const match = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  const body = match ? text.slice(match[0].length) : text;
  return `---\nname: ${CLAUDE_SKILL_NAME}\ndescription: ${CLAUDE_DESCRIPTION}\n---\n${body}`;
}

/**
 * Build the skill folder at destDir (removed first if it exists).
 * Returns the number of files written.
 */
function buildClaudeSkill(destDir) {
  if (fs.existsSync(destDir)) fs.rmSync(destDir, { recursive: true, force: true });

  copyRecursive(path.join(PACKAGE_ROOT, 'skills', 'case-study'), destDir);
  copyRecursive(path.join(PACKAGE_ROOT, 'references'), path.join(destDir, 'references'));
  copyRecursive(path.join(PACKAGE_ROOT, 'templates'), path.join(destDir, 'templates'));

  let count = 0;
  walk(destDir, file => {
    count++;
    if (!file.endsWith('.md')) return;
    let text = fs.readFileSync(file, 'utf8');
    text = text.replace(/skills\/case-study\//g, '');
    if (file === path.join(destDir, 'SKILL.md')) text = rewriteFrontmatter(text);
    fs.writeFileSync(file, text);
  });
  return count;
}

module.exports = { buildClaudeSkill, CLAUDE_SKILL_NAME };
