import { testFixtures } from '../fixtures.testing.ts'
import { loopFusion } from './loop-fusion.ts'

testFixtures('loop-fusion', loopFusion, 'Can these two functions walk the collection together?')
