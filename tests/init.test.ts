import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { init, pkgRoot, update } from "../src/init.js";

const read = (...parts: string[]) => readFileSync(join(...parts), "utf8");
const tmp = () => mkdtempSync(join(tmpdir(), "codument-"));
const template = read(pkgRoot, "templates", "AGENTS.md");
const fill = ".claude/skills/fill-page/SKILL.md";
const fillText = read(pkgRoot, "templates", "fill-page.md");

/** Runs the real CLI entry point from `cwd`. */
function cli(cwd: string, ...args: string[]) {
  const tsx = join(pkgRoot, "node_modules", "tsx", "dist", "cli.mjs");
  return spawnSync(process.execPath, [tsx, join(pkgRoot, "src", "cli.ts"), ...args], {
    cwd,
    encoding: "utf8",
  });
}

/** The body of one `## ` section of a markdown page, whatever its line endings. */
function section(markdown: string, heading: string): string {
  const [, rest = ""] = markdown.replace(/\r\n/g, "\n").split(`## ${heading}\n`);
  const body = rest.split("\n## ")[0].trim();
  assert.ok(body, `no "${heading}" section found`);
  return body;
}

describe("init", () => {
  it("writes the page, the Claude import, both reviewers and the fill command into an empty project", () => {
    const root = tmp();
    const lines = init(root);

    assert.equal(read(root, "AGENTS.md"), template);
    assert.equal(read(root, "CLAUDE.md"), "@AGENTS.md\n");
    assert.deepEqual(readdirSync(join(root, ".claude", "agents")).sort(), [
      "adversarial-planner.md",
      "adversarial-reviewer.md",
    ]);
    assert.equal(read(root, fill), fillText);
    assert.ok(lines.every((line) => line.startsWith("wrote")));
  });

  it("never overwrites an existing file unless forced", () => {
    const root = tmp();
    mkdirSync(join(root, ".claude", "agents"), { recursive: true });
    mkdirSync(join(root, ".claude", "skills", "fill-page"), { recursive: true });
    const mine = ["AGENTS.md", "CLAUDE.md", ".claude/agents/adversarial-reviewer.md", fill];
    for (const path of mine) writeFileSync(join(root, path), "mine\n@AGENTS.md");

    init(root);
    cli(root, "init");
    for (const path of mine) assert.equal(read(root, path), "mine\n@AGENTS.md");

    cli(root, "init", "--force");
    for (const path of mine) assert.notEqual(read(root, path), "mine\n@AGENTS.md");
  });

  it("never writes through a link, even when forced", (t) => {
    const root = tmp();
    const outside = tmp();
    // A junction needs no privilege on Windows; elsewhere it is an ordinary symlink.
    symlinkSync(outside, join(root, ".claude"), "junction");
    writeFileSync(join(root, "AGENTS.md"), "my page");
    let fileLinks = true;
    try {
      symlinkSync("AGENTS.md", join(root, "CLAUDE.md"), "file");
    } catch {
      fileLinks = false; // Windows without the symlink privilege
    }

    init(root, true);

    assert.deepEqual(readdirSync(outside), []);
    if (!fileLinks) return t.diagnostic("file symlinks unavailable; checked the junction only");
    // Written through, the link would leave the page holding only the import line.
    assert.equal(read(root, "AGENTS.md"), template);
  });

  it("does not follow a dangling link out of the project", (t) => {
    const root = tmp();
    const outside = join(tmp(), "elsewhere.md");
    try {
      symlinkSync(outside, join(root, "AGENTS.md"), "file");
    } catch {
      return t.skip("file symlinks unavailable");
    }

    init(root);

    assert.ok(!existsSync(outside));
  });

  it("says which files it replaced when a later write fails", () => {
    const root = tmp();
    writeFileSync(join(root, "AGENTS.md"), "my page");
    writeFileSync(join(root, ".claude"), "a file where the folder should go");

    const run = cli(root, "init", "--force");

    assert.equal(run.status, 1);
    assert.match(run.stdout, /wrote {2}AGENTS\.md/);
    assert.match(run.stdout, /failed \.claude\/agents\/adversarial-reviewer\.md/);
  });

  it("points at /fill-page only when the command is there to run", () => {
    assert.match(cli(tmp(), "init").stdout, /run \/fill-page/);

    const root = tmp();
    symlinkSync(tmp(), join(root, ".claude"), "junction");
    const run = cli(root, "init");
    assert.doesNotMatch(run.stdout, /\/fill-page in your/);
    assert.match(run.stdout, /Next: fill in AGENTS\.md/);
  });

  it("says so when a kept CLAUDE.md does not import the page", () => {
    const note = (content: string) => {
      const root = tmp();
      writeFileSync(join(root, "CLAUDE.md"), content);
      return init(root).some((line) => line.startsWith("note"));
    };

    assert.ok(note("my own instructions"));
    assert.ok(note("see `@AGENTS.md.bak`"));
    assert.ok(!note("my own instructions\n@AGENTS.md\n"));
    assert.ok(!note("@./AGENTS.md\r\n"));
  });
});

describe("update", () => {
  const rules = section(template, "How to work");
  const reviewer = ".claude/agents/adversarial-reviewer.md";
  /** A filled-in page with the given working rules and whatever follows them. */
  const page = (howToWork: string, after = "\n", eol = "\n") =>
    `# Mine\n\n## What must hold\n\n- my rule  \n\n## How to work\n\n${howToWork}${after}`.replace(
      /\n/g,
      eol,
    );

  it("replaces the working rules, the reviewers and the fill command and keeps every other byte of the page", () => {
    for (const eol of ["\n", "\r\n"]) {
      // A blank line an editor left indentation on is still the owner's.
      for (const after of [
        "",
        "\n",
        "\n\n\n## Mine too\n\nlast line",
        "\n \t\n## Mine too",
        "\n\n  \n",
      ]) {
        const root = tmp();
        mkdirSync(join(root, ".claude", "agents"), { recursive: true });
        writeFileSync(join(root, "AGENTS.md"), page("- an old rule\n\nvoilà \t", after, eol));
        writeFileSync(join(root, reviewer), "an old reviewer");
        mkdirSync(join(root, ".claude", "skills", "fill-page"), { recursive: true });
        writeFileSync(join(root, fill), "an old fill command");

        update(root);

        assert.equal(read(root, "AGENTS.md"), page(rules, after, eol));
        for (const name of readdirSync(join(pkgRoot, "agents"))) {
          assert.equal(read(root, ".claude", "agents", name), read(pkgRoot, "agents", name));
        }
        assert.equal(read(root, fill), fillText);
      }
    }
  });

  it("keeps the owner's bytes when the page is not saved as UTF-8", () => {
    // Older Windows editors save in the ANSI code page, where "é" is the single byte 0xE9.
    const root = tmp();
    const mine = Buffer.concat([Buffer.from("# Caf"), Buffer.from([0xe9]), Buffer.from("\n\n")]);
    writeFileSync(
      join(root, "AGENTS.md"),
      Buffer.concat([mine, Buffer.from("## How to work\n\n- an old rule\n")]),
    );

    update(root);

    const after = readFileSync(join(root, "AGENTS.md"));
    assert.deepEqual([...after.subarray(0, mine.length)], [...mine]);
    assert.equal(
      after.subarray(mine.length).toString(),
      `## How to work

${rules}
`,
    );
  });

  it("changes nothing on a second run, whatever line endings git checked out", () => {
    const root = tmp();
    init(root);
    const crlf = read(root, reviewer).replace(/\r?\n/g, "\r\n");
    writeFileSync(join(root, reviewer), crlf);

    const lines = update(root);

    assert.ok(
      lines.every((line) => line.startsWith("kept")),
      lines.join("\n"),
    );
    assert.equal(read(root, reviewer), crlf);
    assert.equal(read(root, "AGENTS.md"), template);
  });

  it("adds the fill command to a project set up before it shipped", () => {
    const root = tmp();
    writeFileSync(join(root, "AGENTS.md"), page(rules));

    const lines = update(root);

    assert.equal(read(root, fill), fillText);
    assert.ok(lines.includes(`wrote  ${fill}`), lines.join("\n"));
  });

  it("changes nothing in a project the kit did not set up", () => {
    const empty = tmp();
    const none = cli(empty, "update");
    assert.equal(none.status, 1);
    assert.match(none.stdout, /Upgrading from 0\.21/);
    assert.deepEqual(readdirSync(empty), []);

    const old = tmp();
    const oldPage = "# A page from 0.21\n\n## How to work here\n";
    mkdirSync(join(old, ".claude", "agents"), { recursive: true });
    writeFileSync(join(old, "AGENTS.md"), oldPage);
    writeFileSync(join(old, reviewer), "mine");

    const run = cli(old, "update");

    assert.equal(run.status, 1);
    assert.match(run.stdout, /Upgrading from 0\.21/);
    assert.equal(read(old, "AGENTS.md"), oldPage);
    assert.deepEqual(readdirSync(join(old, ".claude", "agents")), ["adversarial-reviewer.md"]);
    assert.equal(read(old, reviewer), "mine");
  });

  it("never writes through a link", (t) => {
    const root = tmp();
    const outside = tmp();
    symlinkSync(outside, join(root, ".claude"), "junction");
    writeFileSync(join(root, "real.md"), page("- an old rule"));
    let fileLinks = true;
    try {
      symlinkSync("real.md", join(root, "AGENTS.md"), "file");
    } catch {
      fileLinks = false; // Windows without the symlink privilege
      writeFileSync(join(root, "AGENTS.md"), page("- an old rule"));
    }

    update(root);

    assert.deepEqual(readdirSync(outside), []);
    if (!fileLinks) return t.diagnostic("file symlinks unavailable; checked the junction only");
    assert.equal(read(root, "real.md"), page("- an old rule"));
  });

  it("says the replaced text is gone even when a later write fails", () => {
    const root = tmp();
    writeFileSync(join(root, "AGENTS.md"), page("- an old rule"));
    writeFileSync(join(root, ".claude"), "a file where the folder should go");

    const run = cli(root, "update");

    assert.equal(run.status, 1);
    assert.match(run.stdout, /wrote {2}AGENTS\.md[\s\S]*failed[\s\S]*git diff/);
  });

  it("takes no options", () => {
    const root = tmp();
    writeFileSync(join(root, "AGENTS.md"), page("- an old rule"));

    // 0.21's README told people to run `codument update --dry-run` first.
    const refused = cli(root, "update", "--dry-run");
    assert.equal(refused.status, 1);
    assert.match(refused.stderr, /Unknown option "--dry-run".*0\.21/);
    // "" is what a hook passes for `codument update "$FLAGS"` when the variable is unset.
    for (const option of ["--force", ""]) assert.equal(cli(root, "update", option).status, 1);
    assert.equal(read(root, "AGENTS.md"), page("- an old rule"));

    assert.equal(cli(root, "update").status, 0);
    assert.equal(read(root, "AGENTS.md"), page(rules));
  });
});

describe("cli", () => {
  it("prints help and writes nothing for `init --help` or an unknown option", () => {
    const root = tmp();

    assert.equal(cli(root, "init", "--help").status, 0);
    assert.equal(cli(root, "init", "--agents", "claude").status, 1);
    assert.deepEqual(readdirSync(root), []);
  });

  it("fails on a command that was removed", () => {
    const run = cli(tmp(), "review", "--strict");

    assert.equal(run.status, 1);
    assert.match(run.stderr, /were removed/);
  });
});

describe("the kit", () => {
  it("keeps the template to one page", () => {
    assert.ok(template.split(/\s+/).length <= 750, "templates/AGENTS.md outgrew one page");
  });

  it("works by the same rules it ships", () => {
    assert.equal(
      section(read(pkgRoot, "AGENTS.md"), "How to work"),
      section(template, "How to work"),
    );
  });

  it("tells the reviewer whether the user approved the plan, and the reviewer acts on it", () => {
    // The page makes the author say it; the reviewer prompt says what follows. One
    // without the other does nothing (decision 007).
    const page = section(template, "How to work");
    assert.match(page, /what in it the user approved/);
    assert.match(page, /ask the user where it says the choice is theirs/);
    const reviewer = read(pkgRoot, "agents", "adversarial-reviewer.md");
    assert.match(reviewer, /Everything else in the plan[^.]*is the author's proposal/);
    assert.match(reviewer, /unless the request or a part of the plan the user approved asked for it/);
    assert.match(reviewer, /even when the plan lists it as accepted[^.]*the choice is the user's/);
    assert.doesNotMatch(reviewer, /plan that was agreed|agreed plan/);
  });

  it("names every section of the page in the fill command", () => {
    // Rename a heading in the template and the fill command must follow it.
    const missing = [...template.matchAll(/^## (.+)$/gm)]
      .map((m) => m[1].trim())
      .filter((heading) => !fillText.includes(`**${heading}:**`) && !fillText.includes(`"${heading}"`));
    assert.deepEqual(missing, []);
  });

  it("names no model in anything it ships", () => {
    const named: string[] = [];
    for (const dir of ["agents", "templates", "skills"]) {
      for (const file of readdirSync(join(pkgRoot, dir), { recursive: true, encoding: "utf8" })) {
        if (!file.endsWith(".md")) continue;
        if (/^model:|\b(sonnet|opus|haiku)\b/im.test(read(pkgRoot, dir, file))) {
          named.push(`${dir}/${file}`);
        }
      }
    }
    assert.deepEqual(named, []);
  });

  it("ships no skill that routes to a skill it does not ship", () => {
    const shipped = readdirSync(join(pkgRoot, "skills"));
    const missing: string[] = [];
    for (const skill of shipped) {
      const text = read(pkgRoot, "skills", skill, "SKILL.md");
      for (const [, names] of text.matchAll(/\(use ([a-z\-\s/]+?)\)/g)) {
        for (const name of names.split(/\s*\/\s*|\s+or\s+/).map((n) => n.trim())) {
          if (name && !shipped.includes(name)) missing.push(`${skill} -> ${name}`);
        }
      }
    }
    assert.deepEqual(missing, []);
  });
});
