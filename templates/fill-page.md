---
name: fill-page
description: Draft or refresh this project's AGENTS.md from the code, marking every guess for the owner to confirm. Use when the user asks to fill in, draft or refresh AGENTS.md.
---

# Fill in the page

`AGENTS.md` is read at the start of every session, so it holds only what an agent cannot get by reading the code. Draft it from the repository so the owner confirms lines instead of writing them. A guess must never pass as the owner's rule.

If there is no `AGENTS.md`, stop and say to run `npx codument init`.

## Read

- `AGENTS.md` as it stands, including its HTML comment.
- The README, the manifests, the CI config, test and lint config, the scripts CI runs, any docs, and `docs/decisions/`.
- Git history: messages that say fix, revert, never or always are candidate invariants; files that keep changing together are candidate coupling.
- Comments that say must, never, keep in sync or "if you change".

## Fill

- **The title and the two sentences under it:** the project's name, what it is and who uses it.
- **Where things live:** a line only where a name does not say what the folder or file holds, or hides a trap, plus words that mean something specific here.
- **Check your work:** run each command before you write it. Run only checks: tests, lint, type checks, builds. Never run anything that deploys, publishes, migrates or touches shared state; write it down marked "(inferred)" instead, as you would a command you could not run.
- **What must hold:** each line names the test that enforces it, or says "untested".
- **Hidden coupling:** what must change together that the compiler will not catch. Check that both sides exist.

Write "(inferred)" at the end of every line whose rule or reason you worked out rather than read in the repository. A path you checked or a command you ran is a fact. Delete a placeholder line you cannot fill. Leave "How to work" alone and add nothing below it: `codument update` replaces everything from its heading to the end of the file. Keep the page a map: when a topic needs more than a few lines, write one line saying where it belongs instead.

## A page already filled

A line without "(inferred)" is the owner's: never change or delete it. Report the ones that look stale: a path that is gone, a command that fails, a test that no longer exists. Add new candidates marked "(inferred)".

## Ask

End with a numbered list of every "(inferred)" line and what it rests on, so the owner can answer by number, and one line on what you left out. Keep this ending even where the page asks replies to be shaped another way. Wait for the answers. Then drop the mark from each confirmed line, fix or delete each corrected one, and once the whole page is confirmed, delete the template's comment. Commit only if asked.
