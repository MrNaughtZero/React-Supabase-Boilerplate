import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import importPlugin from 'eslint-plugin-simple-import-sort';
import globals from 'globals';

export default [
    {
        ignores: ['dist'],
    },
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
            parserOptions: {
                ecmaVersion: 'latest',
                ecmaFeatures: { jsx: true },
                sourceType: 'module',
            },
        },
        settings: { react: { version: '18.3' } },
        plugins: {
            react,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            'simple-import-sort': importPlugin,
        },
        rules: {
            ...js.configs.recommended.rules,
            ...react.configs.recommended.rules,
            ...react.configs['jsx-runtime'].rules,
            ...reactHooks.configs.recommended.rules,
            'react/jsx-no-target-blank': 'off',
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
            'react/prop-types': 'off',
            'react-hooks/exhaustive-deps': 'off', // Suppresses warnings about missing dependencies in useEffect
            // Import sorting rule
            'simple-import-sort/imports': [
                'error',
                {
                    groups: [
                        [
                            '^react',
                            '^@?\\w', // React-related packages and other packages
                            '^(@|components)(/.*|$)', // Internal packages
                            '^\\u0000', // Side effect imports
                            '^\\.\\.(?!/?$)',
                            '^\\.\\./?$', // Parent imports
                            '^\\./(?=.*/)(?!/?$)',
                            '^\\.(?!/?$)',
                            '^\\./?$', // Relative imports
                            // Style imports are placed here, which avoids separating them with line breaks.
                            '^.+\\.?(css)$',
                        ],
                    ],
                },
            ],
        },
    },
];
