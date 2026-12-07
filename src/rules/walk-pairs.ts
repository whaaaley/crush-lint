import { type Context, defineRule, type ESTree } from 'vite-plus/lint/plugins'
import { changeOf, functionAround, isFixedList, isFunction, isWithin, methodOf, referencesIn, valueOf, variableOf, walkers } from './references.ts'

type Node = ESTree.Node

type Pass = { receiver: Node; at: Node; code: Node }

const mutators: ReadonlySet<string> = new Set(['write', 'push', 'pop', 'shift', 'unshift', 'splice', 'sort', 'reverse', 'fill', 'copyWithin'])

const forkSelector = [
  ':matches(IfStatement, ConditionalExpression, LogicalExpression, SwitchStatement, WhileStatement, DoWhileStatement, ForStatement)',
  'CallExpression[callee.computed=false][callee.property.name=/^(filter|some|every|find|findIndex|findLast|findLastIndex)$/]',
].join(', ')

// The collection a loop or a walking method visits.
const walkedBy = (node: Node | null | undefined): Node | null => {
  if (node?.type === 'ForOfStatement' && !node.await) return node.right
  const method = methodOf(node)
  return method && walkers.has(method.name) && node?.type === 'CallExpression' && node.arguments.length ? method.receiver : null
}

// A statement that is itself one pass: a loop, a walking method, or a function handed the collection and a callback.
export const directPasses = (_: Context, statement: Node): Pass[] => {
  const call = statement.type === 'ExpressionStatement' ? statement.expression : null
  const handed = call?.type === 'CallExpression' && call.callee.type === 'Identifier' && call.arguments.some(isFunction) ? call.arguments[0] : null
  const receiver = walkedBy(call ?? statement) ?? handed
  return receiver ? [{ receiver, at: statement, code: statement }] : []
}

// A call to a function of this file that walks what it is given and changes none of it.
export const namedPasses = (context: Context, call: Node): Pass[] => {
  if (call.type !== 'CallExpression' || call.callee.type !== 'Identifier') return []
  const fn = valueOf(variableOf(context, call.callee))
  if (!isFunction(fn) || fn.async || fn.generator) return []
  const params = context.sourceCode.getDeclaredVariables(fn)
  const own = params.map((param) => param.references.filter((reference) => functionAround(reference.identifier) === fn))
  if (own.flat().some((reference) => mutators.has(changeOf(reference) ?? ''))) return []
  return fn.params.flatMap((param, index) => {
    const receiver = call.arguments[index]
    const uses = own[params.findIndex(({ defs }) => defs[0]?.name === param)] ?? []
    const isWalked = uses.some(({ identifier: use }) => [use.parent, use.parent?.parent].some((node) => walkedBy(node) === use))
    return isWalked && receiver ? [{ receiver, at: call, code: fn }] : []
  })
}

// A variable or a plain chain of its members, as the text two passes over it share.
const collectionOf = (context: Context, node: Node): string | null => {
  if (node.type === 'MemberExpression' && !node.computed) return collectionOf(context, node.object) && context.sourceCode.getText(node)
  return node.type === 'Identifier' && !isFixedList(context, node) ? node.name : null
}

const statementsOf = (node: Node): Node[] => {
  if (node.type === 'SwitchCase') return node.consequent
  return node.type === 'Program' || node.type === 'BlockStatement' || node.type === 'StaticBlock' ? node.body : []
}

export const walkPairRule = (selector: string, passesAt: (context: Context, node: Node) => Pass[], message: string): ReturnType<typeof defineRule> =>
  defineRule({
    create(context) {
      const forks: Node[] = []
      const lists = new Set<Node>()
      const passesOf = new Map<Node, Pass[]>()
      const hasFork = ({ code }: Pass): boolean => forks.some((fork) => isWithin(fork, code) && (!isFunction(code) || functionAround(fork) === code))
      const check = (list: Node): void => {
        const statements = statementsOf(list)
        const last = new Map<string, { pass: Pass; index: number }>()
        for (const [index, statement] of statements.entries()) {
          for (const pass of passesOf.get(statement) ?? []) {
            const key = collectionOf(context, pass.receiver)
            if (!key) continue
            const previous = last.get(key)
            last.set(key, { pass, index })
            if (!previous || previous.index === index || previous.pass.code === pass.code || (hasFork(previous.pass) && hasFork(pass))) continue
            const root = variableOf(context, pass.receiver)
            const reads = new Set(referencesIn(context, statement).map(({ resolved }) => resolved))
            const depends = statements.slice(previous.index, index).some((item, at) => {
              if (at > 0 && referencesIn(context, item).some(({ resolved }) => resolved === root)) return true
              return item.type === 'VariableDeclaration' && context.sourceCode.getDeclaredVariables(item).some((variable) => reads.has(variable))
            })
            if (!depends) context.report({ node: pass.at, message })
          }
        }
      }
      return {
        [forkSelector]: (node: Node): void => void forks.push(node),
        // A call belongs to every statement around it in its own function, and a loop to itself alone.
        [selector](node: Node): void {
          for (const pass of passesAt(context, node)) {
            for (let part = node; part.parent && !isFunction(part); part = part.parent) {
              lists.add(part.parent)
              const passes = passesOf.get(part) ?? []
              passes.push(pass)
              passesOf.set(part, passes)
              if (pass.code === part) break
            }
          }
        },
        'Program:exit': (): void => lists.forEach(check),
      }
    },
  })
