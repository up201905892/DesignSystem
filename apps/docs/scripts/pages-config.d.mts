export const repoRoot: string;
export const siteDir: string;
export const PORT: number;
export interface Repository {
  owner: string;
  name: string;
}
export function parseRepository(repository: unknown): Repository;
export function readRepository(): Repository;
export function pagesUrl(repository: Repository): string;
