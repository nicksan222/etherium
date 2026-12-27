# Event platform — agent guide

`apps/twenty` is the event management app that runs on Twenty. `apps/landing` is the public
site. Rules and scripts live in `tooling/` and cover the whole repository. Everything goes
through `bun run check` at the root, on your machine and in CI.

| Path           | What it is                                                       | Installed by                   |
| -------------- | ---------------------------------------------------------------- | ------------------------------ |
| `apps/twenty`  | Twenty app: entities, commands and domain                        | Yarn, from its own `yarn.lock` |
| `apps/landing` | Public site in Astro: static, no secrets and no access to Twenty | Bun, as a root workspace       |
| `design`       | Logos, fonts and illustrations; the landing imports them         | Bun, as a root workspace       |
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
- Logos, fonts and images live only in `design`. The landing imports them as `@events/design/…`.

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

## Where code goes

| Folder in `apps/twenty/src`                | May import                                                           |
| ------------------------------------------ | -------------------------------------------------------------------- |
| `domain`, `constants`                      | Only itself; `domain` also `createHash` from `node:crypto`           |
| `repositories`                             | `domain` and the typed Twenty clients                                |
| `commands`                                 | `domain`, `repositories`                                             |
| `front-components`                         | `domain`, `constants`, `twenty-client-sdk/rest`                      |
| Entity folders such as `objects`, `fields` | `constants`, `domain`, `repositories`, `commands` and other entities |

Hooks and React components that several front components use go in `front-components/shared`.
Folders appear with their first real file; the rules, thresholds and boundaries already know them.

## What the checks enforce

The `events/…` rules are in `tooling/oxc/plugin/rules`, one file and one test each. Every file
starts with what the rule prevents, allows and rejects.

| Rule                        | What it asks for                                                             |
| --------------------------- | ---------------------------------------------------------------------------- |
| `source-layout`             | Known folders, kebab-case files, no `utils` and no re-exporting `index.ts`   |
| `entity-shape`              | One `export default defineX({ … })` per file, in the folder of that entity   |
| `stable-identifiers`        | UUID v4 literals or constants from `src/constants`, never generated          |
| `layer-dependencies`        | A domain without outside imports; Twenty clients only in `repositories`      |
| `domain-purity`             | Time, random values and network results passed into the domain as arguments  |
| `authenticated-routes`      | `isAuthRequired: true` on every HTTP route but the public sign-up            |
| `no-double-assertion`       | No `x as unknown as Y`                                                       |
| `no-deep-relative-imports`  | `src/…`, `#landing/…` or `#tooling/…` instead of `../../`                    |
| `preserve-error-cause`      | The caught error as `cause` of the new one                                   |
| `no-error-message-matching` | Decisions on an error's type or code, not its text                           |
| `environment`               | `process.env` read in `src/environment.ts` and scripts; never in the landing |
| `assertion-boundary`        | Vitest only in tests, `node:assert` nowhere                                  |
| `explained-exceptions`      | The rule and the reason in every `oxlint-disable` comment                    |
| `test-guard-assertions`     | No early return in a test that would pass without checking anything          |

Tests that run on a Twenty server cannot use mocks.

`tooling/architecture` checks what no single file shows: repeated identifiers, relations with one
side, domain files and commands without a test, packages the Twenty app does not declare, and the
place, name and environment reads of `.astro` files.
`tooling/fallow.jsonc` rejects dead code, cycles, imports across the table above, duplicated blocks
and functions over cyclomatic 10, cognitive 15, 60 lines or CRAP 30.

| Coverage                                         | Lines, functions, statements | Branches |
| ------------------------------------------------ | ---------------------------- | -------- |
| Each file in `src/domain`                        | 100%                         | 95%      |
| `domain`, `commands` and `repositories` together | 90%                          | 85%      |

Oxfmt does not format `.astro` files. Their HTML and accessibility are up to review.

## Deleting part of the schema

CI plans every change against the version it would replace and rejects a deletion nobody approved.
To approve one, add a line to the pull request description and run the failed job again. The error
prints the line, so only the reason is left to write:

```text
Deletes fieldMetadata rentalItem.price: replaced by the price list.
```

## Deploying to Twenty Cloud

`.github/workflows/deploy.yml` runs `twenty app apply` on the workspace each time CI passes on
`main`, then adds the Italian zones that are missing: `apply` skips the install hooks of an app. The
version in `package.json` does not have to change. It needs, in the GitHub settings of
the repository under Secrets and variables, Actions:

| Kind     | Name                    | Value                                               |
| -------- | ----------------------- | --------------------------------------------------- |
| Secret   | `TWENTY_DEPLOY_API_KEY` | An API key of the workspace with the Admin role     |
| Variable | `TWENTY_DEPLOY_URL`     | Its address, such as `https://your-name.twenty.com` |

Add the variable last: until it exists, nothing is deployed. Run the workflow by hand for the first
deploy, and after a Dependabot update that merged by itself. Deploys fail once the key expires.

## Searching for venues on the web

`Cerca sedi` on a zone starts the agent in `src/agents/venue-finder.ts`. App code opens every page the
agent names and drops what the page does not confirm, then a TypeSafe model rates what is left. New
venues their page confirms are added to `Sedi` on their own, with an estimated zone, their contacts
and a capacity to verify. What may be ours already, or could not be confirmed, waits for a person. The
workspace needs two things, set in Twenty by an administrator:

- An AI model with web search at the `smart` level, the fourth of Twenty's five, which the agent asks
  for. Without any model, every search ends as `Non riuscita`.
- The variable `TYPESAFE_API_KEY` of the app, a secret. Without it, every venue is `Da verificare`,
  unless it is too small, and the search says so.

The threshold in `src/domain/venue-rating.ts` is the vendor's example. Before trusting `Molto adatta`,
compare it with at least 60 venues rated by hand, and do it again when the pinned model changes.

## Sign-ups from the public site

The form of the landing posts to `/s/request-invitation`, the only route without a login. It saves a
person with the date of the request, once per address, and they appear in Twenty under Contatti,
Iscritti dal sito. To open the sign-ups, set `invitationsUrl` in `ComingSoon.astro` to the address of
that route in the workspace, after the page has a privacy notice.

## Before the first repository for our own objects

`twenty-client-sdk/core` is installed knowing only Twenty's standard objects. The CLI regenerates it
after `app apply`, so a query for one of our objects typechecks on your machine and fails in CI. The
pull request with the first one must commit the schema and regenerate the client from it, with
`replaceCoreClient` of `twenty-client-sdk/generate`, in `check:setup` and in the CI setup action.

## How to work

1. Read the task in `docs/` and the code it touches before changing anything.
2. Write the failing test first, watch it fail, then make it pass.
3. Run `bun run check` before you open a pull request and report what you could not verify.

## Commands

| Command                      | What it does                                                              |
| ---------------------------- | ------------------------------------------------------------------------- |
| `bun run check:setup`        | Installs both lockfiles                                                   |
| `bun run check`              | Every check CI runs that needs no server                                  |
| `bun run format`             | Formats the repository                                                    |
| `bun run lint`               | Formatting and lint                                                       |
| `bun run architecture:check` | Checks that span several files                                            |
| `bun run typecheck`          | Types of the apps and of `tooling`                                        |
| `bun run test`               | Unit tests; `bun run test:coverage` also measures coverage                |
| `bun run test:integration`   | Installs the app on the local Twenty test server                          |
| `bun run landing`            | Serves the public site while you edit it                                  |
| `bun run fallow:check`       | Dead code, boundaries, duplicates and complexity; reads the last coverage |
| `bun run build`              | Builds the apps and uploads nothing                                       |

Vitest is imported from `vite-plus/test`. Its version is fixed by an override in `package.json`,
because mixing it with the Vitest 4 of Twenty's template breaks coverage.
