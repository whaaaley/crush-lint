import { namedPasses, walkPairRule } from '../walk-pairs.ts'

export const loopFusion = walkPairRule('CallExpression', namedPasses, 'Can these two functions walk the collection together?')
