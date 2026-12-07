import type { Context, ESTree } from 'vite-plus/lint/plugins'
import { isFunction, isWithin, methodOf } from './references.ts'

const searches: ReadonlySet<string> = new Set(['find', 'findIndex', 'findLast', 'findLastIndex', 'filter', 'some'])

// The collection a call searches for the item whose key equals a value from outside its callback, as a Map or Set would, or none.
export const keySearchOf = (context: Context, node: ESTree.CallExpression): ESTree.Node | null => {
  const [callback] = node.arguments
  const method = methodOf(node)
  if (!method || !searches.has(method.name) || !isFunction(callback) || callback.async || callback.generator || callback.params[0]?.type !== 'Identifier') return null
  const { body } = callback
  const [statement] = body?.type === 'BlockStatement' ? body.body : []
  const test = body?.type !== 'BlockStatement' ? body : statement?.type === 'ReturnStatement' ? statement.argument : null
  if (test?.type !== 'BinaryExpression' || (test.operator !== '===' && test.operator !== '==')) return null
  const param = context.sourceCode.getDeclaredVariables(callback).find(({ defs }) => defs[0]?.type === 'Parameter')
  const [left, right] = [test.left, test.right].map((side) => param?.references.some(({ identifier }) => isWithin(identifier, side)))
  return left === right ? null : method.receiver
}
