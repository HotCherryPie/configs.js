/** @type {import('prettier').Config} */
export const configBase = {
  arrowParens: 'always',
  endOfLine: 'lf',
  printWidth: 80,
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,

  // To ignore auto import of plugins.
  plugins: [],
};
