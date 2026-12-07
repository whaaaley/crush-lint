import { defineRule } from 'vite-plus/lint/plugins'

const message = 'Name the real type rather than unknown, or disable this line with why no type is known.'

export const noUnknown = defineRule({
  create: (context) => ({
    TSUnknownKeyword: (node): void => context.report({ node, message }),
  }),
})
