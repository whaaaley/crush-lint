import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Rule } from 'vite-plus/lint/plugins'
import { RuleTester } from 'vite-plus/lint/plugins-dev'
import { describe, it } from 'vite-plus/test'

type Fixture = { name: string; code: string }

// RuleTester remembers every case it runs and refuses one run twice, so each fixture builds a tester of its own inside its test, and a rerun of that test starts clean.
RuleTester.describe = (_text, method): void => {
  method()
}
RuleTester.it = (_text, method): void => {
  method()
}

type Run = { name: string; tests: { valid: Fixture[]; invalid: (Fixture & { errors: { message: string }[] })[] } }

const fixturesIn = (folder: string): Fixture[] => readdirSync(folder).map((name) => ({ name, code: readFileSync(join(folder, name), 'utf8') }))

// One RuleTester run for each fixture of a rule: a good file reports nothing, and a failing one is reported once, with the rule's message unless the fixture is named another.
export const runsOf = (name: string, message: string, others: Record<string, string>): { valid: Run[]; invalid: Run[] } => {
  const folder = join(import.meta.dirname, name, 'fixtures')
  const valid = fixturesIn(join(folder, 'good')).map((fixture) => ({ name: fixture.name, tests: { valid: [fixture], invalid: [] } }))
  const invalid = fixturesIn(join(folder, 'failing')).map((fixture) => ({ name: fixture.name, tests: { valid: [], invalid: [{ ...fixture, errors: [{ message: others[fixture.name] ?? message }] }] } }))
  return { valid, invalid }
}

// One fixture's run on a tester of its own, which throws when the rule disagrees with what the run expects.
export const runOf = (name: string, rule: Rule, run: Run): void => {
  new RuleTester({ languageOptions: { parserOptions: { lang: 'ts' } } }).run(name, rule, run.tests)
}

export const testFixtures = (name: string, rule: Rule, message: string, others: Record<string, string> = {}): void => {
  const { valid, invalid } = runsOf(name, message, others)
  describe(name, () => {
    describe('valid', () => {
      for (const run of valid) {
        it(run.name, () => {
          runOf(name, rule, run)
        })
      }
    })
    describe('invalid', () => {
      for (const run of invalid) {
        it(run.name, () => {
          runOf(name, rule, run)
        })
      }
    })
  })
}
