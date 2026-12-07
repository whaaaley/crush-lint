# crush-lint

[![Release](https://github.com/whaaaley/crush-lint/actions/workflows/release.yaml/badge.svg)](https://github.com/whaaaley/crush-lint/actions/workflows/release.yaml)
[![npm](https://img.shields.io/npm/v/@whaaaley/crush-lint)](https://www.npmjs.com/package/@whaaaley/crush-lint)
[![JSR](https://jsr.io/badges/@whaaaley/crush-lint)](https://jsr.io/@whaaaley/crush-lint)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

crush-lint is an Oxlint plugin of rules that read source alone, used by TypeScript projects that lint with Oxlint.
The plugin is `src/crush.plugin.ts`, and `vite.config.ts` holds the lint, format, and test settings.

## Background

Each rule is written against Oxlint's JavaScript plugin API, which is ESLint's, with its helpers and types from `vite-plus/lint/plugins`.
Type information is not available to a rule.

## Install

You need Node and Vite+ (`vp`), whose bundled Oxlint runs the plugin.

```sh
npm install --save-dev @whaaaley/crush-lint
jsr add --dev @whaaaley/crush-lint
```

## Usage

Name the plugin in `jsPlugins` and turn on each rule wanted as `crush/<rule>` in the Oxlint settings.

```ts
lint: { jsPlugins: ['@whaaaley/crush-lint'], rules: { 'crush/no-throw': 'error', 'crush/loop-lookup': 'warn' } }
```

Every rule but `no-throw`, `no-unchecked-reflect-get` and `no-unknown` asks a question, so check a suggestion against what the code does before taking it.

- `crush/loop-decision` asks about an `if` or conditional expression whose test is the same on every pass of its loop.
- `crush/loop-fusion` asks about two functions of one file that walk the same collection one after the other.
- `crush/loop-lookup` asks about a key search inside a loop that a Map or Set built before it could answer.
- `crush/loop-scan` asks about a collection scan inside a loop that reads nothing the loop changes.
- `crush/no-throw` forbids `throw`, so errors are returned as values.
- `crush/no-unchecked-reflect-get` forbids a `Reflect.get` whose result is not the value of a binding typed `unknown`, since the call returns `any`.
- `crush/no-unknown` forbids `unknown` in a type, so a value carries its real type, and an exception is a line disable naming why no type is known.
- `crush/repeated-walk` asks about two statements that walk the same collection one after the other.
- `crush/single-use` asks about a local arrow used once, or one that only forwards its parameters.

## Project structure

- `src/rules/<rule>/`: One rule, its test, and `fixtures/failing/` and `fixtures/good/`, with one file for each thing the rule reports or passes.
- `src/rules/`: What several rules share, and `fixtures.testing.ts`, which runs a rule over its fixtures.
- `scripts/`: The CI scripts the workflows run, and `check`, the format, lint and test gate.
- `tools.config.json`: The settings crush-lint's own tools read, such as the reviewer saga runs.

## Testing instructions

- `vp run test:unit` at the root runs each rule over its fixtures.
- `vp run typecheck` at the root checks types, fixtures included.
- `vp run lint` at the root lints with this plugin's own rules.
- `vp run fmt` at the root checks formatting.
- `vp run konsistent` at the root checks the structure `konsistent.json` declares.
- `vp run record`, then `vp run judge`, then `vp run questions` at the root run crush over the rules and their tests, keeping the record in `.crush/`.

## Code style

Load the skill for each kind of change:

- `crush` for reading a report or answering its questions.
- `konsistent` for `konsistent.json`.
- `test` for a suite.
- `write-docs` for this README.
- `write-lint-rule` for a rule.

Add a fixture for each guard a rule has, and confirm it fails with the guard removed
A guard no fixture needs may never run, and the fixtures are the rule's examples

## Unsupported

Nothing has been proposed and declined yet.

## Contributing

1. Clone crush-lint and run `vp install` at its root.
2. Run the checks in [Testing instructions](#testing-instructions) before each commit.
3. Write the commit message as a Conventional Commits subject.

Name a fixture for the one thing it shows.

A pull request runs `.github/workflows/check.yaml`, and each push to `main` runs `.github/workflows/release.yaml`, which publishes to npm and JSR and tags a release once those checks pass, all at package.json's major and minor with the run number as the patch, as `scripts/ci/release-version.sh` prints it.

## License

[MIT](LICENSE), copyright 2026 Dustin Dowell.
