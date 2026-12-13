# 002: A feature starts with a plan in the chat

Decided 2026-12-09.

## Context

The kit was tried cold in a small demo project: one session asked only to fill in the page, a second asked for a feature, on Opus 4.5 and again on Opus 5.5. Three failures showed up on both models or survived the stronger one:

- The author made choices that were the user's without asking. Opus 4.5 made four silently. Opus 5.5 bumped a stored file format after the planner had called it the user's choice, and reported it afterwards.
- The reviewer was handed only the diff, so it had nothing to judge missing or extra scope against. When the author wrote a decision file in the same change, the reviewer used it as its yardstick.
- An agent filling in the page wrote its own guesses as the owner's rules.

## Decision

- A feature starts with a short plan in the chat. Choices that are the user's, or hard to undo, are asked as numbered questions with a recommended answer; everything else is a stated assumption. The question format follows the grilling skill in [mattpocock/skills](https://github.com/mattpocock/skills).
- A pass from `adversarial-planner` is not the user's answer.
- The reviewer is given the request and the plan, with what in it the user approved (decision 007), reads the diff itself, and treats anything the diff adds to `AGENTS.md` or `docs/decisions/` as a claim to attack.
- Review happens before the work is reported done, and a commit happens only when the user asks.
- An agent filling in the page marks what it inferred.
- The reviewers name no model and run on whatever the session uses. Through 0.21 both were pinned to Sonnet. In the trial the pinned reviewer skipped the run against the old code twice and proved nothing; on the session's model it ran it and proved a bug with two failing tests. The pin also failed outright on a CLI too old to resolve it, and means nothing outside Claude Code.

## Rejected

- **A plan file or a recorded approval.** That is the 0.21 loop (decision 001). The plan lives in the chat and nothing enforces it.
- **A grilling interview before every change.** Small fixes do not need one. A longer interview can ship later as a skill the user invokes.
- **Pinning the reviewer to a cheaper model.** It saved about $0.60 and two minutes a feature and cost the review its depth.

## Consequences

- The plan is a rule on the page, so it costs words in every session. If it turns into overhead, delete the bullet; nothing else depends on it.
- One trial run per model is thin evidence. Rerun the trial after changing the page or the reviewers.
