import type { Server } from 'node:http';

export function startServer(
  base: string,
  options?: { root?: string; port?: number },
): Promise<Server>;
