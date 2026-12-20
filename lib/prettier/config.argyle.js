import { configBase } from './config.base.js';

export const configArgyle = {
  ...configBase,

  experimentalTernaries: true,
  experimentalOperatorPosition: 'start',

  overrides: [
    ...(configBase.overrides ?? []),
    {
      files: ['**/eslint.config.*'],
      options: {
        printWidth: 100,
      },
    },
  ],
};
