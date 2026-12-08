import { readFileSync } from "node:fs";
import { join } from "node:path";
import { init, pkgRoot } from "./init.js";

const HELP = `codument <command>

  init [--force]   Write AGENTS.md, CLAUDE.md and the two independent reviewers
                   into this project. Existing files are kept unless --force.
  --version        Print the version.
`;

const [command, ...flags] = process.argv.slice(2);
const unknownFlag = flags.find((flag) => flag !== "--force");

if (!command || [command, ...flags].some((arg) => arg === "--help" || arg === "-h")) {
  console.log(HELP);
} else if (command === "init" && !unknownFlag) {
  const lines = init(process.cwd(), flags.includes("--force"));
  for (const line of lines) console.log(line);
  if (lines.some((line) => line.startsWith("failed"))) process.exitCode = 1;
  else console.log("\nNext: fill in AGENTS.md. It is one page; keep it that way.");
} else if (["--version", "-v", "-V"].includes(command)) {
  console.log(JSON.parse(readFileSync(join(pkgRoot, "package.json"), "utf8")).version);
} else {
  // Hooks and CI written for 0.21 and earlier still call what was removed; say why they fail.
  console.error(
    command === "init"
      ? `Unknown option "${unknownFlag}".\n`
      : `Unknown command "${command}". The gates and checks from 0.21 and earlier were removed.\n`,
  );
  console.error(HELP);
  process.exitCode = 1;
}
