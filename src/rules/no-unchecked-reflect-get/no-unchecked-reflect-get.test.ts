import { describe } from 'vite-plus/test'
import { testFixtures } from '../fixtures.testing.ts'
import { noUncheckedReflectGet } from './no-unchecked-reflect-get.ts'

describe(
  'reflect get',
  {
    meta: {
      justifies: [
        {
          id: "tell|src/rules/no-unchecked-reflect-get/no-unchecked-reflect-get.ts|create.CallExpression|0|callee.object.type === 'Identifier'",
          basis: '0937a4e4712f6f0f4c1ef2cf100f3c6f38fe46979e0a4df83613c644a277a597',
          reason: 'only an identifier has a name, so an object of another kind fails the name check either way, and the check only narrows the type',
        },
        {
          id: "tell|src/rules/no-unchecked-reflect-get/no-unchecked-reflect-get.ts|create.CallExpression|0|callee.property.type === 'Identifier'",
          basis: '77ff2544be94888b47d18edf3605dc84b6d878559b9ff56fa57887c12417acf8',
          reason: 'a property spelled as a literal has no name, so it fails the name check either way, and the check only narrows the type',
        },
        {
          id: "crush|src/rules/no-unchecked-reflect-get/no-unchecked-reflect-get.ts|create.CallExpression|0|callee.object.type === 'Identifier'",
          basis: '8b2072d2f5870e7d47c6b2584109ebc1fb760de183a66eec853a120565cde285',
          reason: 'only an identifier has a name, so an object of another kind fails the name check either way, and the check only narrows the type',
        },
        {
          id: "crush|src/rules/no-unchecked-reflect-get/no-unchecked-reflect-get.ts|create.CallExpression|0|callee.property.type === 'Identifier'",
          basis: 'e698ce6b07094b10899f032a82342f575370fbb2970f8bc396c2f5f849d2cc75',
          reason: 'a property spelled as a literal has no name, so it fails the name check either way, and the check only narrows the type',
        },
      ],
    },
  },
  () => testFixtures('no-unchecked-reflect-get', noUncheckedReflectGet, 'Read Reflect.get only into a binding typed unknown, then narrow it.'),
)
