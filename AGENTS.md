# Codument

A small kit that makes a coding agent effective in a repository: a one-page `AGENTS.md`, two independent reviewers, and plain decision docs. `npx codument init` writes it into a project; it is published on npm.

## Where things live

- `templates/AGENTS.md`: the page `init` writes. This is the product.
- `agents/`: the two reviewer prompts `init` copies into `.claude/agents/`. This repo's own `.claude/` is untracked, so after cloning run `npx tsx src/cli.ts init` to get them.
- `src/`: the whole CLI. `init.ts` does the work, `cli.ts` parses arguments.
- `skills/`: optional craft skills. Nothing installs them; people copy the ones they want.
- `tests/`: `node:test` suites run through `tsx`.
- `docs/decisions/`: the calls already made.

Words we use: "the page" means a project's `AGENTS.md`; "the kit" means everything `init` writes.

## Check your work

- One test file, in seconds: `npx tsx --test tests/init.test.ts`
- Everything, before a commit: `npm run lint && npm run typecheck && npm test && npm run build`

## What must hold

- `init` never overwrites an existing file unless `--force` is given, because the page is hand-written by its owner once filled in. (test: `tests/init.test.ts`)
- `init` never writes through a symlink or junction, with or without `--force`, because that lands outside the project or on top of the page itself. (test: `tests/init.test.ts`)
- Nothing the kit ships decides for the model: no gates, approval state, required plan documents or always-on workflow, because that overhead is why the 0.21 workflow was abandoned. (decision 001; untested)
- The template stays one page, because every word of it is read at the start of every session. (test: `tests/init.test.ts`)
- No runtime dependencies. (untested)
- Shipped files never refer to a companion product. (test: `tests/oss-hygiene.test.ts`)

Decisions live in `docs/decisions/`, one short file each: what was decided, why, and the alternative that was rejected. Read the ones your change touches. Add one when you make a call someone could undo by accident. Delete one when it is superseded; git keeps it.

## Hidden coupling

- Change "How to work" in `templates/AGENTS.md` and you must make the same change below; a test compares them.
- Rename a section heading in `templates/AGENTS.md` and you must update both prompts in `agents/`, which cite the headings by name.
- Add a top-level folder that `init` reads and you must also list it under `files` in `package.json`, or the published package breaks while local runs pass.
- Change the version in `package.json` and you must also change it in both places in `package-lock.json`, then add the changelog section.

## How to work

- **Least code.** Understand the change first, then take the first option that fully works: it does not need to exist; the codebase already has it; the language, runtime or an installed dependency already does it; one clear line; otherwise the minimum. Add no abstraction, option or dependency nobody asked for. Never cut validation at a trust boundary, error handling that prevents data loss, security or accessibility.
- **Fix the root.** Before editing a function, find its callers. Fix the shared code once and check the siblings.
- **Prove it.** New logic with a branch, a loop, a parser, money or security leaves a test. Run the checks above before saying it works.
- **Ask rarely.** Stop to ask only when a choice is both hard to undo and unconfirmed. Otherwise state the assumption in one line and carry on.
- **Independent review before commit.** Any change to behaviour, any deletion, and anything touching "What must hold" is reviewed by a fresh agent that has not seen your reasoning. Spawn `adversarial-reviewer` (`.claude/agents/adversarial-reviewer.md`) and hand it the diff, not your conclusions. Fix what it proves and report the rest. Typos, renames and docs-only edits skip this. For work that spans several steps or is hard to undo, write the plan in the chat and have `adversarial-planner` attack it before building.
- **Keep this page true.** When a change moves the map, the checks, an invariant or a coupling, update this page in the same commit. When the user corrects you on something that would happen again, add it under "What must hold" as one line with the reason. Never write docs that describe what code does; the code says that.
- **Keep this page a map.** It is read at the start of every session, so it holds only what every task needs. When a topic outgrows a few lines, or matters in only one area, move it to its own doc beside that code and leave one line here saying when to read it. That doc follows these same rules. Delete a line when a test or lint rule now enforces it, or when what it describes is gone. Prefer turning a rule into a check over keeping it as prose.
- **Report plainly.** Lead with the result, then what the reader must decide. End with what you skipped or did not check.
- **Commits.** One focused conventional commit per change, authored as the user, with no AI co-author trailer.
