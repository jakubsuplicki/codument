# Codument

A small kit that makes a coding agent effective in a repository: a one-page `AGENTS.md`, a command for the agent to draft it, two independent reviewers, and plain decision docs. `npx codument init` writes it into a project and `codument update` refreshes the kit's own text there; it is published on npm.

## Where things live

- `templates/AGENTS.md`: the page `init` writes. This is the product.
- `templates/fill-page.md`: the `/fill-page` command `init` writes to `.claude/skills/fill-page/`, which tells an agent how to draft the page.
- `agents/`: the two reviewer prompts `init` copies into `.claude/agents/`. This repo's own `.claude/` is untracked, so after cloning run `npx tsx src/cli.ts init` to get them.
- `src/`: the whole CLI. `init.ts` holds both commands, `cli.ts` parses arguments.
- `skills/`: optional craft skills. Nothing installs them; people copy the ones they want.
- `tests/`: `node:test` suites run through `tsx`.
- `docs/decisions/`: the calls already made.

Words we use: "the page" means a project's `AGENTS.md`; "the kit" means everything `init` writes.

## Check your work

- One test file, in seconds: `npx tsx --test tests/init.test.ts`
- Everything, before a commit: `npm run lint && npm run typecheck && npm test && npm run build`

## What must hold

- `init` never overwrites an existing file unless `--force` is given, because the page is hand-written by its owner once filled in. (test: `tests/init.test.ts`)
- Neither command writes through a symlink or junction, with or without `--force`, because that lands outside the project or on top of the page itself. (test: `tests/init.test.ts`)
- `update` replaces only the kit's own text, the reviewers, `/fill-page` and the "How to work" section, and no other byte of the page, because the rest is the owner's. It keeps no record of what it wrote, so it overwrites the owner's edits to that text. (decision 003; test: `tests/init.test.ts`)
- `update` changes nothing in a project whose page has no "How to work" section, because 0.21 had another command of that name and old hooks may still call it. (test: `tests/init.test.ts`)
- Nothing the kit ships enforces a process: no gates, approval state or plan files. The plan and the review are rules the agent follows in the chat, because enforced workflow is the overhead that got 0.21 abandoned. (decisions 001 and 002; untested)
- The template stays one page, because every word of it is read at the start of every session. (decision 006; test: `tests/init.test.ts`)
- Nothing the kit ships names a model, because its user may be on any model or not on Claude at all. (test: `tests/init.test.ts`)
- No runtime dependencies. (untested)
- Shipped files never refer to a companion product. (test: `tests/oss-hygiene.test.ts`)

Decisions live in `docs/decisions/`, one short file each: what was decided, why, and the alternative that was rejected. Read the ones your change touches. Add one when you make a call someone could undo by accident. Delete one when it is superseded; git keeps it.

## Hidden coupling

- Change "How to work" in `templates/AGENTS.md` and you must make the same change below; a test compares them.
- Rename a section heading in `templates/AGENTS.md` and you must update both prompts in `agents/`, which cite the headings by name, and `templates/fill-page.md`, which a test checks. Never rename "How to work": `update` finds the section by that heading in every project already set up.
- Add a top-level folder that `init` reads and you must also list it under `files` in `package.json`, or the published package breaks while local runs pass.
- Change the version in `package.json` and you must also change it in both places in `package-lock.json`, then add the changelog section.

## How to work

- **Least code.** Understand the change first, then take the first option that fully works: it does not need to exist; the codebase already has it; the language, runtime or an installed dependency already does it; one clear line; otherwise the minimum. Add no abstraction, option or dependency nobody asked for. Never cut validation at a trust boundary, error handling that prevents data loss, security or accessibility.
- **Fix the root.** Reproduce a bug with a failing test before you change the code. Before editing a function, find its callers. Fix the shared code once and check the siblings.
- **Prove it.** New logic with a branch, a loop, a parser, money or security leaves a test. Run the checks above before saying it works.
- **Plan first, ask rarely.** Start a feature with a short plan in the chat: what changes, what must not, how you will prove it. Ask only choices that are the user's or hard to undo, as numbered questions with your recommended answer, and wait for answers; look facts up instead of asking. State every other assumption in one line and carry on. Small fixes skip the plan. Work that spans several steps or is hard to undo goes to `adversarial-planner` before building; its pass is not the user's answer.
- **Independent review.** Before you call the work done, any change to behaviour, any deletion, and anything touching "What must hold" is reviewed by a fresh agent that has not seen your reasoning. Spawn `adversarial-reviewer` (`.claude/agents/adversarial-reviewer.md`) and give it only the user's request, the plan, what in it the user approved and, if you committed, the commit before your work; it reads the diff itself. Fix what it proves, ask the user where it says the choice is theirs, and report the rest. If it cannot run, say so first in your report; never review your own change in its place. Typos, renames and docs-only edits skip this.
- **Keep this page true.** When a change moves the map, the checks, an invariant or a coupling, update this page in the same commit. When the user corrects you on something that would happen again, add it under "What must hold" as one line with the reason. Never write docs that describe what code does; the code says that.
- **Keep this page a map.** It is read every session, so it holds only what every task needs. When a topic outgrows a few lines, or matters in only one area, move it to its own doc beside that code and leave one line here saying when to read it. That doc follows these rules. Delete a line when what it describes is gone. Turn a rule that has no reason into a check and delete it; an invariant stays and names its test.
- **Reply plainly.** First the answer and anything skipped or unchecked, within four lines. Then "Optional": at most three one-line points, or nothing. Last "Your call": questions for the user. Leave the rest out; the user asks if they want it.
- **Commits.** Commit only when the user asks. One focused conventional commit per change, authored as the user, with no AI co-author trailer.
