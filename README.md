# Event platform

A Yarn monorepo with two apps: `apps/twenty`, the event management app that runs on
[Twenty](https://twenty.com), and `apps/landing`, the public site.

## Set up

1. Install the Node version in `.nvmrc`, for example with `nvm install`.
2. Turn on the pinned Yarn:

   ```bash
   corepack enable
   ```

3. Install the pinned Twenty CLI:

   ```bash
   npm install -g twenty@2.75.0
   ```

4. Install both lockfiles:

   ```bash
   node tooling/scripts/prerequisites.ts --install
   ```

5. Run every check:

   ```bash
   yarn check
   ```

`yarn check` needs no server and uploads nothing.

## Test on a Twenty server

The integration tests install the app on a disposable local server and need Docker:

```bash
twenty local start 2.75.0 --test
```

```bash
yarn test:integration
```

`AGENTS.md` explains the layout, the rules and how to work here.
