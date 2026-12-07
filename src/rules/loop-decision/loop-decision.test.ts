import { describe } from 'vite-plus/test'
import { testFixtures } from '../fixtures.testing.ts'
import { loopDecision } from './loop-decision.ts'

describe(
  'loop decision',
  {
    meta: {
      justifies: [
        {
          id: 'reach|src/rules/loops.ts|nameOf|0|[]',
          basis: 'fb685eda26d10750c85e80a1f693701a99abba7ac04b05d2dd35f13cda1875cb',
          reason: 'a function always has a parent to declare its name in, so the fallback never fills in',
        },
        {
          id: 'tell|src/rules/loop-decision/loop-decision.ts|create|0|-1',
          basis: '1baa739d4de68e76feaea7e45269722575c319b5a7362353afce97a095d5c885',
          reason: 'a decision inside a loop never starts before the loop text ahead of it, so no test starts at offset 0 or 1 and any start before it reads the same',
        },
        {
          id: 'tell|src/rules/loop-decision/loop-decision.ts|create|0|1',
          basis: 'b0b2a9ac30773c93c537eea933624e06d08940e238d8e5a41d6ce1c9e4dcafdb',
          reason: 'a decision inside a loop never starts before the loop text ahead of it, so no test starts at offset 0 or 1 and any start before it reads the same',
        },
      ],
    },
  },
  () => testFixtures('loop-decision', loopDecision, 'Can this decision be made once before the loop?'),
)
