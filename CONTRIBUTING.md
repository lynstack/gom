# Contributing

Bug reports, fixes, docs and ideas are welcome.

## Before you start

- **Larger changes**: open an issue first to agree on the approach. Some
  need the maintainer's agreement before any code: a new dependency, a
  new or changed export or prop, a token's name or value, a theme's
  colors, a new component, and the browsers supported.
- **Security issues**: report them privately, as
  [SECURITY.md](SECURITY.md) explains.

Read [Architecture](docs/architecture.md) and
[Conventions](docs/conventions.md) first. A coding agent starts from
[AGENTS.md](AGENTS.md), which points to the same pages.

## Set up

```sh
pnpm install
pnpm check
```

[Development](docs/development.md) has the layout, each command, and how
a component is added.

## Check it

Run `pnpm check` before every commit, and `pnpm test:browser` after a
change to a component, a recipe, a theme or the site: `pnpm check` does
not drive a browser. CI runs both. Every behavior has a test that fails
when the behavior breaks: break the line your test guards, see it fail,
and restore it. A test never waits in real time and is never retried:
[Tests](docs/development.md#tests) says what keeps the tests fast and
what fails a flaky one.

A change to what a person sees is looked at before it is submitted, as
[Looking at a component](docs/development.md#looking-at-a-component)
says, against the [checklist](docs/foundations/checklist.md).

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
with one logical change per commit: `type(scope): subject`, such as
`fix(docs): follow a link to a heading that repeats`.

- The type is one of `feat`, `fix`, `docs`, `style` (formatting alone),
  `test`, `refactor`, `perf`, `build`, `ci`, `chore`.
- The scope is the folder the change touches: `docs`, `scripts`,
  `tooling`, or the name of a folder under `packages/` or `apps/`, such
  as `core`. It is left out when the change spans several.
- The subject is lowercase and imperative, with no trailing period.
- The body says why when it isn't obvious, and how the change was proven.
- A change that breaks a published package's API marks it with `!` and a
  `BREAKING CHANGE:` footer that says what users change.
- Update the docs in the same change as what they describe.

## Note a change

A change that the users of a published package notice carries a
changeset in the same commit, written for the person who updates: what
they notice, and for a breaking change, what they must change.
[Releasing](docs/releasing.md#note-a-change) says how, and how a version
is published.

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
