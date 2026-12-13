# Changelog

All notable changes to Codument are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project aims
to follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) while it
remains pre-1.0.

## [Unreleased]

## [0.22.1] - 2026-12-13

### Changed

- The reviewer is told what in the plan the user approved. It holds a change to
  the request and to that; the rest of the plan is the author's proposal, and a
  change to existing behaviour that only the proposal asked for is reported as
  a finding whose choice is the user's. "How to work" asks the author to say
  what was approved, and to ask the user about such a finding. See
  [docs/decisions/007-an-unapproved-plan-is-the-authors-proposal.md](docs/decisions/007-an-unapproved-plan-is-the-authors-proposal.md).
- "Reply plainly" in "How to work" limits the optional part of a reply to three
  one-line points, or none. It had no limit, and replies grew long below the
  four-line answer.

## [0.22.0] - 2026-12-11

Codument is rewritten as a small kit. The change-control layer became more
overhead than help and is removed; see
[docs/decisions/001-a-kit-not-a-gate.md](docs/decisions/001-a-kit-not-a-gate.md).
This is a breaking release.

### Added

- `/fill-page`, a command `init` writes to `.claude/skills/fill-page/SKILL.md`.
  The owner runs it in their agent, which drafts `AGENTS.md` from the
  repository, marks every rule or reason it inferred, and lists those for the
  owner to confirm. Run again, it proposes and never changes a confirmed line;
  see
  [docs/decisions/005-the-agent-fills-the-page.md](docs/decisions/005-the-agent-fills-the-page.md).
- `codument update` replaces the two reviewers, `/fill-page` and the "How to
  work" section of `AGENTS.md` with the current version's and leaves the rest of the page as it
  is. It overwrites edits made to that text, and changes nothing in a project
  whose page has no such section; see
  [docs/decisions/003-update-overwrites-the-kits-own-text.md](docs/decisions/003-update-overwrites-the-kits-own-text.md).

### Changed

- `codument init` now writes five files: a one-page `AGENTS.md` template, a
  `CLAUDE.md` that imports it, the two independent reviewers and `/fill-page`.
  It keeps existing files unless `--force` is given, never writes through a
  symlink, and no longer installs the workflow skills, rules, hooks or a
  registry.
- The reviewers work from `AGENTS.md` and `docs/decisions/` as they stood before
  the change. The code reviewer is given the request and the agreed plan, reads
  the diff itself, and returns findings as text; a finding is proven only by a
  failing test it wrote.
- The reviewers no longer pin a model; they run on whatever the session uses.
- The page asks for a short plan in the chat before a feature, with the user's
  choices as numbered questions, and for a commit only when the user asks; see
  [docs/decisions/002-plan-in-the-chat.md](docs/decisions/002-plan-in-the-chat.md).
- The page asks for a bug to be reproduced with a failing test before the code
  changes; see
  [docs/decisions/004-reproduce-before-fixing.md](docs/decisions/004-reproduce-before-fixing.md).
- The page asks for replies split by what must be read: the answer and anything
  skipped or unchecked within four lines, then detail under "Optional", then
  questions for the user under "Your call".
- `adversarial-reviewer` checks that the diff did not weaken the checks: a test
  deleted, skipped or stripped of assertions, a new suppression comment, a
  lowered threshold, or a stub left where code should be.
- Both reviewers keep their own report shape where other instructions ask
  replies to be shaped another way, and `/fill-page` keeps its ending where the
  page does.
- A test holds the `AGENTS.md` template to one page, 750 words at most; see
  [docs/decisions/006-one-page-has-headroom.md](docs/decisions/006-one-page-has-headroom.md).
- The craft skills stay in `skills/` and are copied by hand.
- No runtime dependencies.

### Removed

- Every command except `init`: `doctor`, `review`, `verify`, `ack`, `audit`,
  `scan`, `adopt`, the old `update`, `map`, `context`, `steps`, `work`, `watch`,
  `report`, `hooks`, `feed`, `cost`, `emit`, `benchmark`, `demo` and `run`.
- The source-to-doc registry, the drift gate and the language adapters.
- Plan approval, acknowledgments, work state and recorded review artifacts.
- The delivery-loop skills, the documentation rule, the docs templates and the
  library entry point (`import ... from "codument"`).

The README lists what to clean up in a project that used an earlier version.

## [0.21.0] - 2026-10-05

Routine documentation and well-grounded work within one feature now use lighter
review while protected contracts and uncertain changes keep stronger gates. This
release also carries outcome-based approval, batch ownership work and clearer
milestone delivery.

### Added

- Outcome-based approval binds promised behavior, milestones, constraints and
  acceptance evidence independently of file routing. Existing approvals retain
  their original scope unless explicitly renewed.
- Batch ownership context and source materialization preserve every affected
  owner, report missing inputs and identify completed writes after partial failure.
- Unified milestone progress across work status, steps, context and watch keeps
  pending verification, review, commit and saved interruptions visible.
- Optional local workflow timing reports observed action duration separately from
  complete session time and unavailable usage.
- A representative CLI delivery replay exercises outcome approval, discovered
  helpers, integration repair, staged review and committed delivery.
- Four fresh repair attempts compare a released 0.20.1 source-tag build with the
  frozen candidate. Both candidates delivered correct working and staged output
  with verified readiness and no reviewer handoffs. One completed matched pair
  observed one baseline handoff versus zero candidate handoffs; the second
  baseline timed out when the host refused a fresh reviewer. The original
  two-pair criterion remains unmet, and the user approved release on this limited
  evidence. The retained record includes the failure, timing noise and unavailable
  token counts; it establishes no universal speed, quality or token savings.

### Changed

- Harmless ordinary documentation additions need a diff self-review when readable
  snapshots establish that no protected contract changed. Instructions,
  configuration, declared risks and unreadable evidence retain stronger review.
- Precise body-only edits across existing files of one stable nonrisk feature,
  and stable attributable test-only changes, may use recorded focused self-review.
  Public signatures, new sources or exports, deletions, renames, cross-feature
  changes and unknown analysis keep the adversarial floor.
- Review preserves ownership, test attribution and risk from both selected and
  base snapshots. Removing an old oracle cannot erase its required review.
- Plans demonstrate a representative working experience early. Routine failed
  checks are repaired within the approved contract; missing acceptance stays open
  unless the user explicitly changes it.
- Workflow guidance continues through routine review and commit gates after
  approval, preserves explicit pauses and single-step requests, and checks whole
  repository health at plan completion.

### Fixed

- Review-policy changes invalidate incompatible cached pass receipts while older
  artifact formats remain readable. Changed staged content or covering review
  evidence reopens the exact verdict, and reproduced failures continue to block.
- Renamed tests retain stronger review even when the old name no longer matches
  test discovery; removing or changing attribution cannot grant focused review.
- Portable work fixtures use canonical temporary-directory paths without weakening
  checkout containment or delivery assertions.
- Plan scope and approval checks agree across delivery surfaces, including retained
  final-delivery contracts and nested plan paths.
- Repository-local work refuses a child directory inside another checkout instead
  of selecting the enclosing repository's delivery state or installing its hook.

### Upgrading

- Run `codument update` after installing to refresh managed workflow files.
- Existing legacy approvals are not automatically converted to outcome approval;
  adopting that model requires renewed human approval.
- Re-run staged verification and re-record required review evidence for in-flight
  work; review policy and package version are part of the evidence boundary.

## [0.20.1] - 2026-09-25

### Fixed

- Packed releases rebuild and smoke-test the CLI required by the workflow skills.
  Executables retain their build version and refuse mismatched package actions;
  session guidance checks actual capabilities before starting delivery.
- Removed-path checks preserve historical scope inside embedded delivery plans
  while continuing to enforce durable documentation pointers.
- Feature Map validation rejects excluded tests and test patterns before
  materialization, using the registry's source rules.
- Review checks runner availability only for named test reproduction, and reports
  known runner failures accurately. Vitest setup guidance includes its TAP reporter.
- Named tests and explicit plan paths work through project-root aliases, including
  macOS temporary directories, without weakening checkout containment.
- Health audits compare findings with committed inputs, keeping existing debt
  inherited after unrelated edits and detecting newly broken references.

### Changed

- Verified dead-code removal can use one compact approved step with targeted
  evidence and independent implementation review, without duplicate planning or
  progress bookkeeping. No-commit requests retain a pending commit.

## [0.20.0] - 2026-09-14

This release makes docs-backed agent work easier to resume and ties approval,
verification, and review evidence to the changes actually being delivered.

### Added

- Revision-bound plan approval and durable work state, including explicit pause,
  resume, supersession, and verified readiness with a pending commit.
- A staged verification workflow that checks the Git index, includes tests as
  evidence, and preserves the approved contract when completed plans are compacted.
- Portable review evidence for committed changes and a CI gate that requires it.
- Clearer context retrieval, missing-context reporting, grounded plan and review
  checks, and more compact documentation and agent guidance.
- Local Codex usage capture, capture-availability reporting, usage-summary export,
  and explicit repository selection for history audits.
- Twelve matched fixture-agent attempts covering retrieval, approval changes, and
  interrupted work. Results and limitations are included in the benchmark fixtures;
  they do not establish token savings or a general speed improvement.

### Fixed

- Completed final-delivery approvals cannot be reused after a direct Git commit
  bypasses readiness bookkeeping.
- Claude usage history survives resets when replayed activity has missing or
  invalid usage data, including duplicate transcript records.
- Named review tests use the selected staged test, tracked dependencies, and runner
  configuration. Missing generated inputs are reported as unavailable.
- A valid reserved review manifest no longer prevents committed-test reproduction.
- Duplicate test filenames resolve consistently before changed-test attribution.
- The package and lockfile now agree on the release version.

### Upgrading

- Run `codument update` to refresh managed workflow files after installing.
- Re-record review evidence for the new version. CI requires a current portable
  manifest for its selected base and committed changes.
- Usage capture remains local and best effort; unavailable measurements are
  reported explicitly rather than presented as zero usage.

## [0.19.0] - 2026-08-16

The rule is written; the surface is not — plan 49, ADR 021.

0.18.0 made the change-control gate say only what it could prove, and plan 48 gave the
confirm gate a clock the project owns. A 0.18.0 field session then reported something the
rules could not fix: the tool was mostly right and almost unreadable. `doctor` on a repo at
full coverage with zero findings printed 68,420 characters, 96.7% of it repetitions of six
sentences. Behaviour the tool has and prints was written up as *missing* across fourteen
runs, because it printed above the verdict and the reader pipes to `tail -1`. A second
`review --record` silently destroyed the first. `emit review` was run many times into total
silence. None of that is a wrong rule. All of it is a rule nobody could read.

So this release is about surfaces telling the truth about themselves: what the tool
printed, what it recorded, and what its attestations actually mean.

### Added

- **`doctor` notes are grouped, and nothing is dropped.** Notes differing only in the
  subject they name collapse to one line with their subjects listed beneath. The collapse
  is exact, never fuzzy, and it is rendering only — nothing capped, summarised or dropped,
  every file still named, a sentence that never repeats rendered exactly as it always was,
  and `--json` untouched. On the measured shape: 15,199 characters to 5,055, with
  byte-identical file sets either way.
- **The verdict line carries the condition, ranked and bounded.** `| tail -1` is what a
  reader keeps, so a fact reachable only above it is in practice not reachable. The confirm
  condition rides it now — cause and remedy included, not a bare count — beside the ungated
  facts it already carried. Order is fixed rather than arrival, so which condition survives
  the bound is a property of the condition; past the bound the remainder is counted, never
  cut, because all of it is printed above in full.
- **`emit review` says what it recorded.** The record itself, returned by the writer rather
  than rebuilt beside it, marked *self-reported* and deliberately not a success mark: this
  is an agent's claim about its own work, which codument stores and does not check.
- **An attestation says what it was grounded in.** `review --bundle` stamps its own content;
  `--record` records the stamp it answers, or records explicitly that there was none. A
  review without one still clears the gate and says so — refusing would dead-end the first
  review of any diff and would be walked past by anyone willing to omit a field.
- **Runner availability is asked of the runner in play.** It was only ever asked of the
  built-in default, leaving the project that declared its own runner — the one most likely
  to have got it wrong — with no signal at all. A declared runner is resolved against the
  project's bin directory and PATH, never executed.
- **A new file the source spec cannot see, beside an entry's own sources, is named.** The
  one class neither `unmapped` nor governance could reach. One line per entry with its files
  beneath; only new files, only spec-invisible extensions, only where the entry declares no
  covering name. Reported, never gated — proximity is an inference (020).
- **A doc's test pin that points at nothing is named.** The standard asks every invariant to
  link its test, which makes the link a claim; nothing checked it. Structural: only a pin
  inside the standard's own marker counts. Never gates, because resolution asks the two
  directories the runner searches, so an unresolved pin is as much a fact about the
  toolchain as about the doc.
- **Dead acknowledgments are named where the loop looks.** `ack --list` showed the pile and
  the loop runs neither it nor `--prune`; a field session ended with 44 of 80 dead and
  nothing that would ever say so. `doctor` names them as info notes — never a warning, since
  a dead ack's subject file is by construction in the change set — and `doctor --fix` sweeps
  them. `review` and bare `doctor` stay pure.

### Changed

- **An attestation is identified by what it attests** (ADR 021). The stored review file was
  named after the diff fingerprint alone, so a second review of one change set overwrote the
  first — and what went missing was ten *checked invariants*, not ten findings. The name is
  now a digest of the whole attestation. Two genuine reviews of one change set are two files
  that both stand, and the gate enforces **every** covering artifact rather than the first it
  finds: an arbitrary pick is a verdict, and it is the lenient one.
- **The review fingerprint binds the oracle** (ADR 021). It bound the sources and the tests
  the findings named, and said nothing about what the reviewer was told to attack — so the
  documented contract and the must-not-break list could be rewritten under a recorded review.
  A rewritten invariant now reopens the gate exactly as a rewritten source does. It is a
  separate component and never joins the real-change set, which also counts the change's
  size: folding docs in would make every loop-compliant edit two real changes and retire the
  trivial fast-path.

### Fixed

- The review suite was green under `npm test` and red under the confirm gate on the same
  tree: a third of its CLI spawns pinned `NO_COLOR` and the rest inherited the terminal's, so
  under a colouring one, four tests went red and the gate read four confirmed findings —
  codument reporting bugs in codument that did not exist.
- Two Windows portability defects in the suite: the only test covering "git ran and failed"
  never entered that branch (a shell-script shim on a colon-joined PATH, which Windows
  resolves through neither), and two subdirectory-refusal tests compared git's own
  forward-slash toplevel against a native-separator path.

### Upgrading

- **Every review artifact recorded before this release reopens once.** Their fingerprints
  were computed without the oracle component, so an in-flight review must be re-recorded.
  Fail-closed and correct — those reviews genuinely did not bind what they were handed.
- **Re-recording over an unchanged change set no longer replaces the earlier artifact.** Both
  stand and both are enforced until the earlier file is removed. That is the price of never
  destroying an attestation silently; the window is narrow, because any fix to a reviewed
  source or named test retires the old artifact on its own.
- Reviews recorded without a `bundleStamp` still clear the gate. They are reported on the
  verdict line, with the route that fills the gap.

---

### Also in this release — the confirm gate owns its own clock (plan 48)

0.18.0 taught the change-control gate that a block must be provable and a route is offered

only where it can work. The **confirm gate** — the half of the adversarial review gate that

adjudicates a finding by running the test it names — had learned neither.



Its budget was a hardcoded 120 seconds that no caller passed and no surface exposed.

Codument's own largest test file takes about 165, so a finding naming it could never be

adjudicated: the tool could not review itself with the gate it ships, and the only way to

change the number was to edit codument. When the clock expired, the gate reported it as

*"the runner produced no test evidence"* and sent the reader to fix their test command —

which had been correct, present and running the whole time. Codument ran out of patience

and filed it as a defect in the project.



### Added



- **The gate's clock is the project's to set.** `testTimeoutSeconds` in

  `.codument-meta.json`, or `--test-timeout <seconds>` for one run, on both

  `review --require-review` and `doctor --verify-invariants`. Same precedence as

  `testCommand` and the same loud-refusal discipline: anything that is not a positive

  number of seconds, or is over a day (the milliseconds slip), falls back to the default

  and says so. The unit is in the key name for the same reason — a millisecond value read

  as seconds expires instantly and turns every finding advisory, which is a silently green

  gate.



### Changed



- **The default budget is 300s, up from 120.** A measurement plus headroom, not a round

  number: roughly double this repository's own slowest test file, because a tool whose gate

  cannot adjudicate a finding naming its own largest suite cannot gate itself, and a budget

  sized to an idle machine expires on a loaded one — as a silent advisory.

- **A timeout is named as itself and routed to the clock.** It is now a typed cause on the

  run result, counted apart from a toolchain gap on both surfaces, and reported with the

  budget that expired rather than as `spawnSync C:\WINDOWS\system32\cmd.exe ETIMEDOUT`. Each

  cause carries its own remedy and only the remedies that apply are offered — a run that hit

  both a broken runner and the clock says both and offers both; a run that hit one offers

  one.

- **A timeout that already proved red is judged red.** Where the child had reported a

  failing test before the kill, the reproduction is on the wire and the finding blocks

  instead of being downgraded. One-directional by construction: a timeout can become a

  block, never a pass. It is the same TAP-evidence rule the completed-run path always used,

  applied to a run that was interrupted — so a cut-off file behaves as the finished file

  would have. **A repo whose leaky invariant test also fails will see `doctor --strict` go

  red on this release with no edit of its own; that block is provable, which is the point.**



### Fixed



- A sub-millisecond declared budget rounded to `timeoutMs: 0`, which `spawnSync` reads as

  *no* timeout — the silent always-green arriving through the arithmetic rather than the

  guard meant to prevent it. Clamped to a floor of 1ms.

- `defaultCommandAvailable`'s fallback test shadowed `npx` with a `#!/bin/sh` file and a

  colon-joined PATH, neither of which Windows can use, so the real `npx` answered and the

  assertion quietly became a question about the developer's machine. It was invisible until

  now because the runner timed out before ever reaching a verdict.



### Known boundaries



- On Windows a timed-out child is orphaned: Node kills `cmd.exe` and the test process it

  started runs on, one survivor per timeout. Measured, not assumed. Reaping the tree needs

  an asynchronous spawn holding a job object, which would trade the runner's synchronous

  purity for a symptom a settable budget makes rare. POSIX has no shell in the path and so

  no orphan.

## [0.18.0] - 2026-08-14

A block must be provable — plan 47, ADR 020.

Three field reports in a row put the same subsystem in their worst finding, and the
design error behind all of them states in one line: **the gate charged the same toll
whether or not it could see.** An agent cannot be made to exercise judgment by blocking
its path — only to produce whatever artifact clears the block. Where that artifact is
checkable (a doc changed, a file mapped) the compliance is real work. Where it is a
signature over "no contract changed", the compliance is the cheapest string that parses.
The field ledger is 72 acknowledgments, 38 already dead, twelve of them the same cosmetic
sentence pasted across one visual tweak — and the reporter's own accounting says the
treadmill produced two doc edits written to make the gate green rather than for a reader.

So the gate now blocks only where the triggering event is structurally contract-grade AND
the demanded fix is checkable. Everything else is reported — on the verdict line, where a
reader who pipes still sees it — and never blocks. Roughly 50 of those 72 entries were
tolls on wakes this release deletes. What survives is rare enough to be real: an added or
removed export, a governed tree decaying, a change to a file the project itself declared
dangerous. Each one an event the parser proved; each signature over content the command
shows you first.

The honest cost, named where it can be weighed: a body-only change that silently alters
documented behaviour no longer blocks. The co-movement telemetry keeps measuring exactly
that class, so if doc rot rises the data says so and a reversal is informed rather than
faith.

Two things behind the change rather than in it. Every routing surface now renders from
**one condition→remedy catalog** — six consecutive releases shipped a capability and left
some surface pointing elsewhere, because two hand-written sentences about one condition
are not a copy but two claims that can disagree. And the conformance battery was
**inverted**: it used to judge the routes the tool printed, while every new field failure
was a route it never printed. It now walks the catalog and fails when a condition has no
routed remedy. A **field-shaped fixture** — CRLF, no `src/`, default-export screens,
locale JSON, a risk-tagged rules file — replays the field session's three gate episodes
and pins their cost at one acknowledgment where that session paid five.

### Added

- **A condition→remedy catalog** every routing surface renders from, holding for each
  condition whether it gates, what clears it, and which acknowledgment grains reach it —
  a set rather than a flag, because the honest answer is routinely mixed. An added export
  refuses the per-symbol grain and accepts the file grain; a symbol under a concept
  umbrella is woken whole so only the file grain settles it. Modelling that as one boolean
  is how "no ack applies" and "no per-symbol ack applies" became the same sentence meaning
  different things in different files.
- **A field-shaped fixture repository** with the properties this project does not have,
  replaying the field session's three gate episodes end to end. It found a defect on its
  first run: `ack` refused a body-only move on a contested component with an *ownership*
  demand — a registry edit to settle a wake that no longer happens.
- **A migration note on upgrade** naming what an upgrade leaves behind: the sweep for dead
  records, the mechanical registry cleanup, and the one block that got quieter, so a repo
  moving to this release is not left to discover the change by its absence.
- **`doctor --fix` clears out-of-scope source claims** where the *project's own*
  declarations contradict them — git's ignore set, the project's `exclude` block. It never
  clears one on a codument heuristic: acting on a guess would write the corruption the
  command exists to detect.

### Changed

- **A body-only move is reported and never gates.** The largest wake volume, the entire
  per-edit re-signing treadmill, and the class whose acknowledgments degrade into slugs.
  It is still named, still attributed, still counted on the verdict line and in the ledger.
- **An edit confined to a file's non-exported top-level code no longer gates.** Every
  precise adapter but Python emits its whole-file residual with no signature to compare,
  and what lands there is by definition what did not anchor as an export — imports, side
  effects, unreferenced private declarations, C# top-level statements, Go `init`, Rust
  item-position macros and inline `mod`, SFC custom blocks. Nothing about such a move can
  be proven contract-grade, so under ADR 020 it is reported in the drift tally rather than
  blocked, and a concept umbrella over the file no longer wakes on it. It is deliberately
  absent from the verdict line's body-only COUNT: that number must be one a reader can
  account for, and no symbol in the diff would account for the residual.
- **A file no adapter can read gates only where its owner declared a `risk`.** Nothing in
  such a file can be read, so the only artifact a block could demand is a signature over
  content nobody looked at. A risk tag is the project saying the opposite out loud, and
  that declaration turns the block on — one registry line, chosen by the people who know
  what the file does. Its **deletion** still gates unconditionally: the file is gone, which
  needs no reading to prove. The downgrade is never silent — every demoted file is named,
  with the line that reverses it.
- **`doctor --strict` fails only on findings this change produced.** Failing on inherited
  debt it labels "nothing here gates anything" made the exit code meaningless; a green is
  now achievable, and therefore required.
- **`ack` answers "can I sign this move" before "who owns it".** On a contested file a
  body-only move used to be refused with the ownership demand — real work, to settle a
  wake that is no longer raised, and one no other surface reported.

### Fixed

- **A CRLF checkout is measured exactly as an LF one.** Every heading in every doc was
  invisible to the bloat lint on a Windows checkout: the heading pattern anchors on `$`
  and `.` never matches a carriage return, so whole documents read as one untitled section
  and the field's 105 doctor findings included 55 fabricated ones.
- **`watch` reads the whole change when asking whether a test came with it.** The
  exclusion spec had already removed every test from the bucket it consulted, so the
  aggravator had held the answer in scope and never looked — "no test yet" on every change
  that carried one.
- **The HTML report offers a command that runs.** It printed `codument ack <path>` with no
  `--reason`, which the CLI refuses. It was the only surface never checked, which is what
  made it the one broken longest.

### Removed

- **`--standing` (ADR 019, shipped in 0.17.0)** is refused with its reason. Body moves no
  longer gate, so there is nothing left for a standing vouch to stand over. Existing
  records still parse, `ack --list` labels them obsolete, and `ack --prune` sweeps them.
  Three days old is not a reason to keep a dead limb.
- **The per-symbol acknowledgment**, wherever an adapter reports a signature. Such a move
  is either a signature move — which no ack of any grain has ever cleared — or provably
  body-only, which no longer blocks. It survives only for the block-grained adapters that
  report no signature at all, where nothing can prove the move stayed inside the
  implementation.
- **The release guide's accepted-baseline ritual**, which existed only because a green
  `doctor --strict` was unreachable.


## [0.17.0] - 2026-08-11

Say what you actually did — plan 46.

Two more field reports on 0.16.0: a session building a collections feature in the same
Expo app, and eight live probes on a throwaway clone of it. One theme runs through every
finding. **The tool knew more than it said, or claimed more than it did.**

The worst case is the one that shipped a signature over a security regression. A rules
file no adapter can read was changed in two places — a comment, and one token that made
every user's private collections world-readable — and acknowledged with a reason naming
only the comment. The reason was true. A file-grain acknowledgment on a file with no
symbols to enumerate printed a hash transition and nothing else, so the signer was
blindest at exactly the grain where the tool is least able to judge, and the gate went
clean, exit 0, signed. Every word of it accurate. An acknowledgment now names what it
covers at every grain: the exports it swept where an adapter reads them, the changed
lines where none can, before the signature is taken and in the record afterwards.

**Two of the round-2 findings were false, and one mechanism explains both.** The reporter
piped nearly every invocation because the output exceeded their budget, and `| tail -1`
delivers the verdict and destroys everything above it. So behaviour the tool has and
prints — inherited registry rot — was written up as missing across roughly fourteen runs,
and a version-skew notice printed on every invocation went unseen for five hours. Every
condition that changes what a reader does next now rides the verdict line itself.

The same overstatement ran through the review gate. Its default runner resolves
local-only and was unavailable in the field repo, so every adversarial finding across
five delivery steps was recorded advisory and **not one had its test re-run** — while the
gate printed `✓ Adversarial review covers this diff` each time. Twelve real bugs were
fixed that session because the author fixed them, not because anything held.

Behind all of it is a missing invariant class rather than a run of bad luck. Six
consecutive releases fixed the same defect in a different surface, because each printed
route's promise lived in whichever test its author happened to write. This release opens
with a **surfaces conformance battery** — the guidance-to-outcome contract as a
mutation-proven fixture table, the sibling `adapter-conformance` has had since plan 18 —
and it found a live defect on its first run: `review` offered an acknowledgment over a
deletion that `ack` refuses by name, leaving the gate exactly as red as the command
printed to clear it.

### Added

- **A standing acknowledgment** (`codument ack <path> --standing`, ADR 019) binds a
  file-grain judgment to the owning doc's claims instead of the file's bytes, so it
  survives later content changes and dies when that doc moves. One locale namespace was
  signed for four times in one session with four near-identical reasons, three already
  dead in a list where 29 of 55 were: the judgment being re-made is true until the doc's
  claims move, not until the file's bytes move. It answers to the owning set as the
  registry reads it *now*, so a second feature claiming the file ends it. File grain
  only — a symbol's contract is decided by its own signature, and a tree's decay when a
  member appears is the guard ADR 018 rests on.
- **A surfaces conformance battery** asks every route the tool prints the same questions
  at once: it is pasteable, it is offered only where an acknowledgment can reach the
  finding, and run verbatim it clears what it sat under. Proven to bite against a seeded
  surface that lies, with a scenario that fires no finding counted as a violation rather
  than a vacuous pass.
- **`codument doctor --fix`** clears the findings that need no judgment — a registry
  entry naming a path that is not on disk, a declared tree matching nothing — and names
  every finding it deliberately left. It only ever removes a claim, never adds or
  re-points one and never touches a doc, so a wrong guess cannot write corruption into
  the control plane every other answer derives from.
- **A doc naming a source path this change removed is a blocking finding**, held to the
  registry pointer's standard since plan 44. A rename that correctly re-pointed the entry
  went green with the owning doc's Key files layer still sending its next reader to a
  path that is not there. Scoped to the docs the registry names — never a plan or an ADR,
  which record decisions and should not be rewritten because a file later moved.
- **`doctor` names a manifest or lockfile claimed as an owned source.** Ownership means a
  wake, and a `bun.lock` line woke an ADR about deferring native voice modules while a
  `package.json` line woke a getting-started page. Named as the ownership error it is,
  never rewritten: moving a source between `primary_sources` and `related_sources`
  changes what wakes, which is the user's call.

### Changed

- **`--require-review` no longer claims to cover a diff it adjudicated nothing in.** A
  run with a reproduction the gate could not perform says it is *on record for* the diff,
  names how many of how many went unchecked, and repeats that on the verdict line. A
  finding that named no test is a judgment call and is deliberately not counted — the
  gate has always kept those advisory, and warning about them would put the line on
  nearly every honest review.
- **The verdict line carries every ungated condition that changes what the reader does
  next**: inherited registry rot, a scaffold behind the installed version, and a review
  that reproduced none of its own findings. Nothing about gating moved; `clean` still
  names the gate's own result.
- **A file gated at coarse grain says so, once.** The downgrade was always correct —
  registration widens the gate's scope, never its judgment — and always silent, so the
  reader inferred it from the per-symbol route that was missing. A reader who believes
  the gate looked inside a rules file is reading a much stronger claim than the one made.
- **`doctor` separates what this change produced from what the repo arrived with.**
  Seventy findings on a maintained repo is upgrade debt, not calibration: every lint
  added since a project adopted retroactively finds old violations. The split is derived
  from the working-tree change set, never a baseline file, and is attributed by file
  rather than by feature so the short list can be trusted. Outside a repository it is
  absent rather than empty.
- **The workflow routes ownership questions through `codument context --file <path>
  --owner`.** Roughly a dozen instructions answered the loop's most frequent question by
  a flat read of `docs/.registry.json` — 72KB in the field repo to learn four lines —
  while the one-line command appeared almost nowhere. The expensive door was the
  documented one.

### Fixed

- `review` no longer offers a file-grain acknowledgment over a stale doc whose source
  this change removed, in the finding or in the `--strict` epilogue. `ack` has refused a
  deletion by name from the start, so the command printed to clear the gate was one the
  tool was always going to refuse. Found by the new battery on its first run.
- `ack --list --json` carries the lines a file vouch covered. They were written to the
  record and dropped on read, so the file held the disclosure while every surface that
  reads one showed nothing.
- A literal NUL byte no longer reaches a source file through an editing round trip; the
  line-difference helper both disclosure surfaces need lives at the two-ref seam, so a
  signature and the review that leans on it cannot describe one change two ways.

## [0.16.0] - 2026-08-09

The second field report, answered — plans 42 through 45.

The same Expo app was interrogated again after 0.15.0 shipped, and this time the
answer went somewhere the first report never reached. Asked which prose it had
written mainly to make the gate go green, the agent named a type union it had been
maintaining **by hand, verbatim, inside a code fence** in a concept doc: a symbol
mirror the documentation standard forbids writing, kept fresh because the gate went
red and no acknowledgment was available. The tool was compelling in one surface
exactly the rot it forbids in another, and the lint that names that smell could not
see it, because all three prose heuristics skip fenced content by design.

That is this release's theme, and it runs wider than one fence. **Where the gate was
noise, it was not the timing that was wrong — it was the price.** Every red the
field session hit was genuine drift; what it asked for in return was a hand edit to
a doc that had nothing durable in it. So the payload changed. A fence that
reproduces a declaration is judged. A stale doc offers the route that actually
clears it, per doc rather than per file. A signature move names the registry escape
instead of leaving prose as the only exit. And every acknowledgment command the tool
prints is quoted, because for its whole history every per-symbol one was a shell
syntax error the reader silently repaired.

The larger half is **what a registration costs**. Six language packs — 120 files,
about 5,400 user-visible strings — landed under the gate reporting as `60 other`,
exit 0. Nothing claimed them, because claiming them meant typing 380 paths by hand,
and answering for a correction pass across them meant 27 signatures. A registry entry
can now govern a tree, it wakes once with a count, and one acknowledgment answers for
it — judged whole, so a single file moving or a new language appearing spends it
(ADR 018).

The tail is codument failing rules codument enforces. It left litter it would call
generated leakage, it never checked the compaction its own standard is most explicit
about, it accepted a Decisions layer it tells authors not to write, and it priced the
loop's most frequent question — which doc owns this file — at a full context pack,
which is how that lookup turns into a guess.

Finally, three surfaces that disagreed with each other: a changed-file headline that
did not add up, plan discovery that could not see the directory the gate reads, and a
registry naming files that do not exist which only `doctor` ever knew about.

Seven of the defects in this release came from attacking the work rather than from the
report — including a literal NUL byte that made the acknowledgment module unreviewable
to git, an analyzer that had never learned a source can be a pattern, and a heading
match that had never worked on a Windows checkout, so an altitude lint was firing on
docs *because* they complied.

### Added

- `doctor` reports a fourth altitude smell, `fenced-mirror`: a code fence in a
  registered doc that reproduces the declaration of a symbol that entry owns. It
  requires a declaration site, so a fence that calls the symbol, shows CLI output,
  or declares a name from elsewhere stays silent. Info-only in the Notes channel
  like its three siblings — no exit code moves, and its false-fire rate can be
  soaked before anyone argues for promotion.
- `doctor` discloses how many registry entries are still `needs-review` scaffolds,
  but only once the tree has moved past the scan that wrote them — measured against
  that scan's own recorded file count, never a clock, so a fresh scan's output is
  unchanged to the byte. The exemption that keeps a first run from opening at 0%
  reasons about "seconds old" and was implemented as "forever": a field registry
  sat outside every ratio for four months, reading as in-flight.
- `commit-work` runs `codument doctor --strict` once, when a plan's last step
  lands. It reports; it does not gate. A field session made 37 review-family calls
  across five commits without ever learning its own health surface stood at 140
  findings, one of them on a doc that session had just edited.

### Changed

- Whether to offer the file-grain acknowledgment under a stale doc is now decided
  per doc rather than per file. One answer for the whole file was wrong in both
  directions at once: it withheld the route from a concept umbrella whose wake a
  file ack genuinely clears, leaving that doc with no resolution at all, and it
  printed the route under the feature whose own moved symbol refuses it — the
  command a field agent pasted twice and was warned about both times.
- The blocking summary no longer offers an acknowledgment when every stale doc is
  driven by a signature move, which no ack of any grain clears. The doc-update
  route, which had shared that sentence, now survives on its own.
- A signature-move denial names the registry escape beside the doc update wherever
  another entry also claims the file. The denial was correct and it was the whole
  message, so prose was the only exit a reader could see — and where the doc's
  contract does not turn on the symbol, that prose is the mirror edit.
- What `ack` prints about symbols its file grain could not reach are now commands
  carrying the real anchor, sitting with the symbol each resolves. It printed a
  shape to assemble, dim and last under a warning, and a field agent read past it
  in one step and only obeyed it in the next. It also leads with the fact that the
  acknowledgment just written stands, rather than reading as a failure of a command
  that did exactly what it was asked.
- Every printed `codument ack` command is quoted where a shell would otherwise
  choke. Descriptors are not shell-safe: `foo().` bare is a bash syntax error and
  `<module>` is a redirection, so every per-symbol acknowledgment this tool has ever
  printed was one the reader had to repair before it would run.
- `LintFindingId` is derived from the finding-order array rather than written beside
  it. The two had to agree and nothing made them: the guard was a compile-time trick
  in a test file that the project's typecheck never sees, and three ids had already
  slipped past it.

### Surfaces that disagreed with each other

Three places where the tool knew something and did not say it, or where two of its own
surfaces answered the same question differently.

- `review`'s changed-file headline **adds up**. The total counted every changed path
  while every bucket beside it filtered out what the exclusion spec drops, so editing
  a test file — the most ordinary thing a step does — printed `8 changed file(s): 7
  source, 0 docs`. Excluded paths are now a named bucket; deletions stay counted once,
  in their own.
- `codument steps` and `codument map materialize` find a plan under `docs/plans`.
  The gate's approved-plan scope detection has always read that directory, while plan
  discovery read only `docs/features` and `docs/concepts` — so on a repository that
  keeps plans in `docs/plans`, `review` reported the plan's scope in its headline
  while both other commands refused with "no approved plan" on the line before, from
  instructions the documented workflow gives. No directory takes precedence; an
  overlap surfaces as the ambiguity it already was.
- `review` **reports** a registry entry naming a path that is not on disk. `doctor`
  has always called it `missing-source`; the surface the loop runs every step said
  nothing, and every ownership answer, context pack and adversary grounding is derived
  from that registry. Advisory and never a strict input — this is state the change did
  not create, and a gate that fails on inherited state is one people learn to bypass.
  A path the change itself removed already gates and is not reported twice.

### Governing a tree

The second half of that report, and the largest ungoverned surface it produced. Six
language packs — 120 files, about 5,400 user-visible strings — landed under the gate
reporting as `60 other`, exit 0. Nothing claimed them, because claiming them meant
typing 380 paths into `docs/.registry.json` by hand. Registration is governance
(ADR 017); a grain that only registers one file at a time made governance
unaffordable exactly where the file count is highest and the per-file judgement is
lowest. See ADR 018.

- A `primary_sources` entry may name a **tree**: a glob, or a directory written with
  a trailing slash. It resolves through the same globber the exclusion spec and a
  plan's Feature Map already use, so what a pattern matches has one answer
  everywhere. The exclusion spec still wins: a pattern aimed into an excluded tree,
  one restating a spec glob, and one written in `related_sources` (where nothing
  would ever resolve it) are refused at authoring, by name. Whether a pattern matches
  anything is `doctor`'s question, since it is the surface that holds the file list.
- A governed tree wakes its doc **once**, named as the tree with a count of what
  moved inside it. The machine view keeps every path; a section that always prints
  120 lines is one readers learn to skip.
- `codument ack <pattern>` answers for the whole tree in one line. The record names
  every path it vouched for with that path's transition, and stands only while that
  set is unchanged: one file moving spends it, a file *appearing* under the pattern
  spends it, and a file leaving the change spends it too. Only a tree some entry
  DECLARES is ackable — the width is earned by a committed registration, never by
  the glob typed at the prompt. The count is stated as it writes, in `ack --list`,
  in the audit card, and in the event log.
- `map materialize` refuses a file a declared tree already governs and names the
  entry. Registering the tree is what makes the per-file line unnecessary; writing
  it back would grow those lines again one routine call at a time.
- `doctor` reads a pattern as a registration rather than as a vanished path. It
  never had: a correctly-registered tree scored 0% ownership and produced a finding
  per file, all of them false. Two lints replace the question a path check cannot
  ask — `unmatched-pattern` (a declared tree that names nothing governs nothing) and
  `shadowed-source` (a path an entry's own tree already covers). A pattern still
  does not change what the ownership ratio counts: it resolves against the same
  discovered source set, so a locale tree governs the gate and never the score.

### Holding the tool to its own standard

Four places where codument applied a rule outward and not inward.

- **`codument update` leaves the repository as clean as it found it.** The merge
  decision called an upgrade "both sides changed" whenever neither matched the hash
  recorded at install — including the case where upstream and local had *converged*,
  so the file was backed up and then overwritten with content identical to what was
  already there. One upgrade during this release left 21 untracked `.backup` files
  and not one tracked modification; nothing gitignores them and nothing sweeps them.
  A genuine local divergence is still preserved, unchanged.
- **`doctor` checks the compaction the standard mandates.** A registered doc whose
  delivery checklist is fully complete still carrying its scaffolding is named. The
  rule — when the last step lands, the Delivery Plan block compacts out and surviving
  decisions move to Decisions or an ADR — is the one the standard states most
  plainly, and nothing read it: this repository obeyed it only because it was done by
  hand, every time. The finding names the doc and compacts nothing, because deciding
  what survives is the judgement compaction *is*.
- **A `## Decisions` layer that cites nothing is named**, info-only. The standard says
  that layer is pointers — the durable why, referenced, never restated — and a bullet
  asserting a conclusion with no link, ADR, or test behind it records reasoning nobody
  can re-derive or contest, which is how a wrong recorded decision outlives two
  attempts to fix what it was wrong about. Judged per layer rather than per bullet: a
  small decision legitimately has no ADR. Alongside it, a fix worth its own line —
  **section awareness had never worked on a CRLF checkout.** A carriage return
  terminates a line in JavaScript, so every heading read as not-a-heading and every
  doc was scored as one undifferentiated block. That silently disabled the exemptions
  the calibration depends on, and `path-enumeration` was firing on Key files sections
  *because* they comply. A heuristic that fires on compliance is worse than one that
  misses, and it was invisible because each finding still read as plausible.
- **`codument context --file <path> --owner` answers ownership in a line.** Before
  editing a file an agent needs one fact — which doc owns it — and that answer only
  existed inside a full pack of orientation and invariants, expensive enough that the
  cheap habit is to skip the lookup and guess. It names every candidate for a shared
  file rather than picking one, and reports an unowned file at exit zero, so it is
  safe in a hook. Behind it, ownership now resolves through the shared source matcher:
  a file a registered tree governs was previously reported as owned by nobody.

## [0.15.0] - 2026-08-08

The dogfood release. An Expo app was built end to end under the gate by an agent
that had never seen codument, and its field report is what this release answers —
six plans (36–41) drawn from one session's transcript, registry pastes, ack list
and four live probes.

What that session found was not a design that failed. Every wake, every ack rule,
every ownership decision behaved exactly as its ADR says. What failed was the gate
telling the truth about itself at the two moments it matters most: **when it stays
green**, and **when it goes red and the reader needs a way out.**

Three false greens are closed. A registered file no adapter can judge — a locale
pack, a content file, registered config — could be rewritten to say something
entirely different and pass `--strict`; deleting one passed with no line at all. A
`git mv` on a registered source presented as a bare add, so re-registering the new
path left a permanent ghost in `primary_sources` that nothing reaped. And `review`
would sign off `clean` over findings it had just listed whenever `--strict` was
absent — the exact `| tail -1` misread the verdict line was added to prevent.

The red path is the other half, and it cost that session more. A one-line edit to a
file three features claimed woke three docs, no acknowledgment could clear any of
them, and the exit taken was prose written into five docs — the mirror edit the
whole ack protocol exists to prevent. The two registry edits that end it existed
the entire time; they printed as an advisory below the blocking line, and one
session read past them twenty-five times. Placement was the defect. Every
resolution now renders inside the finding it resolves, is computed from what would
actually clear that finding, and `ack` refuses to record one that reaches nothing
instead of printing a green checkmark over a red gate.

Around those: the charter gate stops interviewing a shipping app through decisions
its code settled months ago; a step that fans out over a list is caught before
approval rather than after thirty-five agents; `ack --prune` sweeps what
auto-invalidation leaves behind; and the emitted contract names the launcher
symptom that cost that session its acknowledgment route for an entire run.

Both plans reviewed adversarially after shipping were reopened over what the review
found — 41 for ten confirmed findings, 36 for three. That is the record as it
happened, and it is in the plan docs.

### Changed
- **A registration is now a claim of governance (ADR 017).** A file a feature or
  concept owns in `primary_sources` that no adapter can judge — a locale pack,
  registered config, a content file — is gated at whole-file grain: a content
  change or a deletion wakes its owning docs, and a doc update or a file-grain
  ack (`codument ack <path>`) clears it. Previously such a file was info-only,
  so **rewriting a registered contract file to say something entirely different
  passed `review --strict` green, and deleting one passed with no line at all** —
  a false green on precisely the files someone took the trouble to declare
  load-bearing. Found by a field probe on an app whose whole user-visible string
  surface was twenty registered locale packs.

  Two things deliberately did NOT change: `related_sources` still never wakes
  (it claims impact, not ownership), and the exclusion spec still overrides the
  registry. Both keep the info-only surface, now rendered apart — an excluded
  registration is two declarations contradicting each other, an impact-only one
  is working as designed.

  **If you registered non-source files expecting a purely informational notice,
  they now gate.** Either is one line to change: move the path to
  `related_sources` to keep it impact-only, or declare it in the `exclude` block
  of `.codument-meta.json` to drop it from scope entirely.
- `review`'s headline counts name governed changes instead of folding them into
  "other", governed deletions are listed beside deleted sources, and the review
  bundle carries the governed set so a file that can block a step is never
  missing from the adversary's oracle.
- **A change may no longer leave the registry pointing at a file it removed.**
  `git mv` presented to the gate as a bare add — the destination flagged as
  unmapped, the vanished origin mentioned nowhere — so registering the new path
  and resolving the doc produced a **green run with a permanent ghost** in
  `primary_sources` that nothing ever reaped. (`doctor` detects it, in a command
  the delivery loop never runs.) A rename or deletion that strands a registered
  path is now a blocking finding naming the entries at fault and the fix; it
  clears the moment the registry stops naming the path, with no acknowledgment
  to record. Scoped to what THIS change removed — a path already missing at the
  base ref stays `doctor`'s warning, because review judges the change and doctor
  judges the repo.
- **A rename is judged as a move, not as a deletion and a birth — at every grain,
  by every surface.** A moved file's base-side content is now read from where it
  actually lived and re-keyed to where it lives now, so a pure rename fires
  nothing and wakes no doc. Before, every symbol in a renamed file reported as
  *added* — which stated something false about the contract and demanded a doc
  edit for a change that said nothing about the doc. A rename that also edits the
  file reports exactly the symbols that really moved, and a contract edit still
  refuses the ack path.

  Where the base content lived is one derived map that every reader of a base
  blob shares. `codument ack` reads it too, so **the ack command `review` prints
  for a moved symbol now runs**; it used to refuse its own instruction ("was
  added, not changed"), along with each fallback that refusal suggested, leaving
  a doc edit as the only exit. Coarse-classified and governed-registered files
  share it as well, so a pure rename of a `.py` constants file or a registered
  `.css` no longer wakes every owner of it.
- **A copy and a file split are not moves.** Git pairs paths by similarity, so it
  reports a rename whose origin is still present — a copy (with copy detection
  on), or `git mv a b` followed by re-creating `a` as a re-export shim. The gate
  then insisted the registry stop naming a file you can see on disk, which
  **nothing could satisfy**: dropping the entry made the shim unmapped, keeping
  it re-fired the finding, and a pointer has no ack. A pair now counts as a move
  only when the origin is actually gone.
- **Every surface reports a dangling registry pointer.** It blocks `--strict`,
  and only `review`'s own output knew about it — so on a deletion whose owning
  doc *was* updated, `watch` printed `✓ CLEAN`, the HTML report said "Nothing
  suspicious", and `review --format sarif` uploaded a report with **zero results
  beside a check that exited 1**. There is now a `codument/registry-pointer`
  SARIF rule, a verdict-model field named in the gloss (without moving the
  severity ladder — that grades doc drift), and a report card. The `--strict`
  epilogue also lists only the routes that can clear what fired: it was offering
  `codument ack` under a finding no acknowledgment clears.

- **A shared file now says how to stop being one, where you are actually looking.**
  The field report called this the gate's worst experience: one line changed on a
  file three features claimed woke three docs, no acknowledgment cleared any of
  them, and the exit taken was prose written into five docs. The wake itself is
  unchanged — waking every candidate is what derived-first ownership chose over
  guessing an owner — but the two registry edits that END it used to print as a
  warning BELOW the blocking line, where one session read past them 25 times. The
  condition is now named on the `--strict` line, and the fix renders inside the
  stale-doc entry, once per file however many docs it woke, with paste-ready text
  for both routes: claim the symbol under one feature (`owned_symbols`), or keep one
  primary owner and demote the file to the others' `related_sources`. Where the only
  moved anchor is the whole-module one, the demotion leads.
- **Guidance is computed from what would actually clear the finding — and is never
  withheld where it would.** A file-grain ack never skips a `changed` anchor, so it
  cannot clear a wake an unclaimed shared symbol is *changing* — yet that is exactly
  what the generic hint recommended, and the field agent followed it and banked two
  acknowledgments that cleared nothing. The hint and the `--strict` epilogue now name
  the ack route only while some stale doc can still be settled that way. The converse
  binds too, and costs more when it breaks: the same ack DOES clear an unclaimed
  symbol that was merely added or removed, and it does clear a concept umbrella woken
  at file grain by the contested file — so the resolution is scoped to the doc it
  prints under, and denies nothing it had just offered. A contested file is not one
  thing with one answer: what moved, whose wake it is, and whether the symbol is
  unclaimed or doubly-claimed each change the fix, and the `--strict` summary now
  states the condition and points at the per-file fix rather than restating one shape
  of it — it previously told a doubly-claimed symbol to claim itself again.
- **`codument ack` refuses an acknowledgment that reaches nothing.** Drift consults
  acks only for a symbol with one resolved owner, so an ack on an unclaimed shared
  symbol was inert — and was recorded anyway, printing `✓ acknowledged` and "re-run
  to confirm the finding cleared" over a finding that could not clear. It now
  resolves ownership first and refuses with the route that applies (unassigned →
  the two registry edits; ambiguous → remove a claim; concept-only → the file-grain
  ack; ungoverned → map the file), writing no ack file. The `owned` path is
  unchanged, and a project with no registry behaves exactly as before.
- **`codument map materialize` warns when a second feature claims the same file** —
  the moment the churn is created, rather than weeks later at a red gate. It names
  every owner and both exits, and never refuses: a genuinely multi-owner file is a
  legitimate thing to have. Silent on the first claim, on a split whose symbols are
  already claimed, and on a concept umbrella.

- **The charter gate no longer interviews a project through decisions its code has
  already made.** It fired on an app that had been shipping on SQLite and Firebase
  for months and walked it through datastore, auth and hosting — ceremony at best,
  and at worst an accidental migration decision, since an answer contradicting the
  code is either silently discarded or a scope change nobody planned. On a project
  with substantial working code the skill now reads the repo (registry, overview,
  dependency manifest, config and infra files), derives the stack, and presents the
  whole charter in **one confirm-once message** with each line's evidence in plain
  words. Only a dimension the code cannot answer earns a question; a correction is
  treated as a migration and routed to the normal grill/plan loop, so the charter
  never claims something the code does not do. Greenfield behaviour, the seriousness
  question, and the never-ask-experience rule are unchanged. Existing projects
  inherit the routing clause on `codument update`.

- **A plan step that hides a loop is now caught before approval, not from inside it.**
  "Generate twelve locales" shipped as one approved step and cost roughly
  thirty-five agents and a session killed mid-flight — with the count sitting in
  the plan text the whole time, seen by neither of the two artifacts that read a
  plan before approval. `plan-with-docs` gains the missing definition of
  *commit-sized*: a step repeating one operation over a list of artifacts is a loop,
  a step sentence carrying its own count or plural is announcing a fan-out, and
  there are two legal shapes (explicit batches with the first batch its own step, or
  one exemplar then replication in batches of K). The plan adversary gains a matching
  step-shape objection class, grounded in the plan's own words. No CLI lint: "too
  big" is not decidable from checklist prose without guessing, and a deterministic
  gate that guesses erodes the ones that do not.

- **`review` ends with its verdict, and `clean` means clean.** The report's author
  read gate results by grepping piped output rather than trusting the exit code,
  which is fragile for a real reason: `$?` after a pipe is the last command's
  status, not the gate's. Every human run now ends stdout with a single verdict
  line, emitted after the guidance so no hint can drift below it, and that word is
  reserved for a run with nothing to report — an ungated `codument review` names
  what it found and says it did not gate it, rather than signing off `clean` over
  the stale docs it just listed. Exit codes, `--json`, SARIF and the bundle are
  untouched.
- **A file whose only anchor is the whole-module one is named by its file.** Under
  the default-export decision every component and modern config file carries a
  single `default.` anchor, so drift printed a `default (changed)` line directly
  under a change list that had just named the file — "it never told me anything the
  file-level change list hadn't". It now names the path and says whether the move
  was body or contract, which is the part that was never visible. Multi-anchor
  files, `--json` and SARIF render exactly as before.
- **The agent contract names the mangled-argument symptom.** A field session lost
  `codument ack --reason "..."` for its whole run: the launcher split the quoted
  value into words before argv, so the extra words counted as positional arguments
  and the command was refused. Re-quoting cannot reach a split that happened
  upstream of the process, and nothing said so — the agent read an argument-count
  error with no reason to suspect its launcher. The emitted contract, the README
  and getting-started now carry one line keyed to that symptom naming two
  invocations that work. Reproduced as `bunx --yes prettier --check "one two
  three"` (three patterns, where `npx` sees one) on bun 1.2.19 / Windows 11, from
  both PowerShell and Git Bash; it is bunx's download-and-run path, not codument.
- **`work-step` requires a generating step to declare its output.** 240 generated
  files went ungoverned only because their extension is not a source extension —
  the right outcome reached by luck. A step that writes a generator now declares
  the output path in `.codument-meta.json`'s `exclude` block as part of that step,
  which is recorded intent rather than a property of the file extension.
- **`update-docs` says what to do with a doc written at the wrong altitude.** When
  a gate-owed line lands in a section written wall-to-wall in mechanism voice, the
  choice used to be implicit: match the doc's voice and write what the standard
  forbids, or write to the standard and leave the doc in two registers. Rewrite the
  section you touched, leave the rest alone — a whole-doc rewrite is the owning
  repo's decision, not a side effect of clearing a wake. Same skill, one more rule:
  registry `status` is authored metadata nothing maintains, so a feature whose docs
  a step genuinely brings current gets its stale `status` updated in that step.

### Added
- **`codument ack --prune`** — remove every auto-invalidated acknowledgment in one
  pass. Auto-invalidation is the trust model working, but it accumulates: a field
  session ended with 342 acks, 52 of them invalidated, each printing its own
  `--remove` hint that nothing in the loop ever ran. `ack --list` now closes by
  naming the one command that ends the pile instead of repeating a hint per ack.
  It removes only what the list itself calls invalidated, recomputed through the
  same function so the two cannot disagree, and leaves an `indeterminate` ack
  alone — an unreadable file is a parse error to fix, not a dead judgment to
  delete. Removals ride the same audit path a hand `--remove` does.
- **`codument map materialize <file> --feature <slug>`** — name the owning
  feature directly, with no Feature Map in the loop. A plan's Map is compacted
  out of its doc when the work ships, which left every later file addition or
  rename refusing against a plan that no longer carried one: two mandated
  behaviours disabling each other, with a hand-edited registry as the only way
  through. The old refusal now signposts this route. It refuses an unknown slug
  rather than inventing a feature — that needs a responsibility line to seed its
  doc, which is plan work — and it is no way around scope: an excluded path is
  refused exactly as it is through the Map.

## [0.14.0] - 2026-08-05

The release that stops charging you for the ceremony.

The first field report that measured the loop instead of describing it: three
delivery steps on a real product, six adversarial runs, ~44 minutes of review
wall-clock and ~970k subagent tokens against ~20 minutes of implementation. The
gate earned its keep — two real bugs, a tautological test, a missing negative
case — so this release makes it cheaper, not weaker. Plan 33.

It also flips what the loop does when you say nothing. Working an approved plan
end to end was opt-in behind a phrase most people never learned, so the shipped
default was the slowest loop on offer — three routine confirmations per step,
none of them asking a real question. That is now the default, and the escape is
a sentence rather than a setting. Plan 34.

The same correction applies to setup. Onboarding an existing project took two
commands, and missing the second one failed silently — you got a delivery loop
owning none of your code, with nothing to say so. It is one command now. Plan 35.

Three defaults, one shape: what the tool asks you to remember should be what it
cannot work out for itself. Nothing it checks has changed.

### Added
- **Delta bundles.** `codument review --bundle` now scopes itself to the files
  that moved since the last recorded review of the same base (`scope: "delta"`),
  carrying the untouched files as `alreadyReviewed` and that review's findings as
  `priorFindings` so the reviewer can check the fix actually fixed them.
  `--full` forces the whole change set. Previously, fixing one finding meant
  re-attacking the entire diff: a three-finding step cost three whole-diff
  reviews, which is where the field report's 2:1 ceremony-to-work ratio came
  from. **The gate is unchanged** — coverage is still equality against one
  artifact's whole-change-set fingerprint, and it still voids on any edit. What
  narrowed is what the reviewer *reads*, never what the gate *accepts*. The
  artifact gained a `files[]` of per-file hashes purely to compute that delta;
  nothing on the verdict path reads it. Making coverage itself composable was
  considered and rejected: `--record` fingerprints the whole change set whatever
  the reviewer was handed, so composable artifacts would mint a durable pass for
  files nobody attacked, and an unrelated edit in the same window would ride in
  covered.
- **`testCommand` in `.codument-meta.json`.** How a project runs one test file is
  a fact about the project, not a per-invocation flag. Declared once, it is
  resolved *inside* the shared runner, so `doctor --verify-invariants` picks it up
  without its caller passing anything — a per-call-site fix would have re-broken
  on the next consumer. `--test-command` still overrides it. A declaration with no
  literal `{file}` slot is refused and reported rather than obeyed (it would run
  the whole suite once per finding), and refusal degrades to the default instead
  of throwing, so a typo cannot break `scan`.

### Changed
- **`init` maps an existing codebase as part of setup.** Onboarding a project
  that already had code took two commands, and missing the second one failed
  silently: the workflow installed, the registry stayed empty, and you got a
  delivery loop owning none of your source — no error, just a gate with nothing
  to check and `/update-docs` with no scaffolds to fill, discovered much later.
  `init` now runs the discovery pass itself in the one case that needs it: the
  repo has source **and** the registry is one this run created. An authored
  registry is `adopt`'s territory and is never proposed over; `--no-scan`
  declines the mapping and installs the workflow alone. Opt-out rather than
  opt-in, because whoever forgets the second command will not pass a flag to get
  it. `scan` is unchanged and remains a first-class command — it is the entry
  point of the zero-commitment trial motion (`scan` then `audit`), which still
  installs nothing. Two smaller honesty rules ride along: a scope that cannot be
  resolved declines the mapping instead of failing the install (that refusal
  belongs to `scan`, which states it precisely), and the closing next-step
  follows what was actually mapped rather than whether discovery ran — a project
  whose files all sit at the source root scans cleanly and owns nothing, and is
  not sent to fill scaffolds nobody wrote.
- **An approved plan now runs without waiting between steps.** Autopilot is on by
  default: approving the plan is what starts the run, and your agent implements,
  reviews, documents and commits each remaining step without asking permission to
  proceed between them. Say **"step by step"** (or "stop at the gates", "one step
  at a time", "pause") to drop back to the fully gated loop — that holds for the
  rest of the session, not just the next step. **No guardrail moved.** Source
  edits still never begin before the plan reads `Status: approved`; the run still
  hard-pauses for a judgment-call review finding, anything touching public
  interfaces, security, data loss or dependencies, a failing verification, or work
  drifting outside the plan; `codument review --strict` still gates every step
  off; and a checklist is still posted at every step boundary. What went away is
  the *waiting*, which was never what made the loop safe. The off switch is a
  spoken phrase and not a config field on purpose: a mode you must edit a file to
  escape is not an escape, and one that expired after a single step would repeat
  the bug being fixed. Nothing in the CLI reads or enforces the mode — it lives
  entirely in the generated instructions and the three loop skills, so an existing
  project picks it up on `codument update` plus a fresh agent session.
- **The "could not run" condition is keyed on outcomes, not on flags.** It used to
  fire when the default runner was unresolvable and go quiet the moment any
  command was supplied — so a project pointed at a runner emitting no TAP had
  every finding silently downgraded to advisory with nothing on screen, the exact
  silent always-green the gate exists to prevent. It now counts the findings whose
  named test came back unrunnable and says so, whatever the runner's provenance.
  `doctor --verify-invariants`, which had no such condition at all, prints the
  same line — the two consumers of one runner can no longer disagree about a
  toolchain gap.
- **Dependents are ranked, collapsed, and capped.** The section printed one line
  per declared `depends_on` edge: on this repo a single `src/lib` edit emitted 24
  unranked, reason-less lines, which trains the reader to skip a section a real
  warning can appear in. Every human surface — the CLI, the HTML card, the HTML
  detail list — and the adversary's own bundle now render a count plus the top
  ranked entries, one per dependent feature with its edges collapsed, features
  depending on a changed *feature* before ones riding only a concept umbrella.
  `state.dependents` is untouched for machine consumers; `dependentsSummary` is
  added alongside it. The HTML card's count follows the summary, so the headline
  finding total is no longer inflated by counting edge pairs.

## [0.13.0] - 2026-08-02

0.12.0 shipped the response-altitude rule as written. This release ships it as
*measured* — the clauses were tried against real replies, judged blind, and the
two that lost were taken back out. It also closes the gap that work exposed
from the other side: a contract stated more broadly than the code that enforces
it will be obeyed literally, and the obedience is the bug.

### Changed
- The response-altitude rule's second pass. Reading the shipped version's own
  output found one pattern: a clause the agent can *verify it obeyed* holds,
  and a clause asking it to judge "how much is enough" slides back, because it
  always finds its own detail worth keeping. So the rule now fixes what it can
  fix. Every reply uses one shape, carried by order rather than decoration —
  what happened, what matters about it, what is next, the question, a blank
  line between and no headings or bold labels — and an ordered set of remaining
  work is a numbered list, because prose hides the order. Every question the
  agent puts to the user has to stand on its own and arrive with the
  recommendation attached, so the answer can be one word instead of homework.
  Told to keep going until it is done, it works and reports once at the end
  rather than narrating what it found on the way. Asked how things stand, it
  ranks instead of cataloguing. And it says the result, not the method: what
  was found and what it means, never the three things tried to establish it.
- What counts as noise in a reply is now named rather than left to judgement. A
  command the user can run is useful and is given plainly; commit hashes, test
  counts, file counts, line numbers, paths nobody opens, and the names of
  internal modules are the record of the work and belong in the work — reviews,
  commits, plans, docs — where someone acts on the exact name. The grounding
  guard tightened in the same direction: it used to permit citing "the one file
  that settles it", which turned out to be a licence to cite a file on every
  turn, and now asks for the conclusion rather than the trail. Reading less is
  still the one failure the rule must never cause.

### Fixed
- Cargo's crate-root `tests/` and `benches/` trees are recognized as test
  trees. Rust was the one supported language with no test convention in the
  spec at all, so a crate's integration tests read as undocumented first-party
  source: `review --strict` failed on them as unmapped changes, and a project
  that registered them to quiet that got no `generated-leakage` telling it not
  to. Both are anchored where Cargo's law actually holds — the crate root — so
  a module that merely happens to sit at `src/exams/tests/` stays governed. A
  cargo *workspace* member's `crates/*/tests/*.rs` stays governed too: the
  matcher cannot see where a `Cargo.toml` sits, and guessing would reopen the
  hazard, so such a workspace declares its own pattern. **On upgrade,** a
  project that had already registered a cargo test or benchmark file sees that
  file leave scope — which *lowers* its ownership ratio, since an owned file
  leaves the numerator and the denominator together, and raises a new
  `generated-leakage` warning naming it. The warning is the point: un-map the
  file. A project with no Rust, or one that never registered those paths, gets
  a byte-identical verdict and score.
- The authoring surfaces no longer promise a blanket exclusion the mechanism
  was never built to enforce. 0.12.0's rule said there is "no case where a test
  file belongs in an entry", which reads as an instruction to un-map any
  first-party module living under a test directory — a shared harness, a
  contract other code must satisfy — while the write guard it shipped
  alongside asks the narrower question the spec actually answers: does some
  language's convention *name* this a test. That claim is superseded. Both the
  shipped rule and `registry-health` now state the definition, and say where a
  directory-shaped convention is anchored and why: `tests`, `test` and `spec`
  are ordinary words, and a lab, exam or assessment product has real domain
  code under them. A project whose test helpers escape every convention
  declares them in its own additive `exclude`, visibly, instead of un-mapping
  real source.
- The skill tree shipped in the package and the one this repository dogfoods
  can no longer drift apart unnoticed. They are the same instructions and were
  edited by hand in two places; a test now holds them byte-identical, and
  refuses to pass on an empty tree rather than reporting two absent sets as
  equal.

### Notes
- Two revisions were tried, measured, and reverted. A countable ceiling on
  reply length worked as advertised and cost accuracy: capped replies scored
  lower on correctness and completeness, and the one that mattered led with a
  false claim and missed the real finding. Cutting the rule in half made
  replies *longer*. Both are recorded in the plan with the runs behind them, so
  neither gets retried on intuition.
- Every false claim found across those runs landed in volunteered extra
  material, never in the direct answer — the answer got checked and the aside
  did not. Noise and error are the same habit, which is why the rule treats
  them as one.

## [0.12.0] - 2026-07-31

Two threads land together.

A tool whose own loop authors what its own lint rejects teaches the user that
the lint is noise. A throwaway project built end to end by an agent following
codument's scaffolded loop produced a registry `doctor` rejected on seven
counts — every finding correct. The exclusion spec governed every path that
*reads* the registry and none that *writes* one, and `empty-depends-on` asked
for a graph the import layer could already resolve.

The second is what the agent *says*. Nothing in the generated contract capped
an ordinary turn: the brevity instructions were about *docs*, or about the
summary autopilot owes on pause and completion — none about the reply to a
question. And
`grill-with-docs` pushed the other way, telling the agent to "include your
recommended answer and why" and to "stress-test answers with concrete
scenarios, failure modes, and edge cases". Read literally, that is an
instruction to print the analysis rather than perform it. The reply that
prompted this answered one question with a comparison table, a numbered
rationale, a "before you answer" section, and a two-part closing question. The
agent was not drifting; it was obeying.

### Added
- `empty-depends-on` names the edges codument can derive from the entry's
  imports instead of sending you to find them by hand. They ride the existing
  finding — same id, same severity, same firing conditions — so nothing about
  the exit code moves and an entry with nothing derivable keeps its original
  wording and gains no JSON key at all. The edges are stated as a **floor**,
  never as the entry's dependencies: import resolution sees only the coupling
  expressible as an import, so runtime wiring or a shared data shape produces a
  real edge with no import to read. Nothing is written to the registry.
- A `### Response altitude` rule in the generated contract, between
  implementation discipline and intent routing — so the three read *do the work
  well*, *write the least code*, *say the least words*. It has two halves
  because short and to-the-point are different failures: supporting detail is
  offered rather than delivered, one answer and one question per turn; and no
  runway — no pleasantries, no restating the question, no narrating the file
  about to be read. The enforceable part is a deletion test: if a sentence could
  be cut without changing what the reader now knows or does, cut it.
- Two guards on that rule, because the obvious way to obey it is worse than
  ignoring it. Grounding is narrated less but never performed less — brevity
  bought by reading less is the one failure it must not cause. And nothing is
  exempt: a mandated format (the approval summary, a review finding, a charter
  recommendation) keeps every required part and compresses inside it, a line
  each rather than a paragraph each. Structure is what makes those formats
  usable; length never was.

### Fixed
- `grill-with-docs` no longer asks for the output it was blamed for. The
  stress-test survives and only its recital stops: it runs before the agent
  writes, and surfaces a finding only when that finding would change the user's
  decision. The recommendation survives too — the assumption gate depends on it
  — capped to the one reason that decides the call. The rules line now names the
  actual failure shape, which "do not dump a questionnaire" never covered: a
  table plus a rationale list plus a "before you answer" section, all to ask one
  question, is the same failure as five questions at once. It just looks more
  diligent.
- Authoring a registry entry now refuses a generated, build, or test file
  instead of accepting one and letting `doctor` report it afterwards. The
  exclusion contract was already settled and additive-only — there is no case
  where a test file belongs in an entry — but nothing on the write path
  enforced it. Reading stays deliberately tolerant, so `doctor` can still
  report a registry that is already wrong, and only a *newly introduced* path
  is refused, so an entry that already names a test file can still be extended
  or repaired.
- `codument map materialize` refuses an out-of-scope path and names the rule
  that fired. A project's own `exclude` declaration and a built-in heuristic
  call for opposite responses — "un-map it, or narrow what you declared" is not
  "codument's guess may be wrong about your file" — and one generic refusal
  sent both to the same dead end. Routing also resolves the project's declared
  scope rather than only the built-in defaults, closing a gap where a path the
  project itself put out of scope stayed authorable on the one path that writes.
- A refused `map materialize` no longer strands a scaffold doc for a feature
  that never came to exist: the entry is authored before anything reaches disk.
- The authoring rule shipped to every project (`rules/documentation.md`) states
  the scope contract at the point where entries are hand-authored, and points
  invariant-to-test links at doc prose, which needs no registry mapping.
- Opus 5 and Sonnet 5 are priced from the built-in rate table. Both families
  moved to a single-segment model id (`claude-opus-5`), a shape the transcript
  normalizer only recognized for Fable and Mythos, so a current-generation
  session was counted in tokens and then left unpriced. The dated-snapshot
  suffix is now stripped before the version is read, so a date can no longer be
  absorbed as a minor version (`claude-opus-5-20260101` resolves to `opus-5`,
  not `opus-5.20260101`). Sonnet 5 carries its standard rate, not the
  introductory one that lapses 2026-08-31 — an estimate that silently starts
  under-reporting on an untracked date is worse than one that is briefly
  conservative. Events captured before this fix keep the model id they were
  ingested under; `codument feed --reset` re-prices them.

### Notes
- Not adopted: a compression register (dropping articles, abbreviating,
  substituting symbols) and an opt-in brevity mode. The defect was surface area,
  not spelling — and a toggle still requires asking for brevity, which is the
  friction being removed. Invented abbreviations and symbol substitutions are
  explicitly banned by the rule: they measure as no cheaper under the tokenizer
  while costing the reader a decode step.
- The effect is measured rather than asserted. `feed` and `cost` already capture
  per-turn output tokens, so the plan recorded a before baseline (582 turns,
  median 739 output tokens, mean 943) and the delta lands post-ship. The number
  is a proxy: a turn that got shorter by reading less would score as a win, so it
  is read alongside whether the answers stayed right.

## [0.11.0] - 2026-07-26

A long-lived feature doc does not hold one plan. It accumulates a dated
`## Delivery plan — … (YYYY-MM-DD)` section per shipped effort, and every parser
that read those docs took the first match — so the tool acted on a plan that had
shipped weeks earlier, or reported no checklist at all. Both failures were
silent, and the second is the worse one: a plan with genuinely unfinished work
simply vanished from discovery.

### Fixed
- `codument steps` reads the plan section the work is actually in — the first
  with an unchecked step, falling back to the last once every plan is complete.
  This is the same "has unfinished work" predicate plan discovery already used
  to select docs, so a single doc and a directory of docs can no longer disagree
  about which plan is active.
- A plan section is now scoped by heading depth: it runs to the next heading at
  the same or a shallower level. Ending it at any heading at all meant a plan
  that files its checklist under a subheading — `### As-built`, `### Plan
  delivery steps` — read as having no checklist, which hid its unfinished steps
  from `findActivePlans` entirely. A sibling section's checkboxes still never
  count, and step ordinals run continuously across a section's subheadings.
  Checked against 179 real plan and feature docs across four projects: 177 parse
  identically, 2 recover a checklist that was previously invisible, none change
  otherwise.
- `codument map` routes against the newest `feature-map` block rather than the
  first. Routing a newly landed file against a shipped effort's map reported a
  file the current plan genuinely declares as unmapped, which the routing rule
  treats as a hard stop.

## [0.10.0] - 2026-07-22

Field-report release. A run on a real monorepo — no repository at the root, two
nested member repositories — surfaced a class of defect where the scope codument
reasoned over was not the scope it had verified, and every divergence was
silent. The worst of them was a gate returning green over a tree it could not
see. This release closes that class and gives the coverage denominator its
user-maintained half.

### Added
- Monorepos of nested repositories, and submodule super-repos, are first-class layouts. Run
  codument at the workspace root — the directory containing the member repositories, which need not
  be a repository itself — and every git-backed surface (coverage, the gate, `scan`, warm) reasons
  over the aggregated union of the members' own git views. `review` prints each member's base HEAD,
  so a workspace verdict is reproducible from the tuple of member heads the way a single repo's is
  from one sha. What a single ref cannot honestly name across several repositories is refused rather
  than guessed: `review --base` (and the CI workflow `hooks install --ci` scaffolds around it), `audit <range>`, and `hooks install` at a workspace root
  fail with a `wrong-topology` diagnostic pointing at the member to run inside. For a nested-member
  monorepo, CI enforcement is `doctor` plus the worktree gate, not the two-ref PR gate. See ADR-016.
- Projects can declare their own exclusions in `.codument-meta.json`. The
  exclusion spec was a fully-plumbed parameter with exactly one value that ever
  existed, so build output landing somewhere unguessable (a `tsc` `outDir` of
  `out/`, a deploy tree, generated-but-committed files) could not be scoped out
  at all — and the "just edit the file" workaround was actively deleted by the
  next `codument adopt`. That left two wrong states and no third: a coverage
  score inflated by build artifacts, or hundreds of spurious `unmapped-source`
  findings from de-listing them by hand.

  ```json
  { "exclude": { "dirs": ["out", "public-preprod"], "globs": ["**/*.gen.ts"] } }
  ```

  Both keys are optional and **additive** — they widen the built-in spec and can
  never remove a built-in exclusion, so no project can quietly re-admit its test
  files into a coverage number. `dirs` takes bare directory names matched at any
  depth; a path there is rejected in favor of `globs`. The extension list stays
  unconfigurable: it is the language matrix's truth, and extending it would let
  codument claim support it does not have. There is no `--exclude` flag on
  purpose — scope is a repository artifact a reviewer sees in the diff, not an
  invocation choice that would let two runs of one commit disagree.

  Every consumer reads the same resolution: coverage, the lint net, the
  change-control gate, history audit, `scan` discovery, language detection, and
  the editor nudge. Declaring nothing is byte-identical to having no declaration.
  `doctor` and `scan` print what is in effect, and `doctor --json` carries
  `scope.configuredExclusions` **additively** (`version` unchanged).

  A malformed declaration fails by name rather than silently no-opping — a typo
  that quietly excludes nothing is indistinguishable from a working setting, and
  is the failure class this exists to close. An unreadable metadata file is a
  different failure and gets a different answer: it degrades to the built-in
  spec and *says so* on the same scope verdict the git half uses, because a file
  that does not parse says nothing about whether a declaration exists. `scan` is
  the exception that refuses outright, since the registry entries it writes are
  durable.
- `doctor` discloses when coverage was scored over a scope it could not verify.
  When the ignore rules cannot be determined, the denominator silently widened to
  the static exclusion spec alone and admitted build output as first-party
  source; because mapped build output lifts numerator and denominator together,
  the percentage read *better* than the truth. A monorepo with no repository at
  its root reported full coverage over a tree that was 37% compiled output. The
  caveat now prints beside the coverage headline, and `--json` carries
  `scope: { gitIgnore, reason? }` **additively** — `version` is unchanged and a
  consumer that ignores the field reads exactly what it read before. It is
  disclosure, never a finding: it does not affect the lint count or the exit
  code. `scan` prints the same caveat and records `lastScan.scopeUnverified`,
  because the registry a scan writes outlives the note that qualified it.

### Fixed
- The gate no longer returns a false green over a nested member repository. A monorepo whose
  packages are each their own git repository (and a super-repo with submodules) is opaque to the
  outer git: an owned source changed inside a member surfaced as `M child` — a gitlink with no
  extension — which the source-file test rejected into "other changed", so the stale-doc verdict
  never fired while `review --strict` exited 0. The git seam now resolves the member repositories,
  aggregates each one's own view prefixed back to workspace-relative paths, and routes a blob read
  to the owning member so `HEAD` means that member's HEAD. A nested verdict is byte-identical to a
  flat-repo control; a plain single repo is unaffected.
- `doctor` no longer crashes on a registry-mapped source whose language grammar
  git could not reveal. The adapter warm set was derived from git's view
  (`ls-files` plus working-tree status) while the analyzers walk the registry,
  and git's view is not a superset of it: a nested member repository reports as
  a single gitlink rather than its contents, a root git cannot read reports
  nothing, and a git-ignored file is never reported at all. Any such mapped file
  reached a synchronous parser cold and aborted the whole command with
  `TreeSitterError: <language> grammar not loaded`. The warm set is now the union
  of both views. Affects every bundled language, not only Python.
- `scan` now honors `.gitignore`. Its private walker shared the exclusion spec
  with the health analyzer but had dropped the ignore predicate, so it proposed
  build output the analyzer would never have counted — in **any** repository, not
  only the monorepo that surfaced it. Because a registry entry is durable, a
  single scan of a project with an unlisted build directory (a `tsc` `outDir` of
  `out/`, a deployed `public-preprod/`) wrote those artifacts in as first-party
  sources and every later run inherited them. Discovery now runs through the
  analyzer's own walker. **Behavior change:** scan proposes fewer files on repos
  with git-ignored source-extension output; it also no longer proposes symlinked
  source files (matching the analyzer, which never counted them), returns sorted
  rather than traversal-ordered results. It no longer skips an unreadable
  subdirectory silently — adopting the shared walker inherited that, and it was
  logged as owed rather than absorbed; see the discovery entry below.
- `generated-leakage` now fires on a git-ignored file listed as a source. The
  predicate was computed for the coverage denominator and never passed to the
  lint, so the one check that could have caught a registry full of build
  artifacts reported nothing. **Upgrade note:** a registry that already maps an
  untracked, git-ignored path will newly fail `doctor --strict`, with no code
  change on your part. Resolve it by un-mapping the file or by tracking it — the
  rule deliberately has no config escape hatch, since silencing leakage
  invisibly is the failure it exists to prevent. Only *untracked* ignored files
  are flagged, so a file you deliberately committed is never called build
  output however broad the pattern matching it.
- No directory walk skips an unreadable directory in silence any more. Source
  discovery swallowed the permissions error and returned a shorter file list,
  which shrinks the coverage denominator — and a smaller denominator makes the
  percentage read *higher* than the truth, the same most-confident-where-most-wrong
  inversion an undeterminable ignore set produced. The docs-tree walk had the same
  hole with a worse consequence: a doc under an unreadable directory is invisible
  to link-rot, a `warn` that gates `--strict`, so an actionable finding was
  suppressed with no trace. The workspace member walk had it too, where a hidden
  member repository takes its ignore rules down with it. All three now report, and
  the results merge into one list — the question is "what could codument not
  read?", not which internal walk tripped. `doctor` and `scan` name them,
  `doctor --json` carries `scope.unreadableDirs` additively, and the scan record
  keeps it because the entries outlive the console. Absent is not unreadable: a
  directory that does not exist contributes nothing and is never disclosed.
  **Breaking (library API):** `discoverSourceFiles` returns
  `{ paths, unreadable }` rather than a bare array — deliberately, so a
  programmatic consumer cannot keep reading a partial answer as a complete one.
- `path-enumeration` no longer penalizes a doc for doing what the documentation
  standard requires. The standard asks every invariant to link the test that enforces
  it; the finding counted each path MENTION, and any `src/**` path including a test
  file, so a doc's count rose as its invariants gained test links — observed in the
  field going 1 to 3 across a single documentation-improvement pass, every newly
  flagged path a test file. A metric that climbs as a project complies is backwards,
  and it trains agents and humans alike to strip test links to quiet `doctor`. The
  count is now over DISTINCT paths (three invariants pinned by one spec file are one
  file cited three times) and exempts test-convention paths everywhere in prose. A
  test path stays fully visible to `line-anchor` — the standard says cite the test,
  not the line. Genuine enumeration still fires at the same threshold.
- The prose path matcher captured multi-dot filenames only up to their first
  extension, so `x.service.ts` and `x.service.spec.ts` were the same string: two
  distinct files counted as one, and a test-path check could not see the `.spec.`.

### Changed
- `adopt` (and `update`) preserve every `.codument-meta.json` key they do not
  own. `adopt` rebuilt the file from a literal, so anything not on its keep-list
  was deleted with no message — which is why hand-editing the file was never a
  workable answer to a project-specific exclusion. The existing file is now
  carried forward and only the keys `adopt` owns are overwritten, so the next
  setting added to the metadata survives without anyone extending a list.
- `watch` names a failure that cannot recover instead of freezing on a stale
  frame. Its per-tick catch was written for a transient git failure; a state or
  config file the user just broke never self-heals, so the monitor would have
  rendered an aging frame indefinitely with no explanation.
- Git path enumerations (`listIgnoredPaths`, `listTrackedFiles`) report either an
  answer or a reason they have none, instead of returning an empty list for both.
  Internal API; no CLI surface changes. This is ADR-003's rule — "the gate could
  not run" must be distinguishable from "the gate ran and passed" — applied to
  scope resolution rather than to the verdict.

### Migration
- **`discoverSourceFiles` returns `{ paths, unreadable }` instead of a bare
  array.** Library API only; no CLI surface changes. Deliberately breaking rather
  than additive, so a programmatic consumer cannot keep reading a partial answer
  as a complete one. Update a call site by taking `.paths`, and read `.unreadable`
  if you want to know the walk was incomplete.
- **`doctor --strict` may newly fail on a registry you did not change.** A
  registry that maps an untracked, git-ignored path now raises
  `generated-leakage`. Resolve it by un-mapping the file or by tracking it. Only
  *untracked* ignored files are flagged, so a file you deliberately committed is
  never called build output however broad the pattern matching it.
- **`scan` proposes fewer files** on repositories with git-ignored,
  source-extension build output — it now honors `.gitignore`. If a previous scan
  wrote such artifacts into `primary_sources`, they remain until you re-run
  `scan` or remove them; `doctor` will name them as `generated-leakage` in the
  meantime.

## [0.9.0] - 2026-07-12

### Added
- JVM support, per symbol: `.java`, `.kt`, and `.kts` files are governed
  through two bundled tree-sitter grammars under one anchor model, so a mixed
  Java/Kotlin repo gates coherently instead of half-covered. Types anchor as
  contract frames and methods, fields, and properties anchor individually
  under nested chains, mirroring C#. Visibility follows each language's own
  rule: Java anchors `public`/`protected` while a bare package-private default
  joins the closure pool, whereas Kotlin's default is public so every
  non-`private` declaration anchors and `internal` counts as public within
  the repo. Annotations are contract (framework wiring like `@GetMapping`
  refuses the ack path when added), a Kotlin data class's primary-constructor
  parameters are contract, enums anchor whole, and overloads fold per name.
  Canonical `src/test` source sets and `*Test`/`*Spec` files stay out of
  scope; `audit` names drifted Java members and Kotlin functions over history.
  A pathologically compact single-line Kotlin body classifies unevaluable
  (fail-loud) rather than mis-anchoring — realistic multi-line code is precise.
- The language-support matrix, mechanically unable to lie: a `LANGUAGE_MATRIX`
  manifest exported from the adapter registry is the one source of truth the
  README table renders from and `doctor` prints as a "gate languages" info
  line. A parity test asserts the README table is byte-equal to the manifest
  rendering and that the manifest and the registered precise adapters are the
  same set — a shipped-but-unlisted or listed-but-unshipped language is a red
  test, not a stale claim. The manifest is part of the public API so external
  surfaces (like a website) can render against the installed release.
- C# support, per member: `.cs` files are governed through a bundled
  tree-sitter grammar. `public`/`protected` anchor and `internal` counts as
  public within the repo (internal surface is what the repo's own docs
  describe). Types anchor as contract frames — attributes, modifiers,
  generics, bases, and record positional parameters — while members anchor
  individually under nested chains (`Outer#Inner#Method().`); partial-class
  fragments in one file fold into one identity; a property's accessor list
  is contract (`set` to `init` refuses the ack path) while accessor bodies
  and initializers are ackable body; operators and indexers fold into
  bounded per-type identities; and a top-level-statements Program.cs still
  gates at residual grain. `audit` names drifted C# members over history.
- Rust support, per symbol: `.rs` files are governed through a bundled
  tree-sitter grammar with the visibility literal as the law — any `pub`
  form anchors, `pub(crate)` included, because crate-internal surface is
  load-bearing for the repo's own docs. Inherent-impl members anchor as
  `Type#method().`, trait-impl members as `Type#Trait::method().` so a
  trait-impl swap is its own identity; attributes and derives are contract;
  a pub struct field is contract while a private field is ackable body;
  enum variants are all contract; a const/static value is ackable body.
  Macros are bounded honestly: a `macro_rules!` definition is one
  all-signature anchor (a macro IS contract), item-position invocations and
  inline `mod` blocks ride the module residual — expansion without rustc is
  fiction, so it is not pretended at.
- Go support, per symbol: `.go` files are governed through a bundled
  tree-sitter grammar with Go's own visibility law — exported means
  capitalized, no convention-hedging. Methods anchor under their receiver
  type (`Server#Handle().`) with pointer and value receivers sharing one
  identity (receiver kind is signature, not identity); grouped const/var
  blocks anchor per spec, so editing one constant moves only it — except an
  iota-style block, which anchors whole because inserting a member silently
  shifts every later constant's value (a contract move, never silence); a
  struct's exported fields and their tags are contract (wire shape) while
  unexported fields are ackable body; a const/var value is ackable body.
  `init` funcs and package side effects ride the module residual, and the
  cgo preamble comment before `import "C"` is treated as the compiled
  content it is instead of folding away as trivia. `_test.go` files stay
  out of scope; `// Code generated … DO NOT EDIT.` classifies coarse via
  the shared banner rule; `audit` names drifted Go symbols over history.
- Vue/Svelte/Astro support, per part: single-file components are governed by
  the same gate. Script blocks delegate to the TypeScript engine keyed on the
  component path (`Hero.vue::area().` is a normal per-symbol anchor with the
  full signature/body split and helper closure); `<script setup>`, Svelte
  instance scripts, and Astro frontmatter treat every top-level declaration
  as the component's public surface, since the template binds the top level.
  Template and style are named body-grain anchors with markup/CSS trivia
  folding — a real edit is one ackable finding, a comment or reformat is
  silence, never a whole-file wake. Block extraction is a small deterministic
  scanner (no third-party SFC grammar); a file it cannot segment is surfaced
  as unevaluable, never guessed. The "Registered but ungated" notice retires
  itself for these extensions now that judgment arrived — its design intent.
- Python support, per symbol: `.py`/`.pyi` files are governed by the same
  staleness gate as TypeScript, through a bundled tree-sitter grammar (no
  interpreter, no ambient toolchain — the parse is a pure function of the
  package version). A static `__all__` is honored as the public surface and
  its edit is a contract move; otherwise the underscore convention decides.
  Signature/body calibration matches how Python is actually written: a def's
  decorators, parameters (defaults included), and return annotation are
  contract while the suite — docstrings included — is ackable body; classes
  split per member; a module assignment's VALUE is ackable body while its
  target and annotation are contract, so a `settings.py` flip is one named
  ackable finding and a rename is not. Public symbols close transitively
  over referenced module-private helpers. pytest conventions and environment
  trees (`venv`, `__pycache__`) stay out of scope; a dynamic `__all__` or a
  parse error is gated whole-file or surfaced, never guessed at. `audit`
  names drifted Python symbols over committed history, and SARIF/acks/drift
  output are shape-identical across languages. Existing repos with Python
  files will see new findings on upgrade — that is the gate seeing files it
  previously ignored.
- Language-adapter substrate: the parsing foundation for per-symbol precision
  beyond TypeScript. Grammars are tree-sitter binaries compiled to WASM,
  shipped inside the package and loaded through the exact-pinned
  `web-tree-sitter` runtime, so a parse is a pure function of content bytes
  and package version — never of an ambient toolchain (ADR 015). Loading is
  lazy (a TS-only repo never initializes WASM) and fail-loud (a missing or
  corrupt grammar raises instead of silently coarsening). No language ships
  yet; each arrives with its adapter.
- Adapter conformance battery: the eight behaviors that define "precise"
  (format invariance, ackable body vs never-ackable signature, helper
  closure, module residual, unevaluable parse errors, order independence,
  byte determinism, SCIP descriptor discipline) are now one parameterized
  suite every adapter must pass. The bundled TypeScript adapter passes it;
  a seeded mutant proves the battery rejects a broken adapter.
- The determinism stamp (`algoStamp`) digests the bundled grammar set once
  any adapter ships one, making a grammar upgrade an algo-visible event
  exactly like a TypeScript version bump. While no grammar is bundled the
  stamp is unchanged, so existing installs cross no invalidation boundary.
- Config-file grain: `export default <expr>` / `export = <expr>` (the
  `defineNuxtConfig({...})` shape) now produces a precise `default.` anchor
  instead of silently classifying the whole file coarse. A comment or
  formatting edit fires nothing; an edit inside the config payload is one
  named, body-only, ackable finding; swapping the producing callee is a
  signature move that refuses the ack path (ADR 014). This kills the single
  largest mirror-edit pressure measured in dogfooding: config files waking
  their doc on every byte.
- Coarse-file ack signposts: a stale doc caused by a file-grain (coarse)
  source now prints BOTH honest routes inline — update the doc at intent
  altitude, or the pasteable file-grain `codument ack <path>` — and the
  `--strict` failure epilogue names the acknowledgment path beside
  materialize/doc-update. The HTML report carries the same hint.
- Registered-but-ungated surface: a changed file the registry names as a
  source but no adapter gates (`.vue`, `.css`, `.json`, …) is now named with
  its owning doc(s) in an info-only review section and an additive `--json`
  field, instead of changing in silence while the registry claims it
  load-bearing. Never a strict verdict input.

### Changed
- The source-extension spec now covers the module-flavored JS/TS family:
  `.mts`/`.cts` are gated per-symbol (they always were parseable, never
  reachable), `.mjs`/`.cjs` are gated at file grain like `.js`, and declaration
  artifacts of any flavor (`.d.ts`/`.d.mts`/`.d.cts`) stay outside governance.
  Upgrading repos with such files (a `next.config.mjs`, an `.mts` loader) may
  see new unmapped-source or stale-doc findings — that is the gate seeing files
  it previously ignored, not a regression. The whole advisory layer follows the
  same spec: the editor nudge hook, the scaffolded always-document rule, project
  detection, and the barrel heuristic all read the broadened family. A
  registered-but-excluded file (a hand-written `.d.ts` named in the registry)
  now rides the "Registered but ungated" surface instead of changing in silence.
- `ALGO_VERSION` 3 → 4 (anchor extraction changed). Per-symbol acknowledgments
  recorded under the previous algorithm auto-invalidate (their fingerprints no
  longer match any current transition — the binding working as designed);
  file-grain acknowledgments bind the coarse content hash and survive.
- `codument hooks install|status|uninstall`: git pre-commit enforcement of the
  strict gate. Install writes a marker-delimited managed block (an existing
  shell hook is appended to, never rewritten; a non-shell hook is refused with
  manual wiring instructions; `core.hooksPath` and linked worktrees are honored
  by asking git). A red gate blocks the commit and names both escapes
  (`--no-verify`, `CODUMENT_SKIP_GATE=1`) so skipping is a stated act; a missing
  binary warns loudly and lets the commit pass instead of bricking commits.
  `init --hooks` installs the same arm during setup. Born from a dogfood
  measurement: a compliant agent still landed 1 commit in 44 through a
  momentarily red advisory gate.
- `codument hooks install --ci`: scaffolds `.github/workflows/codument.yml`, a
  PR workflow running `review --strict --base` against the merge base — pair it
  with branch protection to make the gate a required check. Marker-first
  ownership: the file refreshes on reinstall while its managed marker is
  present; delete the marker and codument refuses to overwrite your edits.
  This repo's own CI now runs the same gate on every PR.

## [0.8.0] - 2026-07-10

### Added
- `doctor --verify-invariants`: an opt-in mode that RUNS the test each registered
  doc's `## Invariants & boundaries` marker cites (not just checks the pointer
  exists), through the project's own hardened runner, and classifies each invariant
  as green, broken (a cited test went red), unpinned (a cited test is missing or the
  marker names no test file), unrunnable, untested, or an honest non-testable
  boundary. Broken and unpinned are warnings that `--strict` fails on, with an
  honesty ratio over the enforced share. It is off by default and environment-
  touching, so bare `doctor` (and its `--json`) stays byte-identical and
  deterministic — the invariants block appears only when the mode runs. Pair with
  `--test-command` for a non-`node:test` runner.
- `codument audit <range>`: score documentation drift retroactively across any
  commit range, before adopting the workflow. It drives the same deterministic
  change-state analyzer the live gate uses, so audit and gate cannot disagree on
  what counts as drift. Informational by contract — findings never change the exit
  code; only a could-not-run (bad range, unreachable ref, broken git) exits
  nonzero, so "could not look" never reads as "no drift". `--json` is
  version-tagged and byte-identical for the same repo state. Runs on a repo that
  adopted nothing (`codument scan && codument audit <range>`).
- `codument context`: a pull-based context pack — given a `--feature`, `--file`,
  or `--plan`, project the minimal grounded working set from the registry and
  committed docs (the owning doc's orientation and invariant lines with their test
  pointers, the primary sources to read, and one-hop dependency pointers). It adds
  no source of truth and no ranking — every field is read verbatim. `--budget`
  trims tail-first (risk → related → deps → primary), never the selected head, and
  reports every dropped tier; `--json` is version-tagged.
- `ack --list --json`: the recorded acknowledgments as a versioned machine
  contract — each ack's anchor, transition, signer, reason, and a validity
  recomputed against the working tree (`covering` / `invalidated` / `indeterminate`,
  never trusted from disk) — so the ack-rate the trust model rests on is inspectable
  rather than asserted, and a dead ack is visible to remove.
- An "Acknowledgments in this change" card in `review` and the shareable HTML
  report: every covering ack (per-symbol and file-grain) on one line with its
  signer, badged **self** vs **independent** of the change's commit author, whenever
  the change carries any — so an all-self-adjudicated change is loud rather than a
  quiet green. Independence is judged from commit authorship (pure repo state),
  never the ambient git identity of whoever runs review.
- `review --require-independent-ack` (ADR 006 strict mode): only an ack whose signer
  is independent of the change author clears a finding; a self-signed ack is not
  honored and its stale-doc finding stays open under `--strict`, exactly as if
  unacked. It fails **closed** — independence is provable only against committed
  authorship, so a self-ack on an uncommitted change can never launder past the flag
  by naming an unrelated prior commit's author. Off by default the verdict is
  byte-identical.
- `report --json`: the report's two machine sections — the cumulative impact ledger
  and the acks card — as a versioned, timestamp-free contract, byte-identical across
  runs so CI can diff it, and discriminated fail-closed (`gate: "unavailable"`)
  whenever the gate cannot run — a non-git tree or a wrong root — like the other
  `--json` surfaces. The same fix closes a fail-open hole on the HTML report: a
  non-git tree no longer produces a green all-zeros report; both surfaces refuse and
  exit nonzero.
- `review --format sarif`: emit the gate verdict as SARIF 2.1.0 so a pull request gets
  inline "this doc went stale because this symbol moved" annotations through
  infrastructure teams already run (GitHub code-scanning upload or reviewdog) — no bot,
  no hosted service, no new network calls. Stale docs (enriched with the moved symbol
  and its fingerprint transition), unmapped sources, out-of-plan changes, ownership
  lints, and unparseable files each become a result, so a parse error is never a silent
  CI green; a gate that could not run marks the invocation unsuccessful AND exits
  nonzero, so a CI gating on exit code alone never reads it as clean. Deterministic and
  timestamp-free (byte-identical for identical repo state); a usage error to combine
  with `--json`, `--bundle`, or `--record`; stdout-only, so the pass/fail exit still
  comes from `--strict` and one step both annotates and fails the check. The README
  carries the two-step Actions recipe.
- `doctor` prose-altitude lint: three deterministic, no-NLP lexical heuristics
  (`symbol-mirror`, `line-anchor`, `path-enumeration`) that score every registered doc
  for prose restating mechanism the code owns — a symbol name used as a sentence
  subject, a `file.ts:42` line anchor, or a prose section re-enumerating a feature's
  file list. It is the machine reading of the documentation standard's no-mechanism
  invariant: info-only in doctor's Notes channel, excluded from the `--strict` verdict,
  and it never fails a build. Promotion of any one smell to a warning is a separate
  decision gated on that smell's own false-fire soak, like the change-control gate's
  info→blocking flip.

### Changed
- The change-control gate now splits each precise symbol anchor into a
  **signature** hash (the contract: modifiers, name, type parameters, parameter
  list, return type, overload signatures) and a **body** hash (the
  implementation). A signature move is a contract change and is ineligible for any
  acknowledgment — per-symbol or file-grain — so a changed public contract can no
  longer be laundered past the gate by an ack; the owning doc must be updated. An
  implementation-only body move keeps the cheap `codument ack` path. `review` marks
  a signature move `[signature changed]` and never prints an ack command for it,
  and the `watch` soak line splits its fire volume into `N contract · M body` so
  the calibration signal separates unavoidable contract work from the churn the ack
  path absorbs.
- Precise symbol anchors are now **canonicalized** before hashing: a name bound
  within a declaration (a parameter, a block `let`/`const`, a destructured or catch
  binding, a generic type parameter) is rewritten to a positional index, so a
  meaning-preserving local rename no longer moves the fingerprint and no longer
  needs an ack. The pass is sound — a free/imported/global reference, a type change,
  or a contract-relevant name (a property key, an object shorthand, a constructor
  parameter property) still fires — and block scoping is respected so an inner
  binding never leaks to an outer use.

### Migration
- The fingerprint algorithm version was bumped (v1 → v3) across this unreleased
  window (v2 = the signature/body split, v3 = local-identifier canonicalization),
  so upgrading crosses one fingerprint-universe shift, not two. Existing
  **per-symbol** acknowledgments recorded against a pre-v3 fingerprint
  auto-invalidate and must be re-recorded; file-grain (`ack <path>`) and
  module-residual acknowledgments are unaffected. No action is needed beyond
  re-acking any genuinely contract-neutral moves the next `review` re-flags.

### Fixed
- The adversarial review gate (`review --require-review`) and `doctor
  --verify-invariants` now spawn each test child in a **verdict-pure environment** —
  stripping ambient `NODE_OPTIONS` and coverage hooks alongside `NODE_TEST_CONTEXT`.
  An IDE debugger's auto-attach injection (VS Code's *Auto Attach* sets
  `NODE_OPTIONS=--require <js-debug bootloader>`) otherwise leaked into the spawned
  `node --test`, crashing it before it emitted any TAP so a genuinely red test read as
  `unrunnable` — the editor silently deciding the gate's verdict. The verdict is now a
  pure function of the code, not the terminal it runs from. This also surfaced through
  the `prepublishOnly` gate, where the same injection made `npm publish` fail from a
  VS Code integrated terminal while passing headless.

## [0.7.0] - 2026-07-01

### Added
- Symbol-grained change control: the stale-doc gate now tracks the individual
  exported symbol a doc describes, not the whole file, so a one-symbol edit wakes
  only its owning doc and a shared file no longer cascades onto every doc that
  references it. The verdict is deterministic and reproducible — per-symbol
  token-stream fingerprints compared across two git refs with one pinned parser,
  derived-first ownership, a `<module>` residual backstop, and parse-error files
  gated file-grain rather than read as fresh.
- `codument ack`: record a fingerprint-bound, auto-invalidating acknowledgment
  that a change owes no doc update — `<path>::<symbol>` for a contract-neutral
  symbol move, or a bare `<path>` (file-grain) for the additive / concept / coarse
  residue a symbol ack cannot reach. A file-grain ack never masks a moved symbol,
  and over-acking stays visible in the resolution summary and the soak telemetry.
- Two adversarial gates, both human-adjudicated. The **plan adversary**: after
  grilling, an independent pass contests the written plan against its committed
  grounding (invariants, ADRs, dependency edges, risk tags, surfaced by
  `map check --plan --json`) and returns grounded objections for you to decide —
  it never blocks, and "No material objections" is the expected clean result. The
  opt-in **review gate** (`review --require-review`, with `--bundle`/`--record`):
  an independent review whose findings block a commit only when a named test,
  re-run on the spot, actually goes red — it verifies, it does not trust the
  reviewer's prose.
- `review --strict`: a step-sync gate that exits nonzero while a step left a new
  source unmapped or a mapped doc stale, so a CI step (or autopilot) can hold the
  registry and docs in sync per change.
- Catch-rate seeded-bug benchmark: `benchmark init --seeded` ships a diff with
  planted bugs over a committed baseline, and `benchmark score --mode loop|no-loop`
  scores how many the review loop catches before commit (ADR 008).
- `doctor`: an opt-in `--strict` flag, plus thin-doc and link-rot integrity checks.
- A domain-skill layer (senior backend / frontend / architect, frontend-design,
  motion-craft, code-reviewer) consulted advisorily from the intent router.
- Implementation-discipline guidance (write the least code that solves the
  problem; fix bugs at the root, not the symptom) in the agent contract.
- `plan-with-docs` prints the plan's Outcome at the approval gate.
- A Biome linter with a tuned, style-matched config, and a GitHub Actions matrix
  (lint, typecheck, build, test on Node 18 / 20 / 22).

### Changed
- The documentation standard: every doc follows fixed audience layers (In plain
  terms → Design approach → Invariants & boundaries → Decisions → Key files), a
  plan's delivery scaffolding is transient and compacts out when the work ships,
  and the features/concepts were rewritten to it (the 525-line flagship split into
  altitude docs plus ADRs).
- Freshness resolution is verdict-derived, never symbol-name or co-movement
  matching; co-movement is kept as info-only soak telemetry, never a gate input
  (ADR 010).
- `doctor` exempts depended-upon foundations from dependency coverage and the
  empty-depends-on lint, so a genuine leaf or a shared base no longer false-fires.
- README and CONTRIBUTING reframed around running from source, with em dashes
  removed from user-facing copy.

### Fixed
- `review`: closed a `<module>`-residual false-negative and hardened the gate.
- `analyze`: exclude fixture trees from source analysis.
- Test and CI determinism: force `NO_COLOR`, use `os.tmpdir()` over a hardcoded
  path, strip ANSI in render assertions, and make the benchmark NODE_OPTIONS-strip
  test robust across the Node matrix.

## [0.6.0] - 2026-06-22

### Added
- Feature decomposition: a machine-readable Feature Map block in the plan plus
  a deterministic `codument map` consumer (`route`, `check`, `materialize`), so
  a greenfield build no longer collapses into a single feature.
- `plan-with-docs` requires a Feature Map and approves the cut at the gate;
  `work-step` requires `codument map materialize` for each landed file.
- Multi-session cost capture: the feed ingests every matching transcript (with
  `feed --backfill`), a verdict-led `watch` frame, and a `codument cost`
  per-feature, per-model, per-step ledger.
- `review` records resolved findings to an impact ledger.
- A project charter gate that runs before the first grill.
- Cross-platform motion-craft skill and designer handoffs.
- `init` defaults to the Claude profile.

### Changed
- Under and over-decomposition signals are info-only with a registry
  `cohesive` mute, so the size nudge never false-fires on a clean repo.
- Autopilot shows the plan checklist inline at every step, not only at the
  approval gate.
- `watch` reports file-grain blast radius and per-file drift when a single
  feature is touched.

### Fixed
- `hooks`: read the check-docs payload from stdin and resolve the repo root
  from the file path.
- `watch`: the header shows HH:MM, repaints are skipped when the rendered
  frame is unchanged, and the working-tree scan is shared across review and the
  activity tape.

## [0.5.0] - 2026-06-18

### Added
- Change-control pivot: a v2 registry ownership model (primary, related, docs,
  depends_on, risk) with one-shot migration from the legacy registry.
- A shared deterministic analyzer for coverage and change state.
- `doctor` (documentation coverage and lint), `review` (diff safety), and
  `watch` (live view) with an events flow log.
- A shareable HTML review report.
- Click-through and live demo on a packaged fixture.
- Token-cost tracking, session feed, plan-step mirroring, and a redesigned
  live `watch`.
- Opt-in approved-plan autopilot and an assumption gate for source edits.
- Commit guidance that forbids AI co-author attribution.

### Fixed
- Documentation-coverage scope excludes gitignored files.
- The coverage percentage stays visible in the report gauge.

## [0.4.0] - 2026-05-29

### Added
- Agent-neutral delivery workflow and proof benchmarks.

## [0.3.0] - 2026-03-31

The 0.1.0 (2026-03-29) through 0.3.0 releases were the project's early
documentation-coverage CLI, before the 0.5.0 change-control pivot. Detailed
release notes were not kept at the time.
