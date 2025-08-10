module.exports = {
    env: {
        es2020: true,
        node: true,
    },
    globals: {
        Deno: 'readonly',
    },
    extends: ['../../eslint.config.js'],
    rules: {
        'no-unused-vars': 'warn',
        'no-undef': 'warn',
    },
};
