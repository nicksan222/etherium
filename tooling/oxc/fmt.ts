import type { UserConfig } from 'vite-plus';

type FmtConfig = NonNullable<UserConfig['fmt']>;

export const ignorePatterns = [
  '**/node_modules/**',
  '**/dist/**',
  '**/coverage/**',
  '**/generated/**',
  '**/.astro/**',
  '**/.twenty/**',
  '**/.superpowers/**'
];

export const fmt = {
  endOfLine: 'lf',
  sortPackageJson: {},
  printWidth: 100,
  singleQuote: true,
  trailingComma: 'none',
  sortImports: { newlinesBetween: true, partitionByNewline: false },
  // The plan documents keep the layout they were approved with.
  ignorePatterns: [...ignorePatterns, 'docs/**', 'apps/twenty/schema.graphql']
} satisfies FmtConfig;
