import { describe } from 'vite-plus/test'
import { testFixtures } from '../fixtures.testing.ts'
import { loopLookup } from './loop-lookup.ts'

describe(
  'loop lookup',
  {
    meta: {
      justifies: [
        {
          id: 'reach|src/rules/loops.ts|loopAround|1|?.',
          basis: '4a4ced69d6738b031349d93e7e278cc68a41e3cc74a39caacbd3c526c1cd7367',
          reason: 'every node but the root has a parent, and a name read is never the root, so the optional step never meets nothing',
        },
        {
          id: 'tell|src/rules/key-search.ts|keySearchOf|0|[]',
          basis: '97336896fe219f74f7db8890d522eb141a535a82e077ba5fa6a55a647281484d',
          reason: 'a body that is no block is its own test, so the first statement is read only for a block',
        },
        {
          id: 'reach|src/rules/key-search.ts|keySearchOf|1|?.',
          basis: '59b96e0fee202822652328d3fb33c86800f88c4e94150c48d56295a3710b7281',
          reason: 'a callback written as a function always has a body, so the optional step never meets nothing',
        },
        {
          id: 'reach|src/rules/key-search.ts|keySearchOf|2|?.',
          basis: '7d2f82c557b2dbd5c4ccbefaf1b16da0bb6c02433ddb2101e4aed59ea8902d73',
          reason: 'a callback written as a function always has a body, so the optional step never meets nothing',
        },
        {
          id: 'reach|src/rules/key-search.ts|keySearchOf|5|?.',
          basis: 'a87bfb847aaecb7d7e08f297ddd21ed1bc844d41c68f2c185cc190b299b05d50',
          reason: 'every variable has its definition, so the optional step never meets nothing',
        },
        {
          id: 'reach|src/rules/key-search.ts|keySearchOf|6|?.',
          basis: '905683804b4e6123f89db583a94623fc69baf88fca534243a669cee1552d3269',
          reason: "the callback's first parameter is a name, so it always declares a variable and the search always finds it",
        },
        {
          id: 'reach|src/rules/loops.ts|loopAround|0|?.',
          basis: '821bec7fc821f4ba6640ecccdb956121a250a683c22a50370ce17741ddc8075d',
          reason: 'every node but the root has a parent, and no node read here is the root, so the optional step never meets nothing and the check only narrows the type',
        },
        {
          id: 'side|src/rules/loops.ts|nameOf|0|declaring',
          basis: '9cb5c79aebd761a03e5bd6c1e56ca538a9f46ce54b349b9a089edfb9e1e2cf58',
          reason: 'a function is never the root of its file, so a function expression always has a parent to declare its name in, and the check only narrows the type',
        },
      ],
    },
  },
  () => testFixtures('loop-lookup', loopLookup, 'Can a Map or Set built before the loop answer this key search?'),
)
