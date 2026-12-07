import { testFixtures } from '../fixtures.testing.ts'
import { loopScan } from './loop-scan.ts'

testFixtures('loop-scan', loopScan, 'Can this whole-collection scan run once before the loop?')
