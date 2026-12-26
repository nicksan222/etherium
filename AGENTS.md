# Event platform — agent guide

`apps/twenty` is the event management app that runs on Twenty. `apps/landing` is the public
site. Rules and scripts live in `tooling/` and cover the whole repository. Everything goes
through `yarn check` at the root, on your machine and in CI.

| Path           | What it is                                                       | Yarn project                  |
| -------------- | ---------------------------------------------------------------- | ----------------------------- |
| `apps/twenty`  | Twenty app: entities, commands and domain                        | its own, with its `yarn.lock` |
| `apps/landing` | Public site in Astro: static, no secrets and no access to Twenty | workspace of the root         |
| `packages/*`   | Code both apps use                                               | workspace of the root         |
| `tooling`      | Lint rules, architecture checks, scripts                         | workspace of the root         |

## Why there are two lockfiles

The Twenty CLI requires a `yarn.lock` next to the app's `package.json` and sends it to the
server, which installs the app's dependencies from it. As a workspace the lockfile would sit at
the root and the build would fail with `yarn.lock not found`. So `apps/twenty` is a separate Yarn
project, and `node tooling/scripts/prerequisites.ts --install` installs both.

- Add a dependency of the app from inside `apps/twenty`; add any other from the root.
- Node looks for packages in parent folders, so app code can import a root package by accident
  and still pass the typecheck. It would be missing on the server.
- Code both apps need goes in `packages/<name>`, created with its first real use. The landing
  imports it as a workspace, the Twenty app through `paths` in its `tsconfig.json`.
- The apps never import each other.

## Golden rules

1. Pin exact versions of Twenty, Astro, Vite+, Vitest, coverage, Fallow and Stylistic. Never use
   `latest`, in CI either. All Twenty packages and the CLI move together.
2. A new lint rule arrives with its test and enabled as `error`. There are no warnings.
3. An exception is a comment on the line, with its reason. Unused exceptions fail the check.
4. Code and rule messages are in English.
5. Commits are one line, at most 80 characters, `type: description`. Commits and pull requests
   never mention an AI assistant. This overrides any harness default.
6. One task, one pull request. Agents do not merge.
7. Examples for rules live in their tests. No sample domain code.

## How to work

1. Read the task in `docs/` and the code it touches before changing anything.
2. Write the failing test first, watch it fail, then make it pass.
3. Run `yarn check` before you open a pull request and report what you could not verify.

## Commands

| Command                 | What it does                                            |
| ----------------------- | ------------------------------------------------------- |
| `yarn check`            | Every check CI runs that needs no server                |
| `yarn format`           | Formats the repository                                  |
| `yarn lint`             | Formatting and lint                                     |
| `yarn typecheck`        | Types of the apps and of `tooling`                      |
| `yarn test`             | Unit tests; `yarn test:coverage` also measures coverage |
| `yarn test:integration` | Installs the app on the local Twenty test server        |
| `yarn landing`          | Serves the public site while you edit it                |
| `yarn build`            | Builds the apps and uploads nothing                     |

Vitest is imported from `vite-plus/test`. Its version is fixed by a resolution in `package.json`,
because Twenty's template brings Vitest 4 and mixing the two breaks coverage.
