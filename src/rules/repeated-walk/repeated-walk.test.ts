import { describe } from 'vite-plus/test'
import { testFixtures } from '../fixtures.testing.ts'
import { repeatedWalk } from './repeated-walk.ts'

describe(
  'repeated walk',
  {
    meta: {
      justifies: [
        {
          id: 'behavior|src/rules/references.ts|valueOf|0|null',
          basis: '554e17d8dfcd751d13ca4e08c8a3205992e85d3fb7d3827deebc13073079d424',
          reason: 'every caller asks only whether a node came back, so no value but a node reads differently',
        },
        {
          id: 'behavior|src/rules/references.ts|methodOf|0|null',
          basis: '8d17fb82b60d666f3470b41635221f02449a45e233949069e51875516a3fd837',
          reason: 'every caller asks only whether a method came back, so no value but a method reads differently',
        },
        {
          id: 'behavior|src/rules/references.ts|methodOf|1|null',
          basis: '1a3e66e7b45fa26f479771342a53a01e859b3b4e535ad2d08de16cf0e284d922',
          reason: 'every caller asks only whether a method came back, so no value but a method reads differently',
        },
        {
          id: 'crush|src/rules/references.ts|variableOf|0|null',
          basis: '35289539f9c64906382a6021a52cee03b7fcc0e584758ca968740e32ef7800dd',
          reason: "a global's reference holds null already, and a name read always has its reference, so the fallback changes nothing",
        },
        {
          id: 'crush|src/rules/references.ts|valueOf|0|null',
          basis: '06cf2e1d26057eb69661fc1e9c6902249c5d62b1c8111bc3065484c253f0caf5',
          reason: 'every caller asks only whether a node came back, so null and nothing read the same',
        },
        {
          id: "tell|src/rules/walk-pairs.ts|namedPasses|0|''",
          basis: 'b96a73e870fc67f27a8d07e07df78f354bf0356f92d813806ad3c3f56c4b7117',
          reason: 'no change is named the fallback, so any name no mutator holds finds none either way',
        },
        {
          id: 'reach|src/rules/references.ts|isWithin|0|start = 0',
          basis: '21781e7a430ba88e3e793c88b054928fdf9ead33cb32a9bcb10d456c0afee94e',
          reason: "every node's range holds its start and its end, so no default ever fills in",
        },
        {
          id: 'reach|src/rules/references.ts|isWithin|0|end = 0',
          basis: 'd5b755dc328c71c0a8536855d586e83321c47d5bba14cb6a9276e05546eb362e',
          reason: "every node's range holds its start and its end, so no default ever fills in",
        },
        {
          id: 'reach|src/rules/references.ts|isWithin|0|from = 0',
          basis: 'eced338989b5aaecb481f02cbb82e6d29f2a3dbd6b8c4d4b4e33252822de3881',
          reason: "every node's range holds its start and its end, so no default ever fills in",
        },
        {
          id: 'reach|src/rules/references.ts|isWithin|0|to = 0',
          basis: '88f3b9de99945ead57e11db23c192195bbe123873da47353aa43b81c148be3c4',
          reason: "every node's range holds its start and its end, so no default ever fills in",
        },
        {
          id: 'reach|src/rules/references.ts|variableOf|0|?.',
          basis: '5e248e665cfee03b0a16bae7c6b98838a701357853d685c7029c3a4cbc586546',
          reason: 'a name read always has its reference in its own scope, so the search always finds it',
        },
        {
          id: "crush|src/rules/references.ts|valueOf|0|definition.parent?.type === 'VariableDeclaration'",
          basis: '9de0c8989fde02200b521b348c952279eefee4f633d2088a0c5f35ded684d67a',
          reason: "a declarator's definition always sits in a declaration, so the check only narrows the type",
        },
        {
          id: 'reach|src/rules/references.ts|valueOf|3|?.',
          basis: '78d59840b43cb576c101bf4e0f9bcaec1fe15ea518962fdab2ce9b879d52aa21',
          reason: "a declarator's definition always sits in a declaration, so its parent is never missing",
        },
        {
          id: 'tell|src/rules/references.ts|ancestorsOf|0|[]',
          basis: '83941a6d720418d8e14e003e70e4ed88352de5aec3877bfe7b212d801d1e9828',
          reason: 'a stray first entry is no node of any kind a caller looks for, so every caller passes over it',
        },
        {
          id: 'reach|src/rules/references.ts|methodOf|0|?.',
          basis: '2422257bd37d523d16db1807792a79e46145b9dda759f76b086a3ea20ef13f5f',
          reason: 'every caller hands a node, never nothing, so the optional step never meets nothing',
        },
        {
          id: "crush|src/rules/references.ts|changeOf|0|node.parent?.type === 'MemberExpression'",
          basis: 'a9b88c76c2ce9ad724953f7d1369dd47812f44f3ddc2a187e8afee7e9c0ce735',
          reason: 'only a member has an object, so another parent stops the climb either way, and the check only narrows the type',
        },
        {
          id: 'reach|src/rules/references.ts|changeOf|0|?.',
          basis: 'a1de73641e67b3d6bfe06e437248acd68b9168c8e91d18ffaf7cf1dcbbe5c031',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: 'reach|src/rules/references.ts|changeOf|1|?.',
          basis: '82886a4a0754d151b49e95870dc1ad6dfb4ab303cc3f3138f495937f61466393',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: 'reach|src/rules/references.ts|changeOf|2|?.',
          basis: 'bae7efe3329ad7ee0774e60f206c216794ecfbcdf8340d96c8c436f10fe71c2b',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: "crush|src/rules/references.ts|changeOf|0|parent?.type === 'CallExpression'",
          basis: '9044461996abf7f5b2b1ecf972811d2474c95edf38773e3e62446c501ddde4c4',
          reason: "only a call's callee names a method, so a new's callee names none either way, and the check only narrows the type",
        },
        {
          id: 'reach|src/rules/references.ts|changeOf|3|?.',
          basis: 'd87ca8031713698eef180648f873c087b1c142b5a42eded084c9593ac7c7e94e',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: 'reach|src/rules/walk-pairs.ts|walkedBy|0|?.',
          basis: 'df55605f1a9d956befe2be0b4545e7cb7b1017da848a0300ec62779572e9af23',
          reason: 'every caller hands a node, never nothing, so the optional step never meets nothing',
        },
        {
          id: "crush|src/rules/walk-pairs.ts|walkedBy|0|node?.type === 'CallExpression'",
          basis: '14dcf67d1db4008d4fa8e40a7736010aca307521b382ad5319d47f46e59beb2b',
          reason: 'only a call has a method, so the check only narrows the type',
        },
        {
          id: 'reach|src/rules/walk-pairs.ts|walkedBy|1|?.',
          basis: '1492078ba8d2cbc549bef977de745ca4b6157a3926611e7da0d75c4065557fe2',
          reason: 'only a call has a method, so the node is never missing once a method is found',
        },
        {
          id: "crush|src/rules/walk-pairs.ts|directPasses|0|statement.type === 'ExpressionStatement'",
          basis: '0e9b9b36f0e0fbfdc15e7d5b7c4a33b60a0e8aaa2513fbebe2cf11fab2d4d0ee',
          reason: 'no other statement has an expression, so reading one from any statement gives the same, and the check only narrows the type',
        },
        {
          id: "crush|src/rules/walk-pairs.ts|namedPasses|0|call.type !== 'CallExpression'",
          basis: '4337ce3fbf822bd5fe7c913f142b04ab95c6cd61978901bbdc4941731dadb2e3',
          reason: 'the rule hands only calls, so the check only narrows the type',
        },
        {
          id: "crush|src/rules/walk-pairs.ts|namedPasses|0|''",
          basis: '7e9c3c6cdab42fcb95dfc6ac41e3ce097a6d73ae4b1a548229893b6634b1efd1',
          reason: 'no change is named the empty string, so looking up nothing or the empty string finds no mutator either way',
        },
        {
          id: 'reach|src/rules/walk-pairs.ts|namedPasses|0|?.',
          basis: '3a86e1fb5e4b9d40d78c8b1d887b4e50232948b1ce8372801ce512e19510c9ad',
          reason: 'every variable has its definition, so the optional step never meets nothing',
        },
        {
          id: 'reach|src/rules/walk-pairs.ts|namedPasses|1|?.',
          basis: '6817307a7935f1f7cd4fa08afab38efce062a696f823140d9512650a6ac8a6e1',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: "crush|src/rules/walk-pairs.ts|collectionOf|0|node.type === 'Identifier'",
          basis: '19062f1933f66b3a3a8059677e82970d77c155202b013dfd26caffdd775a1181',
          reason: 'only a name has a name, so any other node gives no key either way, and the check only narrows the type',
        },
        {
          id: 'tell|src/rules/walk-pairs.ts|statementsOf|0|[]',
          basis: '3b1d0169f48796d2489a4d8aa8632b2225d2f084df7b28a8cda16d3cf1971c65',
          reason: 'a stray entry is no statement any pass belongs to, so the check passes over it',
        },
        {
          id: 'tell|src/rules/walk-pairs.ts|walkPairRule.create|0|break',
          basis: 'ccf4196fecbdc9983e9d44346e6d21c6f3e906a0197c36e2d5b8226f19257a63',
          reason: "a pass's own code holds only that one pass, so leaving the passes or the handler ends the same",
        },
      ],
    },
  },
  () => testFixtures('repeated-walk', repeatedWalk, 'Can one walk do the work of both passes?'),
)
