import { defineRule, type ESTree, type Reference } from 'vite-plus/lint/plugins'
import { isWithin } from '../references.ts'

const forwarderOf = ({ body, params }: ESTree.ArrowFunctionExpression): string | null => {
  if (body.type !== 'CallExpression' || body.typeArguments || body.callee.type !== 'Identifier' || body.arguments.length !== params.length) return null
  return params.every((param, index) => {
    const argument = body.arguments[index]
    return param.type === 'Identifier' && argument?.type === 'Identifier' && param.name === argument.name
  })
    ? body.callee.name
    : null
}

export const singleUse = defineRule({
  create: (context) => ({
    VariableDeclarator(node: ESTree.VariableDeclarator): void {
      const { id, init, parent } = node
      if (id.type !== 'Identifier' || init?.type !== 'ArrowFunctionExpression' || init.async || parent.type !== 'VariableDeclaration' || parent.kind !== 'const') return
      if (parent.parent.type === 'ExportNamedDeclaration') return
      if (init.body.type === 'BlockStatement' || init.body.type === 'LogicalExpression' || init.returnType?.typeAnnotation.type === 'TSTypePredicate') return

      const references = context.sourceCode.getDeclaredVariables(node)[0]?.references.filter((reference) => reference.isRead()) ?? []
      const canInlineAt = ({ identifier }: Reference): boolean => {
        if (isWithin(identifier, init)) return false
        const { parent: call } = identifier
        if (call.type !== 'CallExpression' || call.callee !== identifier || call.optional || call.typeArguments) return false
        return call.arguments.length === init.params.length && !call.arguments.some((argument) => argument.type === 'SpreadElement')
      }
      if (!references.length || !references.every(canInlineAt)) return

      const forwarded = forwarderOf(init)
      if (forwarded) {
        context.report({ node: id, message: `Can callers use ${forwarded} directly instead of ${id.name}?` })
        return
      }

      const [use] = references
      if (references.length !== 1 || !use) return
      const line = context.sourceCode.lines[use.identifier.loc.start.line - 1]
      if (line === undefined || line.length - id.name.length + context.sourceCode.getText(init).length > 120) return
      context.report({ node: id, message: `Can the body of ${id.name} go at its only use?` })
    },
  }),
})
