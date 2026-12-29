import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';

export default defineConfig({
	extends: [core],
	ignorePatterns: [...core.ignorePatterns, 'node_modules/**'],
	options: {
		typeAware: true,
	},
	rules: {
		eqeqeq: 'error',
		// TypeScript allows a type and a value to share a name, and reports real redeclarations.
		'no-redeclare': 'off',
		// Package consumers may use PascalCase filenames for domain concepts.
		'unicorn/filename-case': 'off',
		'no-throw-literal': 'error',
		// Libraries expose their public API through `index.ts`.
		'oxc/no-barrel-file': 'off',
		'typescript/consistent-type-assertions': [
			'error',
			{ assertionStyle: 'never' },
		],
		'typescript/no-explicit-any': 'error',
		'typescript/no-floating-promises': 'error',
		'typescript/no-non-null-assertion': 'error',
		'typescript/no-unnecessary-condition': 'error',
		'typescript/no-unsafe-type-assertion': 'error',
		'typescript/switch-exhaustiveness-check': 'error',
	},
});
