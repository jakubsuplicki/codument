# 003: `update` overwrites the kit's own text

Decided 2026-12-09.

## Context

`init` keeps every file that already exists, so a project set up once never received a later version of the reviewers or of the working rules. The only way to get them was `init --force`, which also replaces the page the owner filled in.

## Decision

- `codument update` replaces the two reviewers, `/fill-page` (decision 005) and the "How to work" section of `AGENTS.md` with the current version's. That text is the kit's. Every other byte of the page is the owner's and stays, line endings included.
- It always overwrites, including edits the owner made to that text, and tells the owner to read `git diff`. Nothing records what an earlier version wrote, so it cannot tell an owner's edit from an older version of the kit.
- The section runs from its heading to the next `## ` heading or the end of the file. Text the owner put below the rules without a `## ` heading of its own is inside it and is replaced.
- The page is edited as bytes, because the owner may not have saved it as UTF-8.
- It finds the section by its heading. A page with no "How to work" section was not set up by `init`, so `update` fails without changing anything. 0.21 had a different command called `update`, and a hook or CI job from then may still call it.
- It leaves `CLAUDE.md` alone and takes no options.

## Rejected

- **A state file with the installed version or hashes**, to protect edited text. That is the machinery decision 001 removed, and git already shows the owner what changed.
- **A flag to overwrite only when asked.** Without state the default would have to refuse every file that differs, which is every file `update` exists to replace.
- **Another name for the command.** `update` is the word people try first, and the old command is gone either way.

## Consequences

- An owner who deleted a working rule as overhead gets it back on `update` and has to delete it again.
- Renaming the "How to work" heading in the template would strand every project already set up.
- Headings are found line by line, with no knowledge of code fences. A page that quotes a `## ` heading inside a fence, in or before the section, gets the wrong span replaced.
