export type ReadFile = (path: string) => string | null | undefined;

export interface ParsedSection {
  title: string;
  line: number;
  end: number;
  body: string[];
}

export interface ParsedDocument {
  lines: string[];
  groups: { title: string; line: number }[];
  sections: ParsedSection[];
}

export interface Reference {
  name: string;
  path: string;
  line: number;
  description: string;
  at: number;
  section: string | undefined;
}

export interface CheckResult {
  files: number;
  references: number;
  coverage: string[];
  referenceProblems: string[];
  structure: string[];
  descriptions: string[];
}

export const EXCLUSIONS: RegExp[];
export const GROUPS: string[];
export function isExcluded(path: string): boolean;
export function parseDocument(text: string): ParsedDocument;
export function checkCoverage(text: string, files: string[]): string[];
export function findDeclarations(path: string, name: string, content: string): number[];
export function extractReferences(text: string): Reference[];
export function checkReferences(text: string, readFile: ReadFile): string[];
export function checkStructure(text: string): string[];
export function checkDescriptions(text: string): string[];
export function checkReference(input: {
  text: string;
  files: string[];
  readFile: ReadFile;
}): CheckResult;
export function formatReport(result: CheckResult): string;
