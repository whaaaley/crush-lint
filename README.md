# crush-lint

[![Release](https://github.com/whaaaley/crush-lint/actions/workflows/release.yaml/badge.svg)](https://github.com/whaaaley/crush-lint/actions/workflows/release.yaml)
[![npm](https://img.shields.io/npm/v/@whaaaley/crush-lint)](https://www.npmjs.com/package/@whaaaley/crush-lint)
[![JSR](https://jsr.io/badges/@whaaaley/crush-lint)](https://jsr.io/@whaaaley/crush-lint)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

crush-lint is a plugin of lint rules for TypeScript projects that lint with Oxlint.
Some rules forbid a construct, such as `throw`, and the rest point out code that may repeat work, such as a search inside a loop that a Map could answer.
[Usage](#usage) lists every rule.

In this repository, the plugin's entry is `src/crush.plugin.ts`, and `vite.config.ts` holds its lint, format and test settings.

## Background

Each rule is written against Oxlint's JavaScript plugin API, which follows ESLint's, and takes its helpers and types from `vite-plus/lint/plugins`.
Oxlint gives a plugin rule no type information, so every rule decides from the source text and its syntax tree alone.

## Install

You need Node and Vite+ (`vp`), whose bundled Oxlint runs the plugin.

Install crush-lint from npm or JSR as a dev dependency:

```sh
npm install --save-dev @whaaaley/crush-lint
jsr add --dev @whaaaley/crush-lint
```

Then turn its rules on as [Usage](#usage) shows.

## Usage

Name the plugin in `jsPlugins` in the lint settings of your `vite.config.ts`, and turn on each rule you want as `crush/<rule>`:

```ts
lint: { jsPlugins: ['@whaaaley/crush-lint'], rules: { 'crush/no-throw': 'error', 'crush/loop-lookup': 'warn' } }
```

### Rules that forbid

These three report code that breaks a fixed rule:

- `crush/no-throw` forbids `throw`, so errors are returned as values.
- `crush/no-unchecked-reflect-get` forbids a `Reflect.get` whose result is not assigned to a binding typed `unknown`, since the call returns `any`.
- `crush/no-unknown` forbids `unknown` in a type, so a value carries its real type. Where no type is known, disable the rule on that line with a comment saying why.

### Rules that ask

The rest point out code that may repeat work, as a question rather than a verdict, so check each one against what the code does before changing it:

- `crush/loop-decision` asks about an `if` or conditional expression whose test is the same on every pass of its loop.
- `crush/loop-fusion` asks about two functions in one file that walk the same collection one after the other.
- `crush/loop-lookup` asks about a key search inside a loop that a Map or Set built before the loop could answer.
- `crush/loop-scan` asks about a scan of a collection inside a loop that reads nothing the loop changes.
- `crush/repeated-walk` asks about two statements that walk the same collection one after the other.
- `crush/single-use` asks about a local arrow function used once, or one that only passes its parameters on.

## Project structure

- `src/crush.plugin.ts`: the plugin, which names every rule.
- `src/rules/<rule>/`: one rule with its test, and its `fixtures/failing/` and `fixtures/good/` folders, holding one file for each case the rule reports or passes.
- `src/rules/`: code several rules share, and `fixtures.testing.ts`, which runs a rule over its fixtures.
- `scripts/`: the scripts the CI workflows run, and `check`, which runs the format, lint and test checks.
- `tools.config.json`: settings for the `parity` check, which compares this repository's shared files, such as its CI scripts, with crush's.

## Testing instructions

Run every command from the repository root.

- `vp run test:unit`: runs each rule over its fixtures.
- `vp run typecheck`: types, fixtures included.
- `vp run lint`: lint, using this plugin's own rules.
- `vp run fmt`: formatting, without rewriting any file.
- `vp run konsistent`: the file layout `konsistent.json` declares.

crush-lint is also checked with crush itself: `vp run record`, then `vp run judge`, then `vp run questions` run crush over the rules and their tests, keeping the record in `.crush/`.

## Code style

Load the skill for each kind of change:

- `crush` for reading a report or answering its questions.
- `konsistent` for `konsistent.json`.
- `test` for a suite.
- `write-docs` for this README.
- `write-lint-rule` for a rule.

Keep crush-lint's lint, format and test settings in `vite.config.ts`, adding no separate config file for them.
A second config file would split those settings between two places that can disagree.

Add a fixture for each guard a rule has, and confirm it fails with the guard removed.
A guard no fixture needs may never run, and the fixtures are the rule's examples.

Name each fixture for the one case it shows.

## Unsupported

This section lists features that were proposed and declined, with the reason for each.
None has been declined so far.

## Contributing

1. Clone crush-lint and run `vp install` at its root.
2. Before each commit, run the checks in [Testing instructions](#testing-instructions).
3. Write each commit message as a [Conventional Commits](https://www.conventionalcommits.org/) subject, such as `fix: ...` or `feat: ...`.

A pull request runs `.github/workflows/check.yaml`.
Each push to `main` runs `.github/workflows/release.yaml`, which runs the same checks and, once they pass, publishes to npm and JSR and tags a release.
The release version takes its major and minor from `package.json` and its patch from the workflow's run number, as `scripts/ci/release-version.sh` prints it.

## License

crush-lint is released under the [MIT license](LICENSE), copyright 2026 Dustin Dowell.
