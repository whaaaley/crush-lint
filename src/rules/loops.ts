import type { Context, ESTree, Variable } from 'vite-plus/lint/plugins'
import { ancestorsOf, changeOf, isFixedList, isFunction, isWithin, methodOf, type Ranged, referencesIn, valueOf, walkers } from './references.ts'

type Node = ESTree.Node

// The variable a function is named by, whose calls run it.
const nameOf = (context: Context, node: Node): Variable | undefined => {
  const declaring = node.type === 'FunctionDeclaration' ? node : node.parent
  const [variable] = declaring ? context.sourceCode.getDeclaredVariables(declaring) : []
  return valueOf(variable) === node ? variable : undefined
}

// The collection whose items a holder runs its child for, as a loop's body or a walking method's callback.
const walkedBy = (holder: Node, child: Node): Node | null => {
  if (holder.type === 'ForOfStatement' || holder.type === 'ForInStatement') return holder.body === child ? holder.right : null
  if (!isFunction(holder)) return null
  const method = methodOf(holder.parent)
  return method && walkers.has(method.name) ? method.receiver : null
}

// The code that runs once per item around a node, with each named function between, or none.
// A loop over a fixed list is passed over, as its cost never grows.
export const loopAround = (context: Context, node: Node, followed?: ReadonlySet<Variable>): Node[] | null => {
  let child = node
  for (const holder of ancestorsOf(node)) {
    const walked = walkedBy(holder, child)
    if (walked && !isFixedList(context, walked)) return 'left' in holder ? [holder.left, child] : [holder]
    if (holder.type === 'ForStatement' && holder.body === child) return [holder]
    if (isFunction(holder) && !walked) {
      const name = followed && nameOf(context, holder)
      if (!name || followed.has(name)) return null
      for (const { identifier } of name.references) {
        const { parent } = identifier
        // A function run with new runs its body as a call does.
        const around = (parent?.type === 'CallExpression' || parent?.type === 'NewExpression') && parent.callee === identifier ? loopAround(context, parent, new Set([...followed, name])) : null
        if (around) return [holder, ...around]
      }
      return null
    }
    child = holder
  }
  return null
}

// Whether any variable a node reads may differ between passes of the code around it, its own declarations aside.
// A variable declared only inside the loop is made fresh each pass, where one declared again there without a value keeps the value it had.
export const varies = (context: Context, node: Node, loop: Node[], read: Node = node): boolean => {
  const isInLoop = (part: Ranged): boolean => !isWithin(part, node) && loop.some((code) => isWithin(part, code))
  return referencesIn(context, read).some(({ resolved }) => {
    if (!resolved) return false
    return resolved.defs.every(({ name }) => isInLoop(name)) || resolved.references.some((reference) => isInLoop(reference.identifier) && changeOf(reference) !== null)
  })
}
