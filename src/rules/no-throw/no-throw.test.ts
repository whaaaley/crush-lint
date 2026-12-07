import { testFixtures } from '../fixtures.testing.ts'
import { noThrow } from './no-throw.ts'

testFixtures('no-throw', noThrow, 'Return the error as a value instead of throwing it.')
