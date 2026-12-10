import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { init, pkgRoot, update } from "./init.js";

const HELP = `codument <command>

  init [--force]   Write AGENTS.md, CLAUDE.md, the two independent reviewers
                   and the /fill-page command into this project. Existing
                   files are kept unless --force.
  update           Replace the reviewers, the /fill-page command and the
                   "How to work" section of AGENTS.md with this version's,
                   including your edits to them. The rest of the page is kept.
  --version        Print the version.
`;

const [command, ...flags] = process.argv.slice(2);
const writes = command === "init" || command === "update";
const unknownFlags = flags.filter((flag) => command !== "init" || flag !== "--force");

if (!command || [command, ...flags].some((arg) => arg === "--help" || arg === "-h")) {
  console.log(HELP);
} else if (writes && !unknownFlags.length) {
  const lines =
    command === "init" ? init(process.cwd(), flags.includes("--force")) : update(process.cwd());
  for (const line of lines) console.log(line);
  if (lines.some((line) => line.startsWith("failed"))) process.exitCode = 1;
  else if (command === "init") {
    // A linked .claude/ is kept, so the command may not be there to run.
    console.log(
      existsSync(".claude/skills/fill-page/SKILL.md")
        ? "\nNext: run /fill-page in your coding agent, or ask it to follow" +
            "\n.claude/skills/fill-page/SKILL.md. It drafts AGENTS.md from the code" +
            "\nand lists what it guessed for you to confirm."
        : "\nNext: fill in AGENTS.md. It is one page; keep it that way.",
    );
  }
  if (command === "update" && lines.some((line) => line.startsWith("wrote"))) {
    console.log("\nNext: read `git diff`. Edits you had made to the replaced text are gone.");
  }
} else if (["--version", "-v", "-V"].includes(command)) {
  console.log(JSON.parse(readFileSync(join(pkgRoot, "package.json"), "utf8")).version);
} else {
  // Hooks and CI written for 0.21 and earlier still call what was removed; say why they fail.
  console.error(
    writes
      ? `Unknown option "${unknownFlags[0]}".${command === "update" ? " `update` takes none; its options from 0.21 and earlier were removed." : ""}\n`
      : `Unknown command "${command}". The gates and checks from 0.21 and earlier were removed.\n`,
  );
  console.error(HELP);
  process.exitCode = 1;
}
