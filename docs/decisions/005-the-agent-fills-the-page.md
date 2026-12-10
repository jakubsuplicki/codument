# 005: The agent in the project fills in the page

Decided 2026-12-10.

## Context

`init` wrote a template and told the owner to fill it in. The owner asked for the kit to work things out and write them in, so that they only confirm. The CLI is a plain script with no model behind it: it can list folders, but it cannot tell an invariant or a hidden coupling from code. The agent the owner already runs in the project can.

The template's comment already told a filling agent to mark what it inferred (decision 002), but Claude Code strips HTML comments from the page before a session starts. A headless session in a project whose `CLAUDE.md` imports the page saw the page's text and not its comment, so the rule reached only an agent that opened the file.

## Decision

- `init` writes `/fill-page`, an Agent Skills file at `.claude/skills/fill-page/SKILL.md`. The owner runs it in their agent, or points another agent at the file, as with the reviewers. The agent may also start it when the owner asks in plain words to fill in the page.
- It drafts the page from the repository, runs every command before writing it down, and ends each line it inferred with "(inferred)". It lists those by number for the owner to confirm, waits, then drops the marks. Run again, it never changes a line without the mark; it reports stale lines and proposes new ones.
- It is the kit's own text, so `update` replaces it (decision 003).
- This adds a fourth thing to what decision 001 says the kit ships. Like the plan and the review, it is a rule the agent follows, and nothing checks that it ran.

## Rejected

- **A `codument fill` command that launches an agent.** It would tie the kit to one vendor's CLI, which the "names no model" invariant exists to avoid, and run an agent with write access from `npx`.
- **The fill rules in the template's comment.** The template is at its one-page cap and every word of it is read each session, and the comment is stripped at session start anyway.
- **`init` asking the owner questions.** The owner would still be writing the page, which is what they asked not to do.

## Consequences

- An agent can still state a guess as fact without the mark. The numbered list and the reviewer, which treats anything a change adds to the page as a claim to attack, are the checks.
- It runs the project's own commands, so it belongs only in a repository whose tests the owner would run. It is told to run only checks.
- Like a deleted working rule (decision 003), a deleted `/fill-page` comes back on `update`, and an owner's own skill named `fill-page` is overwritten. `.claude/` is often gitignored, so `git diff` may not show it.
- Tried cold, one run each: a small CLI with no docs and two commits, a snapshot of this repository without its page or history, and this repository with its page. All three ran every command they wrote down, left "How to work" alone, committed nothing and listed their guesses by number. The snapshot's draft held 11 of the 13 rules and couplings on the real page. On the filled page no existing line changed and nine new ones were proposed. One run per repository on one model is thin evidence.
