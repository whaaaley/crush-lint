import { directPasses, walkPairRule } from '../walk-pairs.ts'

export const repeatedWalk = walkPairRule(':matches(ForOfStatement, ExpressionStatement)', directPasses, 'Can one walk do the work of both passes?')
