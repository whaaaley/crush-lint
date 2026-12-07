import type { Context, ESTree, Reference, Scope, Variable } from 'vite-plus/lint/plugins'

type Node = ESTree.Node

type FunctionNode = ESTree.Function | ESTree.ArrowFunctionExpression

// The array methods that visit every item, and those that change their array.
export const walkers: ReadonlySet<string> = new Set(['map', 'flatMap', 'filter', 'forEach', 'some', 'every', 'find', 'findIndex', 'reduce', 'sort', 'toSorted'])

const functionTypes: ReadonlySet<string> = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'])

export const isFunction = (node: Node | null | undefined): node is FunctionNode => Boolean(node && functionTypes.has(node.type))

export type Ranged = { range: readonly number[] }

export const isWithin = (inner: Ranged, outer: Ranged): boolean => {
  const [start = 0, end = 0] = inner.range
  const [from = 0, to = 0] = outer.range
  return start >= from && end <= to
}

const referencesOf = (scope: Scope): Reference[] => [...scope.references, ...scope.childScopes.flatMap(referencesOf)]

export const referencesIn = (context: Context, node: Node): Reference[] => {
  const references = referencesOf(context.sourceCode.getScope(node))
  return references.filter(({ identifier }) => isWithin(identifier, node))
}

const rootOf = (node: Node): Node => (node.type === 'MemberExpression' ? rootOf(node.object) : node)

// The variable a name, or the name a chain of members starts from, refers to.
export const variableOf = (context: Context, node: Node): Variable | null => {
  const root = rootOf(node)
  return context.sourceCode.getScope(root).references.find(({ identifier }) => identifier === root)?.resolved ?? null
}

// The function a name declares or the value a `const` holds, neither of which is ever replaced.
export const valueOf = (variable: Variable | null | undefined): Node | null => {
  const [definition] = variable?.defs ?? []
  if (definition?.node.type !== 'VariableDeclarator') return definition?.node ?? null
  return definition.parent?.type === 'VariableDeclaration' && definition.parent.kind === 'const' ? definition.node.init : null
}

// The nodes around a node, nearest first.
export const ancestorsOf = (node: Node): Node[] => {
  const ancestors: Node[] = []
  for (let around = node.parent; around; around = around.parent) ancestors.push(around)
  return ancestors
}

export const functionAround = (node: Node): FunctionNode | undefined => ancestorsOf(node).find(isFunction)

// The method a call names and the object it is called on.
export const methodOf = (node: Node | null | undefined): { name: string; receiver: Node } | null => {
  if (node?.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.computed) return null
  const { object, property } = node.callee
  return property.type === 'Identifier' ? { name: property.name, receiver: object } : null
}

// What a use does to its variable: `write` to it or to a member of it, or the method it calls on it.
export const changeOf = (reference: Reference): string | null => {
  if (reference.isWrite()) return 'write'
  let node: Node = reference.identifier
  while (node.parent?.type === 'MemberExpression' && node.parent.object === node) node = node.parent
  const { parent } = node
  if (parent?.type === 'UpdateExpression' || (parent?.type === 'AssignmentExpression' && parent.left === node)) return 'write'
  return parent?.type === 'CallExpression' && parent.callee === node ? (methodOf(parent)?.name ?? null) : null
}

// A list written in place or held by a `const`, whose length the loop's cost never grows with.
export const isFixedList = (context: Context, node: Node): boolean => {
  const list = node.type === 'Identifier' ? valueOf(variableOf(context, node)) : node
  return list?.type === 'ArrayExpression'
}
