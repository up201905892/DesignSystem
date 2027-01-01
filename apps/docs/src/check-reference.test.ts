import { describe, expect, it } from 'vitest';
import {
  checkCoverage,
  checkDescriptions,
  checkReference,
  checkReferences,
  checkStructure,
  formatReport,
} from '../../../scripts/check-reference.mjs';

const GROUP_TITLES = [
  'packages/tokens',
  'packages/ui',
  'packages/icons',
  'apps/docs',
  'apps/example',
  'Repository root',
];

function section(title: string, entries: string[] = []): string {
  const body = [
    '- **Purpose:** Example.',
    entries.length > 0 ? '- **Exports and functions:**' : '- **Exports and functions:** None',
    ...entries.map((entry) => `  - ${entry}`),
    '- **Patterns:** None',
    '- **Tools:** None',
    '- **Tasks:** DS-001',
  ];
  return `### ${title}\n\n${body.join('\n')}\n`;
}

function document(parts: string[], groups: string[] = GROUP_TITLES): string {
  return `# Technical reference\n\n${groups.map((group) => `## ${group}\n`).join('\n')}\n${parts.join('\n')}`;
}

function files(contents: Record<string, string>) {
  return (path: string) => contents[path] ?? null;
}

describe('check-reference: coverage', () => {
  const paths = ['packages/ui/src/a.ts', 'packages/ui/src/b.ts'];
  const full = document(paths.map((path) => section(path)));

  it('a complete document has no problems', () => {
    expect(checkCoverage(full, paths)).toEqual([]);
  });

  it('reports a file without a section', () => {
    expect(checkCoverage(document([section(paths[0] as string)]), paths)).toEqual([
      'file without a section: packages/ui/src/b.ts',
    ]);
  });

  it('reports a section without a file', () => {
    expect(checkCoverage(full, [paths[0] as string])).toEqual([
      'section without a file: packages/ui/src/b.ts',
    ]);
  });

  it('reports a section for an excluded file', () => {
    const excluded = [
      'pnpm-lock.yaml',
      'docs/workflow/x.md',
      'packages/icons/src/generated/A.tsx',
      'packages/icons/src/index.ts',
    ];
    const text = document(excluded.map((path) => section(path)));
    const problems = checkCoverage(text, excluded);
    expect(problems).toEqual(excluded.map((path) => `section for an excluded file: ${path}`));
  });

  it('does not ask for a section of an excluded file', () => {
    expect(checkCoverage(document([]), ['pnpm-lock.yaml', 'docs/workflow/x.md'])).toEqual([]);
  });

  it('reports a duplicated title', () => {
    const text = document([section(paths[0] as string), section(paths[0] as string)]);
    expect(checkCoverage(text, [paths[0] as string])).toEqual([
      `duplicated title (2 times): ${paths[0]}`,
    ]);
  });
});

describe('check-reference: references', () => {
  const ts = ['// one', 'export function useThing() {}', 'const other = 1;'].join('\n');
  const entry = (name: string, path: string, line: number, description = 'Does it.') =>
    `\`${name}\` — \`${path}:${line}\` — ${description}`;
  const run = (entries: string[], contents: Record<string, string>) =>
    checkReferences(document([section('a.ts', entries)]), files(contents));

  it('accepts the right line', () => {
    expect(run([entry('useThing', 'a.ts', 2)], { 'a.ts': ts })).toEqual([]);
  });

  it('fails a line one position off and suggests the right one', () => {
    const problems = run([entry('useThing', 'a.ts', 3)], { 'a.ts': ts });
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('`useThing` — `a.ts:3`');
    expect(problems[0]).toContain('the declaration is at line 2');
  });

  it('fails a file that does not exist', () => {
    const problems = run([entry('useThing', 'missing.ts', 1)], {});
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('the file does not exist');
  });

  it('fails a line after the end of the file', () => {
    const problems = run([entry('useThing', 'a.ts', 4)], { 'a.ts': `${ts}\n` });
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('the file has 3 lines');
  });

  it('accepts a re-export that spans several lines', () => {
    const index = ['export {', '  Button,', '  Card,', "} from './x';"].join('\n');
    const problems = run(
      [
        entry('Button', 'a.ts', 1, 'Re-exports the value `Button` from `./x`.'),
        entry('Card', 'a.ts', 1, 'Re-exports the value `Card` from `./x`.'),
      ],
      { 'a.ts': index },
    );
    expect(problems).toEqual([]);
  });

  it('accepts a type re-export', () => {
    const problems = run([entry('ButtonProps', 'a.ts', 1, 'Re-exports the type.')], {
      'a.ts': "export type { ButtonProps } from './x';",
    });
    expect(problems).toEqual([]);
  });

  it('accepts a CSS selector on the right line, without the leading dot', () => {
    const css = ['.ds-a {', '  color: red;', '}', '.ds-x__icon {', '}'].join('\n');
    const text = document([
      section('a.css', [entry('.ds-a', 'a.css', 1), entry('.ds-x__icon', 'a.css', 4)]),
    ]);
    expect(checkReferences(text, files({ 'a.css': css }))).toEqual([]);
  });

  it('fails a CSS selector that is only the prefix of another class', () => {
    const css = '.ds-a__icon {\n}\n';
    const problems = checkReferences(
      document([section('a.css', [entry('.ds-a', 'a.css', 1)])]),
      files({ 'a.css': css }),
    );
    expect(problems).toHaveLength(1);
  });

  it('accepts a top-level JSON key and fails a nested one', () => {
    const json = [
      '{',
      '  "border": {',
      '    "width": {',
      '      "value": 1',
      '    }',
      '  }',
      '}',
    ].join('\n');
    expect(run([entry('border', 'a.json', 2)], { 'a.json': json })).toEqual([]);
    const problems = run([entry('width', 'a.json', 3)], { 'a.json': json });
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('not a top-level key');
  });
});

describe('check-reference: structure', () => {
  it('accepts a complete document', () => {
    const text = document([
      section('a.ts'),
      '### a.test.ts\n\nChecks a (2 cases).\n',
      '### a.stories.tsx\n\nStories of a.\n',
    ]);
    expect(checkStructure(text)).toEqual([]);
  });

  it('fails a section without Tasks', () => {
    const text = document([section('a.ts').replace('- **Tasks:** DS-001\n', '')]);
    expect(checkStructure(text)).toEqual([expect.stringContaining('a.ts: missing entry Tasks')]);
  });

  it('fails a test with two lines', () => {
    const text = document(['### a.test.ts\n\nChecks a.\n\nAnd b.\n']);
    expect(checkStructure(text)).toEqual([
      expect.stringContaining('a.test.ts: expected a single line, found 2'),
    ]);
  });

  it('fails groups out of order', () => {
    const text = document(
      [],
      [...GROUP_TITLES.slice(0, 3), 'apps/example', 'apps/docs', 'Repository root'],
    );
    expect(checkStructure(text)).toEqual([
      expect.stringContaining('group out of order: apps/docs'),
    ]);
  });
});

describe('check-reference: descriptions', () => {
  const css = 'packages/ui/src/a.css';
  const entry = (description: string) => `\`.ds-a\` — \`${css}:1\` — ${description}`;
  const withEntry = (description: string) => document([section(css, [entry(description)])]);

  it('passes for a description of its own', () => {
    expect(checkDescriptions(withEntry('Trigger button of each item; states: `:hover`.'))).toEqual(
      [],
    );
  });

  it('fails for the generic text of a CSS class selector', () => {
    const problems = checkDescriptions(withEntry('CSS class selector.'));
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('the description is the generic "CSS class selector."');
    expect(problems[0]).toContain('`.ds-a`');
  });

  it('fails for an empty description', () => {
    const text = document([section(css, [`\`.ds-a\` — \`${css}:1\` —`])]);
    const problems = checkDescriptions(text);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('the description is empty');
  });

  it('is part of the report', () => {
    const result = checkReference({
      text: withEntry('CSS class selector.'),
      files: [css],
      readFile: files({ [css]: '.ds-a {}\n' }),
    });
    expect(formatReport(result)).toContain('(d) descriptions: 1 problem(s)');
  });
});

describe('check-reference: report', () => {
  const paths = ['packages/ui/src/a.ts'];
  const entry = '`useThing` — `packages/ui/src/a.ts:1` — Does it.';

  it('prints one summary line when everything is right', () => {
    const result = checkReference({
      text: document([section(paths[0] as string, [entry])]),
      files: [...paths, 'pnpm-lock.yaml'],
      readFile: files({ 'packages/ui/src/a.ts': 'export function useThing() {}\n' }),
    });
    expect(formatReport(result)).toBe('1 files, 1 references, 0 problems');
  });

  it('lists the problems grouped by check', () => {
    const result = checkReference({
      text: document([section(paths[0] as string, [entry])]),
      files: [...paths, 'packages/ui/src/b.ts'],
      readFile: files({ 'packages/ui/src/a.ts': '// nothing\n' }),
    });
    const report = formatReport(result);
    expect(report).toContain('(a) coverage: 1 problem(s)');
    expect(report).toContain('(b) references: 1 problem(s)');
    expect(report).not.toContain('(c) structure');
    expect(report).toContain('2 files, 1 references, 2 problems');
  });
});
