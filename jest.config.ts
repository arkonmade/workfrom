// jest.config.ts
import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  // testPathPattern: ['tests/unit', 'tests/integration'],
  collectCoverageFrom: [
    'lib/utils/**/*.ts',
    'lib/hooks/**/*.ts',
    'app/api/**/*.ts',
    '!**/*.d.ts',
  ],
};

export default createJestConfig(config);
