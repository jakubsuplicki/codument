# 001: Codument is a kit, not a gate

Decided 2026-12-09.

## Context

Through 0.21 Codument was a change-control layer: a registry mapping every source file to a doc, a drift gate with parsers for seven languages, and a mandatory plan, approve, step, verify, commit loop with recorded approvals and reviews. It loaded roughly 6,000 tokens of rules before every task. Its author stopped using it because the workflow had become overhead instead of help.

Three pieces of evidence pointed the same way:

- [FreeHand](https://github.com/microsoft/FreeHand)'s authors report that a frontier model given a 200-word prompt and no prescribed workflow scored higher at about half the cost of harnesses that plan, gate and remind, and that the order reverses for weaker models.
- [Ponytail](https://github.com/DietrichGebert/ponytail) is one short prompt, backed by a with-and-without benchmark.
- Codument's own plain-versus-integrated comparison (12 runs, September 2026) showed 6 of 6 passes with the workflow against 4 of 6 without, but one of the two plain misses broke the fixture's own protocol and not the application, and no token or time cost was recorded.

## Decision

Codument ships only what an agent cannot get by reading the code, and nothing that decides for the model:

- a one-page `AGENTS.md`: where things live, how to check work, what must hold, hidden coupling, and a few working rules;
- two independent reviewers, for plans and for code, that work from the diff and the written invariants. Independent review and a short plan in the chat (decision 002) are the parts of the old loop kept as rules;
- decisions as plain markdown.

The registry, the drift gate, the language parsers, plan approval, acknowledgments, work state, cost tracking and the benchmarks were deleted.

## Rejected

- **Keep the registry and drift check as a non-blocking report.** They were over a third of the code and existed to keep docs that describe code honest. An agent cannot trust such docs to be fresh and reads the code anyway. A reviewer told to check the page against the diff does the remaining job with nothing to maintain.
- **Build the kit as a "lite" profile beside the old workflow and compare.** The old workflow was already unused, so there was nothing to protect.

## Consequences

- Projects on 0.21 or earlier keep working at their pinned version. Upgrading removes every command they had except `init`.
- The 24 decisions and the feature docs that described the removed machinery are in git history up to the 0.21.0 release commit, `d38a1d5`.
- If the kit is ever used mainly with weaker models, the FreeHand result says more structure may pay off again. Revisit then, with a measurement.
