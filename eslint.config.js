import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import turboPlugin from 'eslint-plugin-turbo';
import onlyWarn from 'eslint-plugin-only-warn';
import eslintConfigPrettier from 'eslint-config-prettier';

/**
 * @type {import("eslint").Linter.Config}
 * */
const config = [
  eslintConfigPrettier,
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {ignores: ['**/dist/**']},
  {
    plugins: {turbo: turboPlugin, onlyWarn},
    rules: {
      'no-empty-pattern': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
    },
  },
];

export default config;
