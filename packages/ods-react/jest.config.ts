export default {
  collectCoverage: false,
  // ESM-only packages Jest cannot load: Markdown renders its source as plain text, Code without highlighting.
  moduleNameMapper: {
    '^react-markdown$': '<rootDir>/tests/mocks/react-markdown.tsx',
    '^react-shiki(/.*)?$': '<rootDir>/tests/mocks/react-shiki.ts',
    '^(remark-gfm|shiki)(/.*)?$': '<rootDir>/tests/mocks/noop.ts',
  },
  testPathIgnorePatterns: [
    'components',
    'node_modules/',
    'dist/',
  ],
  testRegex: 'tests\\/.*\\.spec\\.(ts|tsx)$',
  transform: {
    '\\.(ts|tsx)$': 'ts-jest',
    '\\.scss$': 'jest-transform-stub',
  },
  verbose: true,
};
