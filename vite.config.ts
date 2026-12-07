import { defineConfig } from 'vite-plus'
import { judgeProject, questionsProject, recordProject } from '@whaaaley/crush'

const include = ['src/**/*.test.ts']
// The harness loads each fixture by path, and its tests are made one per fixture, so no test can state its own step count.
// Each fixture is an example of what its rule reports or passes, so only a test written to answer a question is asked to go.
const entries = ['src/crush.plugin.ts', 'src/rules/*/fixtures/**/*.ts']
const options = { root: import.meta.dirname, include, entries, steps: false, removableTests: 'answers' as const }
const projectsOf = (mode: string): object[] => {
  if (mode === 'record') return [recordProject(options)]
  if (mode === 'judge') return [judgeProject(options)]
  if (mode === 'redundant') return [judgeProject({ ...options, redundant: true })]
  if (mode === 'questions') return [questionsProject(options)]
  return [{ test: { name: 'unit', include } }]
}

// A plain `vp test` runs the project's tests. The command's mode adds its Crush projects.
export default defineConfig(({ mode }) => ({
  fmt: {
    printWidth: 240,
    semi: false,
    singleQuote: true,
    ignorePatterns: ['package.json', 'PLAN.md'],
  },
  lint: {
    plugins: ['typescript', 'unicorn', 'oxc'],
    categories: { perf: 'error' },
    jsPlugins: ['./src/crush.plugin.ts'],
    options: { typeAware: true },
    rules: {
      curly: ['error', 'multi-line'],
      'typescript/explicit-function-return-type': 'error',
      'typescript/explicit-module-boundary-types': 'error',
      'typescript/no-explicit-any': 'error',
      'typescript/no-non-null-assertion': 'error',
      'typescript/no-unsafe-argument': 'error',
      'typescript/no-unsafe-assignment': 'error',
      'typescript/no-unsafe-call': 'error',
      'typescript/no-unsafe-member-access': 'error',
      'typescript/no-unsafe-return': 'error',
      'crush/no-throw': 'error',
      'crush/no-unknown': 'error',
    },
    ignorePatterns: ['**/node_modules/**', 'src/**/fixtures/**'],
  },
  test: { projects: projectsOf(mode) },
}))
