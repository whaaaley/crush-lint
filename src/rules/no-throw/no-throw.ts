import { defineRule } from 'vite-plus/lint/plugins'

export const noThrow = defineRule({
  create: (context) => ({
    ThrowStatement: (node): void => context.report({ node, message: 'Return the error as a value instead of throwing it.' }),
  }),
})
