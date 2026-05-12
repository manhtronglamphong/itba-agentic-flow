/// <reference types="node" />
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    globals: false,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
    },
  },
  resolve: {
    alias: {
      '@core': resolve(__dirname, 'src/core'),
      '@orchestrator': resolve(__dirname, 'src/orchestrator'),
      '@agents': resolve(__dirname, 'src/agents'),
      '@techniques': resolve(__dirname, 'src/techniques'),
      '@artifacts': resolve(__dirname, 'src/artifacts'),
      '@traceability': resolve(__dirname, 'src/traceability'),
    },
  },
});
