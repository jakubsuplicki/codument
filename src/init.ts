import { lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The package root, from both `src/` (tests) and the bundled `dist/cli.js`. */
export const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

const lstat = (path: string) => lstatSync(path, { throwIfNoEntry: false });

/**
 * Writes the kit into `root` and returns one line per file saying what happened:
 * `wrote`, `kept` or `failed`. An existing file is never overwritten unless
 * `force` is set, because the page is hand-written once the template is filled in.
 */
export function init(root: string, force = false): string[] {
  const agentsDir = join(pkgRoot, "agents");
  const files: [path: string, content: string][] = [
    ["AGENTS.md", readFileSync(join(pkgRoot, "templates", "AGENTS.md"), "utf8")],
    ["CLAUDE.md", "@AGENTS.md\n"],
    ...readdirSync(agentsDir).map((name): [string, string] => [
      `.claude/agents/${name}`,
      readFileSync(join(agentsDir, name), "utf8"),
    ]),
  ];

  const lines: string[] = [];
  for (const [path, content] of files) {
    const dest = join(root, path);
    try {
      // A link anywhere on the way is someone's own wiring. Writing through it
      // lands outside the project, or on the page itself when CLAUDE.md links to it.
      const parts = path.split("/");
      const linked = parts.some((_, i) =>
        lstat(join(root, ...parts.slice(0, i + 1)))?.isSymbolicLink(),
      );
      if (linked) {
        lines.push(`kept   ${path} (a link; init never writes through one)`);
      } else if (lstat(dest) && !force) {
        lines.push(`kept   ${path} (already exists; --force overwrites it)`);
      } else {
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, content);
        lines.push(`wrote  ${path}`);
      }
    } catch (error) {
      // Keep going: the lines already collected say what was replaced before this.
      lines.push(`failed ${path}: ${(error as Error).message}`);
    }
  }

  // Claude Code reads CLAUDE.md, not AGENTS.md, so a kept CLAUDE.md that does not
  // import the page leaves it unread there.
  const claude = join(root, "CLAUDE.md");
  if (lstat(claude)?.isFile() && !/^@(\.\/)?AGENTS\.md\s*$/m.test(readFileSync(claude, "utf8"))) {
    lines.push('note   CLAUDE.md does not import AGENTS.md; add a line "@AGENTS.md" to it');
  }
  return lines;
}
