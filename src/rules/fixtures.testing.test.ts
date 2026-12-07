import { describe, expect, it } from 'vite-plus/test'
import { noThrow } from './no-throw/no-throw.ts'
import { runOf, runsOf } from './fixtures.testing.ts'

describe(
  'runsOf',
  {
    meta: {
      justifies: [
        {
          id: "tell|src/rules/fixtures.testing.ts|testFixtures|0|'valid'",
          basis: '45a5f7dfd2ef6ab59a48dd81a729f5ab388cb0e14860fc7906a7a3dc0c3965af',
          reason: "a group's name only labels its tests, so no run reads it",
        },
        {
          id: "tell|src/rules/fixtures.testing.ts|testFixtures|0|'invalid'",
          basis: '7e77dc11d9163f0417106285016223203cca5b3eb00c0973a70dc3e5a05674cd',
          reason: "a group's name only labels its tests, so no run reads it",
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|0|testFixtures',
          basis: 'da96c38096a773ff05c9611514908240315247afea7c18afa12ea02b6d78aa71',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|1|testFixtures',
          basis: '4b2fc1ace9b615a672259c7fbc752cbc3aaeae07a069760e40772693da30f319',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|2|testFixtures',
          basis: '7fe4d3364493a8846e331a5e1c1b7559b2c4b457003366255e16ee81ef3d0b03',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|3|testFixtures',
          basis: 'fd10c25053abfdf83df205fe91fffc1abe1b85ca6b133d90b6b1662dce937273',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|4|testFixtures',
          basis: '648d298d19533fe79ee9e541f630b6973671c11873808c7599f7813a62b6974f',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'tell|src/rules/fixtures.testing.ts|testFixtures|5|testFixtures',
          basis: '3d21d4a0604e525daa5123ec4856931d8c9c9e2651a9a7bfe9a2236d9633df53',
          reason: 'registering fewer tests or an empty one leaves tests that pass, which no test can see from inside the suite, so runsOf and runOf are tested in its place',
        },
        {
          id: 'crush|src/rules/fixtures.testing.ts|testFixtures|0|valid',
          basis: 'fb022c6b03a79aaa567cc55e973438a66f9b2a0fc50bb00c5818193859dd1340',
          reason: 'registering fewer tests leaves tests that pass, which no test can see from inside the suite, so runsOf is tested for a run of every fixture',
        },
        {
          id: 'crush|src/rules/fixtures.testing.ts|testFixtures|0|invalid',
          basis: '35a142190e41a79b7f79f9ecde57ee1f5155bb611ee1e798a049183499b2947c',
          reason: 'registering fewer tests leaves tests that pass, which no test can see from inside the suite, so runsOf is tested for a run of every fixture',
        },
      ],
    },
  },
  () => {
    it('makes one run of each fixture, a good one reporting nothing and a failing one reported once, with its own message where the fixture has one', () => {
      // Arrange
      const message = 'Can the body of isBig go at its only use?'
      const other = 'Can callers use consume directly instead of forward?'

      // Act
      const { valid, invalid } = runsOf('single-use', message, { 'forwarder.ts': other })

      // Assert
      expect([valid.length > 1, valid.every(({ name, tests }) => tests.invalid.length === 0 && tests.valid.length === 1 && tests.valid[0]?.name === name)]).toEqual([true, true])
      const messageOf = new Map(invalid.map(({ name, tests }) => [name, tests.invalid.map(({ errors }) => errors)]))
      expect([invalid.length > 2, invalid.every(({ name, tests }) => tests.valid.length === 0 && tests.invalid[0]?.name === name && tests.invalid[0].code.length > 0)]).toEqual([true, true])
      expect([messageOf.get('forwarder.ts'), messageOf.get('one-use.ts')]).toEqual([[[{ message: other }]], [[{ message }]]])
    })
  },
)

describe('runOf', () => {
  it('passes a run the rule agrees with and throws on one it disagrees with', () => {
    // Arrange
    const agreed = { name: 'a.ts', tests: { valid: [{ name: 'a.ts', code: 'const a = 1' }], invalid: [] } }
    const disagreed = { name: 'b.ts', tests: { valid: [{ name: 'b.ts', code: 'throw e' }], invalid: [] } }

    // Act & Assert
    expect(() => runOf('no-throw', noThrow, agreed)).not.toThrow()
    expect(() => runOf('no-throw', noThrow, disagreed)).toThrow()
  })
})
