import type { UserConfig } from 'vite-plus';

import { ignorePatterns } from './fmt.ts';

type LintConfig = NonNullable<UserConfig['lint']>;

const declarations = [
  'interface',
  'type',
  'function',
  'function-overload',
  'class',
  'enum',
  { selector: 'ExportNamedDeclaration[declaration], ExportDefaultDeclaration' },
  { selector: 'Program > VariableDeclaration' }
];

const noServerMocks = ['mock', 'doMock', 'fn', 'spyOn'].map((property) => ({
  property,
  message: 'Use the real Twenty server here; test logic that needs a mock in a unit test.'
}));

export const lint = {
  plugins: [
    'eslint',
    'typescript',
    'unicorn',
    'oxc',
    'react',
    'jsx-a11y',
    'import',
    'node',
    'vitest'
  ],
  jsPlugins: [
    { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
    { name: '@stylistic', specifier: '@stylistic/eslint-plugin' },
    { name: 'events', specifier: './tooling/oxc/plugin/index.ts' }
  ],
  categories: { correctness: 'error' },
  // `bun run typecheck` owns type analysis; lint checks syntax and architecture.
  options: { typeAware: false, typeCheck: false, reportUnusedDisableDirectives: 'error' },
  ignorePatterns,
  rules: {
    // Shape of the repository.
    'events/source-layout': 'error',
    'events/entity-shape': 'error',
    'events/stable-identifiers': 'error',
    'events/layer-dependencies': 'error',
    'events/domain-purity': 'error',
    'events/authenticated-routes': 'error',

    // Code and test quality.
    'events/no-double-assertion': 'error',
    'events/no-deep-relative-imports': 'error',
    'events/preserve-error-cause': 'error',
    'events/no-error-message-matching': 'error',
    'events/environment': 'error',
    'events/assertion-boundary': 'error',
    'events/test-guard-assertions': 'error',

    // Exceptions say what they silence and why.
    'events/explained-exceptions': 'error',
    'unicorn/no-abusive-eslint-disable': 'error',
    'typescript/ban-ts-comment': 'error',

    // Readability and rendering safety beyond the correctness category.
    'eslint/max-depth': ['error', 3],
    'eslint/max-nested-callbacks': ['error', 3],
    'react/rules-of-hooks': 'error',
    'react/no-array-index-key': 'error',
    'react/no-unstable-nested-components': 'error',
    'oxc/no-accumulating-spread': 'error',
    'unicorn/no-useless-spread': 'error',
    'typescript/no-explicit-any': 'error',

    // Bindings, import conventions and statement layout.
    'eslint/no-unused-vars': [
      'error',
      { args: 'all', argsIgnorePattern: '^_', caughtErrors: 'none', varsIgnorePattern: '^_' }
    ],
    'typescript/consistent-type-exports': 'error',
    'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
    'typescript/no-import-type-side-effects': 'error',
    'typescript/consistent-type-imports': [
      'error',
      { prefer: 'type-imports', fixStyle: 'separate-type-imports' }
    ],
    'vite-plus/prefer-vite-plus-imports': 'error',
    '@stylistic/padding-line-between-statements': [
      'error',
      {
        blankLine: 'always',
        prev: { selector: 'BlockStatement > VariableDeclaration' },
        next: '*'
      },
      {
        blankLine: 'any',
        prev: { selector: 'BlockStatement > VariableDeclaration' },
        next: { selector: 'BlockStatement > VariableDeclaration' }
      },
      {
        blankLine: 'always',
        prev: '*',
        next: ['return', 'throw', 'if', 'for', 'while', 'do', 'switch', 'try']
      },
      { blankLine: 'always', prev: ['if', 'for', 'while', 'do', 'switch', 'try'], next: '*' },
      { blankLine: 'always', prev: '*', next: declarations },
      { blankLine: 'always', prev: declarations, next: '*' }
    ],
    '@stylistic/lines-between-class-members': [
      'error',
      {
        enforce: [
          { blankLine: 'always', prev: '*', next: 'method' },
          { blankLine: 'always', prev: 'method', next: '*' }
        ]
      }
    ],

    // Test registration and assertion safety.
    'vitest/padding-around-test-blocks': 'error',
    'vitest/no-standalone-expect': 'error',
    'vitest/valid-expect': ['error', { maxArgs: 2 }],
    'vitest/no-focused-tests': 'error',
    'vitest/no-disabled-tests': 'error'
  },
  overrides: [
    {
      files: ['apps/twenty/src/**/*.integration-test.ts', 'apps/twenty/src/__tests__/**'],
      rules: { 'eslint/no-restricted-properties': ['error', ...noServerMocks] }
    }
  ]
} satisfies LintConfig;
