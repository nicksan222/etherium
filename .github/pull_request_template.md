<!-- Title: `type: description`, one line of at most 80 characters. Replace every comment. -->

## Motivation

<!-- What is wrong or missing today, who it affects, and the task in `docs/` this completes. -->

## Approach

<!-- How the change works and why it is built this way. Name anything you could not verify. -->

### Also considered

<!-- The credible alternatives and why each fits less well. -->

## How to review

<!-- Where to start, in which order to read, and the decision that most needs judgment. -->

### Validation checklist

- [ ] `bun run check` passes.
- [ ] I watched each new test fail before I made it pass.
- [ ] `bun run test:integration` passes, if the change touches an entity, a command or a repository.
- [ ] Each deletion in the Twenty schema has its line in Approach: `Deletes <type> <name>: <reason>`.
- [ ] Each lint exception has its reason on the line.
