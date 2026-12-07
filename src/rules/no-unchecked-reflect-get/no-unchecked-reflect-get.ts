import { defineRule } from 'vite-plus/lint/plugins'

const message = 'Read Reflect.get only into a binding typed unknown, then narrow it.'

export const noUncheckedReflectGet = defineRule({
  create: (context) => ({
    CallExpression: (node): void => {
      const { callee, parent } = node
      const isReflectGet = callee.type === 'MemberExpression' && callee.object.type === 'Identifier' && callee.object.name === 'Reflect' && callee.property.type === 'Identifier' && callee.property.name === 'get'
      if (!isReflectGet) return
      // Reflect.get returns `any`, so only a binding typed `unknown` holds the result where every use must check it first.
      const isUnknownBinding = parent.type === 'VariableDeclarator' && parent.id.typeAnnotation?.typeAnnotation.type === 'TSUnknownKeyword'
      if (!isUnknownBinding) context.report({ node, message })
    },
  }),
})
