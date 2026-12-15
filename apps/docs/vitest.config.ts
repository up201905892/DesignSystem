import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    passWithNoTests: true,
    // CSS files imported with `?raw` are read as text (docs-code-contrast.test.ts).
    css: { include: [/\.css\?raw$/] },
  },
});
