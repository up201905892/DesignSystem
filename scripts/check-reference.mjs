// Checks docs/technical-reference.md against the repository.
//
//   pnpm check:reference
//
// Four checks, all reported (it does not stop at the first problem):
//   (a) coverage:   every versioned file (minus the exclusions) has one `###` section, and
//                   every section has a file; no duplicated titles; no section for an excluded file;
//   (b) references: every `name` — `path:line` — entry points to an existing line that holds the name;
//   (c) structure:  the five entries of each section, one line for tests and stories, group order;
//   (d) descriptions: no entry has an empty description or the generic `CSS class selector.`.
//
// Exits with 0 (and one summary line) only if there are no problems. The checks are pure functions
// that receive the text of the document, the list of files and a function that reads files, so they
// can be tested without depending on the state of the repository.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const documentPath = 'docs/technical-reference.md';

/** Files and folders that the document leaves out on purpose (same as DS-049). */
export const EXCLUSIONS = [
  /(^|\/)dist\//,
  /(^|\/)storybook-static\//,
  /^packages\/tokens\/build\//,
  /^packages\/icons\/src\/generated\//,
  /^packages\/icons\/src\/index\.ts$/,
  /^pnpm-lock\.yaml$/,
  /^docs\/workflow\//,
];

/** The `##` groups, in the order in which the document must have them. */
export const GROUPS = [
  'packages/tokens',
  'packages/ui',
  'packages/icons',
  'apps/docs',
  'apps/example',
  'Repository root',
];

const ENTRIES = ['Purpose', 'Exports and functions', 'Patterns', 'Tools', 'Tasks'];

export function isExcluded(path) {
  return EXCLUSIONS.some((pattern) => pattern.test(path));
}

function isSingleLine(path) {
  return /\.test\.[^/]+$/.test(path) || /\.stories\.tsx$/.test(path);
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Splits the document into `##` groups and `###` sections (line numbers start at 1). */
export function parseDocument(text) {
  const lines = text.split('\n');
  const groups = [];
  const sections = [];
  const headings = [];
  let inFence = false;
  lines.forEach((line, index) => {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) return;
    const group = /^## (.+?)\s*$/.exec(line);
    const section = /^### (.+?)\s*$/.exec(line);
    if (group) groups.push({ title: group[1], line: index + 1 });
    if (section) sections.push({ title: section[1], line: index + 1 });
    if (group || section) headings.push(index + 1);
  });
  for (const section of sections) {
    const next = headings.find((line) => line > section.line) ?? lines.length + 1;
    section.end = next - 1;
    section.body = lines.slice(section.line, section.end);
  }
  return { lines, groups, sections };
}

/** (a) Files without a section, sections without a file, excluded files and duplicated titles. */
export function checkCoverage(text, files) {
  const problems = [];
  const { sections } = parseDocument(text);
  const expected = new Set(files.filter((file) => !isExcluded(file)));
  const seen = new Map();
  for (const section of sections) {
    seen.set(section.title, (seen.get(section.title) ?? 0) + 1);
  }
  for (const [title, count] of seen) {
    if (count > 1) problems.push(`duplicated title (${count} times): ${title}`);
  }
  for (const file of [...expected].sort()) {
    if (!seen.has(file)) problems.push(`file without a section: ${file}`);
  }
  for (const title of seen.keys()) {
    if (isExcluded(title)) {
      problems.push(`section for an excluded file: ${title}`);
    } else if (!expected.has(title)) {
      problems.push(`section without a file: ${title}`);
    }
  }
  return problems;
}

function isJson(path) {
  return path.endsWith('.json');
}

function isCss(path) {
  return path.endsWith('.css');
}

/** Lines (1-based) where `name` is declared in the file, used to suggest the right line. */
export function findDeclarations(path, name, content) {
  const lines = content.split('\n');
  const bare = isCss(path) ? name.replace(/^\./, '') : name;
  const escaped = escapeRegExp(bare);
  const found = [];
  lines.forEach((line, index) => {
    if (isJson(path)) {
      if (new RegExp(`^ {2}"${escaped}"\\s*:`).test(line)) found.push(index + 1);
    } else if (isCss(path)) {
      if (new RegExp(`\\.${escaped}(?![\\w-])`).test(line)) found.push(index + 1);
    } else if (/\.(m?[jt]sx?|cjs|d\.mts)$/.test(path)) {
      const declaration = new RegExp(
        `(^|\\s)(export\\s+)?(default\\s+)?(declare\\s+)?(async\\s+)?(function\\*?|const|let|var|class|type|interface|enum)\\s+${escaped}(?![\\w$])`,
      );
      if (declaration.test(line)) found.push(index + 1);
    } else if (line.includes(bare)) {
      found.push(index + 1);
    }
  });
  return found;
}

function lineHoldsName(path, name, line, description) {
  if (isJson(path)) return new RegExp(`^ {2}"${escapeRegExp(name)}"\\s*:`).test(line);
  if (isCss(path)) {
    return new RegExp(`${escapeRegExp(name.replace(/^\./, ''))}(?![\\w-])`).test(line);
  }
  if (line.includes(name)) return true;
  return /^Re-exports/.test(description) && /^\s*export\s+(type\s+)?\{/.test(line);
}

/** Text that the CSS class entries had before they got a description of their own (DS-069). */
const GENERIC_DESCRIPTION = 'CSS class selector.';

const REFERENCE = /^\s*- `([^`]+)` — `([^`:]+):(\d+)` —(?: (.*))?$/;

/** Every entry of the document that has the shape `name` — `path:line` — description. */
export function extractReferences(text) {
  const { lines, sections } = parseDocument(text);
  const references = [];
  let inFence = false;
  lines.forEach((line, index) => {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) return;
    const match = REFERENCE.exec(line);
    if (!match) return;
    references.push({
      name: match[1],
      path: match[2],
      line: Number(match[3]),
      description: (match[4] ?? '').trim(),
      at: index + 1,
      section: sections.find((s) => s.line <= index + 1 && index + 1 <= s.end)?.title,
    });
  });
  return references;
}

/** (b) Existing file, existing line, and the name on that line. */
export function checkReferences(text, readFile) {
  const problems = [];
  const cache = new Map();
  const read = (path) => {
    if (!cache.has(path)) cache.set(path, readFile(path) ?? null);
    return cache.get(path);
  };
  for (const ref of extractReferences(text)) {
    const where = `${documentPath}:${ref.at}`;
    const written = `\`${ref.name}\` — \`${ref.path}:${ref.line}\``;
    const content = read(ref.path);
    if (content === null) {
      problems.push(`${where}: ${written}: the file does not exist`);
      continue;
    }
    const lines = content.split('\n');
    if (lines.at(-1) === '') lines.pop();
    const suggestion = () => {
      const candidates = findDeclarations(ref.path, ref.name, content);
      return candidates.length === 1 ? ` (the declaration is at line ${candidates[0]})` : '';
    };
    if (ref.line < 1 || ref.line > lines.length) {
      problems.push(`${where}: ${written}: the file has ${lines.length} lines${suggestion()}`);
      continue;
    }
    if (!lineHoldsName(ref.path, ref.name, lines[ref.line - 1], ref.description)) {
      const what = isJson(ref.path)
        ? 'the line is not a top-level key with that name'
        : 'the line does not contain the name';
      problems.push(`${where}: ${written}: ${what}${suggestion()}`);
    }
  }
  return problems;
}

/** (c) Five entries per section (one line for tests and stories), groups in order. */
export function checkStructure(text) {
  const problems = [];
  const { groups, sections } = parseDocument(text);
  const order = groups.map((group) => GROUPS.indexOf(group.title));
  groups.forEach((group, index) => {
    if (order[index] === -1) {
      problems.push(`${documentPath}:${group.line}: unknown group: ${group.title}`);
    } else if (index > 0 && order[index] < Math.max(...order.slice(0, index))) {
      problems.push(`${documentPath}:${group.line}: group out of order: ${group.title}`);
    }
  });
  for (const group of GROUPS) {
    if (!groups.some((candidate) => candidate.title === group)) {
      problems.push(`${documentPath}: missing group: ${group}`);
    }
  }
  for (const section of sections) {
    const where = `${documentPath}:${section.line}`;
    const content = section.body.filter((line) => line.trim() !== '');
    if (isSingleLine(section.title)) {
      if (content.length !== 1) {
        problems.push(
          `${where}: ${section.title}: expected a single line, found ${content.length}`,
        );
      }
      continue;
    }
    let previous = -1;
    for (const entry of ENTRIES) {
      const index = content.findIndex((line) => line.startsWith(`- **${entry}:**`));
      if (index === -1) {
        problems.push(`${where}: ${section.title}: missing entry ${entry}`);
      } else if (index < previous) {
        problems.push(`${where}: ${section.title}: entry ${entry} out of order`);
      } else {
        previous = index;
      }
    }
  }
  return problems;
}

/** (d) No entry with an empty description or with the generic text of a CSS class selector. */
export function checkDescriptions(text) {
  const problems = [];
  for (const ref of extractReferences(text)) {
    const where = `${documentPath}:${ref.at}`;
    const written = `\`${ref.name}\` — \`${ref.path}:${ref.line}\``;
    if (ref.description === '') {
      problems.push(`${where}: ${written}: the description is empty`);
    } else if (ref.description === GENERIC_DESCRIPTION) {
      problems.push(
        `${where}: ${written}: the description is the generic "${GENERIC_DESCRIPTION}"`,
      );
    }
  }
  return problems;
}

/** Runs the four checks and counts what was checked. */
export function checkReference({ text, files, readFile }) {
  return {
    files: files.filter((file) => !isExcluded(file)).length,
    references: extractReferences(text).length,
    coverage: checkCoverage(text, files),
    referenceProblems: checkReferences(text, readFile),
    structure: checkStructure(text),
    descriptions: checkDescriptions(text),
  };
}

export function formatReport(result) {
  const groups = [
    ['(a) coverage', result.coverage],
    ['(b) references', result.referenceProblems],
    ['(c) structure', result.structure],
    ['(d) descriptions', result.descriptions],
  ];
  const total = groups.reduce((sum, [, list]) => sum + list.length, 0);
  if (total === 0) {
    return `${result.files} files, ${result.references} references, 0 problems`;
  }
  const out = [];
  for (const [title, list] of groups) {
    if (list.length === 0) continue;
    out.push(`${title}: ${list.length} problem(s)`);
    for (const problem of list) out.push(`  - ${problem}`);
  }
  out.push(`${result.files} files, ${result.references} references, ${total} problems`);
  return out.join('\n');
}

function main() {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: repoRoot, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
  const readFile = (path) => {
    try {
      return readFileSync(join(repoRoot, path), 'utf8');
    } catch {
      return null;
    }
  };
  const text = readFileSync(join(repoRoot, documentPath), 'utf8');
  const result = checkReference({ text, files, readFile });
  const report = formatReport(result);
  const failed =
    result.coverage.length +
      result.referenceProblems.length +
      result.structure.length +
      result.descriptions.length >
    0;
  if (failed) {
    console.error(report);
    process.exitCode = 1;
  } else {
    console.log(report);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
