import { defineRule, type ESTree } from 'vite-plus/lint/plugins'
import { loopAround, varies } from '../loops.ts'
import { referencesIn } from '../references.ts'

const varying = ':matches(MemberExpression, CallExpression, NewExpression, AssignmentExpression, UpdateExpression, AwaitExpression, YieldExpression, TaggedTemplateExpression)'

export const loopDecision = defineRule({
  create(context) {
    let lastVarying = -1
    return {
      // Parts are visited in source order, so the last varying part seen when a test ends starts inside it only if the test holds one.
      [varying](node: ESTree.Node): void {
        lastVarying = node.range[0]
      },
      ':matches(IfStatement, ConditionalExpression) > .test:exit'(node: ESTree.Node): void {
        if (lastVarying >= node.range[0]) return
        const loop = loopAround(context, node)
        if (!loop || !referencesIn(context, node).length || varies(context, node, loop)) return
        context.report({ node, message: 'Can this decision be made once before the loop?' })
      },
    }
  },
})
