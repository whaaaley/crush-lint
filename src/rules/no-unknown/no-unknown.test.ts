import { testFixtures } from '../fixtures.testing.ts'
import { noUnknown } from './no-unknown.ts'

testFixtures('no-unknown', noUnknown, 'Name the real type rather than unknown, or disable this line with why no type is known.')
