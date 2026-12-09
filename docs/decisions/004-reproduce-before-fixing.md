# 004: Reproduce a bug before fixing it

Decided 2026-12-09.

## Context

The kit had been tried only on feature work (decision 002). The rule "Reproduce a bug with a failing test before you change the code" comes from the diagnosing-bugs and tdd skills in [mattpocock/skills](https://github.com/mattpocock/skills). Every word of the page is read in every session, so the rule earns its place only if agents do not already do it.

It was tried on a bug-fix task in the demo project. A one-line regression in a shared parser was reported only as a wrong balance. The two arms differed by this sentence alone, with two headless runs each.

## Decision

- "Fix the root" starts with the sentence. Without it, neither run reproduced the bug before editing the code, and neither saw its new test fail. In both, the reviewer was the one who showed that the test fails on the old code. With it, both runs wrote the test, saw it fail and then fixed the code.
- Every run made the same fix, left a test that fails on the old code and was reviewed. The rule changed the order, so a test proves the bug before the fix rather than after it.
- To stay at 700 words, other lines were tightened without dropping a rule.

## Rejected

- **Leaving it to "Prove it" and the reviewer.** In the runs without the rule, the agent's own claim that its test caught the bug rested on a check only the reviewer had run.

## Consequences

- Four runs is thin evidence. The cause was in the last commit, so diagnosis was easy. Rerun with a harder bug if the rule starts to look like overhead.
- Whether the reviewer should flag a fix that leaves no test is still open.
