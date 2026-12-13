# Codument

A small kit that makes a coding agent effective in your repository: one page of context it cannot get from the code, a short plan before each feature, and an independent review before the work is called done.

```bash
npx codument init
```

That writes five files and nothing else:

| File | What it is |
| --- | --- |
| `AGENTS.md` | A one-page template. Your agent fills it in and you confirm. |
| `CLAUDE.md` | One line importing `AGENTS.md`, so Claude Code reads it. |
| `.claude/agents/adversarial-reviewer.md` | Reviews a change. A finding only counts as proven if it comes with a failing test. |
| `.claude/agents/adversarial-planner.md` | Attacks a plan before anything is built. |
| `.claude/skills/fill-page/SKILL.md` | `/fill-page`, which has your agent draft the page from the code. |

Existing files are kept. `--force` overwrites them, except through a symlink, which `init` never writes through.

## Filling in the page

Run `/fill-page` in Claude Code. In another agent, ask it to follow `.claude/skills/fill-page/SKILL.md`.

The agent reads the code, the CI config, the docs and the git history, and drafts the page. It runs every command before writing it down, so run it only in a repository whose tests you would run. Every rule or reason it worked out rather than read in the repository ends in "(inferred)", and it finishes with a numbered list of those for you to confirm or correct by number. Once you answer, it drops the marks and deletes the template's comment.

Run it again later and it only proposes: lines that look stale, and new candidates marked "(inferred)". It never changes a line you confirmed.

## Updating

```bash
npx codument@latest update
```

That replaces the kit's own text with the current version's: the two reviewers, `/fill-page` and the "How to work" section of `AGENTS.md`. The rest of your page is left byte for byte. The section runs from its heading to the next `## ` heading or the end of the file, so keep your own text above it or under a heading of its own.

Nothing records what an earlier version wrote, so edits you made to the replaced text are overwritten. Read `git diff` afterwards and put back what you still want.

## The page

Agents are good at reading code and bad at guessing what the code does not say. The page holds only that:

1. **Where things live.** One line per folder or file, saying only what its name does not, plus your domain words mapped to their names in code. A folder that needs more points to its own doc, so the page stays short.
2. **Check your work.** The command for one test file in seconds, and the full check before a commit.
3. **What must hold.** Invariants, forbidden moves, and why, each linked to the test that enforces it. It grows from incidents: when you correct the agent on something that would happen again, the correction goes here as one line with its reason.
4. **Hidden coupling.** "Change X and you must also change Y", for what the compiler will not catch.

It ends with a few working rules: write the least code that fully solves the problem, reproduce a bug with a failing test and then fix it at the root, prove new logic with a test, plan a feature in the chat and ask only the choices that are yours, get an independent review before calling the work done, and commit only when asked.

The plan is a few lines in the chat, not a file. Choices that are yours arrive as numbered questions, each with a recommended answer, so "yes" is usually enough. Nothing records or enforces it.

The page has no word limit. It stays a map by splitting: when a topic outgrows a few lines, or matters in only one area, it moves to its own doc beside that code and the page keeps one line saying when to read it. A line is deleted when the thing it describes is gone. A rule with no reason becomes a check and is deleted; an invariant stays and names its test. The reviewer flags detail piling up on the page.

Decisions go in `docs/decisions/`, one short file each, with the alternative that was rejected. Nothing else is documented, because docs that describe what code does go stale and the agent reads the code anyway.

## The reviewers

Both run in a fresh context and never see the author's reasoning. The reviewer is given your request and the plan, is told what in that plan you approved, reads the diff itself, and holds the change to both. What you did not approve is the author's proposal: a change to existing behaviour that only the plan asked for comes back to you as a question. Both are told that "nothing found" is a correct result and that an ungrounded finding is worse than none.

In Claude Code they are picked up from `.claude/agents/` automatically. In another agent, point it at those two files.

## Optional craft skills

[`skills/`](skills/) holds on-demand skills for backend, frontend, architecture, visual design, motion and code review. Nothing installs them. Copy the folders you want into `.claude/skills/` or `.agents/skills/`.

## Why it is this small

Through 0.21 Codument was a change-control layer: a registry mapping source files to docs, a drift gate, and a mandatory plan, approve, verify loop. It became more overhead than help and was removed. The reasoning and the evidence are in [docs/decisions/001-a-kit-not-a-gate.md](docs/decisions/001-a-kit-not-a-gate.md).

The kit has been tried, not benchmarked. It is built on what other people measured, on what stopped working here, and on cold trial runs in a demo project ([decision 002](docs/decisions/002-plan-in-the-chat.md)).

## Upgrading from 0.21 or earlier

Every command from those versions except `init` is gone, and `update` now means what is described above; it changes nothing in a project still set up for 0.21. In a project that used an earlier version:

- Remove `codument` calls from CI and from git hooks.
- Remove the `PostToolUse` hook that runs `check-docs.js` from `.claude/settings.json`.
- Delete the workflow skills from `.claude/skills/` and `.agents/skills/`: `grill-with-docs`, `plan-with-docs`, `work-step`, `review-work`, `commit-work`, `update-docs`, `establish-charter`, `tdd`, `review-codebase`.
- Delete the old agents from `.claude/agents/`: `code-reviewer.md`, `doc-scanner.md`, `doc-writer.md`.
- Delete `.claude/rules/documentation.md`, `docs/.registry.json`, `docs/.approvals.json`, `.codument-meta.json`, `.codument-review.json` and the `.codument/` folder.
- Run `npx codument init --force` to replace `AGENTS.md`, `CLAUDE.md` and the reviewers and add `/fill-page`. Save anything you wrote in the old `AGENTS.md` first, then run `/fill-page` to draft the new one.

Your feature docs are plain markdown and stay as they are. Keep the decisions and invariants in them; the rest can go.

## License

[Apache-2.0](LICENSE)
