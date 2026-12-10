import { lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The package root, from both `src/` (tests) and the bundled `dist/cli.js`. */
export const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

type File = [path: string, content: string];

const lstat = (path: string) => lstatSync(path, { throwIfNoEntry: false });
const lf = (text: string) => text.replace(/\r\n/g, "\n");
/** UTF-8 text as one character per byte, to edit a file whose encoding is the owner's. */
const bytes = (text: string) => Buffer.from(text).toString("latin1");
const template = () => readFileSync(join(pkgRoot, "templates", "AGENTS.md"), "utf8");

/** The reviewers and the fill command, each at the path it is written to in a project. */
function kitFiles(): File[] {
  const dir = join(pkgRoot, "agents");
  return [
    ...readdirSync(dir).map(
      (name): File => [`.claude/agents/${name}`, readFileSync(join(dir, name), "utf8")],
    ),
    [
      ".claude/skills/fill-page/SKILL.md",
      readFileSync(join(pkgRoot, "templates", "fill-page.md"), "utf8"),
    ],
  ];
}

/**
 * The "How to work" section of a page, from its heading to the end of its last line.
 * The blank lines after it are left out, so replacing the match leaves the rest of
 * the page alone.
 */
const HOW_TO_WORK =
  /^## How to work[ \t]*$(?:[\s\S]*?[^ \t\r\n])?[ \t]*(?=[ \t\r\n]*(?:^## |(?![\s\S])))/m;

/**
 * Writes `files` into `root` and returns one line per file: `wrote`, `kept` or
 * `failed`. `keep` gives the reason an existing file is left as it is.
 */
function write(
  root: string,
  files: File[],
  keep: (dest: string, content: string) => string | false,
  encoding: BufferEncoding = "utf8",
): string[] {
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
      const reason = linked
        ? "a link; codument never writes through one"
        : lstat(dest) && keep(dest, content);
      if (reason) {
        lines.push(`kept   ${path} (${reason})`);
      } else {
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, content, encoding);
        lines.push(`wrote  ${path}`);
      }
    } catch (error) {
      // Keep going: the lines already collected say what was replaced before this.
      lines.push(`failed ${path}: ${(error as Error).message}`);
    }
  }
  return lines;
}

/**
 * Writes the kit into `root`. An existing file is never overwritten unless `force`
 * is set, because the page is hand-written once the template is filled in.
 */
export function init(root: string, force = false): string[] {
  const lines = write(
    root,
    [["AGENTS.md", template()], ["CLAUDE.md", "@AGENTS.md\n"], ...kitFiles()],
    () => !force && "already exists; --force overwrites it",
  );

  // Claude Code reads CLAUDE.md, not AGENTS.md, so a kept CLAUDE.md that does not
  // import the page leaves it unread there.
  const claude = join(root, "CLAUDE.md");
  if (lstat(claude)?.isFile() && !/^@(\.\/)?AGENTS\.md\s*$/m.test(readFileSync(claude, "utf8"))) {
    lines.push('note   CLAUDE.md does not import AGENTS.md; add a line "@AGENTS.md" to it');
  }
  return lines;
}

/**
 * Brings the kit's own text in `root` up to this version: the reviewers, the fill
 * command and the "How to work" section of the page. Edits the owner made to that
 * text are overwritten; every other byte of the page is the owner's and stays. A project
 * whose page has no such section was not set up by `init` and is left untouched.
 */
export function update(root: string): string[] {
  // The page is read and written byte for byte: the owner may not have saved it as UTF-8.
  let page = "";
  try {
    page = readFileSync(join(root, "AGENTS.md"), "latin1");
  } catch {}
  const rules = HOW_TO_WORK.exec(lf(template()))?.[0];
  if (!rules || !HOW_TO_WORK.test(page)) {
    return [
      'failed AGENTS.md: no page with a "## How to work" section here, so nothing was changed. Run `codument init` in a new project; for an older one see "Upgrading from 0.21 or earlier" in the README.',
    ];
  }
  const fresh = bytes(rules.replace(/\n/g, page.includes("\r\n") ? "\r\n" : "\n"));
  return write(
    root,
    [
      ["AGENTS.md", page.replace(HOW_TO_WORK, () => fresh)],
      ...kitFiles().map(([path, content]): File => [path, bytes(content)]),
    ],
    // Git may have checked these files out with other line endings; that is not a change.
    (file, content) => lf(readFileSync(file, "latin1")) === lf(content) && "already current",
    "latin1",
  );
}
