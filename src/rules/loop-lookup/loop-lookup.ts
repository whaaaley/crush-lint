import { defineRule, type ESTree } from 'vite-plus/lint/plugins'
import { keySearchOf } from '../key-search.ts'
import { loopAround, varies } from '../loops.ts'
import { isFixedList } from '../references.ts'

export const loopLookup = defineRule({
  create: (context) => ({
    CallExpression(node: ESTree.CallExpression): void {
      const receiver = keySearchOf(context, node)
      if (!receiver || isFixedList(context, receiver)) return
      const loop = loopAround(context, node, new Set())
      if (loop && !varies(context, node, loop, receiver)) context.report({ node, message: 'Can a Map or Set built before the loop answer this key search?' })
    },
  }),
})
