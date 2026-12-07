import { definePlugin } from 'vite-plus/lint/plugins'
import { loopDecision } from './rules/loop-decision/loop-decision.ts'
import { loopFusion } from './rules/loop-fusion/loop-fusion.ts'
import { loopLookup } from './rules/loop-lookup/loop-lookup.ts'
import { loopScan } from './rules/loop-scan/loop-scan.ts'
import { noThrow } from './rules/no-throw/no-throw.ts'
import { noUnknown } from './rules/no-unknown/no-unknown.ts'
import { noUncheckedReflectGet } from './rules/no-unchecked-reflect-get/no-unchecked-reflect-get.ts'
import { repeatedWalk } from './rules/repeated-walk/repeated-walk.ts'
import { singleUse } from './rules/single-use/single-use.ts'

export default definePlugin({
  meta: { name: 'crush' },
  rules: {
    'loop-decision': loopDecision,
    'loop-fusion': loopFusion,
    'loop-lookup': loopLookup,
    'loop-scan': loopScan,
    'no-throw': noThrow,
    'no-unchecked-reflect-get': noUncheckedReflectGet,
    'no-unknown': noUnknown,
    'repeated-walk': repeatedWalk,
    'single-use': singleUse,
  },
})
