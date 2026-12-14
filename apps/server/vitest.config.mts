import { fileURLToPath } from 'node:url';
import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// SWC emits the decorator metadata Nest's dependency injection relies on;
// Vitest's default transformer does not.
export default defineConfig({
  plugins: [swc.vite({ module: { type: 'es6' } })],
  resolve: {
    alias: {
      // The real package pulls in Better Auth's runtime; unit tests use a stub.
      '@thallesp/nestjs-better-auth': fileURLToPath(
        new URL(
          './src/test-utils/thallesp-nestjs-better-auth.mock.ts',
          import.meta.url,
        ),
      ),
    },
  },
  test: {
    include: ['src/**/*.spec.ts'],
    environment: 'node',
    // db.ts builds the Prisma client at import time. Unit tests mock
    // PrismaService, so a placeholder URL is enough and never connects.
    env: {
      DATABASE_URL:
        process.env.DATABASE_URL ?? 'postgresql://test:test@localhost:5432/test',
    },
    coverage: {
      include: ['src/**/*.ts'],
      reportsDirectory: './coverage',
    },
  },
});
