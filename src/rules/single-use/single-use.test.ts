import { describe } from 'vite-plus/test'
import { testFixtures } from '../fixtures.testing.ts'
import { singleUse } from './single-use.ts'

describe(
  'single use',
  {
    meta: {
      justifies: [
        {
          id: "crush|src/rules/single-use/single-use.ts|forwarderOf|0|param.type === 'Identifier'",
          basis: '1450dc9a0f2444c76d1d46e61542ac2507861643d3461c3cb86ebdf44ef0b9f8',
          reason: 'only a name has a name, so a parameter of another kind fails the name check either way, and the check only narrows the type',
        },
        {
          id: "crush|src/rules/single-use/single-use.ts|forwarderOf|0|argument?.type === 'Identifier'",
          basis: 'ce704999bedc5825119494b339ae86778b7347c77189bf5617e51f153a37be13',
          reason: 'only a name has a name, so an argument of another kind fails the name check either way, and the check only narrows the type',
        },
        {
          id: "crush|src/rules/single-use/single-use.ts|forwarderOf|0|body.callee.type !== 'Identifier'",
          basis: 'cfba7a3fae059ebe8f1d9ae487dbda87e8d12a7a82d6e5ffc8cf8bd1355649a9',
          reason: 'only a name has a name, so another callee forwards to nothing either way, and the check only narrows the type',
        },
        {
          id: 'reach|src/rules/single-use/single-use.ts|forwarderOf|0|?.',
          basis: 'de3f34933053c600c6cc5fa322020b75aae2750798e87fbeeaa44f114e6252df',
          reason: 'the call has as many arguments as the arrow has parameters, so every parameter has its argument',
        },
        {
          id: "crush|src/rules/single-use/single-use.ts|create.VariableDeclarator|0|id.type !== 'Identifier'",
          basis: 'cccd916d29ba343bcd0c9ddf59b362046f84eb752e67d860f01a2f446df793e8',
          reason: 'the check only narrows the type for the name the message reads, since a destructured arrow names nothing a use can call',
        },
        {
          id: "crush|src/rules/single-use/single-use.ts|create.VariableDeclarator|0|parent.type !== 'VariableDeclaration'",
          basis: '66584c7541daeec80587aaad426b89a7c10924b53b33464c9148e63b072bac9a',
          reason: 'a declarator always sits in a declaration, so the check only narrows the type',
        },
        {
          id: 'reach|src/rules/single-use/single-use.ts|create.VariableDeclarator|0|[]',
          basis: '8b3b7cd6fcd4d263f649a29c7bfa46914a1462a2849fbaa4a4f4af51b31a49eb',
          reason: 'a declarator with a name always declares its variable, so the fallback never fills in',
        },
        {
          id: 'reach|src/rules/single-use/single-use.ts|create.VariableDeclarator|2|?.',
          basis: 'e68b06900b7aded53f76a0304087a8ed916aa9f36410b48252341a6c9e657d9e',
          reason: 'a declarator with a name always declares its variable, so the optional step never meets nothing',
        },
        {
          id: "crush|src/rules/single-use/single-use.ts|create.VariableDeclarator.canInlineAt|0|call.type !== 'CallExpression'",
          basis: '415e4ffbcb336ac94811bf8f44596c2f69b6b6baf2702603c0d2b6d5fbf9c9f9',
          reason: 'only a call has a callee, so another parent fails the callee check either way, and the check only narrows the type',
        },
        {
          id: 'crush|src/rules/single-use/single-use.ts|create.VariableDeclarator|0|!use',
          basis: '47e9419ffd2648f484ae3b3bc6f7e1b1746bcb2a75defc413952e1aef753df73',
          reason: 'a list of one always holds its first item, so the check only narrows the type',
        },
        {
          id: 'crush|src/rules/single-use/single-use.ts|create.VariableDeclarator|0|line === undefined',
          basis: 'a45ff1f3b9eb385bcf70d61f6aee8451e67287fd5b32bed394fd42190731b3d0',
          reason: 'a use always sits on a line of its own file, so the check only narrows the type',
        },
      ],
    },
  },
  () => testFixtures('single-use', singleUse, 'Can the body of isBig go at its only use?', { 'forwarder.ts': 'Can callers use consume directly instead of forward?' }),
)
