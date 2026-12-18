import { defineConfig } from 'vitest/config';

// base: './' tekee buildista siirrettävän: toimii juuressa ja alihakemistossa
// (esim. 247company.fi/peli/) ilman uudelleenkäännöstä.
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 60000,
  },
});
