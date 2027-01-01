---
"@lynstack/gom-react": minor
---

The package holds what a coding agent needs to write your app: a skill,
`skills/gom/SKILL.md`, with the rules and every component, and the docs of
the version you have installed, in `dist/docs`. Point your agent's
instructions at the skill: see
[Coding agents](https://lynstack.github.io/gom/teal/docs/start/coding-agents).

With pnpm 12, `pnpm approve` links the skill into the folders your agents
read. Until then an install lists the package as awaiting approval, and
still succeeds.
