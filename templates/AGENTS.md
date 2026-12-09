# <Project name>

<Two sentences: what this is and who uses it.>

<!-- One page, hand-written, read at the start of every session. Keep only what an
     agent cannot get by reading the code. Delete this comment once it is filled in. -->

## Where things live

- `<folder>/`: <what it owns>
- `<folder>/`: <what it owns>. Before changing it, read `<doc>`.

Words we use: "<domain term>" means `<path or name in code>`.

## Check your work

- One test file, in seconds: `<command>`
- Everything, before a commit: `<command>`

## What must hold

- <Invariant or forbidden move>, because <why>. (test: `<path>`, or "untested")

Decisions live in `docs/decisions/`, one short file each: what was decided, why, and the alternative that was rejected. Read the ones your change touches. Add one when you make a call someone could undo by accident. Delete one when it is superseded; git keeps it.

## Hidden coupling

- Change `<X>` and you must also change `<Y>`.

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
