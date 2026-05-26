// eslint.config.mjs
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // Prevent any
      '@typescript-eslint/no-explicit-any': 'warn',

      // Prevent unused vars (errors in CI, warnings in dev)
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],

      // Require alt text on images
      'jsx-a11y/alt-text': 'error',

      // Enforce proper heading nesting
      'jsx-a11y/heading-has-content': 'error',

      // No href="#" links (accessibility)
      'jsx-a11y/anchor-is-valid': ['warn', {
        components: ['Link'],
        specialLink: ['hrefLeft', 'hrefRight'],
        aspects: ['invalidHref', 'preferButton'],
      }],

      // No console.log in production (use warn/error)
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // Prefer const
      'prefer-const': 'error',

      // No var
      'no-var': 'error',
    },
  },
  {
    // Relax rules for scripts directory (seed scripts etc.)
    files: ['scripts/**/*.ts'],
    rules: {
      'no-console': 'off',
    },
  },
];

export default eslintConfig;
