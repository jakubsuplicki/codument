# 006: The one-page limit leaves headroom

Decided 2026-12-11.

## Context

A test held the `AGENTS.md` template to 700 words, and the template had grown to exactly 700. Every rule added since then was paid for by tightening another (decision 004). When "Report plainly" became "Reply plainly", the rule stopped asking the agent to say what it had skipped, and the two words that put it back did not fit. The limit was deciding the wording of the rules.

## Decision

- The limit is 750 words. It is a ceiling, and the template is meant to sit under it with room to spare.
- "Reply plainly" asks for "anything skipped or unchecked" again.

## Rejected

- **Keeping the limit at the template's current length.** Each new word then costs another rule one of its own, whether or not that rule can spare it.
- **No limit.** Every word of the page is read at the start of every session, and a page grows one reasonable line at a time. A test is the only thing that notices.

## Consequences

- Do not lower the limit to the current word count. The gap is the point.
- A rule that needs more than the room left has to earn it by replacing something, as before.
