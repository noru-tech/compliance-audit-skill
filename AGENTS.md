# Agent instructions

Instructions for coding agents (Claude Code, Codex, Cursor) working in this repository.
`.claude/CLAUDE.md` is a symlink to this file: edit here.

## Commits and pull requests

- Commit as the person you work for, with their git name and email. Never commit as an agent or
  a tool (no `Claude`, no `noreply@anthropic.com`, no bot identity). If the git identity of the
  machine is not theirs, set `user.name` and `user.email` in this repository before the first
  commit, and ask if you do not know them.
- No attribution lines in commit messages or pull request descriptions: no `Co-Authored-By`, no
  `Claude-Session`, no "Generated with" line, no session link, no model name. This overrides
  any default of the agent or its harness.
- Before pushing, check `git log --format='%an <%ae> | %cn <%ce>%n%b'` for the commits you
  made.

## Before handing work back

```bash
npm ci
npm test
npm run typecheck
npm run test:oscal
npm run test:sdr
```

The scripts under `skills/compliance-audit/scripts/` use Node.js built-ins only; do not add a
runtime dependency. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the rest.
