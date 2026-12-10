# Security Policy

## Supported versions

Codument ships from a single maintained line. Security fixes land on the latest
release; older versions are not patched separately.

## Reporting a vulnerability

Please do not report security issues in public GitHub issues, Discussions, or
pull requests. That discloses the problem before a fix is available.

Report privately through GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab.
2. Click **Report a vulnerability**.
3. Describe the issue, the affected version, and steps to reproduce.

If private reporting is unavailable, contact the maintainer privately rather
than opening a public issue.

You can expect an initial acknowledgement within a few days. Once a report is
confirmed, a fix is prepared and released on the latest line. Reporters
are credited unless they prefer to remain anonymous.

## Scope

Codument runs locally, makes no network requests and invokes no AI model. Its
two commands, `init` and `update`, write `AGENTS.md`, `CLAUDE.md` and three
files under `.claude/` in the directory they are run from, and never write
through a symlink. One of those files, `/fill-page`, is a prompt the user's own
agent runs; it tells the agent to run the commands it writes on the page, which
are the project's own scripts. The most relevant class of issue is therefore writing
outside that directory, or overwriting something they said they would keep:
for `init` an existing file, for `update` the page outside its "How to work"
section.
