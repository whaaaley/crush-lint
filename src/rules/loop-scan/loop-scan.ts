import { defineRule, type ESTree } from 'vite-plus/lint/plugins'
import { keySearchOf } from '../key-search.ts'
import { loopAround, varies } from '../loops.ts'
import { isFixedList, methodOf } from '../references.ts'

const scans: ReadonlySet<string> = new Set(['map', 'flatMap', 'filter', 'reduce', 'some', 'every', 'find', 'findIndex', 'includes', 'indexOf'])

export const loopScan = defineRule({
  create: (context) => ({
    CallExpression(node: ESTree.CallExpression): void {
      const method = methodOf(node)
      if (!method || !scans.has(method.name) || keySearchOf(context, node) || isFixedList(context, method.receiver)) return
      const loop = loopAround(context, node, new Set())
      if (loop && !varies(context, node, loop)) context.report({ node, message: 'Can this whole-collection scan run once before the loop?' })
    },
  }),
})
