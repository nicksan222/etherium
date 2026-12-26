# Event platform — agent guide

`apps/twenty` is the event management app that runs on Twenty. `apps/landing` is the public
site. Rules and scripts live in `tooling/` and cover the whole repository. Everything goes
through `bun run check` at the root, on your machine and in CI.

| Path           | What it is                                                       | Installed by                   |
| -------------- | ---------------------------------------------------------------- | ------------------------------ |
| `apps/twenty`  | Twenty app: entities, commands and domain                        | Yarn, from its own `yarn.lock` |
| `apps/landing` | Public site in Astro: static, no secrets and no access to Twenty | Bun, as a root workspace       |
| `packages/*`   | Code both apps use                                               | Bun, as a root workspace       |
| `tooling`      | Lint rules, architecture checks, scripts                         | Bun, as a root workspace       |

## Why there are two lockfiles

Bun installs, runs and tests the whole repository, except the dependencies of `apps/twenty`. The
Twenty CLI requires a `yarn.lock` next to the app's `package.json` and sends it to the server,
which installs the app from it with Yarn. As a workspace, or with only a `bun.lock`, the build
fails with `yarn.lock not found`. So `apps/twenty` is a separate project, and
`bun run check:setup` installs both. Corepack supplies the Yarn version the app pins.

- Add a dependency of the app with `corepack yarn add` inside `apps/twenty`, and any other with
  `bun add`.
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
8. Use Bun and Web APIs in `tooling`, and run Vite+ with `bun --bun vp` so its workers run in Bun.
   App code runs on Twenty's Node server and in its browser sandbox, so it never uses Bun.

## How to work

1. Read the task in `docs/` and the code it touches before changing anything.
2. Write the failing test first, watch it fail, then make it pass.
3. Run `bun run check` before you open a pull request and report what you could not verify.

## Commands

| Command                    | What it does                                               |
| -------------------------- | ---------------------------------------------------------- |
| `bun run check:setup`      | Installs both lockfiles                                    |
| `bun run check`            | Every check CI runs that needs no server                   |
| `bun run format`           | Formats the repository                                     |
| `bun run lint`             | Formatting and lint                                        |
| `bun run typecheck`        | Types of the apps and of `tooling`                         |
| `bun run test`             | Unit tests; `bun run test:coverage` also measures coverage |
| `bun run test:integration` | Installs the app on the local Twenty test server           |
| `bun run landing`          | Serves the public site while you edit it                   |
| `bun run build`            | Builds the apps and uploads nothing                        |

Vitest is imported from `vite-plus/test`. Its version is fixed by an override in `package.json`,
because mixing it with the Vitest 4 of Twenty's template breaks coverage.
