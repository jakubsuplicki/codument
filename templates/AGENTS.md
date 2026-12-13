# <Project name>

<Two sentences: what this is and who uses it.>

<!-- One page, read at the start of every session. Keep only what an agent cannot get
     by reading the code. An agent filling this in marks every rule or reason it
     inferred with "(inferred)" and lists them for the owner to confirm. Delete any
     line you cannot fill, and this comment once the owner has confirmed the page. -->

## Where things live

- `<folder or file>`: <only what its name does not tell you>
- `<folder or file>`: <the same>. Before changing it, read `<doc>`.

Words we use: "<domain term>" means `<path or name in code>`.

## Check your work

- One test file, in seconds: `<command>`
- Everything, before a commit: `<command>`

## What must hold

- <Invariant or forbidden move>, because <why>. (test: `<path>`, or "untested")

Decisions live in `docs/decisions/`, one short file each: what was decided, why, and the rejected alternative. Read the ones your change touches. Add one when you make a call someone could undo by accident. Delete one when it is superseded; git keeps it.

## Hidden coupling

- Change `<X>` and you must also change `<Y>`.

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
