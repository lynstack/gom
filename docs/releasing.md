# Releasing

This page is for whoever notes a change that users will notice, or
publishes a version. A release, a tag and a version are each the
maintainer's decision.

## Versions

- The packages follow [semantic versioning](https://semver.org), and
  every package named `@lynstack/gom-*` moves together: one version for
  the core and each binding, so an app never pairs a binding with a core
  it was not built on (`fixed` in `.changeset/config.json`).
- Before 1.0.0 a minor version may break: the changeset says what an app
  changes.
- A prerelease is `<version>-next.<n>`, such as `0.1.0-next.0`. It is
  published under the npm tag `next`, so `npm install` keeps giving the
  latest stable version.

## Changelog

What changed in each version is in two places:

- The `CHANGELOG.md` of each package, `packages/core/CHANGELOG.md` and
  `packages/react/CHANGELOG.md`, which `pnpm release:version` writes
  from the changesets and which ships in the package.
- The [GitHub releases](https://github.com/lynstack/gom/releases), one
  for each version, with the same notes.

The site has no changelog page.

## Note a change

A change that the users of a package notice comes with a changeset, in
the same commit: a Markdown file in `.changeset`, which `pnpm changeset`
writes by asking, or you write yourself. It names each package and how
its version moves, then says, for the person who updates, what they
notice and, for a breaking change, what they must change.

```md
---
"@lynstack/gom-core": minor
---

`contrast` reads a color written with an alpha, laid over a surface.
```

## Publish

A tag publishes. The workflow `.github/workflows/release.yml` runs for a
tag `v<version>`, and only if the branch of that kind of version holds
the tagged commit: `main` for a stable version, `next` for a prerelease.

1. On that branch, run `pnpm release:version`. It applies the
   changesets: it sets the version of each package and writes each
   `CHANGELOG.md`. Read the diff, and commit it as
   `chore: release v<version>`.
2. Push the branch and wait for CI.
3. Tag the commit `v<version>` and push the tag.

The workflow then runs every check again, packs the packages
(`pnpm release:pack`, which fails unless each package is at the version
of the tag and its changelog has an entry for it), publishes each
package that is not on npm yet, the core first, and creates the GitHub
release with the notes of the changelogs. Each step leaves out what is
done already, so a run that failed halfway is run again.

The job that publishes holds no token: npm trusts the workflow itself
([trusted publishing](https://docs.npmjs.com/trusted-publishers)). It
takes the packed files and runs no code of the repository.

### A prerelease

On `next`, `pnpm changeset pre enter next` makes `pnpm release:version`
write `<version>-next.<n>`, and `pnpm changeset pre exit` ends it before
the branch is merged into `main`.

### Set-up, once

- On npm, each package names this repository, the workflow
  `release.yml` and the environment `npm` as its trusted publisher. npm
  sets this in the settings of a package, so a package that npm has never
  seen may need its first version published by hand: check npm's page on
  the day.
- On GitHub, the repository has an environment named `npm`, which only
  tags `v*` may use.
- npm signs where a package was built (its provenance) only for a public
  repository.
