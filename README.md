# Event platform

A Bun monorepo with two apps: `apps/twenty`, the event management app that runs on
[Twenty](https://twenty.com), and `apps/landing`, the public site.

## Set up

1. Install [Bun](https://bun.sh) 1.4.4 or later, and the Node version in `.nvmrc`, which the
   Twenty CLI runs on.
2. Install the pinned Twenty CLI:

   ```bash
   npm install -g twenty@2.75.0
   ```

3. Install the dependencies of both projects:

   ```bash
   bun run check:setup
   ```

4. Run every check:

   ```bash
   bun run check
   ```

`bun run check` needs no server and uploads nothing.

## Test on a Twenty server

The integration tests install the app on a disposable local server and need Docker:

```bash
twenty local start 2.75.0 --test
```

```bash
bun run test:integration
```

## Protect `main`

The rules for `main` and the merge settings are in `.github/settings`. An administrator applies them
once, with the [GitHub CLI](https://cli.github.com):

```bash
gh api -X POST repos/nicksan222/etherium/rulesets --input .github/settings/main-ruleset.json
```

```bash
gh api -X PATCH repos/nicksan222/etherium --input .github/settings/repository.json
```

From then on changes reach `main` only through a pull request with a green `Test and build`, merged
as one commit named after the pull request. Nobody can bypass it, force-push or delete the branch.

`AGENTS.md` explains the layout, the rules and how to work here.
